import { useState, type ReactNode } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/site-data";
import logo from "@/assets/cachiluvia-logo.png.asset.json";

const nav = [
  { href: "/#sobre", label: "A empresa" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#solucoes", label: "Soluções" },
  { href: "/#contacto", label: "Contacto" },
];

export function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={logo.url} alt={company.name} className={`${className} w-auto`} width={180} height={76} />;
}

export function CtaButton({ children, ghost }: { to?: "/contacto" | "/portfolio" | "/precos" | "/servicos"; children: ReactNode; ghost?: boolean }) {
  return <Button asChild variant={ghost ? "outline" : "default"} size="lg"><a href="/#contacto">{children}<ArrowUpRight /></a></Button>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="/" aria-label="Início"><Logo className="h-10 sm:h-12" /></a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {nav.map(n => <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">{n.label}</a>)}
        </nav>
        <Button asChild className="hidden md:inline-flex"><a href={company.whatsappHref} target="_blank" rel="noreferrer">Falar connosco<ArrowUpRight /></a></Button>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-nav">{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-nav" aria-label="Navegação móvel" className="border-t px-5 py-4 md:hidden">{nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium">{n.label}</a>)}</nav>}
    </header>
  );
}

export function Footer() {
  return <footer className="border-t bg-background"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-8 sm:flex-row"><p className="text-sm font-semibold">{company.name} <span className="font-normal text-muted-foreground">· {company.location}</span></p><p className="text-xs text-muted-foreground">© {new Date().getFullYear()} · Gestão e Serviços, Lda.</p></div></footer>;
}
