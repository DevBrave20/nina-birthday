"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Conversations Shared", value: "10,000+", suffix: "words of wisdom" },
  { label: "Laughs Together", value: "∞", suffix: "uncontrollable giggles" },
  { label: "Memories Created", value: "365", suffix: "days of magic" },
  { label: "Goals Achieved", value: "12", suffix: "major milestones" },
  { label: "Support Given", value: "24/7", suffix: "total reliability" },
  { label: "Still looking forwards to more", value: "52", suffix: "adventures to come" },
];

export default function Wrapped() {
  return (
    <section className="py-24 px-4 bg-linear-to-b from-black to-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 rounded-full border border-gold/20 bg-gold/5 text-gold text-[10px] tracking-widest uppercase mb-4">
            A Year In Review
          </div>
          <h3 className="text-4xl md:text-5xl font-serif">Nina Wrapped 2026</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-[2rem] flex flex-col items-center justify-center text-center aspect-square md:aspect-auto md:min-h-48"
            >
              <h4 className="text-3xl md:text-5xl font-serif text-gold mb-2">{stat.value}</h4>
              <p className="text-xs md:text-sm font-mono uppercase tracking-tighter text-white/50 mb-1">{stat.label}</p>
              <p className="text-[10px] italic text-muted">{stat.suffix}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 text-center"
        >
          <p className="text-muted font-serif italic">And we&apos;re just getting started.</p>
        </motion.div>
      </div>
    </section>
  );
}
