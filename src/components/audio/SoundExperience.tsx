"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

function WaveBar({ index, inView }: { index: number; inView: boolean }) {
  return (
    <motion.div
      className="w-1 rounded-full bg-linear-to-t from-violet-500/40 via-purple-400/60 to-fuchsia-300/80"
      initial={{ height: 4 }}
      animate={inView ? { height: [4, 20 + Math.random() * 40, 4] } : { height: 4 }}
      transition={{
        duration: 0.8 + Math.random() * 0.6,
        repeat: Infinity,
        delay: index * 0.04,
        ease: "easeInOut",
      }}
    />
  );
}

function Waveform({ inView }: { inView: boolean }) {
  return (
    <div className="flex items-end justify-center gap-0.75 h-24">
      {Array.from({ length: 48 }).map((_, i) => (
        <WaveBar key={i} index={i} inView={inView} />
      ))}
    </div>
  );
}

function AudioMode({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-lg text-xs font-medium transition-all duration-300",
        active
          ? "bg-white/10 text-white border border-white/20"
          : "text-white/30 hover:text-white/50 border border-transparent"
      )}
    >
      {label}
    </button>
  );
}

function EqBand({ band, active }: { band: number; active: boolean }) {
  return (
    <motion.div
      className="w-2 rounded-full bg-linear-to-t from-violet-500/20 to-violet-400/60"
      animate={active ? { height: [8, 16 + band * 4 + Math.random() * 20, 8] } : { height: 8 }}
      transition={{
        duration: 0.6 + Math.random() * 0.4,
        repeat: Infinity,
        delay: band * 0.05,
      }}
    />
  );
}

export function SoundExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [activeMode, setActiveMode] = useState("spatial");

  const modes = [
    { id: "spatial", label: "Spatial Audio" },
    { id: "anc", label: "Noise Cancellation" },
    { id: "transparency", label: "Transparency" },
    { id: "eq", label: "Equalizer" },
  ];

  return (
    <section id="sound" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black via-fuchsia-500/2 to-black pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.25em] text-white/30 uppercase mb-4 block">
                Sound Experience
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
                Hear the Difference
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto">
                From whisper-quiet ANC to immersive spatial audio — experience sound the way it was meant to be heard.
              </p>
            </div>
          </AnimatedSection>

          {/* Audio visualization */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="rounded-3xl border border-white/5 bg-linear-to-b from-white/2 to-white/1 p-8 md:p-12">
              <Waveform inView={inView} />

              {/* Mode labels */}
              <div className="flex flex-wrap justify-center gap-3 mt-8">
                {modes.map((mode) => (
                  <AudioMode
                    key={mode.id}
                    label={mode.label}
                    active={activeMode === mode.id}
                    onClick={() => setActiveMode(mode.id)}
                  />
                ))}
              </div>

              {/* Mode description */}
              <motion.div
                key={activeMode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mt-6"
              >
                {activeMode === "spatial" && (
                  <p className="text-sm text-white/50">
                    Dynamic head tracking creates a 3D soundstage that stays fixed in space as you move. 
                    Experience depth, height, and width like never before.
                  </p>
                )}
                {activeMode === "anc" && (
                  <p className="text-sm text-white/50">
                    Eight-microphone hybrid ANC cancels up to 45dB of ambient noise across the full 
                    frequency spectrum. Your music, uninterrupted.
                  </p>
                )}
                {activeMode === "transparency" && (
                  <p className="text-sm text-white/50">
                    Smart transparency mode blends ambient sound with your audio. Have conversations 
                    without removing your headphones — it&apos;s like they disappear.
                  </p>
                )}
                {activeMode === "eq" && (
                  <p className="text-sm text-white/50">
                    Custom 10-band equalizer with adaptive presets. Fine-tune your signature sound 
                    with precision controls and real-time preview.
                  </p>
                )}
              </motion.div>
            </div>
          </div>

          {/* Equalizer visualization */}
          <AnimatedSection delay={0.3}>
            <div className="max-w-3xl mx-auto">
              <div className="rounded-2xl border border-white/5 bg-white/2 p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs text-white/30 tracking-wider">10-BAND EQUALIZER</span>
                  <div className="flex gap-2">
                    {["Pop", "Rock", "Jazz", "Classical", "Custom"].map((preset) => (
                      <button
                        key={preset}
                        className="px-3 py-1 rounded-md text-[10px] text-white/30 hover:text-white/60 border border-white/5 hover:border-white/20 transition-all"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-end justify-center gap-2 h-32">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <EqBand key={i} band={i} active={inView} />
                  ))}
                </div>
                <div className="flex justify-between mt-3 px-1">
                  {["32", "64", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"].map((freq) => (
                    <span key={freq} className="text-[10px] text-white/20">{freq}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
