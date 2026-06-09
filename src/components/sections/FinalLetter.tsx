"use client";

import { motion } from "framer-motion";

export default function FinalLetter() {
  return (
    <section className="py-32 px-4 bg-linear-to-t from-gold/5 top-transparent">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[3rem] relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full" />

          <div className="relative z-10 space-y-8 font-serif leading-relaxed text-lg md:text-xl text-white/90 italic">
            <p>Dearest Nina,</p>
            
            <p>
              As I sit here building this for you, I&apos;m overwhelmed by the 
              simple fact that you exist. You are the most beautiful design 
              I have ever seen, and the most complex, wonderful soul 
              I have ever had the privilege to know.
            </p>

            <p>
              Your creativity inspires me to be better, your strength gives me 
              courage, and your love is the anchor that keeps me grounded. 
              Every day with you is my favorite version of existence.
            </p>

            <p>
              This website is just a small token of a love that code could never 
              properly compile. You are my greatest inspiration, my partner 
              in everything, and the woman I want to spend every 
              June 9th with, forever.
            </p>

            <p>
              I love you, Nina Igbani. More than yesterday, and even more tomorrow.
            </p>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-gold font-mono text-sm uppercase tracking-widest not-italic">Forever Yours,</p>
              <p className="text-3xl mt-4 not-italic font-serif text-gold">Me</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 text-center text-muted/30 text-[10px] tracking-widest uppercase"
        >
          Handcrafted with love for Nina &copy; 2026
        </motion.div>
      </div>
    </section>
  );
}
