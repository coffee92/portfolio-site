export default function Loading() {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-line border-t-accent animate-spin" />
        <p className="font-mono text-xs text-ink-muted tracking-widest">ĐANG TẢI…</p>
      </div>
    </div>
  );
}
