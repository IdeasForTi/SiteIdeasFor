import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-5 text-center">
      <div>
        <p className="text-brand font-display text-7xl font-bold">404</p>
        <p className="mt-4 text-slate-600">Esta página não existe.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-slate-900 px-6 py-3 font-semibold text-white">Voltar ao início</Link>
      </div>
    </section>
  );
}
