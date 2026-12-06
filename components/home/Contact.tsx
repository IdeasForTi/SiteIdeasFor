"use client";
import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "../Reveal";
import { InstagramIcon } from "../SocialIcons";
import { WhatsAppIcon } from "../WhatsAppFloat";

const subjects = ["NFS-e ONE", "iFlow", "Invest Pro", "Sistema Web", "Aplicativo Mobile", "Automação Comercial", "Site Institucional", "Integração / API", "Consultoria"];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch(site.contactApi, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": site.contactApiKey },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15";

  return (
    <section id="contato" className="relative overflow-hidden px-5 py-28 sm:px-8">
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-violet-400/15 blur-[120px]" />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700">Contato</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Vamos tirar sua <span className="text-brand">ideia do papel?</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">Conte o que você precisa. Respondemos rápido, sem jargão e com uma proposta clara.</p>
          <div className="mt-10 space-y-4">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-600">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-slate-600">WhatsApp</span>
                <span className="font-semibold text-slate-900">{site.phone}</span>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-500/15 text-blue-600">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-slate-600">E-mail</span>
                <span className="font-semibold text-slate-900">{site.email}</span>
              </span>
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-pink-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-slate-600">Instagram</span>
                <span className="font-semibold text-slate-900">{site.instagramHandle}</span>
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="border-glow space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8" style={{ ["--accent" as string]: "167, 139, 250" }}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="nome" required placeholder="Seu nome" className={field} />
              <input name="email" type="email" required placeholder="seu@email.com" className={field} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="empresa" placeholder="Empresa" className={field} />
              <select name="assunto" defaultValue="" className={`${field} appearance-none`}>
                <option value="" disabled>
                  Assunto
                </option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <textarea name="mensagem" required rows={5} placeholder="Conte um pouco sobre o seu projeto ou necessidade..." className={field} />
            <button
              disabled={status === "sending"}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-orange-500 bg-[length:200%_100%] px-6 py-4 font-semibold text-white transition-all duration-500 hover:bg-[position:100%_0] disabled:opacity-60"
            >
              {status === "sending" ? "Enviando..." : "Enviar mensagem"}
              <Send className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </button>
            {status === "ok" && <p className="text-sm text-emerald-700">✓ Mensagem enviada! Retornaremos em breve.</p>}
            {status === "error" && <p className="text-sm text-rose-600">Não foi possível enviar agora. Tente pelo WhatsApp.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
