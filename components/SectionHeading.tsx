import Reveal from "./Reveal";

export default function SectionHeading({
  tag,
  title,
  sub,
  center = true,
  accent,
}: {
  tag: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  center?: boolean;
  accent?: string;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <span
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700"
        style={accent ? { color: accent, borderColor: `${accent}55` } : undefined}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {tag}
      </span>
      <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
