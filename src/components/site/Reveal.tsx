import { motion } from "framer-motion";
import type { HTMLAttributes } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

export function Reveal({
  delay = 0,
  y = 16,
  x = 0,
  children,
  className,
  id,
}: HTMLAttributes<HTMLDivElement> & { delay?: number; y?: number; x?: number }) {
  const prefersReducedMotion = useMotionPreference();

  return (
    <motion.div
      id={id}
      className={className}
      initial={prefersReducedMotion ? false : { x, y }}
      animate={{ x: 0, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.65,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  outline,
  desc,
}: {
  eyebrow: string;
  title: string;
  outline?: string;
  desc?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow-decorated">{eyebrow}</p>
      <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
        {title} {outline}
      </h2>
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  outline,
  desc,
}: {
  eyebrow: string;
  title: string;
  outline: string;
  desc: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <SectionTitle eyebrow={eyebrow} title={title} outline={outline} desc={desc} />
      </Reveal>
    </section>
  );
}
