import { motion, useInView } from "framer-motion";
import { useRef, type HTMLAttributes } from "react";

export function Reveal({
  delay = 0,
  y = 24,
  children,
  className,
  id,
}: HTMLAttributes<HTMLDivElement> & { delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.div
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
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
      <SectionTitle eyebrow={eyebrow} title={title} outline={outline} desc={desc} />
    </section>
  );
}
