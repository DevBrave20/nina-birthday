"use client";

import { motion } from "framer-motion";

const qualities = [
  { title: "Creativity", message: "You don't just design apps, you design a life that's full of color and wonder. Every pixel of my world is brighter because of you." },
  { title: "Ambition", message: "Watching you chase your dreams makes me fall in love with you all over again. Your drive to be your best self is breathtaking." },
  { title: "Empathy", message: "You have this magical way of knowing exactly how I feel before I even say it. Your heart is the softest place I know." },
  { title: "Discipline", message: "The way you commit to what you love is a constant source of inspiration. You are the strongest person I've ever met." },
  { title: "Intelligence", message: "I love the way your mind works, Nina. You challenge me, you grow me, and you make every conversation an adventure." },
  { title: "Presence", message: "Just being in the same room as you feels like home. You are my peace, my joy, and my favorite place to be." },
];

export default function AppreciationGrid() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase text-sm mb-4"
          >
            My Gratitude
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-serif"
          >
            Six Reasons I Adore You
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((quality, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-help"
            >
              <div className="glass p-10 h-64 rounded-3xl flex flex-col items-center justify-center text-center transition-all duration-500 group-hover:bg-white/10 relative overflow-hidden">
                {/* Reveal message on hover */}
                <div className="z-10 group-hover:opacity-0 transition-opacity duration-300">
                  <h4 className="text-2xl font-serif italic text-gold">{quality.title}</h4>
                  <p className="text-xs font-mono uppercase tracking-widest mt-4 text-muted">Hover to reveal</p>
                </div>
                
                <div className="absolute inset-0 p-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-gold/5 to-transparent">
                  <p className="text-sm md:text-base leading-relaxed italic">
                    &quot;{quality.message}&quot;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
