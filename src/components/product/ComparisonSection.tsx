"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { comparisonModels } from "@/data/products";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/badge";
import { formatPrice, cn } from "@/lib/utils";

const compareKeys = ["driverSize", "batteryLife", "noiseCancellation", "weight", "connectivity", "codec"] as const;
const compareLabels: Record<string, string> = {
  driverSize: "Driver",
  batteryLife: "Battery Life",
  noiseCancellation: "Noise Cancellation",
  weight: "Weight",
  connectivity: "Connectivity",
  codec: "Audio Codec",
};

export function ComparisonSection() {
  const [selectedModels, setSelectedModels] = useState<string[]>(["elite-pro", "elite-air"]);

  const toggleModel = (id: string) => {
    setSelectedModels((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const visibleModels = comparisonModels.filter((m) => selectedModels.includes(m.id));

  return (
    <section id="compare" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-white/1 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Compare Models
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Find Your Perfect Match
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Not sure which model is right for you? Compare features side by side.
              </p>
            </div>
          </AnimatedSection>

          {/* Model toggles */}
          <AnimatedSection delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {comparisonModels.map((model) => (
                <button
                  key={model.id}
                  onClick={() => toggleModel(model.id)}
                  className={cn(
                    "px-5 py-3 rounded-xl text-sm font-medium border transition-all duration-300",
                    selectedModels.includes(model.id)
                      ? "bg-white text-black border-white"
                      : "bg-transparent text-white/40 border-white/10 hover:border-white/20"
                  )}
                >
                  {model.name}
                  {model.recommended && (
                    <span className="ml-2 text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full">
                      BEST
                    </span>
                  )}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Comparison table */}
          <AnimatedSection delay={0.2}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-150">
                <thead>
                  <tr>
                    <th className="p-4 text-left text-xs text-white/30 tracking-wider font-medium w-40">
                      Specifications
                    </th>
                    {visibleModels.map((model) => (
                      <th key={model.id} className="p-4 text-center">
                        <div className="text-sm font-semibold text-white mb-1">{model.name}</div>
                        <div className="text-lg font-bold text-gradient-gold">
                          {formatPrice(model.price)}
                        </div>
                        <Badge variant="outline" className="mt-2 text-[10px]">
                          {model.highlight}
                        </Badge>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareKeys.map((key) => (
                    <tr key={key} className="border-t border-white/5">
                      <td className="p-4 text-xs text-white/40">{compareLabels[key]}</td>
                      {visibleModels.map((model) => (
                        <td key={model.id} className="p-4 text-center text-sm text-white/70">
                          {model.specs[key] || "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
