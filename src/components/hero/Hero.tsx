"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, lazy, Suspense } from "react";
import { ArrowDown, Shield, Headphones, Battery, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { formatPrice } from "@/lib/utils";
import { defaultProduct } from "@/data/products";
import { useCartStore } from "@/store";
import { toast } from "sonner";

const DynamicHero3D = lazy(() => import("./Hero3D").then((m) => ({ default: m.Hero3D })));

const features = [
  { icon: Shield, label: "2-Year Warranty" },
  { icon: Headphones, label: "Hi-Res Audio" },
  { icon: Battery, label: "60hr Battery" },
  { icon: Zap, label: "Fast Charge" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.8], [0, 200]);
  const [selectedColor, setSelectedColor] = useState(defaultProduct.colors[0]);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleShopNow = () => {
    addItem({ productId: defaultProduct.id, color: selectedColor.name, quantity: 1 });
    toast.success(`${defaultProduct.name} added to cart`);
    openCart();
  };

  const colorAccents: Record<string, string> = {
    "#0a0a0f": "#8b5cf6",
    "#c0c0c8": "#3b82f6",
    "#1a2744": "#60a5fa",
    "#1a3a2a": "#34d399",
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen min-h-175 w-full overflow-hidden bg-black"
    >
      <div className="absolute inset-0 bg-gradient-radial from-violet-500/5 via-transparent to-black pointer-events-none" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/40 pointer-events-none z-10" />

      <Suspense fallback={null}>
        <DynamicHero3D color={selectedColor.hex} accentColor={colorAccents[selectedColor.hex] || "#8b5cf6"} />
      </Suspense>

      <motion.div
        className="relative z-20 flex flex-col items-center justify-center h-full section-padding text-center"
        style={{ opacity, scale, y }}
      >
        <motion.div
          className="flex items-center gap-2 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Badge variant="outline" className="text-xs tracking-widest">
            NEW ARRIVAL
          </Badge>
          <Badge variant="outline" className="text-xs bg-amber-500/10 border-amber-500/30 text-amber-400">
            {defaultProduct.originalPrice
              ? `${Math.round((1 - defaultProduct.price / defaultProduct.originalPrice) * 100)}% OFF`
              : "FLAGSHIP"}
          </Badge>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight text-balance max-w-5xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-gradient">{defaultProduct.name}</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/40 mt-4 max-w-xl tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {defaultProduct.tagline}
        </motion.p>

        <motion.div
          className="flex items-center gap-3 mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <span className="text-4xl font-bold text-gradient-gold">
            {formatPrice(defaultProduct.price)}
          </span>
          {defaultProduct.originalPrice && (
            <span className="text-xl text-white/20 line-through">
              {formatPrice(defaultProduct.originalPrice)}
            </span>
          )}
        </motion.div>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <MagneticButton className="h-12 px-8 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90" onClick={handleShopNow}>
            Shop Now
          </MagneticButton>
          <MagneticButton className="h-12 px-8 rounded-full border border-white/20 text-white/80 text-sm font-medium hover:bg-white/5">
            Watch Film
          </MagneticButton>
        </motion.div>

        {/* Feature badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {features.map((feat) => (
            <div key={feat.label} className="flex items-center gap-2 text-white/30 text-xs tracking-wider">
              <feat.icon className="w-3.5 h-3.5 text-white/40" />
              {feat.label}
            </div>
          ))}
        </motion.div>

        {/* Color selector */}
        <motion.div
          className="flex items-center gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          {defaultProduct.colors.map((c) => (
            <button
              key={c.name}
              className={`w-6 h-6 rounded-full transition-all duration-300 ${
                selectedColor.hex === c.hex
                  ? "ring-2 ring-white scale-125"
                  : "ring-1 ring-white/20 hover:ring-white/40"
              }`}
              style={{ background: c.hex }}
              onClick={() => setSelectedColor(c)}
              aria-label={c.name}
            />
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
