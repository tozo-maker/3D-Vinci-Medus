import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export default function FaqAccordion() {
  const faqs = [
    { q: "What is your return policy?", a: "We accept returns within 14 days of delivery for standard items in original condition. Custom bespoke pieces cannot be returned." },
    { q: "How do you source your bio-polymers?", a: "We work directly with European suppliers to source PLA and other corn-starch based polymers that are industrially compostable and rely on 0% fossil fuels." },
    { q: "Are the vases water-tight?", a: "Yes, all our vases undergo a proprietary sealing process ensuring they can hold water safely without degrading the biopolymer." },
    { q: "Do you offer international shipping?", a: "Currently, we focus on local Tbilisi delivery and European shipping. We are expanding to North America later this year." },
  ];

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-32 bg-brand-surface px-4 md:px-12 md:mx-6 rounded-[2rem] lg:rounded-[3rem] mb-24 ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] relative overflow-hidden group">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-brand-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-6 text-center flex items-center justify-center gap-3">
          <span className="w-8 h-px bg-brand-border"></span>
          07 — Client Services
          <span className="w-8 h-px bg-brand-border"></span>
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-brand-text mb-16 text-center uppercase">Frequently Asked</h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-brand-border/50 pb-6">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                className="w-full flex justify-between items-center py-4 text-left group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/50 rounded-lg px-2 -mx-2"
              >
                <span className={`text-xl md:text-2xl font-bold tracking-tight transition-colors ${open === i ? 'text-brand-text' : 'text-brand-muted group-hover/btn:text-brand-text'}`}>{faq.q}</span>
                {open === i ? (
                  <div className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center shrink-0">
                    <Minus className="text-brand-text w-5 h-5" aria-hidden="true" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full border border-brand-border bg-transparent group-hover/btn:border-brand-text flex items-center justify-center transition-colors shrink-0">
                    <Plus className="text-brand-muted group-hover/btn:text-brand-text w-5 h-5" aria-hidden="true" />
                  </div>
                )}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    id={`faq-answer-${i}`}
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden px-2"
                  >
                    <p className="text-brand-muted leading-relaxed pb-4 max-w-2xl text-lg font-medium">{faq.a}</p>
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
