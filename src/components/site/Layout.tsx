import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import { company } from "@/lib/site-data";

const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre Nós" },
  { to: "/servicos", label: "Serviços" },
  { to: "/portfolio", label: "Projetos" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/cachiluvia-logo.png"
      alt="Cachilúvia Soluções — Gestão e Serviços, Lda."
      className={className}
      width={1833}
      height={559}
    />
  );
}

const footerLinkClass = "site-footer-link";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="reference-header">
      <div className="reference-header-inner">
        <Link to="/" aria-label="Cachilúvia Soluções — Início" className="reference-brand">
          <Logo className="reference-logo" />
        </Link>

        <nav aria-label="Navegação principal" className="reference-nav">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="reference-nav-link"
              activeProps={{ className: "reference-nav-link is-active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="reference-header-actions">
          <Link to="/contacto" className="reference-login">
            <LogIn aria-hidden="true" />
            <span>Entrar</span>
          </Link>
          <Link to="/contacto" className="reference-header-cta">
            <span>Começar Agora</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="reference-menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Navegação móvel" className="reference-mobile-nav">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="reference-mobile-link"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contacto" onClick={() => setOpen(false)} className="reference-mobile-cta">
            Começar Agora <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div>
          <Link to="/" aria-label="Cachilúvia Soluções — Início">
            <Logo className="h-auto w-56" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {company.description}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Navegação</p>
          <ul className="mt-4 grid gap-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={footerLinkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contacto</p>
          <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
            <li>
              <a href={company.phoneHref} className={footerLinkClass}>
                +244 {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className={footerLinkClass}>
                {company.email}
              </a>
            </li>
            <li>{company.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {company.name} · Gestão &amp; Negócios, Lda.
        </p>
      </div>
    </footer>
  );
}
