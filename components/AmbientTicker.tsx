"use client";

import { motion } from "framer-motion";

const messages = [
  "Synthwave UI kits",
  "Holographic dashboards",
  "Bioluminescent design systems",
  "Ambient intelligence rituals",
  "Generative brand choreography"
];

export function AmbientTicker() {
  return (
    <div className="relative overflow-hidden border border-white/10 bg-night/60 py-3">
      <motion.div
        className="flex gap-12 text-xs uppercase tracking-[0.4em] text-white/50"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
      >
        {[...messages, ...messages].map((item, index) => (
          <span key={`${item}-${index}`} className="whitespace-nowrap">
            {item}
          </span>
        ))}
      </motion.div>
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night via-transparent to-night"
        initial={{ opacity: 0.3 }}
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
    </div>
  );
}
