"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { site } from "@/lib/data";
import Image from "next/image";

const roles = ["Sad Template Creator", "CapCut Creator", "TikTok Content Creator"];

function TypingRole() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 40 : 80;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <span className="text-accent">
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-accent ml-1 align-middle animate-blink" />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36">
      {/* animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grain opacity-40" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[120px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[110px] animate-float"
      />

      <div className="relative max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col-reverse md:flex-row items-center md:items-start gap-14 md:gap-20"
        >
          <div className="flex-1 text-center md:text-left">
            <p className="font-mono text-sm text-accent tracking-widest mb-5">
              XIN CHÀO, TÔI LÀ
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-gradient">
              {site.name}
            </h1>
            <p className="mt-5 text-xl sm:text-2xl font-display text-ink-muted h-8">
              <TypingRole />
            </p>
            <p className="mt-6 max-w-xl mx-auto md:mx-0 text-ink-muted text-lg leading-relaxed">
              {site.tagline} Chuyên tạo template CapCut và vận hành các kênh TikTok/YouTube
              &ldquo;Sad Mood&rdquo; — nơi cảm xúc thật được kể bằng hình ảnh, nhịp điệu và âm nhạc.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href={site.resumeUrl}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-glow hover:bg-accent/90 transition-colors"
              >
                <Download size={16} /> Tải CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <Mail size={16} /> Liên hệ
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="relative shrink-0"
          >
            <div className="absolute inset-0 rounded-xl3 bg-accent/30 blur-2xl" />
            <div className="relative h-44 w-44 sm:h-56 sm:w-56 rounded-xl3 border border-line bg-card overflow-hidden flex items-center justify-center">
            <Image
  src="/avatar.jpg"
  alt="Ảnh đại diện"
  fill
  className="object-cover"
  priority
/>
            </div>
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-20 hidden md:flex items-center gap-2 text-xs text-ink-muted hover:text-accent transition-colors w-fit mx-auto"
        >
          Cuộn xuống <ArrowDown size={14} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
