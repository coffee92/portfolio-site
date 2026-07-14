import Reveal from "./Reveal";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-sm text-accent tracking-widest mb-4">GIỚI THIỆU</p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
              {about.heading}
            </h2>
          </Reveal>
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-ink-muted leading-relaxed">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-5">
          {about.strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="h-full rounded-xl2 border border-line bg-card p-6 hover:border-accent/50 transition-colors">
                <p className="font-display text-lg font-semibold mb-2">{s.title}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
