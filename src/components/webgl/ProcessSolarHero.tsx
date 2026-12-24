import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import type { ProcessStep } from "@/lib/site-data";
import { useMotionPreference } from "@/components/site/MotionPreference";

interface ProcessSolarHeroProps {
  steps: ProcessStep[];
}

export function ProcessSolarHero({ steps }: ProcessSolarHeroProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const planetRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const tetherRefs = useRef<Array<SVGPathElement | null>>([]);
  const pulseRefs = useRef<Array<SVGCircleElement | null>>([]);
  const pausedRef = useRef(false);
  const prefersReducedMotion = useMotionPreference();
  const [activeStep, setActiveStep] = useState<ProcessStep | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;
    let isVisible = true;
    let lastNow = performance.now();
    let simTime = 0;
    let speedFactor = 1;

    // Harmonic 60°-separated orbital system: guarantees planets NEVER bunch or overlap!
    const orbitConfigs = steps.map((_, idx) => {
      const isOuter = idx % 2 === 1;
      return {
        rxRatio: isOuter ? 0.43 : 0.315,
        ryRatio: isOuter ? 0.37 : 0.265,
        // Identical angular speed keeps the 60° phase separation crisp & balanced forever
        speed: 0.21,
        baseAngle: idx * ((Math.PI * 2) / steps.length) - Math.PI * 0.35,
      };
    });

    const step = (now: number) => {
      rafId = 0;
      if (!isVisible && !prefersReducedMotion) return;
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) * 0.001));
      lastNow = now;

      const targetSpeed = pausedRef.current ? 0.1 : 1;
      speedFactor += (targetSpeed - speedFactor) * 0.06;
      simTime += dt * speedFactor;

      const stage = stageRef.current;
      if (stage) {
        const w = stage.clientWidth || 680;
        const h = stage.clientHeight || 500;
        const cx = w * 0.5;
        const cy = h * 0.5;

        for (let i = 0; i < steps.length; i++) {
          const cfg = orbitConfigs[i];
          const el = planetRefs.current[i];
          const tether = tetherRefs.current[i];
          const pulse = pulseRefs.current[i];

          const angle = cfg.baseAngle + simTime * cfg.speed;
          const ox = Math.cos(angle) * (w * cfg.rxRatio);
          const oy = Math.sin(angle) * (h * cfg.ryRatio);

          const halfPlanetW = el ? Math.max(46, el.offsetWidth * 0.5) : 58;
          const px = Math.max(halfPlanetW + 6, Math.min(w - halfPlanetW - 6, cx + ox));
          const py = cy + oy;

          // Smooth 3D orbital foreshortening: foreground planets slightly larger & crisper
          const depth = Math.sin(angle); // -1..1
          const scale = 0.9 + (depth + 1) * 0.085; // 0.90..1.07
          const opacity = 0.78 + (depth + 1) * 0.11; // 0.78..1.00
          const zIdx = depth >= 0 ? 18 + Math.round(depth * 10) : 6 + Math.round((depth + 1) * 4);

          if (el) {
            el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(4)})`;
            el.style.opacity = opacity.toFixed(3);
            el.style.zIndex = String(zIdx);
          }

          // Live taut radial tether line physically linking every planet to the central CS logo
          if (tether) {
            const mx = cx + ox * 0.5 - oy * 0.1;
            const my = cy + oy * 0.5 + ox * 0.1;
            tether.setAttribute(
              "d",
              `M ${cx.toFixed(1)} ${cy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`,
            );
            tether.style.opacity = (0.34 + (depth + 1) * 0.22).toFixed(3);
          }

          if (pulse) {
            const u = (simTime * 0.45 + i * 0.166) % 1;
            const mx = cx + ox * 0.5 - oy * 0.1;
            const my = cy + oy * 0.5 + ox * 0.1;
            const inv = 1 - u;
            const bx = inv * inv * cx + 2 * inv * u * mx + u * u * px;
            const by = inv * inv * cy + 2 * inv * u * my + u * u * py;
            pulse.setAttribute("cx", bx.toFixed(1));
            pulse.setAttribute("cy", by.toFixed(1));
            pulse.style.opacity = String(Math.sin(u * Math.PI) * 0.85);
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
  }, [steps, prefersReducedMotion]);

  return (
    <section
      id="processo-hero"
      className="proc-solar-hero"
      data-scroll-band="true"
      data-theme="light"
    >
      <div className="lusion-container proc-solar-layout">
        {/* Left Crisp Editorial Copy on White Hero */}
        <div className="proc-solar-copy">
          <h1 className="proc-solar-title">
            Um bom resultado começa com um bom processo.
          </h1>
          <p className="proc-solar-lead">
            Todas as etapas orbitam o mesmo núcleo de engenharia e decisão. Antes de escrever código, alinhamos o problema real e conduzimos cada fase com visibilidade total.
          </p>

          <div className="proc-solar-focus-readout" aria-live="polite">
            <span className="proc-solar-focus-num">
              {activeStep ? activeStep.n : `0${steps.length}`}
            </span>
            <div>
              <strong>{activeStep ? activeStep.title : "Sistema integrado de entrega"}</strong>
              <small>
                {activeStep
                  ? activeStep.summary
                  : "Passe o cursor ou clique numa etapa em órbita para navegar."}
              </small>
            </div>
          </div>

          <div className="port-lu-hero-actions">
            <a href="#percurso" className="proc-solar-cta">
              <span>Seguir a linha do processo</span>
              <ArrowDown size={15} />
            </a>
          </div>
        </div>

        {/* Right Interactive Harmonic Solar System: Cachiluvia CS Logo + 6 Non-Overlapping Orbiting Steps */}
        <div
          ref={stageRef}
          className="proc-solar-stage"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
            setActiveStep(null);
          }}
        >
          <svg className="proc-solar-svg" aria-hidden="true">
            <defs>
              <linearGradient id="cchSolarTether" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a2ffb" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#00b4e8" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            <ellipse cx="50%" cy="50%" rx="31.5%" ry="26.5%" className="proc-orbit-ring" />
            <ellipse cx="50%" cy="50%" rx="43%" ry="37%" className="proc-orbit-ring" />

            {steps.map((s, idx) => (
              <g key={`tether-${s.id}`}>
                <path
                  ref={(el) => {
                    tetherRefs.current[idx] = el;
                  }}
                  d="M 0 0"
                  fill="none"
                  stroke="url(#cchSolarTether)"
                  strokeWidth="1.25"
                />
                <circle
                  ref={(el) => {
                    pulseRefs.current[idx] = el;
                  }}
                  r="2.8"
                  fill="#1a2ffb"
                />
              </g>
            ))}
          </svg>

          {/* THE SUN: Central Cachiluvia CS Core */}
          <div className="proc-solar-sun" aria-hidden="true">
            <span className="proc-solar-corona c1" />
            <span className="proc-solar-corona c2" />
            <div className="proc-solar-core">
              <img src="/cachiluvia-cs-icon.png" alt="Cachiluvia CS" draggable={false} />
            </div>
          </div>

          {/* 6 Harmonic Non-Overlapping Orbiting Process Planets */}
          {steps.map((s, idx) => (
            <a
              key={s.id}
              ref={(el) => {
                planetRefs.current[idx] = el;
              }}
              href={`#etapa-${s.id}`}
              className={`proc-solar-planet ${activeStep?.id === s.id ? "is-focused" : ""}`}
              onMouseEnter={() => setActiveStep(s)}
              onFocus={() => setActiveStep(s)}
            >
              <span className="proc-planet-num">{s.n}</span>
              <span className="proc-planet-name">{s.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
