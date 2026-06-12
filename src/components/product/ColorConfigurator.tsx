"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { defaultProduct } from "@/data/products";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { HeadphonesIllustration } from "@/components/shared/HeadphonesIllustration";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store";
import { toast } from "sonner";

export function ColorConfigurator() {
  const [selectedColor, setSelectedColor] = useState(defaultProduct.colors[0]);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = () => {
    addItem({ productId: defaultProduct.id, color: selectedColor.name, quantity: 1 });
    toast.success(`${defaultProduct.name} (${selectedColor.name}) added to cart`);
    openCart();
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-violet-500/2 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Personalize
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Choose Your Color
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Express your style with four stunning finishes. Each color is precision-crafted with a multi-layer paint process.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Product preview */}
            <AnimatedSection>
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/5 bg-zinc-900">
                <motion.div
                  className="absolute inset-0"
                  animate={{ background: `radial-gradient(circle at 50% 50%, ${selectedColor.hex}40, transparent 70%)` }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 flex items-center justify-center p-12 md:p-16">
                  <HeadphonesIllustration className="w-full h-full" color={selectedColor.hex} />
                </div>

                {/* Color name overlay */}
                <motion.div
                  className="absolute bottom-6 left-6 text-left"
                  key={selectedColor.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xs text-white/30 tracking-wider">SELECTED FINISH</p>
                  <p className="text-lg font-semibold text-white">{selectedColor.name}</p>
                </motion.div>
              </div>
            </AnimatedSection>

            {/* Color selection */}
            <AnimatedSection delay={0.2}>
              <div className="space-y-6">
                <p className="text-sm text-white/40 leading-relaxed">
                  Each finish undergoes a meticulous 12-step painting and polishing process, resulting in a depth and luster that sets Sonic Elite apart from ordinary headphones.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {defaultProduct.colors.map((c) => (
                    <motion.button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      className={cn(
                        "relative p-5 rounded-2xl border text-left transition-all duration-300",
                        selectedColor.hex === c.hex
                          ? "border-white/20 bg-white/5"
                          : "border-white/5 bg-white/2 hover:bg-white/4"
                      )}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className="w-8 h-8 rounded-full ring-1 ring-white/10"
                          style={{ background: c.hex }}
                        />
                        {selectedColor.hex === c.hex && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-5 h-5 rounded-full bg-white flex items-center justify-center"
                          >
                            <Check className="w-3 h-3 text-black" />
                          </motion.div>
                        )}
                      </div>
                      <p className="text-sm font-medium text-white">{c.name}</p>
                      <p className="text-xs text-white/30 mt-0.5">{c.hex}</p>
                    </motion.button>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleAddToCart}
                    className="h-12 flex-1 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-all active:scale-[0.97]"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
