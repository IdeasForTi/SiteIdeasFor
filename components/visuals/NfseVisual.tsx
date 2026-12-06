"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";

const json = `POST /api/integracao/nfse/lote
{
  "cnpjPrestador": "12345678000199",
  "rps": [{
    "valorServicos": 4500.00,
    "codigoServicoNacional": "010101",
    "discriminacao": "Consultoria em TI",
    "tributos": { "ibs": "auto", "cbs": "auto" }
  }]
}`;

const stages = ["Assinando XML", "Transmitindo à prefeitura", "NFS-e autorizada", "XML e DANFSe disponíveis"];

export default function NfseVisual({ compact = false }: { compact?: boolean }) {
  const [chars, setChars] = useState(0);
  const [stage, setStage] = useState(-1);

  useEffect(() => {
    let raf: ReturnType<typeof setTimeout>;
    if (chars < json.length) {
      raf = setTimeout(() => setChars((c) => Math.min(json.length, c + 3)), 18);
    } else if (stage < stages.length - 1) {
      raf = setTimeout(() => setStage((s) => s + 1), 750);
    } else {
      raf = setTimeout(() => {
        setChars(0);
        setStage(-1);
      }, 3500);
    }
    return () => clearTimeout(raf);
  }, [chars, stage]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a1020]/90 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-xs text-slate-500">nfse.ideasfor.com.br · API</span>
      </div>
      <pre className={`overflow-hidden px-5 py-4 font-mono leading-relaxed text-blue-200 ${compact ? "h-40 text-[10px]" : "h-64 text-xs sm:text-[13px]"}`}>
        <code>
          {json.slice(0, chars)}
          <span className="caret text-blue-400">▍</span>
        </code>
      </pre>
      <div className="space-y-2 border-t border-white/5 bg-white/[0.02] px-5 py-4">
        {stages.map((s, i) => (
          <div key={s} className={`flex items-center gap-2.5 text-xs transition-opacity ${i <= stage ? "opacity-100" : "opacity-30"}`}>
            <AnimatePresence mode="wait" initial={false}>
              {i < stage || (i === stage && i === stages.length - 1) ? (
                <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} className="grid h-4 w-4 place-items-center rounded-full bg-emerald-500 text-ink">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </motion.span>
              ) : i === stage ? (
                <Loader2 key="ld" className="h-4 w-4 animate-spin text-blue-400" />
              ) : (
                <span key="no" className="h-4 w-4 rounded-full border border-white/20" />
              )}
            </AnimatePresence>
            <span className={i === 2 && stage >= 2 ? "font-semibold text-emerald-300" : "text-slate-300"}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
