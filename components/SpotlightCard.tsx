"use client";
import { useRef } from "react";

/** Card com brilho que acompanha o mouse */
export default function SpotlightCard({
  children,
  className = "",
  color = "96, 165, 250",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-md hover:border-slate-300 ${className}`}
      style={{ ["--c" as string]: color }}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(var(--c),0.10), transparent 45%)" }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
