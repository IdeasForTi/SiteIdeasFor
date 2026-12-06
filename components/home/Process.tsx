"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const steps = [
  { title: "Descoberta", text: "Mergulhamos no seu negócio para mapear dores e oportunidades reais." },
  { title: "Proposta", text: "Escopo, arquitetura, cronograma e investimento claros, sem surpresas." },
  { title: "Desenvolvimento", text: "Sprints ágeis com entregas parciais e demos regulares." },
  { title: "Testes & QA", text: "Testes automatizados e manuais antes de qualquer publicação." },
  { title: "Deploy", text: "Publicação segura em infraestrutura de alta disponibilidade." },
  { title: "Evolução", text: "Monitoramento, manutenção e novas features conforme você cresce." },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="processo" className="px-5 py-28 sm:px-8">
      <SectionHeading tag="Como trabalhamos" title="Do briefing ao go-live" sub="Um processo claro para você saber exatamente onde seu projeto está." />
      <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute bottom-0 left-[19px] top-0 w-px bg-slate-200 sm:left-1/2" />
        <motion.div style={{ height: h }} className="absolute left-[19px] top-0 w-px bg-gradient-to-b from-blue-500 via-violet-500 to-orange-500 sm:left-1/2" />
        <div className="space-y-12">
          {steps.map((s, i) => (
            <Reveal key={s.title} className={`relative grid items-center gap-6 pl-14 sm:grid-cols-2 sm:pl-0 ${i % 2 ? "" : "sm:text-right"}`}>
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-slate-300 bg-white font-display text-sm font-bold text-slate-900 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={i % 2 ? "sm:col-start-2 sm:pl-12" : "sm:pr-12"}>
                <h3 className="font-display text-xl font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-slate-600">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
