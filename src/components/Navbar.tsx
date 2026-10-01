import { Link } from "react-router-dom";
import { Moon, Sun, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 w-full border-b bg-white/10 dark:bg-black/20 border-white/20 dark:border-white/10 backdrop-blur-xl"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2 group">
            <Sparkles className="w-6 h-6 text-teal-500 group-hover:text-amber-500 transition-colors" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-600">
              soulVoyage
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-foreground/80 hover:text-teal-500 transition-all duration-300">
              How It Works
            </a>
            <a href="#features" className="text-sm font-medium text-foreground/80 hover:text-teal-500 transition-all duration-300">
              Features
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground/80 hover:text-teal-500 transition-all duration-300">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Button
              asChild
              variant="outline"
              className="h-10 rounded-full border-foreground/15 bg-background/40 px-4 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a8f5e9] hover:bg-[#a8f5e9] hover:text-slate-950 active:translate-y-0 active:scale-[0.98] focus-visible:ring-[#a8f5e9]"
            >
              <a href="/new-ui/index.html">Try new UI</a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full w-10 h-10 bg-white/5 dark:bg-black/20 hover:bg-white/20 dark:hover:bg-white/10 border border-transparent hover:border-white/20 transition-all duration-300"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-teal-400" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            
            <Link to="/login-auth">
              <Button className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-semibold px-6 py-5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(20,184,166,0.5)] border-0">
                Log In
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
