import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/site-data";

export function PageHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
}) {
  return (
    <section className="page-header-section">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
        <h1 className="page-header-title text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {desc && <p className="page-header-desc mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">{desc}</p>}
      </div>
    </section>
  );
}

export function SectionHead({
  title,
  desc,
  link,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  link?: { to: "/servicos" | "/portfolio" | "/sobre" | "/contacto"; label: string };
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {desc && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {desc}
        </p>
      )}
      {link && (
        <div className="mt-4 flex justify-center">
          <Link
            to={link.to}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
          >
            {link.label}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function CtaBand({
  title = "Vamos levar o seu negócio ao próximo nível.",
}: {
  title?: string;
}) {
  return (
    <section className="cta-band">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center">
        <h2 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl">
          {title}
        </h2>
        <a
          href={company.calendlyHref}
          target="_blank"
          rel="noreferrer"
          className="cta-band-button"
        >
          Marcar Reunião <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
