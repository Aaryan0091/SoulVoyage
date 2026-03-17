import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc, Timestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Chrome, Eye, EyeOff, ArrowLeft, Sun, Moon, User } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

const LoginAuth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [switchingAccount, setSwitchingAccount] = useState<string | null>(null);

  // Check if switching accounts
  useEffect(() => {
    const switchEmail = localStorage.getItem("switchingToEmail");
    if (switchEmail) {
      setEmail(switchEmail);
      setSwitchingAccount(switchEmail);
      localStorage.removeItem("switchingToEmail");
      console.log("📧 Pre-filled email for account switch:", switchEmail);
    }
  }, []);

  const stars = useMemo(() => {
    return [...Array(120)].map(() => ({
      width: Math.random() * 2 + 1,
      height: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  const generateUserId = () => {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`.toUpperCase();
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    const trimmedEmail = email.trim().toLowerCase();
    try {
      await signInWithEmailAndPassword(auth, trimmedEmail, password);
      toast({
        title: "Success",
        description: "Signed in successfully",
      });
      setTimeout(() => navigate("/main"), 500);
    } catch (error: unknown) {
      setLoading(false);
      let errorMessage = "Failed to sign in";

      if (error instanceof FirebaseError) {
        // Check if this is a Google account without password
        if (
          error.code === "auth/user-not-found" ||
          error.code === "auth/wrong-password" ||
          error.code === "auth/invalid-credential"
        ) {
          // Check sign-in methods for this email
          try {
            const signInMethods = await fetchSignInMethodsForEmail(auth, trimmedEmail);
            console.log("Login check - Sign-in methods:", signInMethods);

            if (signInMethods.includes('google.com') && !signInMethods.includes('password')) {
              toast({
                title: "Google Account Found",
                description: "You signed up with Google and haven't set a password yet. Please sign in with Google, then go to Edit Profile to set a password.",
                variant: "destructive",
              });
              return;
            } else if (signInMethods.includes('password')) {
              errorMessage = "Incorrect password. Try again or use Forgot Password.";
            } else {
              errorMessage = "No account found with this email.";
            }
          } catch (checkError) {
            errorMessage = "Email or password is incorrect";
          }
        } else if (error.code === "auth/invalid-email") {
          errorMessage = "Invalid email format";
        } else {
          errorMessage = error.message;
        }
      } else if (error instanceof Error && error.message) {
        errorMessage = error.message;
      }

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });

      console.error("Login error:", error);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (!user) {
        throw new Error("Google sign-in failed. Please try again.");
      }

      const trimmedEmail = user.email ? user.email.trim().toLowerCase() : "";
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);
      const existingData = userDocSnap.exists() ? userDocSnap.data() : null;
      const customUserId = existingData?.userId || generateUserId();
      const fullName = user.displayName?.trim() || existingData?.name || trimmedEmail || "New SoulVoyager";

      const profileData: Record<string, unknown> = {
        id: user.uid,
        name: fullName,
        userId: customUserId,
        provider: "google",
        lastLoginAt: Timestamp.now(),
      };

      if (trimmedEmail) {
        profileData.email = trimmedEmail;
      }

      if (user.photoURL) {
        profileData.avatarUrl = user.photoURL;
      }

      if (!existingData?.createdAt) {
        profileData.createdAt = Timestamp.now();
      }

      console.log("LoginAuth - Upserting Google user profile:", user.uid, profileData);
      await setDoc(userDocRef, profileData, { merge: true });

      toast({
        title: "Success",
        description: "Signed in with Google successfully",
      });
      setTimeout(() => navigate("/main"), 500);
    } catch (error: unknown) {
      let errorMessage = "Failed to sign in with Google";

      if (error instanceof FirebaseError) {
        if (error.code === "auth/popup-closed-by-user") {
          errorMessage = "Google sign-in was cancelled";
        } else if (error.code === "auth/cancelled-popup-request") {
          errorMessage = "Another Google sign-in is already in progress";
        } else if (error.code === "auth/account-exists-with-different-credential") {
          errorMessage = "This Google account is linked to a different sign-in method";
        } else {
          errorMessage = error.message;
        }
      } else if (error instanceof Error && error.message) {
        errorMessage = error.message;
      }

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center p-4 relative overflow-hidden bg-background">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      {/* Starry background effect - only in dark mode */}
      {theme === "dark" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white opacity-40 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              style={{
                width: star.width + 'px',
                height: star.height + 'px',
                left: star.left + '%',
                top: star.top + '%',
                animation: `twinkle ${star.duration}s infinite`,
              }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-sm md:max-w-md lg:max-w-lg"
      >
        <div className="w-full space-y-2 md:space-y-3 lg:space-y-4 rounded-[2rem] p-6 md:p-8 lg:p-10 shadow-2xl relative bg-white/5 dark:bg-black/20 backdrop-blur-2xl border border-white/20 dark:border-white/10">
        {/* Back to Home Button - moved to inside form container */}
        <button
          onClick={() => navigate("/")}
          className="absolute -top-12 left-0 z-20 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="text-sm">Back to Home</span>
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="absolute -top-12 right-0 z-20 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          <span className="text-sm">{theme === "dark" ? "Light" : "Dark"}</span>
        </button>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-center space-y-1 md:space-y-2"
        >
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold">SoulVoyage</h1>
          <p className="text-muted-foreground text-xs md:text-sm lg:text-base">
            {switchingAccount ? "Complete account switch" : "Sign in to your account"}
          </p>
        </motion.div>

        {/* Account Switch Alert */}
        {switchingAccount && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            <Alert className="py-2 md:py-3">
              <User className="h-4 w-4" />
              <AlertDescription className="text-xs md:text-sm">
                Switching to <strong>{switchingAccount}</strong>. Please enter your password.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* Email/Password Form */}
        <motion.form 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          onSubmit={handleEmailSignIn} 
          className="space-y-2 md:space-y-2.5 lg:space-y-3"
        >
          <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
            <Label htmlFor="email" className="text-xs md:text-sm lg:text-base">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="h-8 md:h-9 lg:h-10 text-xs md:text-sm"
            />
          </div>
          <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
            <Label htmlFor="password" className="text-xs md:text-sm lg:text-base">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="h-8 md:h-9 lg:h-10 text-xs md:text-sm pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading || !password}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300 disabled:opacity-50"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {/* Forgot Password Link */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-xs text-primary hover:underline"
                disabled={loading}
              >
                Forgot Password?
              </button>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 h-8 md:h-9 lg:h-10 text-xs md:text-sm lg:text-base mt-1"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In with Email"}
          </Button>
        </motion.form>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="relative my-3 md:my-4 lg:my-5"
        >
          <Separator className="bg-white/10" />
          <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 px-2 text-xs text-muted-foreground bg-white/5 dark:bg-black/20 backdrop-blur-xl rounded-full">
            OR
          </span>
        </motion.div>

        {/* Google Sign In */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Button
            onClick={handleGoogleSignIn}
            variant="outline"
            className="w-full gap-2 h-8 md:h-9 lg:h-10 text-xs md:text-sm lg:text-base border-white/20 hover:bg-white/10"
            disabled={loading}
          >
            <Chrome className="h-3 md:h-4 lg:h-5 w-3 md:w-4 lg:w-5" />
            {loading ? "Signing in..." : "Continue with Google"}
          </Button>
        </motion.div>

        {/* Sign Up Link */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-center text-xs md:text-sm lg:text-base mt-6"
        >
          <p className="text-muted-foreground text-xs">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup-auth")}
              className="text-primary hover:underline font-medium"
              disabled={loading}
            >
              Sign up
            </button>
          </p>
        </motion.div>
        </div>
      </motion.div>

      {/* Styles for twinkling effect */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        body {
          overflow: hidden;
          height: 100vh;
          width: 100vw;
        }
      `}</style>
    </div>
  );
};

export default LoginAuth;
