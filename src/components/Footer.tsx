"use client";

import { ArrowUp } from "lucide-react";
import { site, nav, socials } from "@/lib/data";
import SocialIcon from "./SocialIcon";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div>
            <p className="font-display font-semibold text-lg">
              pn<span className="text-accent">1992</span>
            </p>
            <p className="text-sm text-ink-muted mt-2 max-w-xs leading-relaxed">
              {site.tagline}
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-faint mb-3">Điều hướng</p>
              <ul className="space-y-2">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-sm text-ink-muted hover:text-accent transition-colors">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-faint mb-3">Kết nối</p>
              <ul className="space-y-2">
                {socials.slice(0, 4).map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition-colors"
                    >
                      <SocialIcon name={s.icon} size={14} /> {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-faint">
          <p>© {year} {site.name}. Bảo lưu mọi quyền.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
            aria-label="Lên đầu trang"
          >
            Lên đầu trang <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
