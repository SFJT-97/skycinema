"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Hero() {
  const scrollToCartelera = () => {
    document.getElementById("cartelera")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute top-24 right-1/4 text-amber-400/20 pointer-events-none" aria-hidden>
        <Star className="w-5 h-5 fill-current" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h1
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-slate-50 mb-4 tracking-wide max-w-[95vw] mx-auto"
          style={{ fontFamily: "var(--font-monoton), sans-serif" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Sky Cinema
        </motion.h1>
        <motion.p
          className="text-2xl sm:text-3xl md:text-4xl text-amber-400/95 mb-6 max-w-3xl mx-auto"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Noches de magia y cine bajo el cielo de San Juan.
        </motion.p>
        <motion.p
          className="text-base sm:text-lg text-slate-300 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Traé tu manta, nosotros ponemos los pochoclos. Disfrutá de los mejores
          clásicos en familia y al aire libre.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={scrollToCartelera}
            className="px-8 py-4 rounded-full bg-amber-400 text-[#020617] font-semibold text-lg hover:bg-amber-300 transition-colors shadow-lg shadow-amber-400/20"
          >
            Mirá la cartelera
          </button>
        </motion.div>
      </div>
    </section>
  );
}
