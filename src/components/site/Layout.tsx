import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "@/assets/cachiluvia-logo.png.asset.json";

const nav = [
  { to: "/", label: "Início" },
  { to: "/servicos", label: "Serviços" },
  { to: "/portfolio", label: "Portfólio" },
  { to: "/precos", label: "Preços" },
  { to: "/sobre", label: "Sobre" },
] as const;

export function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={logo.url} alt="Cachilúvia Soluções" className={`${className} w-auto`} width={180} height={76} />;
}

export function CtaButton({ to = "/contacto", children, ghost }: { to?: "/contacto" | "/portfolio" | "/precos" | "/servicos"; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      to={to}
      className={
        ghost
          ? "group inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold transition hover:border-cyan"
          : "group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-foreground shadow-glow transition hover:scale-[1.03]"
      }
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={{ scaleX }} className="h-0.5 origin-left bg-brand" />
      <div className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all sm:px-6 ${scrolled ? "glass mx-3 sm:mx-auto" : ""}`}>
        <Link to="/" className="shrink-0" aria-label="Início">
          <Logo className="h-9 sm:h-11" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground"
              activeProps={{ className: "rounded-full px-4 py-2 text-sm text-foreground bg-accent" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block"><CtaButton>Pedir proposta</CtaButton></div>
        <button className="rounded-full glass p-2.5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="glass mx-3 mt-2 flex flex-col gap-1 rounded-3xl p-4 lg:hidden">
            {[...nav, { to: "/contacto", label: "Contacto" } as const].map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-display text-lg hover:bg-accent">
                {n.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t">
      <div className="pointer-events-none absolute inset-0 grid-lines" />
      <div className="relative mx-auto max-w-6xl px-5 py-16">
        <p className="font-display text-[13vw] font-bold leading-none text-outline sm:text-[9rem]">CACHILÚVIA</p>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo className="h-12" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">Tecnologia que transforma. Gestão que organiza. Soluções que impulsionam o crescimento.</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan">Navegação</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-foreground">{n.label}</Link></li>)}
              <li><Link to="/contacto" className="hover:text-foreground">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Luanda, Angola</li>
              <li><a href="https://borgelevisberg.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-foreground">Portfólio profissional ↗</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t pt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Cachiluvia Soluções – Gestão e Serviços, Lda. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
