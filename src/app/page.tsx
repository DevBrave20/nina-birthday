"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/sections/Hero";
import ProductOverview from "@/components/sections/ProductOverview";
import Story from "@/components/sections/Story";
import CaseStudy from "@/components/sections/CaseStudy";
import AppreciationGrid from "@/components/sections/Appreciation";
import Wrapped from "@/components/sections/Wrapped";
import Testimonials from "@/components/sections/Testimonials";
import Roadmap from "@/components/sections/Roadmap";
import FinalLetter from "@/components/sections/FinalLetter";

export default function Home() {
  const [typed, setTyped] = useState("");
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newTyped = (typed + e.key).slice(-4).toLowerCase();
      setTyped(newTyped);
      if (newTyped === "love") {
        setShowSecret(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [typed]);

  return (
    <main className="relative min-h-screen">
      <Hero />
      <ProductOverview />
      <Story />
      <CaseStudy />
      <AppreciationGrid />
      <Wrapped />
      <Testimonials />
      <Roadmap />
      <FinalLetter />

      {/* Secret Page Modal */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-2xl w-full glass p-12 rounded-[3rem] text-center space-y-8"
            >
              <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
                <span className="text-4xl text-gold">♥</span>
              </div>
              <h2 className="text-4xl font-serif italic">The Secret Level</h2>
              <p className="text-muted leading-relaxed">
                You found the easter egg! As a frontend developer, I knew you couldn&apos;t 
                resist the curiosity. This is just a small space to say: you are the 
                most incredible person I know. Your talent, your heart, and your 
                presence make every day better.
              </p>
              <div className="pt-8">
                <button
                  onClick={() => setShowSecret(false)}
                  className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                >
                  Return to Journey
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

