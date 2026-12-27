import { createServer } from 'http';
import { WebSocket, WebSocketServer } from 'ws';
import express from 'express';
import cors from 'cors';
import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 8080;
const WS_PATH = '/ws';
const AUTH_TIMEOUT_MS = 10_000;
const HEARTBEAT_INTERVAL_MS = 30_000;
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isAllowedOrigin = (origin) => {
  if (allowedOrigins.length === 0) return true;
  return Boolean(origin && allowedOrigins.includes(origin));
};

const serviceAccountPath = path.join(__dirname, 'firebase-credentials.json');

if (!admin.apps.length) {
  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: process.env.FIREBASE_PROJECT_ID || serviceAccount.project_id,
    });
  } else {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      projectId: process.env.FIREBASE_PROJECT_ID,
    });
  }
}

const db = admin.firestore();
const app = express();

app.use(cors({
  origin(origin, callback) {
    if (!origin || isAllowedOrigin(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origin is not allowed'));
  },
}));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'OK', message: 'SoulVoyage WebSocket server is running' });
});

const httpServer = createServer(app);
const wss = new WebSocketServer({
  server: httpServer,
  path: WS_PATH,
  maxPayload: 5 * 1024 * 1024,
  verifyClient({ origin }, done) {
    done(isAllowedOrigin(origin), 403, 'Origin is not allowed');
  },
});

// Text subscriptions are conversationId -> connected clients.
const connections = new Map();
const clientSubscriptions = new Map();

// Voice channels are voice:serverId:channelId -> userId -> client/participant.
const voiceChannels = new Map();

const send = (ws, payload) => {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(payload));
};

const sendError = (ws, code, message) => {
  send(ws, { type: 'error', code, message });
};

const removeSubscription = (ws, conversationId) => {
  const clients = connections.get(conversationId);
  if (clients) {
    clients.delete(ws);
    if (clients.size === 0) connections.delete(conversationId);
  }
  clientSubscriptions.get(ws)?.delete(conversationId);
};

const removeAllSubscriptions = (ws) => {
  const subscriptions = clientSubscriptions.get(ws);
  if (!subscriptions) return;
  [...subscriptions].forEach((conversationId) => removeSubscription(ws, conversationId));
  clientSubscriptions.delete(ws);
};

const voiceChannelKey = (serverId, channelId) => `voice:${serverId}:${channelId}`;

const isServerMember = async (userId, serverId) => {
  if (!userId || !serverId) return false;

  const [serverSnapshot, memberSnapshot] = await Promise.all([
    db.doc(`servers/${serverId}`).get(),
    db.doc(`servers/${serverId}/members/${userId}`).get(),
  ]);

  return memberSnapshot.exists || (
    serverSnapshot.exists && serverSnapshot.data()?.owner === userId
  );
};

const canAccessConversation = async (userId, conversationId) => {
  if (!userId || typeof conversationId !== 'string' || conversationId.length > 300) {
    return false;
  }

  if (conversationId === `soul_${userId}`) return true;

  const conversationSnapshot = await db.doc(`conversations/${conversationId}`).get();
  if (!conversationSnapshot.exists) return false;

  const conversation = conversationSnapshot.data() || {};
  if (Array.isArray(conversation.participants)) {
    return conversation.participants.includes(userId);
  }

  if (conversation.serverId) {
    return isServerMember(userId, conversation.serverId);
  }

  return false;
};

const subscribe = async (ws, conversationId) => {
  if (!(await canAccessConversation(ws.userId, conversationId))) {
    sendError(ws, 'forbidden_subscription', 'You cannot access this conversation.');
    return;
  }

  if (!connections.has(conversationId)) connections.set(conversationId, new Set());
  connections.get(conversationId).add(ws);
  clientSubscriptions.get(ws).add(conversationId);
  send(ws, { type: 'subscribed', conversationId });
};

const leaveVoiceChannel = (ws) => {
  const key = ws.voiceChannelKey;
  if (!key) return;

  const channel = voiceChannels.get(key);
  if (channel) {
    channel.delete(ws.userId);
    channel.forEach(({ ws: client }) => {
      send(client, { type: 'voice_participant_left', participantId: ws.userId });
    });
    if (channel.size === 0) voiceChannels.delete(key);
  }

  ws.voiceChannelKey = null;
};

const joinVoiceChannel = async (ws, message) => {
  const { channelId, serverId, participant } = message;
  if (!(await isServerMember(ws.userId, serverId))) {
    sendError(ws, 'forbidden_voice_channel', 'You cannot access this voice channel.');
    return;
  }

  leaveVoiceChannel(ws);

  const key = voiceChannelKey(serverId, channelId);
  const channel = voiceChannels.get(key) || new Map();
  const safeParticipant = {
    id: ws.userId,
    name: String(participant?.name || 'Traveler').slice(0, 80),
    avatar: typeof participant?.avatar === 'string' ? participant.avatar.slice(0, 2048) : undefined,
    isMuted: Boolean(participant?.isMuted),
    isDeafened: Boolean(participant?.isDeafened),
    isSpeaking: false,
    audioLevel: 0,
    joinedAt: Date.now(),
  };

  channel.forEach(({ ws: client }) => {
    send(client, { type: 'voice_participant_joined', participant: safeParticipant });
  });

  channel.set(ws.userId, { ws, participant: safeParticipant });
  voiceChannels.set(key, channel);
  ws.voiceChannelKey = key;

  send(ws, {
    type: 'voice_channel_participants',
    participants: [...channel.values()].map(({ participant: entry }) => entry),
  });
};

const handleVoiceMessage = async (ws, message) => {
  if (message.type === 'voice_channel_join') {
    await joinVoiceChannel(ws, message);
    return true;
  }

  if (message.type === 'voice_channel_leave') {
    leaveVoiceChannel(ws);
    return true;
  }

  if (!message.type?.startsWith('voice_')) return false;

  const channel = ws.voiceChannelKey ? voiceChannels.get(ws.voiceChannelKey) : null;
  if (!channel || !channel.has(ws.userId)) {
    sendError(ws, 'voice_channel_required', 'Join the voice channel first.');
    return true;
  }

  if (message.type === 'voice_signal') {
    const target = channel.get(message.to);
    if (target) {
      send(target.ws, { type: 'voice_signal', from: ws.userId, signal: message.signal });
    }
    return true;
  }

  if (message.type === 'voice_participant_update') {
    const current = channel.get(ws.userId);
    const updates = {
      isMuted: Boolean(message.updates?.isMuted),
      isDeafened: Boolean(message.updates?.isDeafened),
    };
    current.participant = { ...current.participant, ...updates };
    channel.forEach(({ ws: client }) => {
      send(client, {
        type: 'voice_participant_updated',
        participantId: ws.userId,
        updates,
      });
    });
    return true;
  }

  return true;
};

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.userId = null;
  ws.voiceChannelKey = null;
  clientSubscriptions.set(ws, new Set());

  const authTimeout = setTimeout(() => {
    if (!ws.userId) ws.close(4001, 'Authentication required');
  }, AUTH_TIMEOUT_MS);

  ws.on('pong', () => {
    ws.isAlive = true;
  });

  ws.on('message', async (data) => {
    try {
      const message = JSON.parse(data.toString());

      if (message.type === 'authenticate') {
        if (ws.userId) {
          sendError(ws, 'already_authenticated', 'This connection is already authenticated.');
          return;
        }

        if (typeof message.token !== 'string') {
          sendError(ws, 'invalid_auth', 'A Firebase ID token is required.');
          return;
        }

        try {
          const decodedToken = await admin.auth().verifyIdToken(message.token);
          ws.userId = decodedToken.uid;
          clearTimeout(authTimeout);
          send(ws, { type: 'authenticated', userId: ws.userId });
        } catch {
          sendError(ws, 'invalid_auth', 'The Firebase ID token is invalid or expired.');
          ws.close(4001, 'Authentication failed');
        }
        return;
      }

      if (!ws.userId) {
        sendError(ws, 'authentication_required', 'Authenticate before sending messages.');
        return;
      }

      if (message.type === 'subscribe') {
        await subscribe(ws, message.conversationId);
        return;
      }

      if (message.type === 'unsubscribe') {
        removeSubscription(ws, message.conversationId);
        return;
      }

      if (await handleVoiceMessage(ws, message)) return;

      const { conversationId } = message;
      if (!clientSubscriptions.get(ws)?.has(conversationId)) {
        sendError(ws, 'subscription_required', 'Subscribe to the conversation first.');
        return;
      }

      if (message.senderId !== ws.userId) {
        sendError(ws, 'invalid_sender', 'The message sender does not match the authenticated user.');
        return;
      }

      connections.get(conversationId)?.forEach((client) => send(client, message));
    } catch (error) {
      console.error('Error handling WebSocket message:', error);
      sendError(ws, 'invalid_message', 'The WebSocket message could not be processed.');
    }
  });

  ws.on('close', () => {
    clearTimeout(authTimeout);
    leaveVoiceChannel(ws);
    removeAllSubscriptions(ws);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

const heartbeat = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) {
      ws.terminate();
      return;
    }
    ws.isAlive = false;
    ws.ping();
  });
}, HEARTBEAT_INTERVAL_MS);

wss.on('close', () => clearInterval(heartbeat));

const shutdown = () => {
  wss.clients.forEach((ws) => ws.close(1001, 'Server restarting'));
  httpServer.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref();
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`SoulVoyage server listening on 0.0.0.0:${PORT}`);
  console.log(`WebSocket endpoint available at ${WS_PATH}`);
});
