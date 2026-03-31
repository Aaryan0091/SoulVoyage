import React, { useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from 'next-themes';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Compass, Globe, MapPin, MessageCircle, Users, Sparkles, PlaneTakeoff, ShieldCheck } from 'lucide-react';

const FloatingElement = ({ children, delay = 0, yOffset = 20, className = "" }: any) => {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-yOffset, yOffset, -yOffset] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const LandingPage = () => {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-teal-500/30 selection:text-teal-900 dark:selection:text-teal-100" ref={containerRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        .material-symbols-outlined {
          font-family: 'Material Symbols Outlined';
          font-weight: normal;
          font-style: normal;
          font-size: 24px;
          line-height: 1;
          letter-spacing: normal;
          text-transform: none;
          display: inline-block;
          white-space: nowrap;
          word-wrap: normal;
          direction: ltr;
          -webkit-font-feature-settings: 'liga';
          -webkit-font-smoothing: antialiased;
        }
      `}</style>

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[150px] mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              style={{ y: y1, opacity }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/5 backdrop-blur-md border border-black/10 dark:border-white/10 text-sm font-medium mb-8 shadow-inner"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-foreground/80">The new way to explore the world</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground leading-[1.1]"
              >
                Find your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">
                  Travel Tribe
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-xl text-muted-foreground/90 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Connect with solo wanderers, plan collaborative adventures, and turn solitary journeys into shared, unforgettable experiences.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/signup-auth">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-foreground text-background hover:bg-foreground/90 hover:scale-105 transition-all shadow-xl shadow-foreground/20 rounded-2xl">
                    Start Your Voyage
                  </Button>
                </Link>
                <Link to="/explore">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-lg border-2 hover:bg-muted hover:scale-105 transition-all rounded-2xl backdrop-blur-sm bg-background/50">
                    Explore Trips
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Visuals */}
            <motion.div 
              style={{ y: y2 }}
              className="relative hidden lg:block h-[600px] w-full"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Central Main Element */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="relative z-20 w-80 h-[450px] bg-gradient-to-b from-black/5 to-black/10 dark:from-white/10 dark:to-white/5 backdrop-blur-2xl rounded-[40px] border border-black/10 dark:border-white/10 shadow-2xl p-6 flex flex-col"
                >
                  <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 mb-6 relative overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1542259009477-d625272157b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Travel" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
                    <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Kyoto, Japan
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2">Autumn in Kyoto</h4>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">Looking for 2-3 people to explore the autumn foliage and ancient temples together.</p>
                  <div className="mt-auto">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className={`w-8 h-8 rounded-full border-2 border-background bg-gradient-to-br from-teal-${i*100} to-emerald-${i*200} flex items-center justify-center text-xs text-white font-bold z-${10-i}`}>
                          U{i}
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-background bg-accent flex items-center justify-center text-xs z-0">
                        +4
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Avatars/Elements */}
                <FloatingElement delay={0} yOffset={25} className="absolute -left-12 top-20 z-30">
                  <div className="bg-white dark:bg-zinc-900 p-3 rounded-2xl shadow-xl border border-border flex items-center gap-3 w-48">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold">Alex joined</p>
                      <p className="text-[10px] text-muted-foreground">Kyoto Trip Group</p>
                    </div>
                  </div>
                </FloatingElement>

                <FloatingElement delay={1.5} yOffset={15} className="absolute -right-8 top-1/3 z-30">
                  <div className="bg-white dark:bg-zinc-900 p-2 rounded-2xl shadow-xl border border-border flex items-center gap-2">
                    <div className="bg-teal-500/10 p-2 rounded-xl text-teal-500">
                      <PlaneTakeoff className="w-6 h-6" />
                    </div>
                  </div>
                </FloatingElement>

                <FloatingElement delay={0.8} yOffset={30} className="absolute -left-4 bottom-1/4 z-10">
                  <div className="w-24 h-24 bg-gradient-to-tr from-rose-400 to-orange-400 rounded-full blur-[40px] opacity-60" />
                </FloatingElement>
                
                <FloatingElement delay={2} yOffset={20} className="absolute right-0 bottom-24 z-30">
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl shadow-xl border border-border w-56 flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">Trip Budget</span>
                      <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full">On track</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-teal-500 w-[65%] rounded-full" />
                    </div>
                  </div>
                </FloatingElement>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section with Marquee effect */}
      <section className="py-10 bg-muted/30 overflow-hidden relative border-transparent">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-16 px-4"
        >
          {Array(3).fill(["10 Solo Travelers", "50+ Countries Explored", "10 Active Trips", "Secure & Verified Communities"]).flat().map((stat, i) => (
            <div key={i} className="flex items-center gap-3 text-2xl font-bold text-foreground/60 shrink-0">
              <Sparkles className="w-6 h-6 text-teal-500/50" />
              {stat}
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Section: The Kinetic Horizon */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 text-foreground">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Designed for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">Modern Nomad</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed">We've built the tools to make solo travel less lonely and more legendary. High-precision matching meets real-time connection.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative p-10 rounded-3xl bg-black/5 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-teal-500/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <span className="material-symbols-outlined text-4xl text-teal-500 mb-8" style={{ fontVariationSettings: "'FILL' 1" }}>chat_bubble</span>
              <h3 className="text-2xl font-bold mb-4">Real-Time Adventure Messaging</h3>
              <p className="text-muted-foreground leading-relaxed">Drop pins, share live locations, and coordinate meetups instantly with end-to-end encrypted messaging.</p>
            </div>
            {/* Feature 2 */}
            <div className="group relative p-10 rounded-3xl bg-black/5 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-500/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <span className="material-symbols-outlined text-4xl text-emerald-500 mb-8" style={{ fontVariationSettings: "'FILL' 1" }}>diversity_3</span>
              <h3 className="text-2xl font-bold mb-4">The Friend System</h3>
              <p className="text-muted-foreground leading-relaxed">Solo doesn't mean alone. Our AI-driven friend system matches you with explorers who share your pace and passions.</p>
            </div>
            {/* Feature 3 */}
            <div className="group relative p-10 rounded-3xl bg-black/5 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-teal-500/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <span className="material-symbols-outlined text-4xl text-teal-500 mb-8" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
              <h3 className="text-2xl font-bold mb-4">Discover Shared Journeys</h3>
              <p className="text-muted-foreground leading-relaxed">Browse curated itineraries from the community. Join an existing voyage or lead your own tribe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Showcase: Bento Grid */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex flex-col gap-6">
            {/* Top Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Large Image Card */}
              <div className="lg:col-span-8 rounded-[2rem] overflow-hidden relative group border border-black/10 dark:border-white/10 min-h-[400px] lg:min-h-[500px] flex">
                <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Group of diverse young people sitting around a campfire on a beach at night, laughing and enjoying a shared travel experience" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqC_mzFbEmbIxfxGg3fhiU2eajUo5LlTrOdc5nFL96DLJhiDFkE_5U1ltz6VSQi8SqIUp54Furi3Pb0e3lFmxR-YefF0rHQbrL4ZhpelERlKClJfYkew1LZP983F2s4t2SRfxT4bsuAgLxTyPySa0s93vED0-5c_wYB8VWbiB8EtYnxOSMOJpyrnVY2SvYD13Ct-S1Nr739iRpZRfiDKz9V94Abk068Pi9v8ZWZsrWlsfDYHOmNZg1f1iypD_Vth1O2YRA9gzQFzCM"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 lg:p-12">
                  <div className="space-y-4">
                    <span className="px-4 py-1 bg-teal-500/20 backdrop-blur-md text-teal-300 rounded-full text-xs font-bold uppercase tracking-widest border border-teal-500/30">Global Community</span>
                    <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">Vibrant Human Connections</h3>
                    <p className="text-lg text-teal-50 max-w-xl">Beyond the sights, it's the people you meet. SoulVoyage prioritizes safety and authenticity in every connection.</p>
                  </div>
                </div>
              </div>
              {/* Vertical Cards Column */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="flex-1 rounded-[2rem] bg-background p-8 flex flex-col justify-between border border-black/10 dark:border-white/10 shadow-xl dark:shadow-none min-h-[250px]">
                  <div className="p-4 bg-emerald-500/10 rounded-2xl w-fit">
                    <span className="material-symbols-outlined text-emerald-500">verified_user</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2 text-foreground">Verified Safely</h4>
                    <p className="text-muted-foreground">Every voyager is multi-step verified for peace of mind while exploring the unknown.</p>
                  </div>
                </div>
                <div className="flex-1 rounded-[2rem] overflow-hidden relative group border border-black/10 dark:border-white/10 min-h-[250px]">
                  <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Close up of a traveler's hands holding a vintage compass over a map with warm natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkOUqsJBR03Ki1EpYhE4-lCxnrygM33ixLrcfXLgTsnusv8uMkjUZfJupfEfApPN7p-boD5lfrF8hoPjMYeJl6x93uYf1GMkCJo9qfkY-PgFzI01fEUwGNLeBbKRfzhpRCjxAKtXF_EQQ5ZLyyaqlamwpPne5vYTRq9y9qcfnLIK83JA-6EBbE7mEVQrHcZ0rBmwMiJKdBsS30eLyjSsSOAPzsTTYAMHDv7N4TGRfUJJnGPu-5L3UT3wIFCQ3tPy3G44oCQc7-AKdd"/>
                  <div className="absolute inset-0 bg-teal-500/10 mix-blend-overlay"></div>
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <button className="w-16 h-16 rounded-full border border-white/20 shadow-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform bg-black/40 backdrop-blur-md">
                      <span className="material-symbols-outlined">play_arrow</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[200px]">
              <div className="lg:col-span-4 rounded-[2rem] bg-teal-500 p-8 text-teal-950 shadow-xl relative overflow-hidden group border border-teal-400">
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <h4 className="text-4xl font-black mb-4 relative z-10">120+</h4>
                <p className="font-bold text-lg mb-8 leading-tight relative z-10">Countries currently being explored by our community.</p>
                <div className="flex -space-x-2 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-teal-950/20 flex items-center justify-center text-[10px] border border-teal-950/40 font-bold backdrop-blur-sm">FR</div>
                  <div className="w-8 h-8 rounded-full bg-teal-950/20 flex items-center justify-center text-[10px] border border-teal-950/40 font-bold backdrop-blur-sm">JP</div>
                  <div className="w-8 h-8 rounded-full bg-teal-950/20 flex items-center justify-center text-[10px] border border-teal-950/40 font-bold backdrop-blur-sm">IS</div>
                  <div className="w-8 h-8 rounded-full bg-teal-950/20 flex items-center justify-center text-[10px] border border-teal-950/40 font-bold backdrop-blur-sm">NZ</div>
                </div>
              </div>
              <div className="lg:col-span-8 rounded-[2rem] bg-black/5 dark:bg-white/5 backdrop-blur-xl p-8 flex items-center justify-between border border-black/10 dark:border-white/10 text-foreground shadow-xl relative overflow-hidden group">
                 <div className="absolute -left-20 top-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors duration-700"></div>
                <div className="max-w-md relative z-10">
                  <h4 className="text-2xl font-bold mb-3">The Kinetic Wallet</h4>
                  <p className="text-muted-foreground leading-relaxed">Seamlessly split expenses with your travel tribe. No more awkward math at the dinner table.</p>
                </div>
                <div className="hidden md:block relative z-10 group-hover:scale-110 transition-transform duration-500">
                  <span className="material-symbols-outlined text-7xl text-foreground/10">account_balance_wallet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background w-full pt-20 pb-10 border-t border-border font-['Plus_Jakarta_Sans'] relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-8 max-w-screen-2xl mx-auto">
          <div className="md:col-span-1">
            <div className="text-xl font-black text-foreground mb-4">SoulVoyage</div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Navigate the Kinetic Horizon. Redefining what it means to explore the world together.
            </p>
            <div className="flex gap-4">
              <a className="text-muted-foreground hover:text-teal-500 transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
              <a className="text-muted-foreground hover:text-teal-500 transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
              <a className="text-muted-foreground hover:text-teal-500 transition-colors" href="#"><span className="material-symbols-outlined">camera</span></a>
            </div>
          </div>
          <div className="md:col-span-1 lg:ml-auto">
            <h4 className="text-foreground font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><a className="text-muted-foreground hover:text-teal-500 transition-colors duration-200" href="#">Features</a></li>
              <li><a className="text-muted-foreground hover:text-teal-500 transition-colors duration-200" href="#">Community</a></li>
              <li><a className="text-muted-foreground hover:text-teal-500 transition-colors duration-200" href="#">About</a></li>
            </ul>
          </div>
          <div className="md:col-span-1 lg:ml-auto">
            <h4 className="text-foreground font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a className="text-muted-foreground hover:text-teal-500 transition-colors duration-200" href="#">Privacy Policy</a></li>
              <li><a className="text-muted-foreground hover:text-teal-500 transition-colors duration-200" href="#">Terms of Service</a></li>
              <li><a className="text-muted-foreground hover:text-teal-500 transition-colors duration-200" href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-screen-2xl mx-auto px-8 mt-20 pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm leading-relaxed">
              © {(new Date().getFullYear())} SoulVoyage. Navigate the Kinetic Horizon.
          </p>
          <div className="text-[10px] text-muted-foreground/50 tracking-widest uppercase font-bold">Built for the brave</div>
        </div>
      </footer>

      {/* FAB */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-teal-500 hover:bg-teal-400 text-teal-950 rounded-full shadow-[0_0_20px_rgba(20,184,166,0.5)] flex items-center justify-center group z-40 transition-all hover:scale-105">
        <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">map</span>
      </button>

    </div>
  );
};

export default LandingPage;
