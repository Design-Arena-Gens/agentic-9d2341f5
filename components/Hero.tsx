"use client";

import { motion, MotionConfig } from "framer-motion";
import { ChevronRight, Command, Orbit, Sparkles } from "lucide-react";
import Link from "next/link";

const layers = [
  { hue: "from-aurora/30 to-aurora/0", delay: 0 },
  { hue: "from-nebula/30 to-nebula/0", delay: 0.6 },
  { hue: "from-pulse/30 to-pulse/0", delay: 1.2 }
];

export function Hero() {
  return (
    <section className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate bg-[size:60px_60px] opacity-40" />
      <div className="absolute -top-40 right-10 h-72 w-72 animate-spin-slow rounded-full bg-gradient-to-br from-nebula/40 to-aurora/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-night via-night/70 to-transparent" />

      <MotionConfig transition={{ type: "spring", stiffness: 60, damping: 18 }}>
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs backdrop-blur">
              <Sparkles className="h-4 w-4 text-aurora" />
              <span className="tracking-[0.3em] text-white/70">
                visionary playground
              </span>
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-6xl">
              Crafting interfaces that feel like{" "}
              <span className="bg-gradient-to-r from-aurora via-nebula to-pulse bg-clip-text text-transparent drop-shadow-glow">
                ambient magic.
              </span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/70">
              Cool Lab is a digital atelier exploring speculative UX, audio-reactive
              surfaces, and playful motion systems that blur the line between product
              and art.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#experiments"
                className="group flex items-center gap-3 rounded-full border border-transparent bg-white text-night px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] transition hover:bg-aurora hover:text-night"
              >
                Enter the Lab
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="#vibes"
                className="flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white/70 transition hover:border-white/50 hover:text-white"
              >
                <Command className="h-4 w-4 text-nebula" />
                Feel the Atmosphere
              </Link>
            </div>
          </motion.div>

          <div className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="absolute inset-x-8 -top-16 flex justify-between">
              {layers.map(({ hue, delay }, idx) => (
                <motion.div
                  key={hue}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay }}
                  className={`gradient-ring-${idx} h-32 w-32 rounded-full bg-gradient-to-br ${hue} blur-2xl`}
                />
              ))}
            </div>
            <div className="relative flex flex-col gap-4">
              <h2 className="text-sm tracking-[0.32em] text-white/60">
                SIGNALS FROM THE FUTURE
              </h2>
              <p className="max-w-2xl text-base text-white/80">
                We remix ambient computation, responsive typography, and spatial
                soundscapes into tactile websites. Every prototype is crafted as a
                multi-sensory vignette ready for production deployment.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Mutable Skins",
                  subtitle: "Dynamic theming system that reacts to cursor velocity."
                },
                {
                  title: "Motion Synths",
                  subtitle: "Micro-interactions orchestrated with rhythm and tempo."
                },
                {
                  title: "Signal Cloud",
                  subtitle: "Realtime multi-device experiences with shared state."
                }
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-white/10 bg-night/60 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <Orbit className="h-5 w-5 text-aurora" />
                  </div>
                  <p className="mt-3 text-sm text-white/60">{item.subtitle}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </MotionConfig>
    </section>
  );
}
