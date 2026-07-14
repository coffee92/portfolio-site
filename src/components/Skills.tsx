"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { skills } from "@/lib/data";

function Bar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="mb-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-ink">{name}</span>
          <span className="text-ink-muted font-mono">{level}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay, ease: "easeOut" }}
            className="h-full rounded-full bg-accent"
          />
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-line bg-primary/40">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-sm text-accent tracking-widest mb-4">KỸ NĂNG</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-14">
            Công cụ & thế mạnh
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-14">
          <div>
            <Reveal>
              <p className="text-sm uppercase tracking-widest text-ink-muted mb-6">Sáng tạo nội dung</p>
            </Reveal>
            {skills.creative.map((s, i) => (
              <Bar key={s.name} name={s.name} level={s.level} delay={i * 0.1} />
            ))}
          </div>
          <div>
            <Reveal>
              <p className="text-sm uppercase tracking-widest text-ink-muted mb-6">Kỹ thuật & vận hành</p>
            </Reveal>
            {skills.technical.map((s, i) => (
              <Bar key={s.name} name={s.name} level={s.level} delay={i * 0.1} />
            ))}
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <p className="text-sm uppercase tracking-widest text-ink-muted mb-5">Kỹ năng mềm</p>
          <div className="flex flex-wrap gap-3">
            {skills.soft.map((s) => (
              <span
                key={s}
                className="rounded-full border border-line px-4 py-2 text-sm text-ink-muted hover:border-accent hover:text-ink transition-colors"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
