import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import type { Project } from "@/lib/site-data";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";
import { useMotionPreference } from "@/components/site/MotionPreference";

interface ProjectHeroScanner3DProps {
  projects: Project[];
}

export function ProjectHeroScanner3D({ projects }: ProjectHeroScanner3DProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const colorRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pausedRef = useRef(false);
  const prefersReducedMotion = useMotionPreference();
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const loopItems = projects.length >= 6 ? projects.slice(0, 8) : [...projects, ...projects];

  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;
    let isVisible = true;
    let lastNow = performance.now();
    let offset = 0;
    let smoothSpeed = 58;

    const step = (now: number) => {
      rafId = 0;
      if (!isVisible && !prefersReducedMotion) return;
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) * 0.001));
      lastNow = now;

      const stage = stageRef.current;
      if (stage) {
        const w = stage.clientWidth || window.innerWidth;
        const isMobile = w < 720;
        const cardW = isMobile ? Math.min(248, w * 0.68) : Math.min(340, Math.max(254, w * 0.24));
        const gap = isMobile ? 22 : 34;
        const stride = cardW + gap;
        const totalTrack = stride * loopItems.length;

        const targetSpeed = pausedRef.current ? 10 : 58;
        smoothSpeed += (targetSpeed - smoothSpeed) * 0.06;
        offset = (offset + smoothSpeed * dt) % totalTrack;

        const halfW = w * 0.5;

        for (let i = 0; i < loopItems.length; i++) {
          const el = cardRefs.current[i];
          const colorEl = colorRefs.current[i];
          if (!el) continue;

          let cx = (i * stride + offset) % totalTrack;
          if (cx > totalTrack * 0.5) cx -= totalTrack;

          const u = Math.max(-1.45, Math.min(1.45, cx / Math.max(260, halfW)));
          const absU = Math.abs(u);

          // Authentic concave cylindrical 3D perspective (recessed at optical laser center, sweeping forward on edges)
          const rotY = -u * (isMobile ? 16 : 28);
          const transZ = absU * absU * (isMobile ? 44 : 136) - (isMobile ? 16 : 52);
          const scale = 0.89 + absU * (isMobile ? 0.08 : 0.145);
          const opacity = absU > 1.24 ? Math.max(0, 1 - (absU - 1.24) * 3.4) : 1;

          el.style.width = `${cardW.toFixed(1)}px`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(50 + absU * 40));
          el.style.transform =
            `translate3d(${(cx - cardW * 0.5).toFixed(2)}px, -50%, ${transZ.toFixed(2)}px) ` +
            `rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

          // Exact pixel-level laser split at stage center (x = 0)
          if (colorEl) {
            const leftEdge = cx - cardW * 0.5;
            const rightEdge = cx + cardW * 0.5;
            let revealFromLeftPct = 100;
            if (leftEdge >= 0) {
              revealFromLeftPct = 0;
            } else if (rightEdge <= 0) {
              revealFromLeftPct = 100;
            } else {
              revealFromLeftPct = ((0 - leftEdge) / cardW) * 100;
            }
            colorEl.style.clipPath = `inset(0 0 0 ${revealFromLeftPct.toFixed(2)}%)`;
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(step);
      }
    };

    if (prefersReducedMotion) {
      step(performance.now());
      return;
    }

    const stage = stageRef.current;
    const io =
      stage && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible && !rafId) {
                lastNow = performance.now();
                rafId = requestAnimationFrame(step);
              } else if (!isVisible && rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { rootMargin: "120px 0px" },
          )
        : null;
    if (stage && io) io.observe(stage);

    rafId = requestAnimationFrame(step);
    return () => {
      io?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [loopItems.length, prefersReducedMotion]);

  return (
    <section
      className="port-scanner-hero is-light-scanner-hero"
      id="portfolio-hero"
      data-scroll-band="true"
      data-theme="light"
    >
      <div className="port-scanner-head">
        <h1>
          Transformamos Visão
          <br />
          em Realidade Digital
        </h1>
        <p>
          Produtos próprios, plataformas institucionais e experiências web construídas do conceito à
          produção em Angola.
        </p>
        <a href="#galeria-projectos" className="port-scanner-cta">
          <span>Explorar projectos</span>
          <ArrowDown size={14} />
        </a>
      </div>

      {/* 3D Concave Perspective Ribbon + Central Optical Laser Scanner Prism on Pure Light Studio */}
      <div
        ref={stageRef}
        className="port-scanner-stage"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
          setHoveredName(null);
        }}
      >
        <div className="port-scanner-track">
          {loopItems.map((project, idx) => (
            <a
              key={`${project.slug}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              href={`/portfolio/${project.slug}`}
              className="port-scanner-card"
              aria-label={`Abrir projecto ${project.name}`}
              data-cursor-label="VER CASO"
              onMouseEnter={() => setHoveredName(`${project.name} · ${project.tag}`)}
              onClick={(e) =>
                triggerProjectPortal(e, {
                  to: `/portfolio/${project.slug}`,
                  image: project.img,
                  title: project.name,
                })
              }
            >
              {/* Layer 1: Architectural Technical Monochrome Blueprint / Halftone (Left of Laser) */}
              <div className="port-scanner-layer is-blueprint">
                <img
                  src={project.img ?? "/og-cover.jpg"}
                  alt={project.imageAlt ?? project.name}
                  draggable={false}
                />
                <div className="port-scanner-halftone" aria-hidden="true" />
              </div>

              {/* Layer 2: Full Vibrant Color Reality (Clipped Live at Central Laser Prism) */}
              <div
                ref={(el) => {
                  colorRefs.current[idx] = el;
                }}
                className="port-scanner-layer is-reality"
              >
                <img
                  src={project.img ?? "/og-cover.jpg"}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                />
              </div>

              <span className="port-scanner-card-caption">{project.name}</span>
            </a>
          ))}
        </div>

        {/* Central Optical Royal-Cobalt / Cyan Transformation Laser Prism */}
        <div className="port-scanner-beam" aria-hidden="true">
          <span className="port-scanner-beam-aura" />
          <span className="port-scanner-beam-core" />
          <span className="port-scanner-spark s1" />
          <span className="port-scanner-spark s2" />
          <span className="port-scanner-spark s3" />
          <span className="port-scanner-spark s4" />
        </div>
      </div>

      <div className="port-scanner-status" aria-live="polite">
        <span>{hoveredName ?? `${projects.length} projectos em produção · clique para entrar`}</span>
      </div>
    </section>
  );
}
