import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, Linkedin, X } from "lucide-react";
import { company } from "@/lib/site-data";
import "@/styles/cachiluvia-editorial.css";
import "@/styles/cachiluvia-masthead.css";
import "@/styles/cachiluvia-home-sections.css";
import "@/styles/cachiluvia-art-direction.css";

const nav = [
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Trabalhos" },
  { href: "/processo", label: "Processo" },
  { href: "/sobre", label: "Sobre nós" },
  { href: "/contacto", label: "Contactos" },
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

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [onDarkSurface, setOnDarkSurface] = useState(true);

  useEffect(() => {
    let hero: HTMLElement | null = null;
    let frame = 0;
    let resizeObserver: ResizeObserver | undefined;

    const findHero = () => {
      const explicit = document.querySelector<HTMLElement>("main [data-site-hero]");
      const candidates = Array.from(document.querySelectorAll<HTMLElement>("main [class*='hero']"));
      hero = explicit ?? candidates
        .filter((element) => !element.parentElement?.closest("[class*='hero']"))
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0] ?? null;

      if (!hero) {
        setOverHero(false);
        setOnDarkSurface(false);
        return;
      }

      updateState();
      resizeObserver?.disconnect();
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(hero);
    };

    const updateState = () => {
      frame = 0;
      const headerHeight = document.querySelector<HTMLElement>(".cch-header")?.offsetHeight ?? 86;
      const isOverHero = Boolean(hero && hero.getBoundingClientRect().bottom > headerHeight);
      setOverHero(isOverHero);
      const points = document.elementsFromPoint(
        Math.min(window.innerWidth - 12, Math.max(12, window.innerWidth * 0.5)),
        Math.min(window.innerHeight - 1, headerHeight + 18),
      );
      const surface = points.find((element) => !element.closest(".cch-header, .cch-nav, #mobile-nav"));
      let node: Element | null = surface ?? null;
      let dark = false;
      while (node && node !== document.documentElement) {
        const background = window.getComputedStyle(node).backgroundColor;
        const match = background.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match && Number(match[4] ?? 1) > 0.12) {
          const r = Number(match[1]), g = Number(match[2]), b = Number(match[3]);
          dark = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.43;
          break;
        }
        node = node.parentElement;
      }
      setOnDarkSurface(dark);
    };

    const scheduleUpdate = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateState);
    };

    const observer = new MutationObserver(() => {
      if (!hero?.isConnected) findHero();
    });

    findHero();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    observer.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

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
              <Logo className="cch-mobile-logo" />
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
                <Link key={item.href} to={item.href} onClick={closeMenu} className="cch-mobile-link">
                  <span className="cch-mobile-link-label">{item.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <div className="cch-mobile-bottom">
              <a href="/contacto" onClick={closeMenu} className="cch-mobile-cta">
                <span>Marcar conversa de 30 minutos</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header className={"cch-header" + (isHome ? " is-home" : "") + (overHero ? " is-over-hero" : " is-scrolled") + (onDarkSurface ? " is-on-dark-surface" : "")}>
        <div className="cch-header-inner">
          <Link to="/" aria-label="Cachiluvia Soluções — Início" className="cch-brand" onClick={closeMenu}>
            <Logo className="cch-logo" />
          </Link>
          <button
            type="button"
            className={"cch-menu-button" + (open ? " is-open" : "")}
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
      <nav
        aria-label="Navegação principal"
        className={"cch-nav" + (overHero ? " is-over-hero" : " is-scrolled") + (onDarkSurface ? " is-on-dark-surface" : "")}
      >
        {nav.map((item) => (
          <Link key={item.href} to={item.href} className="cch-nav-link">{item.label}</Link>
        ))}
      </nav>
      {mobileMenu}
    </>
  );
}

export function FloatingWhatsApp() {
  return (
    <a href={company.whatsappHref} className="whatsapp-fab" aria-label="Falar connosco pelo WhatsApp" target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="whatsapp-fab-icon" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
        <path d="M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.896a9.825 9.825 0 0 1 2.893 6.995c-.002 5.45-4.437 9.887-9.889 9.887m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89a11.83 11.83 0 0 0 1.58 5.945L.05 24l6.304-1.654a11.882 11.882 0 0 0 5.69 1.449h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.417Z" />
      </svg>
    </a>
  );
}

export function Footer() {
  const [clock, setClock] = useState("--:--");
  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat("pt-PT", { timeZone: "Africa/Luanda", hour: "2-digit", minute: "2-digit" }).format(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <footer className="editorial-footer" id="site-footer">
        <div className="editorial-container editorial-footer-inner">
          <div className="editorial-footer-top">
            <div className="editorial-footer-meta">
              <strong>{company.name} — Gestão e Serviços, Lda.</strong>
              <p>Engenharia de software, automação com IA, gestão e formação para organizações em Angola.</p>
            </div>
            <div className="editorial-footer-clock">
              <small>Camacupa, Bié · Hora Local (WAT)</small>
              <strong>{clock}</strong>
            </div>
          </div>
          <div className="editorial-giant-mark" aria-label="Cachiluvia">
            {"cachiluvia.".split("").map((letter, index) => <span key={index}>{letter}</span>)}
          </div>
          <div className="editorial-footer-social" aria-label="Redes sociais">
            <a href="https://www.facebook.com/cachiluvia" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} /></a>
            <a href="https://www.instagram.com/cachiluvia" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>
            <a href="https://www.linkedin.com/company/cachiluvia" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
          </div>
          <div className="editorial-footer-bottom">
            <span>© {new Date().getFullYear()} {company.name}</span>
            <a href={"mailto:" + company.email}>{company.email}</a>
            <a href="/contacto">Contacto</a>
            <span>{company.location}</span>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
