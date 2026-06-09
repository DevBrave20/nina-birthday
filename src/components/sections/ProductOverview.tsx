"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Lightbulb, Heart, Zap } from "lucide-react";

const features = [
  {
    title: "Exceptional Product Designer",
    description: "An eye for detail that rivals the best in the industry. Creating experiences that are as functional as they are beautiful.",
    icon: Palette,
  },
  {
    title: "Frontend Developer",
    description: "Turning pixels into performant, accessible, and delightful digital products with unparalleled precision.",
    icon: Code2,
  },
  {
    title: "Visionary Problem Solver",
    description: "Approaching every challenge with a unique perspective and a determination to find the most elegant solution.",
    icon: Lightbulb,
  },
  {
    title: "Kind Heart",
    description: "The core engine of everything she does. A capacity for empathy that makes everyone around her better.",
    icon: Heart,
  },
  {
    title: "Resilient Spirit",
    description: "Built to overcome, adapted to thrive, and always evolving into a better version of herself.",
    icon: Zap,
  },
];

export default function ProductOverview() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-gold font-medium tracking-widest uppercase text-sm mb-4"
        >
          Product Specifications
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl font-serif"
        >
          Core Architecture
        </motion.h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl hover:border-gold/30 transition-colors group"
          >
            <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <feature.icon className="w-6 h-6 text-gold" />
            </div>
            <h4 className="text-xl font-serif mb-3 italic">{feature.title}</h4>
            <p className="text-muted leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
