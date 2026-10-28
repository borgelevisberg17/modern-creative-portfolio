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
  const footerServices = [
    "Software e aplicações",
    "Websites e landing pages",
    "IA, automação e dados",
    "Cloud e alojamento",
  ];
  const footerFocus = ["Tecnologia", "Gestão", "Cibersegurança", "Formação"];
  const footerResources = ["Portfólio", "Sobre nós", "Como trabalhamos", "Contacto"];

  return (
    <>
      <footer className="site-footer site-footer-reference">
        <div className="site-footer-reference-inner mx-auto max-w-6xl px-5">
          <div className="site-footer-talk">
            <h2>Vamos conversar!</h2>
            <a
              href={company.calendlyHref}
              target="_blank"
              rel="noreferrer"
              className="site-footer-talk-button"
            >
              Fale connosco <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="site-footer-columns">
            <div>
              <h3>Empresa</h3>
              <Link to="/sobre" className={footerLinkClass}>
                Sobre nós
              </Link>
              <Link to="/portfolio" className={footerLinkClass}>
                Projetos
              </Link>
              <Link to="/sobre#valores" className={footerLinkClass}>
                Valores
              </Link>
              <Link to="/contacto" className={footerLinkClass}>
                Contacto
              </Link>
            </div>
            <div>
              <h3>Serviços</h3>
              {footerServices.map((item) => (
                <Link key={item} to="/servicos" className={footerLinkClass}>
                  {item}
                </Link>
              ))}
            </div>
            <div>
              <h3>Áreas de foco</h3>
              {footerFocus.map((item) => (
                <Link key={item} to="/servicos" className={footerLinkClass}>
                  {item}
                </Link>
              ))}
            </div>
            <div>
              <h3>Recursos</h3>
              {footerResources.map((item) => (
                <Link
                  key={item}
                  to={
                    item === "Portfólio"
                      ? "/portfolio"
                    : item === "Sobre nós"
                        ? "/sobre"
                        : item === "Contacto"
                          ? "/contacto"
                          : "/servicos"
                  }
                  className={footerLinkClass}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="site-footer-reference-bottom mx-auto max-w-6xl px-5">
          <span>{company.name} © 2026</span>
          <a href={`mailto:${company.email}`} className={footerLinkClass}>
            Privacidade e contacto
          </a>
          <span>{company.location}</span>
          <a href={company.phoneHref} className={footerLinkClass}>
            +244 {company.phone}
          </a>
          <div className="site-footer-socials" aria-label="Contactos rápidos">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3A2.05 2.05 0 1 0 4.75 7.1 2.05 2.05 0 0 0 4.75 3ZM21 13.84C21 10.08 18.99 8.33 16.3 8.33c-2.2 0-3.18 1.2-3.73 2.04V8.5H9.08V21h3.49v-6.19c0-1.63.31-3.2 2.32-3.2 1.98 0 2 1.86 2 3.3V21H21v-7.16Z" /></svg>
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.87.24-1.46 1.5-1.46h1.7V3.96c-.3-.04-1.32-.13-2.5-.13-2.47 0-4.16 1.5-4.16 4.25V10H7.25v3h2.79v8h3.46Z" /></svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="social-icon-fill" /></svg>
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.55 12 3.55 12 3.55s-7.55 0-9.4.53A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.53 9.4.53 9.4.53s7.55 0 9.4-.53a3 3 0 0 0 2.1-2.12A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.7 3h3.05c.2 1.12.84 2.14 1.78 2.82.82.62 1.82.98 2.87 1.01v3.1a8.14 8.14 0 0 1-4.64-1.44v6.56A5.95 5.95 0 1 1 12.8 9.1v3.22a2.86 2.86 0 1 0 2.9 2.73V3Z" /></svg>
            </a>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
