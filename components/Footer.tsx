import Link from "next/link";
import Logo from "./Logo";
import { InstagramIcon } from "./SocialIcons";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Plataformas SaaS prontas para usar e software sob medida para empresas que querem crescer com tecnologia.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Produtos</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}/`} className="text-slate-400 transition hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Empresa</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/#sob-medida" className="text-slate-400 transition hover:text-white">Software sob medida</Link></li>
            <li><Link href="/#processo" className="text-slate-400 transition hover:text-white">Como trabalhamos</Link></li>
            <li><Link href="/#contato" className="text-slate-400 transition hover:text-white">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Fale com a gente</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li><a href={`mailto:${site.email}`} className="transition hover:text-white">{site.email}</a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">WhatsApp {site.phone}</a></li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da IdeasFor" className="inline-flex items-center gap-2 transition hover:text-white">
                <InstagramIcon className="h-4 w-4" /> Instagram {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {site.legalName}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
