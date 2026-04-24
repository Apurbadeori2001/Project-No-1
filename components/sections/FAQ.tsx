"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Where do you source your coffee beans?",
    answer: "We source our beans globally from high-altitude, shade-grown farms deeply committed to ethical and sustainable practices. Relationships with farmers are our highest priority."
  },
  {
    question: "What is your roasting philosophy?",
    answer: "We prefer lighter to medium roasts to highlight the inherent terroir and unique tasting notes of each origin. We never hide the bean behind heavy smoke."
  },
  {
    question: "How long until I receive my order?",
    answer: "We roast to order. Expect your beans to be roasted within 24 hours of your order and shipped immediately for maximum freshness."
  },
  {
    question: "Do you offer wholesale partnerships?",
    answer: "Yes, we proudly partner with cafes, restaurants, and offices that share our commitment to exceptional coffee. Please use our contact form to inquire."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[var(--color-saki-dark)] text-[var(--color-saki-cream)] py-32 px-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-20">
          <span className="text-[var(--color-saki-accent)] font-mono text-sm tracking-widest uppercase mb-4 block">Clarity</span>
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter">Questions? Answers.</h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/10">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className="text-xl md:text-3xl font-light tracking-tight group-hover:text-[var(--color-saki-accent)] transition-colors">
                  {faq.question}
                </span>
                <span className="ml-4 flex-shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:border-[var(--color-saki-accent)] group-hover:text-[var(--color-saki-accent)] transition-colors">
                  {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-white/60 text-lg font-light leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section className="bg-[var(--color-saki-accent)] py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-[var(--color-saki-cream)]">
          Still have questions?
        </h2>
        <button className="bg-[var(--color-saki-cream)] text-[var(--color-saki-dark)] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors">
          Contact Our Team
        </button>
      </div>
    </section>
  );
}
