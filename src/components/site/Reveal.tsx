import { motion, type HTMLMotionProps } from "framer-motion";

export function Reveal({ delay = 0, y = 32, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
      {...props}
    />
  );
}

export function SectionTitle({ eyebrow, title, outline, desc }: { eyebrow: string; title: string; outline?: string; desc?: string }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">{"// "}{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
        {title} {outline && <span className="text-outline">{outline}</span>}
      </h2>
      {desc && <p className="mt-5 text-muted-foreground sm:text-lg">{desc}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, outline, desc }: { eyebrow: string; title: string; outline: string; desc: string }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-glow" />
      <div className="pointer-events-none absolute inset-0 grid-lines" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">{"// "}{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-7xl">
            <span className="text-gradient">{title}</span>
            <br />
            <span className="text-outline">{outline}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{desc}</p>
        </Reveal>
      </div>
    </section>
  );
}
