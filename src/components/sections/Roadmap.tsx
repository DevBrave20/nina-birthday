"use client";

import { motion } from "framer-motion";

const quarters = [
  {
    q: "Q3 2026",
    title: "Adventure & Exploration",
    items: ["Exploring new cities and sunsets together", "Deepening our shared language of love", "Building a gallery of spontaneous moments"],
  },
  {
    q: "Q4 2026",
    title: "Connection & Growth",
    items: ["Supporting each other through every challenge", "Celebrating our wins as a unified team", "Nurturing the peace we find in each other"],
  },
  {
    q: "2027 & Beyond",
    title: "Forever Under Construction",
    items: ["Designing a life that feels like home", "Infinite expansion of our shared dreams", "A lifetime of love, laughter, and high-fives"],
  },
];

export default function Roadmap() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Our Shared Journey</h2>
          <h3 className="text-4xl md:text-5xl font-serif">Building Our Forever</h3>
        </div>

        <div className="space-y-8">
          {quarters.map((quarter, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-start hover:border-gold/20 transition-all duration-300"
            >
              <div className="md:w-32 flex-shrink-0">
                <span className="text-gold font-mono text-lg">{quarter.q}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-serif italic mb-4">{quarter.title}</h4>
                <ul className="space-y-3">
                  {quarter.items.map((item, i) => (
                    <li key={i} className="text-muted flex items-start gap-3 text-sm">
                      <span className="text-gold mt-1">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
