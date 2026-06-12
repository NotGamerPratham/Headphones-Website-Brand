"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { products, defaultProduct } from "@/data/products";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store";
import { toast } from "sonner";
import { HeadphonesIllustration } from "@/components/shared/HeadphonesIllustration";

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(defaultProduct.id);

  const product = products.find((p) => p.id === activeTab) || defaultProduct;
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = () => {
    addItem({ productId: product.id, color: product.colors[0].name, quantity: 1 });
    toast.success(`${product.name} added to cart`);
    openCart();
  };

  return (
    <section id="products" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-white/1 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Choose Your Sound
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                The Elite Series
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Two visions of audio perfection. One uncompromising standard.
              </p>
            </div>
          </AnimatedSection>

          {/* Product tabs */}
          <div className="flex justify-center gap-2 mb-16">
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveTab(p.id)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === p.id
                    ? "bg-white text-black"
                    : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Product visualization */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-linear-to-br from-zinc-900 to-black border border-white/5">
                <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12">
                  <HeadphonesIllustration className="w-full h-full" />
                </div>
                {product.recommended && (
                  <Badge className="absolute top-4 left-4 bg-amber-500/20 text-amber-400 border-amber-500/30">
                    Best Seller
                  </Badge>
                )}
              </div>

              {/* Product info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{product.description}</p>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-gradient-gold">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-white/20 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex text-amber-400">
                    {"★".repeat(Math.floor(product.rating))}
                    {"☆".repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className="text-white/40">
                    {product.rating} ({product.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-sm text-white/60">
                      <span className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-green-400" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Color options */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/30 tracking-wider">COLORS:</span>
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      className="w-5 h-5 rounded-full ring-1 ring-white/10 hover:ring-white/30 transition-all"
                      style={{ background: c.hex }}
                      aria-label={c.name}
                    />
                  ))}
                </div>

                {/* CTA */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleAddToCart}
                    className="h-12 px-8 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-all active:scale-[0.97]"
                  >
                    Add to Cart — {formatPrice(product.price)}
                  </button>
                  <button className="h-12 px-8 rounded-xl border border-white/10 text-white/60 text-sm font-medium hover:bg-white/5 transition-all active:scale-[0.97]">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
