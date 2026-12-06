"use client";
import { useEffect, useId, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { MessageSquare, Paperclip, CheckSquare } from "lucide-react";

type Card = { id: string; title: string; tag: string; tagColor: string; who: string };

const initial: Record<string, Card[]> = {
  "A Fazer": [
    { id: "a", title: "Validar fluxo de login", tag: "Alta", tagColor: "#f87171", who: "MS" },
    { id: "b", title: "Campanha de lançamento", tag: "Marketing", tagColor: "#fbbf24", who: "AC" },
  ],
  "Em Andamento": [{ id: "c", title: "Dashboard de KPIs", tag: "Produto", tagColor: "#a78bfa", who: "VB" }],
  Concluído: [{ id: "d", title: "Modelagem do banco", tag: "Entregue", tagColor: "#34d399", who: "TC" }],
};

const cols = Object.keys(initial);

export default function IflowVisual({ compact = false }: { compact?: boolean }) {
  const [board, setBoard] = useState(initial);
  const [step, setStep] = useState(0);
  const gid = useId();

  useEffect(() => {
    const t = setTimeout(() => {
      setBoard((prev) => {
        const next: Record<string, Card[]> = Object.fromEntries(Object.entries(prev).map(([k, v]) => [k, [...v]]));
        // move o primeiro card de "Em Andamento" para "Concluído" e o primeiro de "A Fazer" para "Em Andamento"
        if (step % 3 === 2) return initial;
        const doing = next["Em Andamento"].shift();
        if (doing) next["Concluído"].unshift({ ...doing, tag: "Entregue", tagColor: "#34d399" });
        const todo = next["A Fazer"].shift();
        if (todo) next["Em Andamento"].unshift(todo);
        return next;
      });
      setStep((s) => s + 1);
    }, 2200);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0a1f]/90 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <span className="text-xs font-semibold text-white">Lançamento do Produto · Q3</span>
        <span className="flex -space-x-2">
          {["VB", "AC", "MS"].map((w, i) => (
            <span key={w} className="grid h-6 w-6 place-items-center rounded-full border-2 border-[#0d0a1f] text-[9px] font-bold text-white" style={{ background: ["#7c3aed", "#2563eb", "#f97316"][i] }}>
              {w}
            </span>
          ))}
        </span>
      </div>
      <LayoutGroup id={gid}>
        <div className={`grid grid-cols-3 gap-2 p-3 ${compact ? "h-52" : "h-80"}`}>
          {cols.map((col) => (
            <div key={col} className="rounded-xl bg-white/[0.03] p-2">
              <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {col}
                <span className="rounded bg-white/10 px-1.5 text-slate-300">{board[col].length}</span>
              </div>
              <div className="space-y-2">
                {board[col].map((c) => (
                  <motion.div
                    layout
                    layoutId={c.id}
                    key={c.id}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className="rounded-lg border border-white/10 bg-[#171233] p-2.5 shadow-lg"
                  >
                    <span className="rounded px-1.5 py-0.5 text-[9px] font-semibold" style={{ background: `${c.tagColor}22`, color: c.tagColor }}>
                      {c.tag}
                    </span>
                    <p className={`mt-1.5 font-medium leading-snug text-white ${compact ? "text-[10px]" : "text-xs"}`}>{c.title}</p>
                    {!compact && (
                      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="flex gap-2">
                          <MessageSquare className="h-3 w-3" />
                          <CheckSquare className="h-3 w-3" />
                          <Paperclip className="h-3 w-3" />
                        </span>
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-violet-600 text-[8px] font-bold text-white">{c.who}</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}
