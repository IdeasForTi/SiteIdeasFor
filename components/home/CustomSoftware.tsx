import SectionHeading from "../SectionHeading";
import SpotlightCard from "../SpotlightCard";
import Reveal from "../Reveal";
import Counter from "../Counter";
import Icon from "../Icon";

const services = [
  { icon: "Monitor", title: "Sistemas Web", text: "Plataformas robustas e escaláveis, com painéis, dashboards e integrações sob medida.", span: "md:col-span-2" },
  { icon: "Smartphone", title: "Aplicativos Mobile", text: "Apps para iOS e Android com experiência fluida e performática." },
  { icon: "ShoppingCart", title: "Automação Comercial", text: "PDV, estoque e processos comerciais integrados." },
  { icon: "Plug", title: "Integrações & APIs", text: "Conectamos ERPs, gateways, prefeituras e sistemas legados." },
  { icon: "Globe", title: "Sites Institucionais", text: "Presença digital rápida, responsiva e otimizada para SEO." },
  { icon: "Zap", title: "SaaS do zero", text: "Do MVP à escala: a mesma experiência que construiu o NFS-e ONE, o iFlow e o Invest Pro.", span: "md:col-span-2" },
];

const stats = [
  { to: 150, suffix: "+", label: "Projetos entregues" },
  { to: 10, suffix: "+", label: "Anos de experiência" },
  { to: 98, suffix: "%", label: "Clientes satisfeitos" },
  { to: 3, suffix: "", label: "Plataformas próprias no ar" },
];

export default function CustomSoftware() {
  return (
    <section id="sob-medida" className="relative overflow-hidden bg-slate-50 px-5 py-28 sm:px-8">
      <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000,transparent)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          tag="Software sob medida"
          accent="#ea580c"
          title={
            <>
              Sua ideia, construída por <span className="text-brand">quem constrói produto.</span>
            </>
          }
          sub="Usamos a mesma engenharia das nossas plataformas para criar sistemas sob medida, do briefing ao go-live e além."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className={s.span ?? ""}>
              <SpotlightCard className="h-full p-7" color="249, 115, 22">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-orange-500/20 to-violet-500/20 text-orange-600">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl border border-slate-200 bg-white p-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-brand font-display text-4xl font-bold sm:text-5xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
