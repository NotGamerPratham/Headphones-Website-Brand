"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/data/faq";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-violet-500/2 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Questions?
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Frequently Asked
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Everything you need to know about the Sonic Elite series.
              </p>
            </div>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqData.map((faq) => (
              <AnimatedSection key={faq.id}>
                <div className="rounded-2xl border border-white/5 bg-white/2 overflow-hidden">
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-white/2"
                  >
                    <span className="text-sm font-medium text-white/80 pr-4">{faq.question}</span>
                    <span className="shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center">
                      {openId === faq.id ? (
                        <Minus className="w-3 h-3 text-white/40" />
                      ) : (
                        <Plus className="w-3 h-3 text-white/40" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence>
                    {openId === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5">
                          <p className="text-sm text-white/40 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
