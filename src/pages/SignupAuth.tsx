import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  fetchSignInMethodsForEmail,
  signOut,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth, db } from "@/lib/firebase";
import { setDoc, doc, Timestamp, getDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, ArrowLeft, Sun, Moon, Chrome } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const SignupAuth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const stars = useMemo(() => {
    return [...Array(120)].map(() => ({
      width: Math.random() * 2 + 1,
      height: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  const getPasswordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length >= 6) strength++;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[a-z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    return strength;
  };

  const getPasswordStrengthLabel = (strength: number) => {
    if (strength === 0) return "Very Weak";
    if (strength <= 1) return "Weak";
    if (strength <= 2) return "Fair";
    if (strength <= 3) return "Good";
    if (strength <= 4) return "Strong";
    return "Very Strong";
  };

  const getPasswordStrengthColor = (strength: number) => {
    if (strength === 0) return "bg-red-500";
    if (strength <= 1) return "bg-orange-500";
    if (strength <= 2) return "bg-yellow-500";
    if (strength <= 3) return "bg-lime-500";
    if (strength <= 4) return "bg-green-500";
    return "bg-emerald-500";
  };

  const validateForm = () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return false;
    }
    if (password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      });
      return false;
    }
    const strength = getPasswordStrength(password);
    if (strength < 4) {
      toast({
        title: "Error",
        description: "Password must be Strong or Very Strong",
        variant: "destructive",
      });
      return false;
    }
    if (password !== confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const generateUserId = () => {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`.toUpperCase();
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const trimmedEmail = email.trim().toLowerCase();

      // Sign out any existing user first (clears cached auth)
      if (auth.currentUser) {
        await signOut(auth);
        // Small delay to ensure sign-out completes
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      // Try to create the account directly
      const authResult = await createUserWithEmailAndPassword(auth, trimmedEmail, password);

      const fullName = middleName
        ? `${firstName} ${middleName} ${lastName}`
        : `${firstName} ${lastName}`;

      // Use Firebase Auth UID as the document ID
      const userId = authResult.user.uid;
      const customUserId = generateUserId(); // Keep for display purposes

      const newProfile = {
        id: userId,
        name: fullName,
        email: trimmedEmail,
        userId: customUserId, // Custom display ID
        createdAt: Timestamp.now(),
      };

      console.log("SignupAuth - Saving user to Firestore:", userId, newProfile);

      // Save profile to Firestore using Firebase Auth UID as document ID
      await setDoc(doc(db, "users", userId), newProfile);

      console.log("SignupAuth - User saved successfully");

      toast({
        title: "Success",
        description: "Account created successfully",
      });
      sessionStorage.setItem('soulvoyage_new_user', 'true');
      setTimeout(() => navigate("/main"), 500);
    } catch (error: unknown) {
      setLoading(false);
      let errorMessage = "Failed to create account";

      if (error instanceof FirebaseError) {
        if (error.code === "auth/email-already-in-use") {
          // Check if it's a Google account
          fetchSignInMethodsForEmail(auth, email.trim().toLowerCase())
            .then(methods => {
              console.log("Account exists with methods:", methods);
              if (methods.includes('google.com')) {
                toast({
                  title: "Google Account Found",
                  description: "You already have an account with Google. Please sign in with Google, then go to Edit Profile to set a password.",
                  variant: "destructive",
                });
              } else {
                toast({
                  title: "Account Recently Deleted",
                  description: "This email was recently deleted. Please wait a few minutes and try again, or use a different email.",
                  variant: "destructive",
                });
              }
            });
          return;
        } else if (error.code === "auth/weak-password") {
          errorMessage = "Password is too weak";
        } else if (error.code === "auth/invalid-email") {
          errorMessage = "Invalid email format";
        } else {
          errorMessage = error.message;
        }
      } else if (error instanceof Error && error.message) {
        errorMessage = error.message;
      }

      // Only show this toast if not handled above (not email-already-in-use)
      if (error instanceof FirebaseError && error.code !== "auth/email-already-in-use") {
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      } else if (!(error instanceof FirebaseError)) {
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      }

      console.error("Signup error:", error);
    }
  };

  const handleGoogleSignUp = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (!user) {
        throw new Error("Google sign-up failed. Please try again.");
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

      console.log("SignupAuth - Upserting Google user profile:", user.uid, profileData);
      await setDoc(userDocRef, profileData, { merge: true });

      toast({
        title: "Success",
        description: "Signed up with Google successfully",
      });
      sessionStorage.setItem('soulvoyage_new_user', 'true');
      setTimeout(() => navigate("/main"), 500);
    } catch (error: unknown) {
      setLoading(false);
      let errorMessage = "Failed to sign up with Google";

      if (error instanceof FirebaseError) {
        if (error.code === "auth/popup-closed-by-user") {
          errorMessage = "Google sign-up was cancelled";
        } else if (error.code === "auth/cancelled-popup-request") {
          errorMessage = "Another Google sign-up is already in progress";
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
          {/* Back to Home Button */}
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
            <p className="text-muted-foreground text-xs md:text-sm lg:text-base">Create your account</p>
          </motion.div>

          {/* Email/Password Form */}
          <motion.form 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            onSubmit={handleEmailSignUp} 
            className="space-y-2 md:space-y-2.5 lg:space-y-3"
          >
            {/* First Name */}
            <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
              <Label htmlFor="first-name" className="text-xs md:text-sm lg:text-base">
                First Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="first-name"
                type="text"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                disabled={loading}
                className="h-8 md:h-9 lg:h-10 text-xs md:text-sm"
              />
            </div>

            {/* Middle Name */}
            <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
              <Label htmlFor="middle-name" className="text-xs md:text-sm lg:text-base">
                Middle Name <span className="text-gray-500 text-xs">(optional)</span>
              </Label>
              <Input
                id="middle-name"
                type="text"
                placeholder="Michael"
                value={middleName}
                onChange={(e) => setMiddleName(e.target.value)}
                disabled={loading}
                className="h-8 md:h-9 lg:h-10 text-xs md:text-sm"
              />
            </div>

            {/* Last Name */}
            <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
              <Label htmlFor="last-name" className="text-xs md:text-sm lg:text-base">
                Last Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="last-name"
                type="text"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                disabled={loading}
                className="h-8 md:h-9 lg:h-10 text-xs md:text-sm"
              />
            </div>

            {/* Email */}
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

            {/* Password */}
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
              {password && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <div className="flex-1 h-1 md:h-1.5 bg-gray-600 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getPasswordStrengthColor(getPasswordStrength(password))} transition-all duration-300`}
                        style={{ width: `${(getPasswordStrength(password) / 6) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium whitespace-nowrap">{getPasswordStrengthLabel(getPasswordStrength(password))}</span>
                  </div>
                </div>
              )}
              <p className="text-xs text-muted-foreground leading-tight">
                At least 6 chars. Use uppercase, lowercase, numbers, symbols.
              </p>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
              <Label htmlFor="confirm-password" className="text-xs md:text-sm lg:text-base">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                  className="h-8 md:h-9 lg:h-10 text-xs md:text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={loading || !confirmPassword}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300 disabled:opacity-50"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 h-8 md:h-9 lg:h-10 text-xs md:text-sm lg:text-base mt-1"
              disabled={loading || !password || getPasswordStrength(password) < 4}
            >
              {loading ? "Creating..." : password && getPasswordStrength(password) < 4 ? "Password too weak" : "Sign Up with Email"}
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

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <Button
              onClick={handleGoogleSignUp}
              variant="outline"
              className="w-full gap-2 h-8 md:h-9 lg:h-10 text-xs md:text-sm lg:text-base border-white/20 hover:bg-white/10"
              disabled={loading}
            >
              <Chrome className="h-3 md:h-4 lg:h-5 w-3 md:w-4 lg:w-5" />
              {loading ? "Processing..." : "Sign Up with Google"}
            </Button>
          </motion.div>

          {/* Sign In Link */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="text-center text-xs md:text-sm lg:text-base mt-6"
          >
            <p className="text-muted-foreground text-xs">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login-auth")}
                className="text-primary hover:underline font-medium"
                disabled={loading}
              >
                Sign in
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

export default SignupAuth;
