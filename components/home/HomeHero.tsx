"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import Aurora from "../Aurora";
import NfseVisual from "../visuals/NfseVisual";
import IflowVisual from "../visuals/IflowVisual";
import InvestVisual from "../visuals/InvestVisual";

const words = ["notas fiscais", "projetos", "investimentos", "seu negócio"];

export default function HomeHero() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const l1x = useTransform(sx, (v) => v * -20);
  const l1y = useTransform(sy, (v) => v * -20);
  const l2x = useTransform(sx, (v) => v * 30);
  const l2y = useTransform(sy, (v) => v * 30);
  const l3x = useTransform(sx, (v) => v * -40);
  const l3y = useTransform(sy, (v) => v * 25);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
        ref.current!.style.setProperty("--sx", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
      className="relative isolate overflow-hidden"
    >
      <Aurora />
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent)]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{ background: "radial-gradient(600px circle at var(--sx,50%) var(--sy,30%), rgba(124,58,237,0.12), transparent 50%)" }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-32 lg:pt-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-orange-600" />
            3 plataformas no ar · software sob medida
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[2.6rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl lg:text-[3.6rem] xl:text-7xl"
          >
            <span className="block sm:whitespace-nowrap">Tecnologia que faz</span>
            <span className="relative block h-[1.2em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[i]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-brand absolute left-0 top-0 block whitespace-nowrap"
                >
                  {words[i]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block">fluírem.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600"
          >
            Emita NFS-e no piloto automático, organize o trabalho da sua equipe e invista com método. Plataformas prontas para usar, criadas pela
            IdeasFor, e software sob medida quando você precisa de algo único.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="#produtos"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-4 font-semibold text-white transition hover:bg-slate-800 hover:shadow-xl"
            >
              Conhecer as plataformas
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="#sob-medida"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-900 backdrop-blur transition hover:bg-slate-100"
            >
              Quero um software sob medida
            </Link>
          </motion.div>
        </div>

        {/* Colagem de produtos com parallax */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[520px]"
        >
          <motion.div style={{ x: l1x, y: l1y }} className="absolute left-0 top-0 w-[78%] rotate-[-3deg]">
            <IflowVisual compact />
          </motion.div>
          <motion.div style={{ x: l2x, y: l2y }} className="absolute right-0 top-[30%] w-[62%] rotate-[3deg]">
            <NfseVisual compact />
          </motion.div>
          <motion.div style={{ x: l3x, y: l3y }} className="absolute bottom-0 left-[6%] w-[56%] rotate-[-2deg]">
            <InvestVisual compact />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
