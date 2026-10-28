import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/site-data";
import logo from "@/assets/cachiluvia-logo.png.asset.json";

const nav = [
  { to: "/servicos", label: "Serviços" },
  { to: "/portfolio", label: "Portfólio" },
  { to: "/sobre", label: "A empresa" },
] as const;

export function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={logo.url} alt={company.name} className={`${className} w-auto`} width={180} height={76} />;
}

const linkCls = "text-sm font-medium text-muted-foreground transition-colors hover:text-primary";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" aria-label="Início"><Logo className="h-10 sm:h-12" /></Link>
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {nav.map(n => <Link key={n.to} to={n.to} className={linkCls} activeProps={{ className: "text-primary" }}>{n.label}</Link>)}
        </nav>
        <Button asChild className="hidden md:inline-flex"><Link to="/contacto">Contacto<ArrowUpRight /></Link></Button>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-nav">{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-nav" aria-label="Navegação móvel" className="border-t px-5 py-4 md:hidden">
        {[...nav, { to: "/contacto", label: "Contacto" } as const].map(n => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium">{n.label}</Link>)}
      </nav>}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div><Logo className="h-12" /><p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{company.description}</p></div>
        <div><p className="text-sm font-semibold">Navegação</p><ul className="mt-4 grid gap-2">{[...nav, { to: "/contacto", label: "Contacto" } as const].map(n => <li key={n.to}><Link to={n.to} className={linkCls}>{n.label}</Link></li>)}</ul></div>
        <div><p className="text-sm font-semibold">Contacto</p><ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
          <li><a href={company.phoneHref} className="hover:text-primary">+244 {company.phone}</a></li>
          <li><a href={`mailto:${company.email}`} className="hover:text-primary">{company.email}</a></li>
          <li>{company.location}</li>
        </ul></div>
      </div>
      <div className="border-t"><p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} {company.name} · Gestão e Serviços, Lda.</p></div>
    </footer>
  );
}
