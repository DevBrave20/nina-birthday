"use client";

import { motion } from "framer-motion";

const notes = [
  {
    name: "My Heart",
    role: "Your Biggest Fan",
    content: "Nina, you are the most beautiful design life has ever created. Every day with you is a new release of joy, and I'm forever grateful for the spark you've brought into my soul.",
    image: "/api/placeholder/100/100",
  },
  {
    name: "Our Future",
    role: "The Next Chapter",
    content: "I look at you and I see everything I've ever wanted. Thank you for choosing to build a life with me. I can't wait for every milestone we haven't even dreamed of yet.",
    image: "/api/placeholder/100/100",
  },
  {
    name: "The Man I've Become",
    role: "Better Because of You",
    content: "You inspire me to be kinder, stronger, and more creative. You haven't just shaped my world; you've shaped the very core of who I am. I love you, Nina.",
    image: "/api/placeholder/100/100",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto text-center mb-20">
        <h2 className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Echoes of Love</h2>
        <h3 className="text-4xl md:text-5xl font-serif">Voices from My Heart</h3>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {notes.map((t, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="p-8 glass rounded-3xl relative"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-gold to-silver/50 border border-white/10 flex items-center justify-center text-xs italic font-serif">Love</div>
              <div className="text-left">
                <p className="font-serif italic text-white/90">{t.name}</p>
                <p className="text-[10px] font-mono text-muted uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
            <p className="text-muted leading-relaxed italic text-sm">
              &quot;{t.content}&quot;
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
