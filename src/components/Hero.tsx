import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-travelers.jpg";
import heroDarkImage from "@/assets/hero-dark-stargazing.jpg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

const Hero = () => {
  const { theme } = useTheme();

  const currentImage = theme === "dark" ? heroDarkImage : heroImage;

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <img
          src={currentImage}
          alt="Travelers on adventure"
          className="w-full h-full object-cover transition-opacity duration-500"
          style={theme === "dark" ? { filter: "brightness(0.7)" } : {}}
        />
        <div className={theme === "dark" ? "absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-from))]/70 to-[hsl(var(--hero-to))]/60 dark:from-[hsl(var(--hero-from))]/70 dark:to-[hsl(var(--hero-to))]/60" : "absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-from))]/80 to-[hsl(var(--hero-to))]/70"}></div>
      </motion.div>

      {/* Content */}
      <motion.div
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-white mb-6"
          variants={itemVariants}
        >
          Travel Solo. Never Feel Alone.
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto mb-8"
          variants={itemVariants}
        >
          soulVoyage is the ultimate platform for solo travelers to connect, plan, and embark on unforgettable adventures together. Find your travel tribe today.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link to="/login-auth">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Start Voyaging
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.5,
        }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
