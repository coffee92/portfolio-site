const words = [
  "SAD MOOD", "CAPCUT TEMPLATE", "SLOW", "REMIX", "TIKTOK", "COLOR GRADING",
  "MOTION GRAPHIC", "YOUTUBE", "STORYTELLING",
];

export default function Marquee() {
  const track = [...words, ...words];
  return (
    <div className="relative border-y border-line overflow-hidden bg-primary/60 py-4">
      <div className="flex w-max animate-marquee">
        {track.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-sm sm:text-base tracking-[0.2em] text-ink-muted px-6 whitespace-nowrap">
              {w}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
