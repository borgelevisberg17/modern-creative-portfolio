import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/site-data";

export function PageHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <section className="border-b bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.1] sm:text-6xl">
          {title}
        </h1>
        {desc && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{desc}</p>
        )}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  link,
}: {
  eyebrow?: string;
  title: string;
  link?: { to: "/servicos" | "/portfolio" | "/sobre" | "/contacto"; label: string };
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      </div>
      {link && (
        <Link
          to={link.to}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          {link.label}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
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
    <section className="bg-primary">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center">
        <h2 className="max-w-xl text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl">
          {title}
        </h2>
        <Button asChild size="lg" variant="secondary">
          <a href={company.calendlyHref} target="_blank" rel="noreferrer">
            Book a Call <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
