import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getImage } from "@/lib/images";

const PromoBanner = () => {
  return (
    <section className="relative w-full overflow-hidden px-4 sm:px-6 py-8 sm:py-12">
      <div className="container mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-primary min-h-[40vh] sm:min-h-[50vh] md:min-h-[60vh] flex items-center">
          <img
            src={getImage("promo-banner")}
            alt="Build in Style"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-surface-dark/20" />

          <div className="relative z-10 w-full px-6 sm:px-10 md:px-16 py-10">
            <motion.p
              className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-primary-foreground/80 mb-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              New Drop
            </motion.p>
            <motion.h2
              className="text-[14vw] sm:text-[10vw] md:text-[8vw] font-black uppercase leading-[0.85] tracking-tighter text-primary-foreground"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              BUILD
              <br />
              IN STYLE
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-6 sm:mt-8"
            >
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 bg-background text-foreground px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest shadow-lg hover:bg-foreground hover:text-background transition-colors"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
