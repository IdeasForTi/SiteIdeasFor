"use client";
import { useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.6, ease: "easeOut" });
    return () => c.stop();
  }, [value, mv]);
  return <motion.span>{text}</motion.span>;
}

function Slider({ label, value, min, max, step, onChange, fmt }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmt: (n: number) => string }) {
  return (
    <label className="block">
      <span className="flex justify-between text-[11px] text-slate-400">
        {label} <span className="font-semibold text-white">{fmt(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-1.5 w-full cursor-pointer accent-teal-400"
      />
    </label>
  );
}

/** Simulador interativo do Preço Teto (Método Bazin) */
export default function InvestVisual({ compact = false }: { compact?: boolean }) {
  const [price, setPrice] = useState(28.5);
  const [dividend, setDividend] = useState(2.35);
  const [yieldTarget, setYieldTarget] = useState(6);

  const ceiling = dividend / (yieldTarget / 100);
  const margin = ((ceiling - price) / ceiling) * 100;
  const good = margin >= 0;


  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07141a]/90 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <span className="text-xs font-semibold text-white">Simulador Preço Teto · Bazin</span>
        <span className="rounded-full bg-teal-400/15 px-2 py-0.5 text-[10px] font-semibold text-teal-300">BBAS3 · exemplo</span>
      </div>
      <div className={`grid gap-4 p-4 ${compact ? "" : "sm:grid-cols-2 sm:p-5"}`}>
        {!compact && (
          <div className="space-y-4">
            <Slider label="Preço atual" value={price} min={10} max={60} step={0.5} onChange={setPrice} fmt={brl} />
            <Slider label="Dividendo anual" value={dividend} min={0.5} max={6} step={0.05} onChange={setDividend} fmt={brl} />
            <Slider label="Yield desejado" value={yieldTarget} min={4} max={12} step={0.5} onChange={setYieldTarget} fmt={(n) => `${n.toFixed(1)}% a.a.`} />
          </div>
        )}
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Preço teto calculado</p>
          <p className="mt-1 font-display text-3xl font-bold text-white">
            <AnimatedNumber value={ceiling} format={brl} />
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={`h-full rounded-full ${good ? "bg-gradient-to-r from-teal-400 to-emerald-400" : "bg-gradient-to-r from-rose-500 to-orange-400"}`}
              animate={{ width: `${Math.min(100, Math.max(6, (price / ceiling) * 100))}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
          <p className={`mt-3 text-sm font-semibold ${good ? "text-emerald-300" : "text-rose-300"}`}>
            {good ? "✓ Abaixo do teto" : "✗ Acima do teto"} · margem <AnimatedNumber value={margin} format={(n) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`} />
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg bg-white/[0.04] p-2">
              <p className="text-slate-500">Graham</p>
              <p className="font-semibold text-white">R$ 48,20</p>
            </div>
            <div className="rounded-lg bg-white/[0.04] p-2">
              <p className="text-slate-500">PEG Lynch</p>
              <p className="font-semibold text-white">0,34</p>
            </div>
          </div>
        </div>
      </div>
      {!compact && <p className="px-5 pb-4 text-[10px] text-slate-500">Arraste os controles. Valores ilustrativos, não são recomendação de investimento.</p>}
    </div>
  );
}
