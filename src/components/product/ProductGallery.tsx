"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { HeadphonesIllustration } from "@/components/shared/HeadphonesIllustration";
import { cn } from "@/lib/utils";

const galleryColors = [
  "from-violet-500/10 via-transparent to-transparent",
  "from-blue-500/10 via-transparent to-transparent",
  "from-amber-500/10 via-transparent to-transparent",
  "from-emerald-500/10 via-transparent to-transparent",
  "from-rose-500/10 via-transparent to-transparent",
  "from-cyan-500/10 via-transparent to-transparent",
];

const galleryImages = [
  { label: "Front View", desc: "Sleek silhouette from every angle" },
  { label: "Side Profile", desc: "Ultra-slim ear cup design" },
  { label: "Detail Shot", desc: "Precision-machined aluminum accents" },
  { label: "Comfort View", desc: "Memory foam ear cushions" },
  { label: "Case Included", desc: "Premium hard-shell carrying case" },
  { label: "On-Head View", desc: "Designed for all-day wear" },
];

export function ProductGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const openPreview = (index: number) => setSelectedIndex(index);
  const closePreview = () => setSelectedIndex(null);
  const goNext = () => selectedIndex !== null && setSelectedIndex((selectedIndex + 1) % galleryImages.length);
  const goPrev = () => selectedIndex !== null && setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-white/1 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Gallery
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Crafted in Detail
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Every curve, every surface, every material — examined.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                className={cn(
                  "relative group cursor-pointer rounded-2xl overflow-hidden border border-white/5 bg-zinc-900",
                  idx === 0 ? "md:col-span-2 md:row-span-2" : "aspect-square"
                )}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => openPreview(idx)}
              >
                <div className={cn("absolute inset-0 bg-linear-to-br opacity-40", galleryColors[idx])} />
                <div className="absolute inset-0 flex items-center justify-center p-12 md:p-16">
                  <HeadphonesIllustration className="w-full h-full" />
                </div>

                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                >
                  <div className="text-center">
                    <ZoomIn className="w-6 h-6 text-white/60 mx-auto mb-2" />
                    <p className="text-xs text-white/40">{img.label}</p>
                  </div>
                </motion.div>

                {/* Label at bottom */}
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-sm font-medium text-white/80 drop-shadow-lg">{img.label}</p>
                  <p className="text-xs text-white/50 truncate drop-shadow-lg">{img.desc}</p>
                </div>

                {/* Hover glow */}
                <AnimatePresence>
                  {hoveredIndex === idx && (
                    <motion.div
                      className="absolute -inset-4 rounded-full opacity-30 blur-3xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.3 }}
                      exit={{ opacity: 0 }}
                      style={{ background: "radial-gradient(circle, rgba(139,92,246,0.3), transparent)" }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen preview */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-70 bg-black/95 backdrop-blur-2xl flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute top-6 right-6 p-2 text-white/40 hover:text-white transition-colors z-10"
              onClick={closePreview}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 p-2 text-white/40 hover:text-white transition-colors z-10"
              onClick={goPrev}
              aria-label="Previous"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 text-white/40 hover:text-white transition-colors z-10"
              onClick={goNext}
              aria-label="Next"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <motion.div
              className="text-center"
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl bg-zinc-900 border border-white/10 mx-auto mb-6 overflow-hidden p-12 md:p-16">
                <HeadphonesIllustration className="w-full h-full" />
              </div>
              <h3 className="text-xl font-semibold text-white">{galleryImages[selectedIndex].label}</h3>
              <p className="text-sm text-white/40 mt-2">{galleryImages[selectedIndex].desc}</p>
              <p className="text-xs text-white/20 mt-4">
                {selectedIndex + 1} / {galleryImages.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
