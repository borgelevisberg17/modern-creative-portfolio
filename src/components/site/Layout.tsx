import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";
import { company } from "@/lib/site-data";
import { ShaderWordmark } from "@/components/webgl/ShaderWordmark";
import { triggerBrandLogoTransition } from "@/components/site/PageTransitionPortal";
import { useChristmasSeason } from "@/lib/holiday-theme";
import "@/styles/cachiluvia-editorial.css";
import "@/styles/cachiluvia-masthead.css";
import "@/styles/cachiluvia-lusion.css";

const nav = [
  { num: "01", href: "/", label: "Início" },
  { num: "02", href: "/servicos", label: "Serviços" },
  { num: "03", href: "/portfolio", label: "Trabalhos" },
  { num: "04", href: "/processo", label: "Processo" },
  { num: "05", href: "/sobre", label: "Sobre nós" },
  { num: "06", href: "/contacto", label: "Contactos" },
] as const;

function getNextRoute(pathname: string): { href: string; label: string } {
  if (pathname === "/" || pathname === "") return { href: "/servicos", label: "Serviços" };
  if (pathname.startsWith("/servicos")) return { href: "/portfolio", label: "Trabalhos" };
  if (pathname.startsWith("/portfolio")) return { href: "/processo", label: "Processo" };
  if (pathname.startsWith("/processo")) return { href: "/sobre", label: "Sobre nós" };
  if (pathname.startsWith("/sobre")) return { href: "/contacto", label: "Contactos" };
  return { href: "/", label: "Início" };
}

export function Logo({
  className = "",
  natal = false,
  onLight = false,
}: {
  className?: string;
  natal?: boolean;
  onLight?: boolean;
}) {
  const src = natal
    ? onLight
      ? "/cachiluvia-logo-natal-light.png"
      : "/cachiluvia-logo-natal-dark.png"
    : "/cachiluvia-logo.png";
  return (
    <img
      src={src}
      alt="Cachiluvia Soluções, Gestão e Serviços, Lda."
      className={`${className} ${natal ? "is-natal-logo" : ""}`.trim()}
      width={natal ? 1933 : 1833}
      height={natal ? 799 : 559}
    />
  );
}

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const isChristmas = useChristmasSeason();

  // Detect whether the header is floating over a light (#f0f1fa) or dark band (cached bounds, zero layout thrash)
  useEffect(() => {
    let cachedBands: Array<{ top: number; bottom: number; light: boolean }> = [];
    let lastLight: boolean | null = null;
    let measureTimer = 0;

    const measureBands = () => {
      const scrollY = window.scrollY;
      cachedBands = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-band]")).map((b) => {
        const r = b.getBoundingClientRect();
        return {
          top: r.top + scrollY,
          bottom: r.bottom + scrollY,
          light: b.dataset["theme"] === "light",
        };
      });
      checkTheme();
    };

    const scheduleMeasure = () => {
      if (measureTimer) window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(measureBands, 140);
    };

    const checkTheme = () => {
      const probeY = window.scrollY + 48;
      let light = cachedBands[0]?.light ?? false;
      for (let i = 0; i < cachedBands.length; i++) {
        if (probeY >= cachedBands[i]!.top && probeY <= cachedBands[i]!.bottom) {
          light = cachedBands[i]!.light;
          break;
        }
      }
      if (light !== lastLight) {
        lastLight = light;
        setOnLight(light);
      }
    };

    measureBands();
    const t1 = window.setTimeout(measureBands, 450);
    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    resizeObs?.observe(document.body);

    window.addEventListener("scroll", checkTheme, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    return () => {
      window.clearTimeout(t1);
      if (measureTimer) window.clearTimeout(measureTimer);
      resizeObs?.disconnect();
      window.removeEventListener("scroll", checkTheme);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const unlockHero = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("cch-hero-unlock"));
    }
  };

  const closeMenu = () => {
    unlockHero();
    setOpen(false);
  };

  // TRUE LUSION FLOATING TOP-RIGHT MENU CARD (White 20px Navigation Card + Dark Contact Card below)
  const floatingMenu =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  className="lu-menu-scrim"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  onClick={closeMenu}
                />
                <motion.div
                  id="site-nav-drawer"
                  className="lu-menu-stack"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu de navegação"
                  initial={{ opacity: 0, y: -14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Primary White Floating Navigation Card */}
                  <nav aria-label="Navegação principal" className="lu-menu-card">
                    {nav.map((item) => {
                      const isCurrent = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={closeMenu}
                          className={`lu-menu-item ${isCurrent ? "is-current" : ""}`}
                        >
                          <span className="lu-menu-item-label">{item.label}</span>
                          <span className="lu-menu-item-right" aria-hidden="true">
                            {isCurrent ? (
                              <span className="lu-menu-active-dot" />
                            ) : (
                              <ArrowRight size={18} className="lu-menu-item-arrow" />
                            )}
                          </span>
                        </Link>
                      );
                    })}
                  </nav>

                  {/* Secondary Dark Floating Contact Card (Signature Lusion 2-Card Menu Stack) */}
                  <div className="lu-menu-dark-card">
                    <p className="lu-menu-dark-title">Tens um projecto em mente?</p>
                    <div className="lu-menu-dark-links">
                      <a href={company.whatsappHref} target="_blank" rel="noreferrer">
                        <span>WhatsApp</span>
                        <ArrowUpRight size={15} />
                      </a>
                      <a href={`mailto:${company.email}`}>
                        <span>{company.email}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <>
      <header
        className={`lu-nav-bar ${isHome ? "is-home" : ""} ${onLight ? "is-on-light" : "is-on-dark"} ${open ? "is-menu-open" : ""}`}
      >
        <div className="lu-nav-inner">
          {/* Bare Adaptive Logo — zero dark box or pill around it, pure Lusion restraint */}
          <Link
            to="/"
            aria-label="Cachiluvia Soluções, Início"
            className="lu-brand-bare"
            onClick={closeMenu}
          >
            <Logo className="lu-brand-logo" natal={isChristmas} onLight={onLight} />
          </Link>

          <div className="lu-nav-actions">
            {/* Signature Lusion dot -> text -> arrow kinetic button */}
            <Link to="/contacto" className="lu-btn-talk" onClick={unlockHero}>
              <span className="lu-btn-talk-arrow" aria-hidden="true">
                <ArrowRight size={13} />
              </span>
              <span className="lu-btn-roll">
                <span className="lu-btn-roll-line">FALAR CONNOSCO</span>
                <span className="lu-btn-roll-line is-clone" aria-hidden="true">
                  FALAR CONNOSCO
                </span>
              </span>
              <span className="lu-btn-talk-dot" aria-hidden="true" />
            </Link>

            {/* Signature Lusion MENU •• / FECHAR × pill */}
            <button
              type="button"
              className={`lu-btn-menu ${open ? "is-open" : ""}`}
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="site-nav-drawer"
            >
              <span className="lu-btn-roll">
                <span className="lu-btn-roll-line">{open ? "FECHAR" : "MENU"}</span>
                <span className="lu-btn-roll-line is-clone" aria-hidden="true">
                  {open ? "FECHAR" : "MENU"}
                </span>
              </span>
              <span className="lu-btn-menu-icon" aria-hidden="true">
                <i className="lu-dot-a" />
                <i className="lu-dot-b" />
              </span>
            </button>
          </div>
        </div>
      </header>
      {floatingMenu}
    </>
  );
}

export function FloatingWhatsApp() {
  const orbRef = useRef<HTMLAnchorElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const iconRawX = useMotionValue(0);
  const iconRawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 240, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 240, damping: 18, mass: 0.4 });
  const ix = useSpring(iconRawX, { stiffness: 280, damping: 20, mass: 0.3 });
  const iy = useSpring(iconRawY, { stiffness: 280, damping: 20, mass: 0.3 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = orbRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width * 0.5);
    const dy = e.clientY - (r.top + r.height * 0.5);
    rawX.set(dx * 0.28);
    rawY.set(dy * 0.28);
    iconRawX.set(dx * 0.14);
    iconRawY.set(dy * 0.14);
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
    iconRawX.set(0);
    iconRawY.set(0);
  };

  return (
    <motion.a
      ref={orbRef}
      href={company.whatsappHref}
      className={`lu-wa-orb ${hovered ? "is-hovered" : ""}`}
      aria-label="Falar connosco pelo WhatsApp"
      target="_blank"
      rel="noreferrer"
      style={{ x, y }}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.92 }}
    >
      <span className="lu-wa-ring" aria-hidden="true" />
      <span className="lu-wa-label" aria-hidden={!hovered}>
        <span className="lu-wa-beacon" />
        WhatsApp
      </span>
      <motion.span className="lu-wa-core" style={{ x: ix, y: iy }}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="lu-wa-svg" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
          <path d="M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.896a9.825 9.825 0 0 1 2.893 6.995c-.002 5.45-4.437 9.887-9.889 9.887m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89a11.83 11.83 0 0 0 1.58 5.945L.05 24l6.304-1.654a11.882 11.882 0 0 0 5.69 1.449h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.417Z" />
        </svg>
      </motion.span>
    </motion.a>
  );
}

// Dedicated 180-Particle Arrow Canvas floating directly over the dark shader Footer
function FooterParticleArrowCanvas({
  overscroll,
  hovered,
}: {
  overscroll: number;
  hovered: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overscrollRef = useRef(overscroll);
  const hoveredRef = useRef(hovered);
  overscrollRef.current = overscroll;
  hoveredRef.current = hovered;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COUNT = 180;
    const arrowOffsets: Array<[number, number]> = [];
    const shaftCount = 96;
    const headCount = COUNT - shaftCount;
    const halfHead = Math.floor(headCount / 2);

    // Downward-tilted arrow (~32° inclination pointing down-right toward the next page)
    const TILT = 0.56;
    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);
    const rotDown = (ax: number, ay: number): [number, number] => [
      ax * cosT - ay * sinT,
      ax * sinT + ay * cosT,
    ];

    for (let i = 0; i < shaftCount; i++) {
      const lane = (i % 3) - 1;
      const u = Math.floor(i / 3) / Math.max(1, Math.floor(shaftCount / 3) - 1);
      arrowOffsets.push(rotDown(-76 + u * 134, lane * 3.8));
    }
    for (let i = 0; i < halfHead; i++) {
      const strand = i % 2 === 0 ? -2.0 : 2.0;
      const u = Math.floor(i / 2) / Math.max(1, Math.floor(halfHead / 2) - 1);
      arrowOffsets.push(rotDown(14 + u * 50 + strand * 0.7, -36 + u * 36 - strand * 0.7));
    }
    const rem = headCount - halfHead;
    for (let i = 0; i < rem; i++) {
      const strand = i % 2 === 0 ? -2.0 : 2.0;
      const u = Math.floor(i / 2) / Math.max(1, Math.floor(rem / 2) - 1);
      arrowOffsets.push(rotDown(14 + u * 50 + strand * 0.7, 36 - u * 36 + strand * 0.7));
    }

    const particles = Array.from({ length: COUNT }, (_, i) => {
      const ang = (i / COUNT) * Math.PI * 2 + (i % 7) * 0.31;
      const rx = Math.cos(ang) * (42 + (i % 9) * 18);
      const ry = Math.sin(ang) * (18 + (i % 6) * 9);
      return {
        cloudX: rx,
        cloudY: ry,
        arrowX: arrowOffsets[i][0],
        arrowY: arrowOffsets[i][1],
        r: i % 5 === 0 ? 2.8 : i % 2 === 0 ? 2.0 : 1.5,
        phase: i * 0.59,
        color: i % 3 === 0 ? "#1a2ffb" : "#08090e",
      };
    });

    let w = 420;
    let h = 112;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(240, rect.width || 420);
      h = Math.max(96, rect.height || 112);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rafId = 0;
    let isCanvasVisible = false;
    let smoothMorph = 0.05;
    const t0 = performance.now();

    const draw = (now: number) => {
      rafId = 0;
      if (!isCanvasVisible) return;
      const elapsed = (now - t0) * 0.001;
      const os = overscrollRef.current;
      const hov = hoveredRef.current;

      // Scroll-driven formation: as user scrolls down into the footer, particles navigate in from above and assemble the downward arrow!
      const rect = canvas.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrollEnter = Math.max(0, Math.min(1, 1 - (rect.top - vh * 0.42) / Math.max(180, vh * 0.58)));

      const targetMorph = Math.min(1, Math.max(scrollEnter * 0.94, hov ? 0.98 : 0, Math.min(1, os * 1.45)));
      smoothMorph += (targetMorph - smoothMorph) * 0.11;
      const ease = smoothMorph * smoothMorph * (3 - 2 * smoothMorph);

      ctx.clearRect(0, 0, w, h);
      // Elastic pull follows the downward-tilted arrow axis
      const cx = w * 0.5 + os * 20;
      const cy = h * 0.5 + os * 12;

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        const scatter = 1 - ease;
        // Particles stream downward from the top of the footer into the downward-tilted arrow
        const inflowY = -58 * scatter;
        const driftX = cx + p.cloudX * scatter + Math.sin(elapsed * 1.7 + p.phase) * 10 * scatter;
        const driftY = cy + inflowY + p.cloudY * scatter + Math.cos(elapsed * 1.4 + p.phase) * 8 * scatter;

        const targetX = cx + p.arrowX * (1 + os * 0.16);
        const targetY = cy + p.arrowY * (1 + os * 0.16);

        const x = driftX + (targetX - driftX) * ease;
        const y = driftY + (targetY - driftY) * ease;

        ctx.fillStyle = ease > 0.72 ? (i % 3 === 0 ? "#1a2ffb" : "#08090e") : p.color;
        ctx.globalAlpha = 0.48 + ease * 0.52;
        ctx.beginPath();
        ctx.arc(x, y, p.r * (0.85 + ease * 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isCanvasVisible = Boolean(entries[0]?.isIntersecting);
        if (isCanvasVisible && !rafId) {
          rafId = requestAnimationFrame(draw);
        } else if (!isCanvasVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "160px 0px" },
    );
    io.observe(canvas);
    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="footer-particle-arrow-canvas" aria-hidden="true" />;
}

export function Footer() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const nextPage = getNextRoute(pathname);
  const [clock, setClock] = useState("--:--");
  const [transitioning, setTransitioning] = useState(false);
  const [overscroll, setOverscroll] = useState(0);
  const [portalHovered, setPortalHovered] = useState(false);
  const overscrollRef = useRef(0);
  const triggeredRef = useRef(false);

  useEffect(() => {
    const update = () =>
      setClock(
        new Intl.DateTimeFormat("pt-PT", {
          timeZone: "Africa/Luanda",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const triggerNextRoute = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setTransitioning(true);
    window.__cchFooterOverscroll = 1;
    window.dispatchEvent(new Event("cch-hero-unlock"));
    triggerBrandLogoTransition({ to: nextPage.href, label: nextPage.label });

    window.setTimeout(() => {
      overscrollRef.current = 0;
      window.__cchFooterOverscroll = 0;
      setOverscroll(0);
      setTransitioning(false);
      triggeredRef.current = false;
    }, 820);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;
    let lastWheelAt = 0;

    const ensureDecayLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (triggeredRef.current) return;
      const docBottom = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = docBottom > 200 && window.scrollY >= docBottom - 16;

      if (atBottom && e.deltaY > 0) {
        lastWheelAt = performance.now();
        overscrollRef.current = Math.min(1, overscrollRef.current + Math.min(e.deltaY, 120) / 540);
        ensureDecayLoop();
        if (overscrollRef.current >= 0.99) {
          triggerNextRoute();
        }
      } else if (e.deltaY < 0 && overscrollRef.current > 0) {
        overscrollRef.current = Math.max(0, overscrollRef.current - 0.16);
        ensureDecayLoop();
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!triggeredRef.current && overscrollRef.current > 0 && now - lastWheelAt > 140) {
        overscrollRef.current = Math.max(0, overscrollRef.current * 0.90 - 0.008);
      }
      window.__cchFooterOverscroll = overscrollRef.current;
      setOverscroll((prev) =>
        Math.abs(prev - overscrollRef.current) > 0.015 ? overscrollRef.current : prev,
      );
      if (overscrollRef.current > 0 || triggeredRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.__cchFooterOverscroll = 0;
      window.removeEventListener("wheel", onWheel);
    };
  }, [pathname]);

  return (
    <>
      <footer
        className="editorial-footer lusion-footer is-white-footer"
        id="site-footer"
        data-scroll-band="true"
        data-theme="light"
        style={{
          transform:
            overscroll > 0.01
              ? `translate3d(0, ${-overscroll * 44}px, 0) scale(${1 + overscroll * 0.012})`
              : undefined,
        }}
      >
        <div className="lusion-container editorial-footer-inner is-minimal-lusion">
          <ShaderWordmark />

          {/* Frameless Minimal Particle Arrow directly on the Footer Shader */}
          <div
            className="footer-elastic-portal"
            onPointerEnter={() => {
              setPortalHovered(true);
              window.__cchFooterHover = true;
            }}
            onPointerLeave={() => {
              setPortalHovered(false);
              window.__cchFooterHover = false;
            }}
          >
            <motion.button
              type="button"
              className="footer-particle-arrow-btn is-frameless"
              onClick={triggerNextRoute}
              style={{
                scaleX: 1 + overscroll * 0.12,
                scaleY: 1 - overscroll * 0.05,
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              aria-label={`Avançar para ${nextPage.label}`}
            >
              <div
                className="footer-particle-arrow-stage"
                data-thread-anchor="footer-arrow"
                aria-hidden="true"
              >
                <FooterParticleArrowCanvas overscroll={overscroll} hovered={portalHovered} />
              </div>
              <span className="footer-particle-arrow-label">{nextPage.label}</span>
              <span
                className="footer-elastic-progress"
                aria-hidden="true"
                style={{ transform: `scaleX(${overscroll})` }}
              />
            </motion.button>
          </div>

          <div className="editorial-footer-colophon">
            <div className="editorial-footer-loc-time">
              <span>{company.location}</span>
              <span className="editorial-footer-sep" aria-hidden="true">·</span>
              <span className="editorial-footer-wat">WAT {clock}</span>
            </div>
            <p className="editorial-footer-copy">
              © {new Date().getFullYear()} {company.name}, Gestão e Serviços, Lda.
              <span className="editorial-footer-sep" aria-hidden="true"> · </span>
              <Link to="/privacidade" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                Privacidade
              </Link>
            </p>
          </div>
        </div>
      </footer>



      <FloatingWhatsApp />
    </>
  );
}
