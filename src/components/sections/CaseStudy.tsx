"use client";

import { motion } from "framer-motion";

const blocks = [
  {
    label: "Problem Statement",
    title: "Designing for Infinite Growth",
    content: "How might we build a relationship that inspires growth, happiness, trust, and lasting memories? We identified a need for a partnership that balances individual ambition with shared vision.",
  },
  {
    label: "Research & Discovery",
    title: "Learning the User",
    content: "Initial discovery focused on understanding her unique design patterns, her empathy-driven logic, and her resilient architecture. Key insights revealed a high capacity for kindness and a passion for excellence.",
  },
  {
    label: "Iteration",
    title: "Refining the Connection",
    content: "Continuous feedback loops and shared experiences allowed us to refactor our communication, optimize our shared goals, and ship countless memories in record time.",
  },
  {
    label: "Outcomes",
    title: "A Premium Partnership",
    content: "The current version of our relationship achieves 99.9% uptime in happiness, with high-fidelity trust and a roadmap that only gets more exciting with every release.",
  },
];

export default function CaseStudy() {
  return (
    <section className="py-24 px-4 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase text-sm mb-4"
          >
            Design Case Study
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-serif max-w-2xl"
          >
            Refactoring Romance: A UX Perspective
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {blocks.map((block, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-gold" />
                <span className="text-gold font-mono text-xs uppercase tracking-tighter">{block.label}</span>
              </div>
              <h4 className="text-2xl font-serif italic text-white/90">{block.title}</h4>
              <p className="text-muted leading-relaxed text-sm md:text-base">
                {block.content}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 p-8 border border-white/5 bg-white/[0.01] rounded-3xl"
        >
          <h5 className="text-xs font-mono uppercase tracking-[0.3em] text-white/30 mb-6 underline decoration-gold/50 underline-offset-8">Conclusion</h5>
          <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed">
            &quot;The most successful design is one that makes the user feel seen, supported, and loved. In this project, the results have far exceeded the initial requirements.&quot;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
