"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Reveal from "./Reveal";
import Projects from "./Projects";
import SocialIcon from "./SocialIcon";
import { channels } from "@/lib/data";

const moodStyles: Record<string, string> = {
  Sad: "from-accent/40 via-accent/10 to-transparent",
  Slow: "from-ink-muted/30 via-secondary to-transparent",
  Remix: "from-accent/25 via-secondary to-transparent",
};

function PhoneCard({ c, i }: { c: (typeof channels)[number]; i: number }) {
  return (
    <Reveal delay={i * 0.08} className="shrink-0 w-[210px] sm:w-[230px]">
      <motion.a
        href={c.url}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.25 }}
        className="group block"
      >
        {/* phone frame, 9:16 */}
        <div className="relative aspect-[9/16] rounded-[1.75rem] border border-line bg-primary overflow-hidden shadow-soft">
          <div className={`absolute inset-0 bg-gradient-to-t ${moodStyles[c.mood] ?? moodStyles.Sad}`} />
          <div aria-hidden className="absolute inset-0 bg-grain opacity-30" />

          {/* notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 h-1.5 w-14 rounded-full bg-black/40" />

          {/* platform icon */}
          <div className="absolute top-6 left-4 h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
            <SocialIcon name={c.platform === "TikTok" ? "tiktok" : "youtube"} size={15} />
          </div>

          {/* play */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-11 w-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Play size={16} className="text-white ml-0.5" fill="white" />
            </div>
          </div>

          {/* mood tag */}
          <span className="absolute top-6 right-4 rounded-full bg-black/40 backdrop-blur-sm px-2.5 py-1 text-[10px] tracking-widest text-white">
            {c.mood.toUpperCase()}
          </span>

          {/* bottom info */}
          <div className="absolute bottom-0 inset-x-0 p-4">
            <p className="text-white font-display font-semibold text-sm truncate">{c.handle}</p>
            <p className="text-white/70 text-xs mt-0.5">{c.platform}</p>
          </div>
        </div>

        <p className="mt-3 text-xs text-ink-muted leading-relaxed">{c.desc}</p>
      </motion.a>
    </Reveal>
  );
}

export default function Channels() {
  return (
    <section id="projects" className="section-pad border-t border-line bg-primary/40">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-sm text-accent tracking-widest mb-4">KÊNH & TEMPLATE</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
            Một chất giọng, nhiều kênh
          </h2>
          <p className="text-ink-muted max-w-xl mb-12">
            Mỗi kênh một định vị — Sad, Slow, Remix — nhưng cùng bắt nguồn từ một template và một
            gu thẩm mỹ nhất quán.
          </p>
        </Reveal>

        <div className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-5 scrollbar-none">
          {channels.map((c, i) => (
            <PhoneCard key={c.handle + c.platform} c={c} i={i} />
          ))}
        </div>

        <div className="mt-14">
          <Projects />
        </div>
      </div>
    </section>
  );
}
