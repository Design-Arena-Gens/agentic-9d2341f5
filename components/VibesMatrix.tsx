"use client";

import { motion } from "framer-motion";
import { LucideIcon, Moon, Music4, Palette, Radio } from "lucide-react";

const vibes: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
  hue: string;
}> = [
  {
    title: "Neon Calm",
    description: "Soothing gradients with kinetic typography that sways to ambient beats.",
    icon: Moon,
    hue: "from-aurora/30 via-transparent to-transparent"
  },
  {
    title: "Audio Reactive",
    description: "Motion scores synced with tactile sounds and sub-bass micro-interactions.",
    icon: Music4,
    hue: "from-pulse/30 via-transparent to-transparent"
  },
  {
    title: "Biodesign",
    description:
      "Organic patterns inspired by coral morphologies, rendered with parametric shaders.",
    icon: Palette,
    hue: "from-nebula/30 via-transparent to-transparent"
  },
  {
    title: "Signals",
    description:
      "Networked rituals that call friends into shared immersive rooms for creative flow.",
    icon: Radio,
    hue: "from-aurora/20 via-transparent to-transparent"
  }
];

export function VibesMatrix() {
  return (
    <section id="vibes" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="absolute inset-0 left-1/2 z-[-1] h-[60%] w-[70%] -translate-x-1/2 rounded-full bg-gradient-to-br from-aurora/10 via-nebula/5 to-pulse/10 blur-3xl" />
      <div className="flex flex-col gap-4">
        <h2 className="text-3xl font-semibold">Atmospheric Library</h2>
        <p className="max-w-2xl text-white/70">
          A sensory palette we remix across experiences. Each vibe contains unique
          sound design and interaction rules that adapt in real-time to visitors.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {vibes.map((vibe, idx) => (
          <motion.div
            key={vibe.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-night/60 p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition group-hover:opacity-100 group-hover:blur-lg" />
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${vibe.hue} opacity-40`}
            />
            <div className="relative flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="rounded-full border border-white/10 bg-white/5 p-3 text-aurora">
                  <vibe.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{vibe.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {vibe.description}
              </p>
              <motion.div
                className="flex gap-2"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 4, delay: idx * 0.5 }}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2 flex-1 rounded-full bg-white/10"
                    style={{
                      animationDelay: `${i * 140}ms`
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
