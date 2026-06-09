"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Hero() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Floating Hearts Decoration */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {mounted && [...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.4, 0],
              scale: [0.5, 1.2, 0.5],
              y: [0, -100, -200],
              x: Math.sin(i) * 50
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut"
            }}
            className="absolute text-gold/20"
            style={{
              left: `${15 + Math.random() * 70}%`,
              bottom: "20%"
            }}
          >
            <Heart size={24 + Math.random() * 40} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Background Ambient Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-silver/5 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm"
        >
          June 9, 2026
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-serif mb-6 text-gradient"
        >
          Happy Birthday, <span className="text-gold">Nina</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted leading-relaxed mb-10"
        >
          Introducing the most beautiful combination of creativity, intelligence, 
          kindness, and resilience I&apos;ve ever known.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <button 
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="glass px-8 py-4 rounded-full text-foreground hover:bg-white/10 transition-all duration-300 group"
          >
            Begin the Journey
            <span className="inline-block ml-2 group-hover:translate-y-1 transition-transform duration-300">↓</span>
          </button>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted/30 text-xs tracking-widest uppercase"
      >
        Scroll to discover
      </motion.div>
    </section>
  );
}
