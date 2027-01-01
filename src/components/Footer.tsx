import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="relative border-t border-white/10 dark:border-white/5 bg-background/50 backdrop-blur-xl overflow-hidden">
      {/* Decorative blurred background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-600 flex items-center gap-2">
              <img src="/soulvoyage-icon.png" width={24} height={24} alt="" className="size-6 shrink-0" />
              SoulVoyage
            </h3>
            <p className="text-muted-foreground/80 leading-relaxed max-w-xs">
              Connect with fellow solo travelers and embark on unforgettable adventures together. Finding your tribe has never been easier.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-foreground tracking-wide">Platform</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-muted-foreground hover:text-teal-500 transition-colors">Home</Link></li>
              <li><Link to="/explore" className="text-muted-foreground hover:text-teal-500 transition-colors">Explore</Link></li>
              <li><a href="#features" className="text-muted-foreground hover:text-teal-500 transition-colors">Features</a></li>
              <li><Link to="/login-auth" className="text-muted-foreground hover:text-teal-500 transition-colors">Sign In</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-foreground tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-teal-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-teal-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-teal-500 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-foreground tracking-wide">Connect With Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white/5 dark:bg-black/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 hover:bg-white/10 hover:scale-110 transition-all shadow-lg text-muted-foreground hover:text-teal-500 group">
                <Instagram className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
              </a>
              <a href="#" className="w-12 h-12 bg-white/5 dark:bg-black/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 hover:bg-white/10 hover:scale-110 transition-all shadow-lg text-muted-foreground hover:text-teal-500 group">
                <Facebook className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
              </a>
              <a href="#" className="w-12 h-12 bg-white/5 dark:bg-black/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 hover:bg-white/10 hover:scale-110 transition-all shadow-lg text-muted-foreground hover:text-teal-500 group">
                <Twitter className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} SoulVoyage. All rights reserved.</p>
          <p>Designed for the ambitious wanderer.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
