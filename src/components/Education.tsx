import Reveal from "./Reveal";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section-pad border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-sm text-accent tracking-widest mb-4">HỌC VẤN</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-14">
            Nền tảng đào tạo
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <div className="flex gap-4 rounded-xl2 border border-line bg-card p-6 h-full hover:border-accent/50 transition-colors">
                <div className="shrink-0 h-10 w-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <p className="font-display font-semibold">{e.title}</p>
                  <p className="text-sm text-ink-muted mt-1">{e.org}</p>
                  <p className="text-xs font-mono text-accent mt-2">{e.period}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
