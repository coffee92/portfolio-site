import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-sm text-accent tracking-widest mb-4">KINH NGHIỆM</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-16">
            Hành trình làm việc
          </h2>
        </Reveal>

        <div className="relative border-l border-line pl-8 space-y-14 ml-2">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.12} className="relative">
              <span className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full bg-accent shadow-glow" />
              <p className="text-xs font-mono text-ink-muted mb-1">{e.period}</p>
              <h3 className="font-display text-xl font-semibold">{e.role}</h3>
              <p className="text-accent text-sm mb-4">{e.org}</p>
              <ul className="space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="text-ink-muted text-sm leading-relaxed flex gap-2">
                    <span className="text-accent mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
