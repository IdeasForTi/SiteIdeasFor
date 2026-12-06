"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import Icon from "./Icon";
import { nav } from "@/lib/site";
import { products } from "@/lib/products";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled ? "border-b border-slate-200 bg-white/75 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            <li className="relative" onMouseEnter={() => setProdOpen(true)} onMouseLeave={() => setProdOpen(false)}>
              <button
                className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
                aria-expanded={prodOpen}
                onClick={() => setProdOpen((v) => !v)}
              >
                Produtos <ChevronDown className={`h-4 w-4 transition ${prodOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {prodOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                      {products.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/${p.slug}/`}
                          onClick={() => setProdOpen(false)}
                          className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-100"
                        >
                          <span
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
                            style={{ background: `rgba(${p.colorRgb},0.15)`, color: p.color }}
                          >
                            <Icon name={p.icon} className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block font-semibold text-slate-900">{p.name}</span>
                            <span className="block text-sm text-slate-600">{p.tagline}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            {nav.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/#contato"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(249,115,22,0.35)] transition hover:scale-[1.03] sm:inline-flex"
            >
              Fale com a gente <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
        <motion.div style={{ scaleX: progress }} className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-orange-500" />
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex h-[72px] items-center justify-between px-5">
              <Logo />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-900" aria-label="Fechar menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.div
              className="px-5 pt-4"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Produtos</p>
              {products.map((p) => (
                <motion.div key={p.slug} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                  <Link href={`/${p.slug}/`} onClick={() => setOpen(false)} className="mb-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: `rgba(${p.colorRgb},0.15)`, color: p.color }}>
                      <Icon name={p.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-slate-900">{p.name}</span>
                      <span className="block text-sm text-slate-600">{p.category}</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-6 space-y-1">
                {nav.slice(1).map((item) => (
                  <motion.div key={item.href} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                    <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl font-semibold text-slate-900">
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <Link
                href="/#contato"
                onClick={() => setOpen(false)}
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 font-semibold text-white"
              >
                Fale com a gente <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
