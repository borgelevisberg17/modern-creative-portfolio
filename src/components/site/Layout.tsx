import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { company } from "@/lib/site-data";
import { MotionPreferenceControl } from "@/components/site/MotionPreference";

const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre Nós" },
  { to: "/servicos", label: "Serviços" },
  { to: "/portfolio", label: "Projectos" },
  { to: "/processo", label: "Como trabalhamos" },
] as const;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/cachiluvia-logo.png"
      alt="Cachiluvia Soluções — Gestão e Serviços, Lda."
      className={className}
      width={1833}
      height={559}
    />
  );
}

const footerLinkClass = "site-footer-link";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const mobileMenu = open && typeof document !== "undefined"
    ? createPortal(
        <div id="mobile-nav" className="cch-mobile-overlay is-open" role="dialog" aria-modal="true" aria-label="Menu principal">
          <div className="cch-mobile-overlay-inner">
            <div className="cch-mobile-topline">
              <div className="cch-mobile-identity">
                <span className="cch-mobile-brand">CACHILUVIA<span>®</span></span>
                <span className="cch-mobile-brand-sub">GESTÃO &amp; SERVIÇOS</span>
              </div>
              <button type="button" className="cch-mobile-close" onClick={closeMenu} aria-label="Fechar menu">
                <span>FECHAR</span><X aria-hidden="true" />
              </button>
            </div>
            <div className="cch-mobile-intro">
              <span>O QUE PROCURA?</span>
              <p>Conheça as nossas soluções.</p>
            </div>
            <nav aria-label="Navegação móvel" className="cch-mobile-links">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className="cch-mobile-link"
                  activeProps={{ className: "cch-mobile-link is-active" }}
                >
                  <span className="cch-mobile-link-label">{item.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <div className="cch-mobile-bottom">
              <div className="cch-mobile-location">
                <span className="cch-live-dot" />
                <span>ANGOLA <i>·</i> CAMACUPA, BIÉ</span>
              </div>
              <Link to="/contacto" onClick={closeMenu} className="cch-mobile-cta">
                <span>Vamos conversar sobre o seu projecto</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <p>TECNOLOGIA APLICADA. GESTÃO COM PROPÓSITO.</p>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header className={`cch-header${open ? " is-menu-open" : ""}`}>
        <div className="cch-header-inner">
          <Link to="/" aria-label="Cachiluvia Soluções — Início" className="cch-brand" onClick={closeMenu}>
            <Logo className="cch-logo" />
            <span className="cch-brand-note">GESTÃO <i>·</i> TECNOLOGIA <i>·</i> SERVIÇOS</span>
          </Link>

          <nav aria-label="Navegação principal" className="cch-nav">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="cch-nav-link"
                activeProps={{ className: "cch-nav-link is-active" }}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="cch-header-actions">
            <span className="cch-header-location">ANGOLA <i>·</i> BIÉ</span>
            <Link to="/contacto" className="cch-header-cta">
              <span>Falar com a equipa</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className={`cch-menu-button${open ? " is-open" : ""}`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className="cch-menu-button-label">MENU</span>
            <span className="cch-menu-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
      {mobileMenu}
    </>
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
  const footerProductLinks = [
    { label: "Serviços", to: "/servicos" },
    { label: "Projetos", to: "/portfolio" },
    { label: "Processo", to: "/processo" },
    { label: "Contacto", to: "/contacto" },
  ] as const;
  const footerCompanyLinks = [
    { label: "Sobre nós", to: "/sobre" },
    { label: "Valores", to: "/sobre", hash: "valores" },
    { label: "Preços", to: "/precos" },
    { label: "Contacto", to: "/contacto" },
  ] as const;

  return (
    <>
      <footer id="site-footer" className="site-footer site-footer-reference">
        <div className="site-footer-reference-inner mx-auto max-w-6xl px-5">
          <div className="site-footer-reference-card">
            <div className="site-footer-card-intro">
              <Logo className="site-footer-card-logo" />
              <p>
                Soluções digitais para organizações que querem trabalhar melhor, crescer com clareza e
                transformar ideias em resultados.
              </p>
              <div className="site-footer-socials" aria-label="Contactos rápidos">
                <a href="https://www.linkedin.com/company/cachiluvia" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.25A1.75 1.75 0 1 0 6.5 4.75a1.75 1.75 0 0 0 0 3.5ZM5 9.75h3v9.5H5v-9.5Zm4.75 0h2.88v1.3h.04c.4-.75 1.38-1.55 2.84-1.55 3.04 0 3.6 2 3.6 4.61v5.14h-3v-4.56c0-1.09-.02-2.49-1.52-2.49s-1.76 1.19-1.76 2.41v4.64h-3v-9.5Z" /></svg>
                </a>
                <a href="https://www.facebook.com/cachiluvia" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.87.24-1.46 1.5-1.46h1.7V3.96c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.35V10H7.1v3h2.85v8h3.55Z" /></svg>
                </a>
                <a href="https://www.instagram.com/cachiluvia" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.7" r="1" /></svg>
                </a>
                <a href={company.whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" /><path d="M12.05 21.79h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26C2.16 6.45 6.6 2.02 12.05 2.02a9.83 9.83 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm0-21.79C5.5 0 0.16 5.34.16 11.89c0 2.1.55 4.15 1.58 5.95L.05 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89A11.82 11.82 0 0 0 20.46 3.5 11.82 11.82 0 0 0 12.05 0Z" /></svg>
                </a>
              </div>
            </div>
            <div className="site-footer-card-columns">
              <div>
                <h3>Serviços</h3>
                {footerProductLinks.map((item) => (
                  <Link key={item.label} to={item.to} className={footerLinkClass}>{item.label}</Link>
                ))}
              </div>
              <div>
                <h3>Empresa</h3>
                {footerCompanyLinks.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    {...("hash" in item ? { hash: item.hash } : {})}
                    className={footerLinkClass}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <h3>Recursos</h3>
                <a href={`mailto:${company.email}`} className={footerLinkClass}>Email</a>
                <a href={company.phoneHref} className={footerLinkClass}>Telefone</a>
                <a href={company.calendlyHref} target="_blank" rel="noreferrer" className={footerLinkClass}>Marcar reunião</a>
                <Link to="/contacto" className={footerLinkClass}>Ajuda</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="site-footer-reference-bottom mx-auto max-w-6xl px-5">
          <span>© 2026 {company.name}</span>
          <span>{company.location}</span>
          <a href={`mailto:${company.email}`} className={footerLinkClass}>Privacidade e contacto</a>
          <MotionPreferenceControl />
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
