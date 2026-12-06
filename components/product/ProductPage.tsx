import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/lib/products";
import { products } from "@/lib/products";
import Aurora from "../Aurora";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import SpotlightCard from "../SpotlightCard";
import ProductVisual from "../ProductVisual";
import TiltCard from "../TiltCard";
import Faq from "../Faq";
import Icon from "../Icon";

export default function ProductPage({ p }: { p: Product }) {
  const others = products.filter((o) => o.slug !== p.slug);
  const btn = { background: p.color, boxShadow: `0 10px 40px rgba(${p.colorRgb},0.35)` };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: p.seoDescription,
    url: p.url,
    publisher: { "@type": "Organization", name: "IdeasFor Soluções em TI" },
    offers: p.plans.map((pl) => ({
      "@type": "Offer",
      name: pl.name,
      priceCurrency: "BRL",
      price: pl.price.replace(/[^\d,]/g, "").replace(",", ".") || "0",
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <Aurora colors={[p.color, "#7c3aed", "#0ea5e9"]} />
        <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-2 lg:pt-20">
          <Reveal>
            <Link href="/#produtos" className="text-sm text-slate-600 transition hover:text-slate-900">
              ← Todas as plataformas
            </Link>
            <div className="mt-6 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: `rgba(${p.colorRgb},0.15)`, color: p.color, boxShadow: `0 0 40px rgba(${p.colorRgb},0.3)` }}>
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <span className="font-display text-2xl font-bold text-slate-900">{p.name}</span>
            </div>
            <p className="mt-6 inline-flex rounded-full border px-4 py-1.5 text-xs font-semibold" style={{ color: p.color, borderColor: `rgba(${p.colorRgb},0.4)`, background: `rgba(${p.colorRgb},0.08)` }}>
              {p.heroBadge}
            </p>
            <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
              {p.heroTitle[0]}
              <br />
              <span className={`bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent`}>{p.heroTitle[1]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{p.heroText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold text-white transition hover:scale-[1.03]" style={btn}>
                {p.cta} <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#planos" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-900 transition hover:bg-slate-100">
                Ver planos
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <Check className="h-4 w-4" style={{ color: p.color }} /> {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="absolute -inset-10 -z-10 rounded-full blur-3xl" style={{ background: `radial-gradient(circle, rgba(${p.colorRgb},0.25), transparent 65%)` }} />
            <TiltCard>
              <ProductVisual slug={p.slug} />
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* RECURSOS */}
      <section className="px-5 py-24 sm:px-8">
        <SectionHeading tag="Recursos" accent={p.color} title={<>Tudo o que você precisa, <span className={`bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent`}>em um só lugar</span></>} />
        <div className="mx-auto mt-14 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <SpotlightCard className="h-full p-7" color={p.colorRgb}>
                <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `rgba(${p.colorRgb},0.15)`, color: p.color }}>
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <SectionHeading tag="Como funciona" accent={p.color} title="Simples do primeiro clique ao resultado" />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-4">
          {p.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="relative">
              <p className={`bg-gradient-to-r ${p.gradient} bg-clip-text font-display text-6xl font-bold text-transparent opacity-80`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-slate-600">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PARA QUEM */}
      <section className="px-5 py-24 sm:px-8">
        <SectionHeading tag="Para quem é" accent={p.color} title={`Feito para quem precisa de ${p.slug === "invest" ? "decisões melhores" : "resultado"}`} />
        <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
                <Icon name={a.icon} className="h-6 w-6" style={{ color: p.color }} />
                <h3 className="mt-4 font-semibold text-slate-900">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="relative overflow-hidden bg-slate-50 px-5 py-24 sm:px-8">
        <div className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full blur-[120px]" style={{ background: `rgba(${p.colorRgb},0.12)` }} />
        <div className="relative">
          <SectionHeading tag="Planos" accent={p.color} title="Escolha como começar" />
          <div className={`mx-auto mt-14 grid gap-5 ${p.plans.length === 1 ? "max-w-md" : "max-w-6xl md:grid-cols-3"}`}>
            {p.plans.map((pl, i) => (
              <Reveal key={pl.name} delay={i * 0.08}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl border p-8 ${pl.highlight ? "border-glow bg-white shadow-lg" : "border-slate-200 bg-white"}`}
                  style={pl.highlight ? { ["--accent" as string]: p.colorRgb, borderColor: `rgba(${p.colorRgb},0.4)` } : undefined}
                >
                  {pl.highlight && p.plans.length > 1 && (
                    <span className="absolute -top-3 left-8 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: p.color }}>
                      Mais popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold text-slate-900">{pl.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{pl.desc}</p>
                  <p className="mt-6 font-display text-4xl font-bold text-slate-900">
                    {pl.price}
                    <span className="ml-1 text-sm font-normal text-slate-600">{pl.period}</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {pl.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: p.color }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:scale-[1.02] ${pl.highlight ? "text-white" : "border border-slate-300 text-slate-900 hover:bg-slate-100"}`}
                    style={pl.highlight ? btn : undefined}
                  >
                    {pl.cta} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          {p.plansNote && <p className="mt-8 text-center text-sm text-slate-600">{p.plansNote}</p>}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-24 sm:px-8">
        <SectionHeading tag="Dúvidas frequentes" accent={p.color} title="Perguntas frequentes" />
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <Faq items={p.faq} color={p.color} />
          {p.disclaimer && <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">{p.disclaimer}</p>}
        </Reveal>
      </section>

      {/* CTA FINAL */}
      <section className="px-5 pb-24 sm:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-slate-200 p-10 text-center sm:p-16" style={{ background: `linear-gradient(135deg, rgba(${p.colorRgb},0.16), rgba(124,58,237,0.08) 50%, #ffffff)` }}>
          <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-5xl">Pronto para começar com o {p.name}?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-700">{p.priceHint}</p>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white transition hover:scale-[1.03]" style={btn}>
            {p.cta} <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </section>

      {/* OUTROS PRODUTOS */}
      <section className="border-t border-slate-200 px-5 py-20 sm:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Conheça também</p>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/${o.slug}/`} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300">
              <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: `rgba(${o.colorRgb},0.15)`, color: o.color }}>
                <Icon name={o.icon} className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-slate-900">{o.name}</span>
                <span className="block text-sm text-slate-600">{o.tagline}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-slate-500 transition group-hover:translate-x-1 group-hover:text-slate-900" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
