import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-[hsl(var(--nav-bg))]/20 border-[hsl(var(--nav-border))] backdrop-blur-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary">
            soulVoyage
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] hover:scale-105 px-3 py-1 rounded-lg">
              How It Works
            </a>
            <a href="#features" className="text-foreground hover:text-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] hover:scale-105 px-3 py-1 rounded-lg">
              Features
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] hover:scale-105 px-3 py-1 rounded-lg">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-4 mr-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full transition-all duration-300 hover:scale-110 hover:bg-black hover:shadow-[0_0_15px_rgba(56,189,248,0.5)]"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            
            <Link to="/login-auth">
              <Button className="relative bg-accent hover:bg-black text-accent-foreground hover:text-white font-semibold px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.8),0_0_60px_rgba(56,189,248,0.4)] active:scale-95">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
