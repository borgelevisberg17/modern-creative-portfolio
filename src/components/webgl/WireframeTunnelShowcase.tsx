import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/lib/site-data";
import { useMotionPreference } from "@/components/site/MotionPreference";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";

export type TunnelFilter = "todos" | "produtos" | "plataformas" | "websites";
type CardPlacement = "left" | "right" | "floor";

interface WireframeTunnelShowcaseProps {
  projects: Project[];
  activeFilter: TunnelFilter;
  onFilterChange: (next: TunnelFilter) => void;
  filterTabs: Array<{ id: TunnelFilter; label: string }>;
}

const PLACEMENT_PATTERN: CardPlacement[] = ["left", "right", "floor"];
const FOCAL = 680;
const Z_FAR = -3400;
const Z_NEAR = 440;
const Z_SPAN = Z_NEAR - Z_FAR; // 3840px deep corridor loop

export function WireframeTunnelShowcase({
  projects,
  activeFilter,
  onFilterChange,
  filterTabs,
}: WireframeTunnelShowcaseProps) {
  const runwayRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useMotionPreference();

  const [focusedIndex, setFocusedIndex] = useState(0);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const zTravelRef = useRef(0);
  const scrollBoostRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const pointerRef = useRef({ nx: 0, ny: 0, smoothX: 0, smoothY: 0 });
  const isVisibleRef = useRef(false);
  const focusedIndexRef = useRef(0);

  const expandedProject = useMemo(
    () => projects.find((p) => p.slug === expandedSlug) ?? null,
    [projects, expandedSlug],
  );
  const expandedIndex = useMemo(
    () => (expandedProject ? projects.findIndex((p) => p.slug === expandedProject.slug) : -1),
    [projects, expandedProject],
  );

  // Reset tunnel state cleanly on filter change
  useEffect(() => {
    setExpandedSlug(null);
    setFocusedIndex(0);
    focusedIndexRef.current = 0;
    zTravelRef.current = 0;
    scrollBoostRef.current = 0;
  }, [activeFilter]);

  const stepToProject = useCallback(
    (delta: number) => {
      if (projects.length === 0) return;
      const n = projects.length;
      const nextIdx = (focusedIndexRef.current + delta + n) % n;
      focusedIndexRef.current = nextIdx;
      setFocusedIndex(nextIdx);

      // Jump zTravel so the selected project sits squarely in the foreground focal zone (Z ≈ -520)
      const spacing = Z_SPAN / n;
      const baseZ = Z_FAR + nextIdx * spacing;
      const targetTravel = -520 - baseZ;
      zTravelRef.current = ((targetTravel % Z_SPAN) + Z_SPAN) % Z_SPAN;
    },
    [projects.length],
  );

  // Keyboard navigation: Escape to close expanded, Arrows to step between projects
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && expandedSlug) {
        e.preventDefault();
        setExpandedSlug(null);
        return;
      }
      if (!isVisibleRef.current || expandedSlug) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepToProject(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepToProject(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedSlug, stepToProject]);

  // Unified 3D projection: Canvas 2D wireframe corridor + CSS 3D wall/floor-mounted cards
  useEffect(() => {
    if (typeof window === "undefined") return;
    const runway = runwayRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!runway || !canvas || !stage) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let vw = canvas.clientWidth || window.innerWidth;
    let vh = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.5 : 2);
    let rafId = 0;
    let lastNow = performance.now();
    lastScrollYRef.current = window.scrollY;

    const resize = () => {
      vw = canvas.clientWidth || window.innerWidth;
      vh = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.5 : 2);
      const w = Math.max(1, Math.floor(vw * dpr));
      const h = Math.max(1, Math.floor(vh * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || prefersReducedMotion) return;
      pointerRef.current.nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerRef.current.ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      const dy = nextY - lastScrollYRef.current;
      lastScrollYRef.current = nextY;
      if (!isVisibleRef.current || expandedSlug) return;
      scrollBoostRef.current += dy * 1.65;
    };

    const drawFrame = (now: number) => {
      rafId = 0;
      if (!isVisibleRef.current) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      const isMobile = vw < 768;

      // Advance Z continuously (gentle architectural glide + smooth scroll velocity)
      if (!prefersReducedMotion && !expandedSlug) {
        const autoSpeed = isMobile ? 95 : 135;
        zTravelRef.current += autoSpeed * dt + scrollBoostRef.current * 0.22;
        scrollBoostRef.current *= Math.pow(0.06, dt);
      } else {
        scrollBoostRef.current = 0;
      }

      // Smooth vanishing point parallax
      const ptr = pointerRef.current;
      const ampX = isMobile || prefersReducedMotion || expandedSlug ? 0 : vw * 0.045;
      const ampY = isMobile || prefersReducedMotion || expandedSlug ? 0 : vh * 0.035;
      ptr.smoothX += (ptr.nx * ampX - ptr.smoothX) * Math.min(1, dt * 5.5);
      ptr.smoothY += (ptr.ny * ampY - ptr.smoothY) * Math.min(1, dt * 5.5);

      const cx = vw * 0.5 + ptr.smoothX;
      const cy = vh * 0.5 + ptr.smoothY;

      // Sync CSS 3D perspective-origin with exact Canvas vanishing point
      stage.style.perspective = `${FOCAL}px`;
      stage.style.perspectiveOrigin = `${((cx / vw) * 100).toFixed(2)}% ${((cy / vh) * 100).toFixed(2)}%`;

      // Unified 3D corridor half-dimensions (extends beyond viewport edges to wrap around camera)
      const halfW = vw * (isMobile ? 0.68 : 0.64);
      const halfH = vh * (isMobile ? 0.54 : 0.56);

      const project = (X: number, Y: number, Z: number): [number, number] => {
        const s = FOCAL / Math.max(40, FOCAL - Z);
        return [cx + X * s, cy + Y * s];
      };

      // 1. RENDER TRUE 3D-PROJECTED WIREFRAME CORRIDOR ON CANVAS 2D
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, vw, vh);

      const tunnelDim = expandedSlug ? 0.36 : 1;
      const hCols = isMobile ? 7 : 12;
      const vRows = isMobile ? 6 : 8;

      ctx.lineWidth = 1;

      // Longitudinal lines on Ceiling & Floor (from Z_NEAR behind camera to Z_FAR)
      for (let i = 0; i <= hCols; i++) {
        const X = -halfW + (2 * halfW * i) / hCols;
        const isCorner = i === 0 || i === hCols;
        const alpha = (isCorner ? 0.28 : 0.16) * tunnelDim;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;

        // Ceiling
        const [tcX0, tcY0] = project(X, -halfH, Z_NEAR);
        const [tcX1, tcY1] = project(X, -halfH, Z_FAR);
        ctx.beginPath();
        ctx.moveTo(tcX0, tcY0);
        ctx.lineTo(tcX1, tcY1);
        ctx.stroke();

        // Floor
        const [bcX0, bcY0] = project(X, halfH, Z_NEAR);
        const [bcX1, bcY1] = project(X, halfH, Z_FAR);
        ctx.beginPath();
        ctx.moveTo(bcX0, bcY0);
        ctx.lineTo(bcX1, bcY1);
        ctx.stroke();
      }

      // Longitudinal lines on Left & Right walls
      for (let j = 1; j < vRows; j++) {
        const Y = -halfH + (2 * halfH * j) / vRows;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.16 * tunnelDim).toFixed(3)})`;

        const [lwX0, lwY0] = project(-halfW, Y, Z_NEAR);
        const [lwX1, lwY1] = project(-halfW, Y, Z_FAR);
        ctx.beginPath();
        ctx.moveTo(lwX0, lwY0);
        ctx.lineTo(lwX1, lwY1);
        ctx.stroke();

        const [rwX0, rwY0] = project(halfW, Y, Z_NEAR);
        const [rwX1, rwY1] = project(halfW, Y, Z_FAR);
        ctx.beginPath();
        ctx.moveTo(rwX0, rwY0);
        ctx.lineTo(rwX1, rwY1);
        ctx.stroke();
      }

      // Transversal rectangular rings advancing smoothly along Z
      const ringSpacing = 180;
      const ringCount = Math.ceil(Z_SPAN / ringSpacing) + 1;
      const zMod = ((zTravelRef.current % ringSpacing) + ringSpacing) % ringSpacing;

      for (let r = 0; r < ringCount; r++) {
        const Z = Z_FAR + r * ringSpacing + zMod;
        if (Z > Z_NEAR || Z < Z_FAR) continue;

        const depthNorm = (Z - Z_FAR) / Z_SPAN; // 0 at far, 1 at near
        const alpha = Math.min(0.28, 0.03 + Math.pow(depthNorm, 1.55) * 0.25) * tunnelDim;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;

        const [x0, y0] = project(-halfW, -halfH, Z);
        const [x1, y1] = project(halfW, halfH, Z);
        ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      }

      // Subtle floor ambient reflection from active project's accent color
      const focusedProj = projects[focusedIndexRef.current];
      if (focusedProj && !expandedSlug) {
        const [fx, fy] = project(0, halfH * 0.85, -480);
        const reflGrad = ctx.createRadialGradient(fx, fy, 10, fx, fy, Math.max(vw, vh) * 0.36);
        reflGrad.addColorStop(0, `${focusedProj.brand.accent}24`);
        reflGrad.addColorStop(0.55, `${focusedProj.brand.accent}0a`);
        reflGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = reflGrad;
        ctx.fillRect(0, vh * 0.42, vw, vh * 0.58);
      }

      // Soft radial fade into the deep center vanishing rectangle
      const [farX0, farY0] = project(-halfW, -halfH, Z_FAR);
      const [farX1, farY1] = project(halfW, halfH, Z_FAR);
      const vanishRadius = Math.max(farX1 - farX0, farY1 - farY0) * 0.72;
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        vanishRadius * 0.32,
        cx,
        cy,
        Math.max(vw, vh) * 0.54,
      );
      grad.addColorStop(0, "rgba(0, 0, 0, 0.96)");
      grad.addColorStop(0.24, "rgba(0, 0, 0, 0.42)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);

      // 2. POSITION 3D CSS CARDS ALONG LEFT / RIGHT / FLOOR PLANES
      const n = projects.length;
      if (n > 0) {
        const spacing = Z_SPAN / n;
        let bestFocusIdx = focusedIndexRef.current;
        let bestDist = 99999;

        for (let i = 0; i < n; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          const rawOffset = (i * spacing + zTravelRef.current) % Z_SPAN;
          const Z = Z_FAR + (rawOffset < 0 ? rawOffset + Z_SPAN : rawOffset);

          // Closest project to foreground focal plane (Z ≈ -480)
          const dist = Math.abs(Z - -480);
          if (dist < bestDist) {
            bestDist = dist;
            bestFocusIdx = i;
          }

          // Smooth fade in from Z_FAR and fade out as card passes camera (Z > -60)
          let opacity = 1;
          if (Z < Z_FAR + 680) {
            opacity = Math.max(0, (Z - Z_FAR) / 680);
          } else if (Z > -60) {
            opacity = Math.max(0, (Z_NEAR - Z) / (Z_NEAR + 60));
          }
          if (expandedSlug) {
            opacity *= 0.14;
          }

          const placement: CardPlacement = isMobile
            ? "floor"
            : (PLACEMENT_PATTERN[i % PLACEMENT_PATTERN.length] ?? "left");

          let tx = 0;
          let ty = 0;
          let rx = 0;
          let ry = 0;

          if (isMobile) {
            tx = 0;
            ty = halfH * 0.42;
            rx = 18;
            ry = 0;
          } else if (placement === "left") {
            tx = -halfW * 0.66;
            ty = ((i % 3) - 1) * (halfH * 0.12);
            rx = 0;
            ry = 58; // Rich architectural angle along left wall so artwork is vivid
          } else if (placement === "right") {
            tx = halfW * 0.66;
            ty = ((i % 3) - 1) * (halfH * 0.12);
            rx = 0;
            ry = -58; // Rich architectural angle along right wall
          } else {
            tx = Math.sin(i * 1.9) * (halfW * 0.18);
            ty = halfH * 0.68;
            rx = 62; // Tilted along the floor grid
            ry = 0;
          }

          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(100 + ((Z - Z_FAR) / Z_SPAN) * 100));
          el.style.pointerEvents = opacity > 0.2 && !expandedSlug ? "auto" : "none";
          el.style.transform =
            `translate(-50%, -50%) ` +
            `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${Z.toFixed(1)}px) ` +
            `rotateX(${rx}deg) rotateY(${ry}deg)`;
        }

        if (bestFocusIdx !== focusedIndexRef.current && !expandedSlug) {
          focusedIndexRef.current = bestFocusIdx;
          setFocusedIndex(bestFocusIdx);
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
        if (isVisibleRef.current && !rafId) {
          lastNow = performance.now();
          rafId = requestAnimationFrame(drawFrame);
        } else if (!isVisibleRef.current && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(runway);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    isVisibleRef.current = true;
    rafId = requestAnimationFrame(drawFrame);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [projects, expandedSlug, prefersReducedMotion]);

  const activeProject = projects[focusedIndex] ?? projects[0];

  return (
    <section
      ref={runwayRef}
      className="ns-tunnel-runway is-dark-band"
      id="galeria-projectos"
      data-scroll-band="true"
      data-theme="dark"
      aria-label="Vitrine interativa de projectos em túnel 3D"
    >
      <div className="ns-tunnel-sticky">
        {/* Layer 1: True 3D-Projected 4-Sided Wireframe Corridor */}
        <canvas ref={canvasRef} className="ns-tunnel-canvas" aria-hidden="true" />

        {/* Layer 2: Real 3D DOM Cards Welded to Walls & Floor */}
        <div
          ref={stageRef}
          className="ns-tunnel-cards-stage"
          aria-hidden={Boolean(expandedProject)}
        >
          {projects.map((project, idx) => {
            const isFocused = idx === focusedIndex;
            return (
              <button
                key={project.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                className={`ns-tunnel-card ${isFocused ? "is-focused" : ""}`}
                data-cursor-label="ABRIR"
                onClick={() => {
                  setFocusedIndex(idx);
                  focusedIndexRef.current = idx;
                  setExpandedSlug(project.slug);
                }}
                aria-label={`Expandir projecto ${project.name}`}
              >
                <img
                  src={project.img ?? "/og-cover.jpg"}
                  alt={project.imageAlt ?? project.name}
                  loading={idx < 4 ? "eager" : "lazy"}
                  draggable={false}
                />
              </button>
            );
          })}
        </div>

        {/* Layer 3: Ultra-Minimalist Fixed HTML Overlay (NULL SIGNAL aesthetic) */}
        <div className="ns-tunnel-hud">
          <div className="ns-tunnel-hud-top">
            <div className="ns-tunnel-wordmark">
              <span className="ns-tunnel-brand">CACHILUVIA · ARCHIVE</span>
              <span className="ns-tunnel-counter">
                {String((expandedProject ? expandedIndex : focusedIndex) + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className="ns-tunnel-controls">
              <div className="ns-tunnel-filters" role="tablist" aria-label="Filtrar projectos">
                {filterTabs.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ns-tunnel-filter-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => onFilterChange(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="ns-tunnel-arrows">
                <button
                  type="button"
                  className="ns-tunnel-step-btn"
                  onClick={() => stepToProject(-1)}
                  aria-label="Projecto anterior"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  className="ns-tunnel-step-btn"
                  onClick={() => stepToProject(1)}
                  aria-label="Próximo projecto"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-left active project title */}
          {!expandedProject && activeProject && (
            <div className="ns-tunnel-hud-bottom">
              <span className="ns-tunnel-active-meta">
                {activeProject.tag} · {activeProject.year}
              </span>
              <motion.button
                key={activeProject.slug}
                type="button"
                className="ns-tunnel-active-title-btn"
                onClick={() => setExpandedSlug(activeProject.slug)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeProject.name}
              </motion.button>
            </div>
          )}
        </div>

        {/* Layer 4: Expanded Project Detail State */}
        <AnimatePresence>
          {expandedProject && (
            <motion.div
              className="ns-tunnel-expanded-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={`Detalhes de ${expandedProject.name}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => {
                if (e.target === e.currentTarget) setExpandedSlug(null);
              }}
            >
              <div className="ns-tunnel-expanded-shell">
                <motion.div
                  className="ns-tunnel-expanded-media"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.86, rotateY: 22 }
                  }
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, rotateY: -14 }
                  }
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={expandedProject.img ?? "/og-cover.jpg"}
                    alt={expandedProject.imageAlt ?? expandedProject.name}
                  />
                </motion.div>

                <motion.div
                  className="ns-tunnel-expanded-panel"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
                  transition={{ duration: 0.28, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="ns-tunnel-panel-head">
                    <span className="ns-tunnel-panel-index">
                      {String(expandedIndex + 1).padStart(2, "0")} · {expandedProject.tag}
                    </span>
                    <button
                      type="button"
                      className="ns-tunnel-close-btn"
                      onClick={() => setExpandedSlug(null)}
                      aria-label="Fechar detalhes"
                    >
                      <span>FECHAR</span>
                      <X size={14} />
                    </button>
                  </div>

                  <h3 className="ns-tunnel-panel-title">{expandedProject.name}</h3>
                  <p className="ns-tunnel-panel-desc">{expandedProject.desc}</p>

                  <dl className="ns-tunnel-meta-table">
                    <div>
                      <dt>ANO</dt>
                      <dd>{expandedProject.year}</dd>
                    </div>
                    <div>
                      <dt>CLIENTE</dt>
                      <dd>{expandedProject.client}</dd>
                    </div>
                    <div>
                      <dt>FUNÇÃO</dt>
                      <dd>{expandedProject.services.join(" · ")}</dd>
                    </div>
                    <div>
                      <dt>TECNOLOGIAS</dt>
                      <dd>{expandedProject.stack.join(", ")}</dd>
                    </div>
                  </dl>

                  <div className="ns-tunnel-panel-actions">
                    <a
                      href={`/portfolio/${expandedProject.slug}`}
                      className="ns-tunnel-cta-pill"
                      onClick={(e) =>
                        triggerProjectPortal(e, {
                          to: `/portfolio/${expandedProject.slug}`,
                          image: expandedProject.img ?? "/og-cover.jpg",
                          title: expandedProject.name,
                        })
                      }
                    >
                      <span>VER CASO COMPLETO</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
