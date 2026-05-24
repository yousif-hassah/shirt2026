import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getImage } from "@/lib/images";

const HeroSection = () => {
  return (
    <section className="relative w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden min-h-[80vh] md:min-h-[88vh]">
      {/* Left - Blue */}
      <div className="relative bg-primary flex items-center justify-center p-6 sm:p-10 min-h-[55vh] md:min-h-0 overflow-hidden">
        <motion.img
          src={getImage("hero-blue")}
          alt="Logo Sweatshirt"
          loading="eager"
          className="w-full max-w-[260px] sm:max-w-sm md:max-w-md object-contain relative z-10 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-surface-dark/95 backdrop-blur text-surface-dark-foreground rounded-xl px-3 py-2 flex gap-2 items-center z-20 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase">Classics</span>
          <span className="text-[10px] sm:text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded">$60</span>
          <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">Logo sweatshirt</p>
        </motion.div>
      </div>

      {/* Right - Black */}
      <div className="relative bg-surface-dark flex items-center justify-center p-6 sm:p-10 min-h-[55vh] md:min-h-0 overflow-hidden">
        <motion.img
          src={getImage("hero-black")}
          alt="Container Baggu Tote"
          loading="eager"
          className="w-full max-w-[260px] sm:max-w-sm md:max-w-md object-contain relative z-10 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-surface-dark/95 backdrop-blur text-surface-dark-foreground border border-border/40 rounded-xl px-3 py-2 flex gap-2 items-center z-20 shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase">Classics</span>
          <span className="text-[10px] sm:text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded">$55</span>
          <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">Container Baggu tote</p>
        </motion.div>
      </div>

      {/* Massive overlay text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 px-4"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="text-[22vw] md:text-[14vw] font-black uppercase tracking-tighter leading-none text-background mix-blend-difference select-none text-center">
          CLASSICS
        </h1>
      </motion.div>

      {/* CTA */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Link
          to="/products"
          className="group inline-flex items-center gap-2 bg-background text-foreground px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest shadow-lg hover:bg-foreground hover:text-background transition-colors"
        >
          Shop the Collection
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
};

export default HeroSection;
