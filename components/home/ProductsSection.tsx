"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { products } from "@/lib/products";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import ProductVisual from "../ProductVisual";
import Icon from "../Icon";

export default function ProductsSection() {
  return (
    <section id="produtos" className="relative overflow-x-clip px-5 py-28 sm:px-8">
      <SectionHeading
        tag="Nossas plataformas"
        title={
          <>
            Três produtos. <span className="text-brand">Um só propósito.</span>
          </>
        }
        sub="Resolver problemas reais de empresas, equipes e investidores com software simples, rápido e pronto para usar hoje."
      />

      <div className="mx-auto mt-20 max-w-7xl space-y-28">
        {products.map((p, idx) => (
          <div key={p.slug} className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: `rgba(${p.colorRgb},0.15)`, color: p.color, boxShadow: `0 0 40px rgba(${p.colorRgb},0.25)` }}>
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold text-slate-900">{p.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: p.color }}>
                    {p.category}
                  </p>
                </div>
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{p.tagline}</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{p.short}</p>
              <ul className="mt-6 space-y-3">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f.title} className="flex gap-3 text-slate-700">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: `rgba(${p.colorRgb},0.18)`, color: p.color }}>
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f.title}
                  </li>
                ))}
              </ul>
              <p className="mt-6 inline-block rounded-full border border-dashed border-slate-300 px-4 py-1.5 text-sm text-slate-700">{p.priceHint}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition hover:scale-[1.03]"
                  style={{ background: p.color, boxShadow: `0 10px 40px rgba(${p.colorRgb},0.35)` }}
                >
                  {p.cta} <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link href={`/${p.slug}/`} className="group inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100">
                  Ver detalhes <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="relative">
              <div className="absolute -inset-10 -z-10 rounded-full blur-3xl" style={{ background: `radial-gradient(circle, rgba(${p.colorRgb},0.22), transparent 65%)` }} />
              <ProductVisual slug={p.slug} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
