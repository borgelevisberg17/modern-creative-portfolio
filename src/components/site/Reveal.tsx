import type { HTMLMotionProps } from "framer-motion";

export function Reveal({ delay: _delay, y: _y, children, className, id }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return <div className={className} id={id}>{children}</div>;
}
export function SectionTitle({ eyebrow, title, outline, desc }: { eyebrow: string; title: string; outline?: string; desc?: string }) {
  return <div className="max-w-3xl"><p className="text-sm font-semibold text-primary">{eyebrow}</p><h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title} {outline}</h2>{desc && <p className="mt-4 text-muted-foreground">{desc}</p>}</div>;
}
export function PageHero({ eyebrow, title, outline, desc }: { eyebrow: string; title: string; outline: string; desc: string }) {
  return <section className="mx-auto max-w-6xl px-5 py-16"><SectionTitle eyebrow={eyebrow} title={title} outline={outline} desc={desc} /></section>;
}
