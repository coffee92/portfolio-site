"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Film } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function Projects() {
  const p = projects[0];
  return (
    <>
      {projects.map((p) => (
        <Reveal key={p.title}>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden rounded-xl3 border border-line bg-card p-8 sm:p-10 hover:border-accent/50 hover:shadow-soft transition-colors"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-[100px]"
            />
            <div className="relative flex flex-col md:flex-row md:items-center gap-8">
              <div className="shrink-0 h-16 w-16 rounded-xl2 bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                <Film size={26} />
              </div>
              <div className="flex-1">
                <span className="inline-block w-fit rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent mb-4">
                  {p.tag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{p.title}</h3>
                <p className="text-ink-muted leading-relaxed max-w-2xl mb-6">{p.description}</p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {p.stack.map((t) => (
                    <span key={t} className="text-xs rounded-md bg-secondary px-2.5 py-1 text-ink-muted">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-glow hover:bg-accent/90 transition-colors"
                    >
                      {l.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Reveal>
      ))}
    </>
  );
}

