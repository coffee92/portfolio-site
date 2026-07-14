"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="h-[2px] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
      <nav
        className={`transition-colors duration-300 ${
          scrolled ? "bg-bg/80 backdrop-blur-md border-b border-line" : "bg-transparent"
        }`}
      >
        <div className="max-w-content mx-auto px-6 md:px-10 flex items-center justify-between h-16">
          <a href="#top" className="font-display font-semibold tracking-tight text-lg">
            pn<span className="text-accent">1992</span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm text-ink-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-ink transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={site.resumeUrl}
            className="hidden md:inline-flex items-center rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
          >
            Tải CV
          </a>

          <button
            aria-label={open ? "Đóng menu" : "Mở menu"}
            className="md:hidden text-ink"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-line bg-bg/95 backdrop-blur-md">
            <ul className="flex flex-col px-6 py-4 gap-4 text-ink-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-1 hover:text-ink transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.resumeUrl} className="inline-flex text-accent">
                  Tải CV
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
