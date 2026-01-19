"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { experiments } from "@/lib/experiments";
import clsx from "clsx";

const statusLabels: Record<
  (typeof experiments)[number]["status"],
  { text: string; color: string }
> = {
  live: { text: "Available Now", color: "bg-aurora/20 text-aurora" },
  prototype: { text: "In Motion", color: "bg-nebula/20 text-nebula" },
  concept: { text: "Conceptual", color: "bg-pulse/20 text-pulse" }
};

export function ExperimentShowcase() {
  return (
    <section id="experiments" className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-12 flex flex-col items-start gap-4">
        <h2 className="text-3xl font-semibold">
          Interactive experiments that reshape digital emotion.
        </h2>
        <p className="max-w-2xl text-white/70">
          Each artifact is a living interface study, optimized for production yet
          designed with poetic interactions that invite curiosity.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        {experiments.map((experiment, index) => (
          <motion.article
            key={experiment.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-night/60"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.08, type: "spring", stiffness: 80 }}
          >
            <div className="relative h-56 w-full overflow-hidden">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={experiment.gif}
                  alt={experiment.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={index < 2}
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-night to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <span
                  className={clsx(
                    "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]",
                    statusLabels[experiment.status].color
                  )}
                >
                  {statusLabels[experiment.status].text}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-4 px-6 py-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold text-white">
                  {experiment.title}
                </h3>
                <motion.span
                  className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/60"
                  whileHover={{ scale: 1.05 }}
                >
                  #{(index + 1).toString().padStart(2, "0")}
                </motion.span>
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {experiment.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {experiment.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-[0.2em] text-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
