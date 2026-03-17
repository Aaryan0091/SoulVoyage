import React, { useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from 'next-themes';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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

const FeatureCard = ({ icon: Icon, title, description, index }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-black/5 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="bg-gradient-to-br from-teal-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-teal-500/30">
        <Icon className="text-white w-8 h-8" />
      </div>
      <h3 className="text-2xl font-bold mb-4 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
};

const LandingPage = () => {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const stars = useMemo(() => {
    return [...Array(60)].map(() => ({
      width: Math.random() * 2 + 1,
      height: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 3 + 2,
    }));
  }, []);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-teal-500/30 selection:text-teal-900 dark:selection:text-teal-100" ref={containerRef}>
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

      {/* Features Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Everything you need for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">perfect trip</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground"
            >
              From finding companions to planning daily itineraries seamlessly.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              index={0}
              icon={Users}
              title="Vibrant Communities"
              description="Join servers based on your destination or interests. Chat, share ideas, and find travel buddies."
            />
            <FeatureCard 
              index={1}
              icon={Compass}
              title="Smart Itineraries"
              description="Collaboratively build detailed trip plans. Track flights, hotels, and daily activities in one place."
            />
            <FeatureCard 
              index={2}
              icon={Globe}
              title="Global Network"
              description="Connect with locals or other travelers going to the same place at the same time."
            />
            <FeatureCard 
              index={3}
              icon={ShieldCheck}
              title="Verified Profiles"
              description="Travel with peace of mind. Our community features moderation and verification systems."
            />
            <FeatureCard 
              index={4}
              icon={MessageCircle}
              title="Real-time Chat"
              description="Rich messaging with photo sharing, polls, and reactions to keep the group engaged."
            />
            <FeatureCard 
              index={5}
              icon={MapPin}
              title="Discover Places"
              description="Explore trending trips, popular destinations, and hidden gems recommended by the community."
            />
          </div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/5 to-emerald-600/10" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-500/20 blur-[120px] rounded-[100%] pointer-events-none mix-blend-screen" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="group relative rounded-[3rem] p-[1px] overflow-hidden"
          >
            {/* Spinning Gradient Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-400 opacity-50 group-hover:opacity-100 blur-md transition-opacity duration-500" />
            <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg_at_50%_50%,#2dd4bf_0%,#10b981_50%,#2dd4bf_100%)] animate-[spin_4s_linear_infinite] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Inner Content Box */}
            <div className="relative h-full w-full bg-gradient-to-br from-teal-900 via-emerald-950 to-black rounded-[3rem] p-12 lg:p-24 text-center z-10 overflow-hidden flex flex-col items-center justify-center border border-white/10 dark:border-white/5 shadow-2xl">
              {/* Starry background effect - within CTA */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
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
              <style>{`
                @keyframes twinkle {
                  0%, 100% { opacity: 0.2; transform: scale(0.8); }
                  50% { opacity: 1; transform: scale(1.2); }
                }
              `}</style>
              
              {/* Internal Decorative Elements */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none" />
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-8 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl"
              >
                <Globe className="w-12 h-12 text-teal-400" />
              </motion.div>

              <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight text-white drop-shadow-xl z-10">
                Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-300">explore?</span>
              </h2>
              <p className="text-xl md:text-2xl text-teal-50/80 max-w-2xl mx-auto mb-12 font-medium z-10">
                Join thousands of solo travelers who are already turning their dream trips into reality.
              </p>
              
              <Link to="/signup-auth" className="z-10 relative">
                <Button size="lg" className="relative group/btn h-16 w-64 text-xl bg-white text-teal-950 hover:text-teal-950 font-bold rounded-full overflow-hidden transition-all shadow-[0_0_40px_rgba(20,184,166,0.3)] hover:shadow-[0_0_60px_rgba(20,184,166,0.6)]">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Start Exploring <PlaneTakeoff className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-100 to-emerald-100 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                </Button>
              </Link>
              
              <p className="mt-8 text-teal-200/50 text-sm font-medium tracking-wide uppercase z-10">No credit card required • Cancel anytime</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
