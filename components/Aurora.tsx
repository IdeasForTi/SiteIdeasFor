export default function Aurora({ colors = ["#2563eb", "#7c3aed", "#f97316"], className = "" }: { colors?: string[]; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="animate-aurora absolute -top-1/4 left-1/4 h-[60vmax] w-[60vmax] rounded-full opacity-[0.16] blur-[120px]" style={{ background: colors[0] }} />
      <div className="animate-aurora absolute -right-1/4 top-0 h-[50vmax] w-[50vmax] rounded-full opacity-[0.14] blur-[120px] [animation-delay:-6s]" style={{ background: colors[1] }} />
      <div className="animate-aurora absolute -bottom-1/3 -left-1/4 h-[45vmax] w-[45vmax] rounded-full opacity-[0.12] blur-[120px] [animation-delay:-12s]" style={{ background: colors[2] }} />
    </div>
  );
}
