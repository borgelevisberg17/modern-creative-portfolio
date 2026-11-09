import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/site-data";
import { useMotionPreference } from "@/components/site/MotionPreference";
import { entranceInitialState, entranceTransition } from "@/lib/motion";

export function PageHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
}) {
  const prefersReducedMotion = useMotionPreference();

  return (
    <section className="page-header-section">
      <motion.div
        className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20"
        initial={entranceInitialState(prefersReducedMotion, 10)}
        animate={{ y: 0, opacity: 1 }}
        transition={entranceTransition(prefersReducedMotion, 0.52)}
      >
        {eyebrow && <p className="eyebrow-decorated">{eyebrow}</p>}
        <h1 className="page-header-title text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {desc && (
          <p className="page-header-desc mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            {desc}
          </p>
        )}
      </motion.div>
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
  const prefersReducedMotion = useMotionPreference();

  return (
    <motion.div
      className="mx-auto max-w-2xl text-center"
      initial={entranceInitialState(prefersReducedMotion, 8)}
      animate={{ y: 0, opacity: 1 }}
      transition={entranceTransition(prefersReducedMotion, 0.5)}
    >
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      {desc && <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{desc}</p>}
      {link && (
        <div className="mt-4 flex justify-center">
          <Link
            to={link.to}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            {link.label}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </motion.div>
  );
}

export function CtaBand({
  title = "Vamos levar o seu negócio ao próximo nível.",
}: {
  title?: string;
}) {
  const prefersReducedMotion = useMotionPreference();

  return (
    <section className="cta-band">
      <motion.div
        className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center"
        initial={entranceInitialState(prefersReducedMotion, 10)}
        animate={{ y: 0, opacity: 1 }}
        transition={entranceTransition(prefersReducedMotion, 0.54)}
      >
        <h2 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl">
          {title}
        </h2>
        <motion.a
          href={company.calendlyHref}
          target="_blank"
          rel="noreferrer"
          className="cta-band-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          whileHover={prefersReducedMotion ? {} : { y: -2 }}
          whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 26, mass: 0.65 }}
        >
          Marcar Reunião <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
