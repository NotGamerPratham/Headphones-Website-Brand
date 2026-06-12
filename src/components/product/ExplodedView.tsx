"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { componentParts } from "@/data/products";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const icons: Record<string, string> = {
  music: "♫",
  circle: "◉",
  hexagon: "⬡",
  mic: "◎",
  battery: "◈",
  shield: "◊",
};

function PartCard({ part, index }: { part: typeof componentParts[0]; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`flex items-center gap-6 md:gap-12 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      } flex-col text-center md:text-left`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="relative shrink-0">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl border"
          style={{
            borderColor: `${part.color}30`,
            background: `radial-gradient(circle, ${part.color}15, transparent)`,
            color: part.color,
          }}
        >
          {icons[part.icon] || "◆"}
        </div>
        <motion.div
          className="absolute -inset-2 rounded-3xl opacity-0 blur-xl"
          style={{ background: `${part.color}20` }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        />
      </div>

      <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
        <h3 className="text-xl font-semibold text-white mb-2">{part.name}</h3>
        <p className="text-sm text-white/40 leading-relaxed max-w-md mx-auto md:mx-0">
          {part.description}
        </p>
      </div>
    </motion.div>
  );
}

export function ExplodedView() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineScale = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section id="technology" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-violet-500/2 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-20">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Engineering At Its Core
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Exploded View
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                Every component is precision-engineered. Explore the architecture behind the world&apos;s most advanced wireless headphones.
              </p>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block">
              <motion.div
                className="h-full w-full bg-linear-to-b from-transparent via-violet-500/20 to-transparent"
                style={{ scaleY: lineScale, originY: 0 }}
              />
            </div>

            <div className="space-y-20 md:space-y-32">
              {componentParts.map((part, index) => (
                <PartCard key={part.id} part={part} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
