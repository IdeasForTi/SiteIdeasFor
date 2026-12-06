import Link from "next/link";

export default function Logo({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="IdeasFor — início">
      <img src="/img/logo-mark.webp" alt="" width={40} height={40} className="h-10 w-10 object-contain transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>
          Ideas<span className="text-orange-500">For</span>
        </span>
        <span className={`mt-1 block text-[0.6rem] font-medium uppercase tracking-[0.25em] ${dark ? "text-slate-400" : "text-slate-500"}`}>Soluções em TI</span>
      </span>
    </Link>
  );
}
