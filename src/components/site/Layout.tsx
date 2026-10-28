import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
          <a
            href={company.calendlyHref}
            className="reference-header-cta"
            target="_blank"
            rel="noreferrer"
          >
            <span>Book a Call</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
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
          <a
            href={company.calendlyHref}
            onClick={() => setOpen(false)}
            className="reference-mobile-cta"
            target="_blank"
            rel="noreferrer"
          >
            Book a Call <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={company.whatsappHref}
      className="whatsapp-fab"
      aria-label="Falar connosco pelo WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="whatsapp-fab-icon" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
        <path d="M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.896a9.825 9.825 0 0 1 2.893 6.995c-.002 5.45-4.437 9.887-9.889 9.887m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89a11.83 11.83 0 0 0 1.58 5.945L.05 24l6.304-1.654a11.882 11.882 0 0 0 5.69 1.449h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.417Z" />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="site-footer-cta mx-auto max-w-6xl px-5">
          <div>
            <p className="eyebrow-label">Pronto para avançar?</p>
            <h2>Vamos transformar a próxima ideia num resultado concreto.</h2>
          </div>
          <a
            href={company.calendlyHref}
            target="_blank"
            rel="noreferrer"
            className="site-footer-cta-button"
          >
            Book a Call <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="site-footer-content mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
          <div>
            <Link to="/" aria-label="Cachilúvia Soluções — Início">
              <Logo className="site-footer-logo h-auto w-56" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{company.description}</p>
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
            <ul className="mt-4 grid gap-2 text-sm">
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
        <div className="site-footer-bottom">
          <p className="mx-auto flex max-w-6xl justify-between gap-4 px-5 py-6 text-xs">
            © {new Date().getFullYear()} {company.name} · Gestão &amp; Negócios, Lda.
            <span>Luanda · Angola</span>
          </p>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
