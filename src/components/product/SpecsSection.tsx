"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Info } from "lucide-react";
import { defaultProduct } from "@/data/products";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

const specCategories = [
  {
    label: "Audio",
    specs: [
      { label: "Driver Size", value: defaultProduct.specs.driverSize },
      { label: "Frequency Response", value: defaultProduct.specs.frequencyResponse },
      { label: "Impedance", value: defaultProduct.specs.impedance },
      { label: "Sensitivity", value: defaultProduct.specs.sensitivity },
    ],
  },
  {
    label: "Battery",
    specs: [
      { label: "Battery Life", value: defaultProduct.specs.batteryLife },
      { label: "Charging Time", value: defaultProduct.specs.chargingTime },
    ],
  },
  {
    label: "Connectivity",
    specs: [
      { label: "Connectivity", value: defaultProduct.specs.connectivity },
      { label: "Supported Codecs", value: defaultProduct.specs.codec },
    ],
  },
  {
    label: "Physical",
    specs: [
      { label: "Weight", value: defaultProduct.specs.weight },
      { label: "Noise Cancellation", value: defaultProduct.specs.noiseCancellation },
      { label: "Water Resistance", value: defaultProduct.specs.waterResistance },
    ],
  },
];

export function SpecsSection() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>("Audio");

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-violet-500/2 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Technical Specifications
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Engineered to Perfection
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Every specification tells a story of precision engineering and uncompromising quality.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Key specs highlight */}
            <AnimatedSection delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "40mm", label: "Beryllium Drivers", color: "from-amber-500/20 to-amber-500/5" },
                  { value: "60hrs", label: "Battery Life", color: "from-blue-500/20 to-blue-500/5" },
                  { value: "45dB", label: "Noise Cancellation", color: "from-purple-500/20 to-purple-500/5" },
                  { value: "250g", label: "Ultra Lightweight", color: "from-green-500/20 to-green-500/5" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={cn(
                      "rounded-2xl p-6 border border-white/5 bg-linear-to-br",
                      stat.color
                    )}
                  >
                    <p className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-xs text-white/40">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Expandable specs */}
            <AnimatedSection delay={0.2}>
              <div className="space-y-3">
                {specCategories.map((cat) => (
                  <div
                    key={cat.label}
                    className="rounded-2xl border border-white/5 overflow-hidden bg-white/2"
                  >
                    <button
                      onClick={() => setExpandedCategory(expandedCategory === cat.label ? null : cat.label)}
                      className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-white/2"
                    >
                      <span className="text-sm font-medium text-white">{cat.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 text-white/30 transition-transform duration-300",
                          expandedCategory === cat.label && "rotate-180"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {expandedCategory === cat.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-5 pb-5 space-y-3">
                            {cat.specs.map((spec) => (
                              <div
                                key={spec.label}
                                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                              >
                                <span className="text-xs text-white/40">{spec.label}</span>
                                <span className="text-xs text-white/80 font-medium">{spec.value}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
