"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    date: "First Meeting",
    title: "The Initial Encounter",
    description: "That moment when the world briefly stopped, and a new story began. I didn't know it then, but my life was about to change forever. ❤️",
    image: "/images/WhatsApp Image 2026-06-09 at 01.03.47.jpeg",
  },
  {
    date: "First Conversation",
    title: "Infinite Connection",
    description: "Hours vanished as we talked about design, code, and everything in between. The intellectual spark was undeniable. ✨💖",
    image: "/images/WhatsApp Image 2026-06-09 at 01.15.07 (1).jpeg",
  },
  {
    date: "First Date",
    title: "The Click",
    description: "Sitting down on my seat starring at nothing and then you walked in. I knew right then that I had to have you. 😍💍",
    image: "/images/WhatsApp Image 2026-06-09 at 01.15.07.jpeg",
  },
  {
    date: "Growth",
    title: "Building Together",
    description: "Through challenges and triumphs, we've built a foundation of trust, laughter, and mutual inspiration. 🥂💞",
    image: "/images/story-4.png",
  },
];

export default function Story() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="py-24 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase text-sm mb-4"
          >
            The Journey
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-serif"
          >
            A Cinematic History
          </motion.h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center gap-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1 w-full">
                  <div className={`p-8 glass rounded-2xl ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}>
                    <span className="text-gold font-mono text-sm mb-2 block">{milestone.date}</span>
                    <h4 className="text-2xl font-serif mb-4 italic">{milestone.title}</h4>
                    <p className="text-muted leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-center">
                   <div className="w-4 h-4 bg-gold rounded-full z-10 hidden md:block" />
                   <div className="absolute w-8 h-8 bg-gold/20 rounded-full blur-md hidden md:block" />
                </div>

                <div className="flex-1 w-full">
                  {/* Image */}
                  <div className="aspect-video bg-white/5 rounded-2xl overflow-hidden border border-white/10 group">
                    <img 
                      src={milestone.image} 
                      alt={milestone.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
