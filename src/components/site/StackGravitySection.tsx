import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMotionPreference } from "@/components/site/MotionPreference";

type StackIconId =
  | "csharp"
  | "maui"
  | "react"
  | "reactnative"
  | "typescript"
  | "nodejs"
  | "mysql"
  | "postgresql"
  | "python"
  | "ai"
  | "cloudflare"
  | "supabase"
  | "docker"
  | "figma";

interface StackBlockDef {
  name: string;
  category: string;
  icon: StackIconId;
  bg: string;
  fg: string;
  w: number;
  h: number;
  wave: number;
}

// Real Cachiluvia Soluções production stack (Next.js removed; C#/.NET, .NET MAUI, React Native, MySQL added)
const STACK_BLOCKS: StackBlockDef[] = [
  // Wave 1 (Core foundation)
  { name: "C# / .NET", category: "CORE", icon: "csharp", bg: "#512bd4", fg: "#ffffff", w: 154, h: 116, wave: 0 },
  { name: ".NET MAUI", category: "APP", icon: "maui", bg: "#1a2ffb", fg: "#ffffff", w: 156, h: 114, wave: 0 },
  { name: "React", category: "WEB", icon: "react", bg: "#151822", fg: "#f5f5f7", w: 142, h: 112, wave: 0 },
  { name: "React Native", category: "MOBILE", icon: "reactnative", bg: "#0ea5e9", fg: "#ffffff", w: 164, h: 116, wave: 0 },
  { name: "TypeScript", category: "LANG", icon: "typescript", bg: "#f5f5f7", fg: "#0b0c10", w: 158, h: 112, wave: 0 },
  // Wave 2 (Backend, Data & AI)
  { name: "MySQL", category: "DB", icon: "mysql", bg: "#00758f", fg: "#ffffff", w: 144, h: 112, wave: 1 },
  { name: "PostgreSQL", category: "DB", icon: "postgresql", bg: "#273469", fg: "#f5f5f7", w: 160, h: 110, wave: 1 },
  { name: "Node.js", category: "API", icon: "nodejs", bg: "#b5e548", fg: "#0b0c10", w: 144, h: 112, wave: 1 },
  { name: "Python", category: "DATA", icon: "python", bg: "#f4c938", fg: "#0b0c10", w: 140, h: 112, wave: 1 },
  { name: "IA & LLMs", category: "AI", icon: "ai", bg: "#ec5d34", fg: "#ffffff", w: 154, h: 116, wave: 1 },
  // Wave 3 (Cloud, Edge & Product)
  { name: "Cloudflare", category: "EDGE", icon: "cloudflare", bg: "#e78233", fg: "#0b0c10", w: 156, h: 110, wave: 2 },
  { name: "Supabase", category: "BaaS", icon: "supabase", bg: "#10b981", fg: "#062118", w: 150, h: 112, wave: 2 },
  { name: "Docker", category: "OPS", icon: "docker", bg: "#1d4ed8", fg: "#ffffff", w: 140, h: 110, wave: 2 },
  { name: "Figma", category: "UX", icon: "figma", bg: "#f5f5f7", fg: "#0b0c10", w: 136, h: 112, wave: 2 },
];

// Clean bespoke geometric SVG watermark for every stack card (zero external assets)
function StackWatermarkIcon({ id }: { id: StackIconId }) {
  switch (id) {
    case "csharp":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <polygon points="32,4 57,18 57,46 32,60 7,46 7,18" stroke="currentColor" strokeWidth="3.5" />
          <path d="M35 23a11 11 0 1 0 0 18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 26v12M48 26v12M39 30h12M39 35h12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "maui":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="12" stroke="currentColor" strokeWidth="3.5" />
          <path d="M18 44L27 22l7 14 5-9 7 17" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="20" r="3.5" fill="currentColor" />
        </svg>
      );
    case "react":
    case "reactnative":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <circle cx="32" cy="32" r="5" fill="currentColor" />
          <ellipse cx="32" cy="32" rx="25" ry="10" stroke="currentColor" strokeWidth="3" />
          <ellipse cx="32" cy="32" rx="25" ry="10" stroke="currentColor" strokeWidth="3" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="25" ry="10" stroke="currentColor" strokeWidth="3" transform="rotate(120 32 32)" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="9" stroke="currentColor" strokeWidth="3.5" />
          <path d="M18 28h16M26 28v20" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M47 30c-1.5-2-4-2.8-6.5-2.2-2.8.6-4.5 2.6-4.2 5 .3 2.5 2.4 3.4 5.5 4.2 3.2.8 5.2 2.1 5.2 4.9 0 3.2-2.7 5.3-6.5 5.3-3 0-5.4-1.2-6.8-3.2" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <ellipse cx="32" cy="16" rx="20" ry="8" stroke="currentColor" strokeWidth="3.2" />
          <path d="M12 16v30c0 4.4 9 8 20 8s20-3.6 20-8V16" stroke="currentColor" strokeWidth="3.2" />
          <path d="M12 31c0 4.4 9 8 20 8s20-3.6 20-8" stroke="currentColor" strokeWidth="3" />
          <circle cx="43" cy="24" r="2.6" fill="currentColor" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <path d="M18 22c0-7 6-12 14-12s14 5 14 12v14c0 8-5 14-11 16l-3 5-3-5c-6-2-11-8-11-16V22Z" stroke="currentColor" strokeWidth="3.2" />
          <path d="M18 20c-6 0-9 5-8 11s5 9 8 9M46 20c6 0 9 5 8 11s-5 9-8 9" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="27" cy="25" r="2.3" fill="currentColor" />
          <circle cx="37" cy="25" r="2.3" fill="currentColor" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <polygon points="32,6 55,19 55,45 32,58 9,45 9,19" stroke="currentColor" strokeWidth="3.5" />
          <path d="M23 41V23l18 18V23" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <path d="M32 10c-9 0-11 4-11 9v6h14v3H18c-5 0-8 4-8 10s3 10 8 10h5v-6c0-5 4-9 9-9h11c4 0 7-3 7-7v-7c0-5-4-9-11-9h-7Z" stroke="currentColor" strokeWidth="3.2" />
          <path d="M32 54c9 0 11-4 11-9v-6H29v-3h17c5 0 8-4 8-10s-3-10-8-10h-5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="26" cy="17" r="2.2" fill="currentColor" />
          <circle cx="38" cy="47" r="2.2" fill="currentColor" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <path d="M32 7l5.5 19.5L57 32l-19.5 5.5L32 57l-5.5-19.5L7 32l19.5-5.5L32 7Z" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="5" fill="currentColor" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <path d="M16 44h33a9 9 0 0 0 1-17.9A14 14 0 0 0 23 23a10 10 0 0 0-7 21Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M12 44h40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <path d="M36 9L14 36h18l-4 19 22-27H32l4-19Z" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <rect x="14" y="25" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="2.6" />
          <rect x="24" y="25" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="2.6" />
          <rect x="34" y="25" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="2.6" />
          <rect x="24" y="16" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="2.6" />
          <path d="M9 35h42c2 0 4-2 5-4 3 1 4 4 3 7-3 10-12 15-25 15-15 0-25-7-25-18Z" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="stack-block-watermark" aria-hidden="true">
          <rect x="20" y="8" width="12" height="16" rx="6" stroke="currentColor" strokeWidth="3.2" />
          <rect x="32" y="8" width="12" height="16" rx="6" stroke="currentColor" strokeWidth="3.2" />
          <rect x="20" y="24" width="12" height="16" rx="6" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="38" cy="32" r="6" stroke="currentColor" strokeWidth="3.2" />
          <path d="M26 40h6v8a6 6 0 1 1-6-8Z" stroke="currentColor" strokeWidth="3.2" />
        </svg>
      );
  }
}

const HEADLINE_WORDS = [
  "Uma",
  "equipa",
  "qualificada",
  "para",
  "qualquer",
  "projecto",
  "que",
  "tenhas",
  "em",
  "mente.",
];

interface BodyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  w: number;
  h: number;
  radius: number;
  released: boolean;
  releaseDelay: number;
  landed: boolean;
}

function getRotatedHalfExtents(b: BodyState) {
  const c = Math.abs(Math.cos(b.angle));
  const s = Math.abs(Math.sin(b.angle));
  return {
    rx: b.w * 0.5 * c + b.h * 0.5 * s,
    ry: b.w * 0.5 * s + b.h * 0.5 * c,
  };
}

export function StackGravitySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const blockRefs = useRef<Array<HTMLDivElement | null>>([]);
  const prefersReducedMotion = useMotionPreference();
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (prefersReducedMotion) {
      setTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!triggered || prefersReducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    let stageW = stage.clientWidth;
    let stageH = stage.clientHeight;
    const isNarrow = stageW < 768;
    const scaleFactor = stageW < 480 ? 0.66 : stageW < 768 ? 0.72 : stageW < 1100 ? 0.8 : 0.92;

    const FLOOR_PAD = isNarrow ? 18 : 32;
    const WALL_PAD = isNarrow ? 12 : 22;
    const MAX_ANGLE = 0.26; // ~15 deg so cards stay legible & never jut out wildly

    const bodies: BodyState[] = STACK_BLOCKS.map((def, i) => {
      const w = Math.round(def.w * scaleFactor);
      const h = Math.round(def.h * scaleFactor);
      const cols = Math.min(7, Math.max(4, Math.floor((stageW - 60) / (175 * scaleFactor))));
      const col = i % cols;
      const laneW = (stageW - WALL_PAD * 2) / cols;
      const startX = WALL_PAD + laneW * (col + 0.5) + ((i % 3) - 1) * 10;
      const startY = -85 - def.wave * 95 - (i % 3) * 26;

      return {
        x: Math.max(w * 0.6 + WALL_PAD, Math.min(stageW - w * 0.6 - WALL_PAD, startX)),
        y: startY,
        vx: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 8),
        vy: 15,
        angle: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 4) * 0.04),
        va: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 3) * 0.1),
        w,
        h,
        radius: Math.min(w, h) * 0.54,
        released: false,
        releaseDelay: 0.06 + def.wave * 0.24 + (i % 5) * 0.05,
        landed: false,
      };
    });

    bodies.forEach((b, i) => {
      const node = blockRefs.current[i];
      if (node) {
        node.style.width = `${b.w}px`;
        node.style.height = `${b.h}px`;
      }
    });

    const clampBodyToBounds = (b: BodyState, bounce: boolean) => {
      if (b.angle > MAX_ANGLE) {
        b.angle = MAX_ANGLE;
        b.va *= -0.3;
      } else if (b.angle < -MAX_ANGLE) {
        b.angle = -MAX_ANGLE;
        b.va *= -0.3;
      }

      const { rx, ry } = getRotatedHalfExtents(b);
      const floorY = stageH - ry - FLOOR_PAD;
      const leftX = rx + WALL_PAD;
      const rightX = stageW - rx - WALL_PAD;

      if (b.y > floorY) {
        b.y = floorY;
        if (bounce && Math.abs(b.vy) > 55) {
          b.vy = -b.vy * 0.24;
          b.vx *= 0.80;
          b.va *= 0.65;
        } else {
          b.vy = 0;
          b.vx *= 0.84;
          b.va *= 0.72;
          b.landed = true;
        }
      }

      if (b.x < leftX) {
        b.x = leftX;
        b.vx = bounce ? Math.abs(b.vx) * 0.35 : Math.max(0, b.vx);
      } else if (b.x > rightX) {
        b.x = rightX;
        b.vx = bounce ? -Math.abs(b.vx) * 0.35 : Math.min(0, b.vx);
      }
    };

    let pointerX = -9999;
    let pointerY = -9999;
    let prevPointerX = -9999;
    let prevPointerY = -9999;
    let isStageVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const wakePhysics = () => {
      if (isStageVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isStageVisible) return;
      const rect = stage.getBoundingClientRect();
      prevPointerX = pointerX;
      prevPointerY = pointerY;
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;

      const pvx = prevPointerX > -5000 ? (pointerX - prevPointerX) * 12 : 0;
      const pvy = prevPointerY > -5000 ? (pointerY - prevPointerY) * 12 : 0;

      let disturbed = false;
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (!b.released) continue;
        const dx = b.x - pointerX;
        const dy = b.y - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < b.radius + 36 && dist > 1) {
          b.vx += pvx * 0.18 + (dx / dist) * 36;
          b.vy += pvy * 0.18 - 42;
          b.va += (dx > 0 ? 1 : -1) * 0.32;
          b.landed = false;
          disturbed = true;
        }
      }
      if (disturbed) wakePhysics();
    };

    const onResize = () => {
      stageW = stage.clientWidth;
      stageH = stage.clientHeight;
      wakePhysics();
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const GRAVITY = 1280;
    const CARD_GAP = isNarrow ? 6 : 8;

    const step = (now: number) => {
      rafId = 0;
      if (!isStageVisible) return;

      if (stageW < 100 || stageH < 240) { stageW = stage.clientWidth || window.innerWidth; stageH = stage.clientHeight || window.innerHeight; }
      const dt = Math.min(0.028, Math.max(0.004, (now - lastTime) * 0.001));
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (!b.released) {
          if (elapsed >= b.releaseDelay) {
            b.released = true;
          } else {
            continue;
          }
        }

        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.va * dt;

        b.vx *= 0.99;
        b.va *= 0.955;

        clampBodyToBounds(b, true);
      }

      // 6-pass strict rotated-AABB separation + immediate floor/wall re-clamping
      // Guarantees zero card overlap and zero clipping outside the stage border
      for (let iter = 0; iter < 6; iter++) {
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          if (!a.released) continue;
          const extA = getRotatedHalfExtents(a);
          const floorA = stageH - extA.ry - FLOOR_PAD;

          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j];
            if (!b.released) continue;
            const extB = getRotatedHalfExtents(b);
            const floorB = stageH - extB.ry - FLOOR_PAD;

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minX = extA.rx + extB.rx + CARD_GAP;
            const minY = extA.ry + extB.ry + CARD_GAP;

            if (Math.abs(dx) < minX && Math.abs(dy) < minY) {
              const overlapX = minX - Math.abs(dx);
              const overlapY = minY - Math.abs(dy);

              if (overlapX < overlapY) {
                const push = overlapX * 0.52;
                const sign = dx >= 0 ? 1 : -1;
                a.x -= sign * push;
                b.x += sign * push;
                const avgVx = (a.vx + b.vx) * 0.5;
                a.vx = avgVx - sign * 10;
                b.vx = avgVx + sign * 10;
              } else {
                const sign = dy >= 0 ? 1 : -1;
                const aOnFloor = a.y >= floorA - 1;
                const bOnFloor = b.y >= floorB - 1;

                if (sign > 0 && bOnFloor) {
                  // b is on the floor -> push a completely upward
                  a.y -= overlapY;
                } else if (sign < 0 && aOnFloor) {
                  // a is on the floor -> push b completely upward
                  b.y -= overlapY;
                } else {
                  const push = overlapY * 0.52;
                  a.y -= sign * push;
                  b.y += sign * push;
                }

                if (sign > 0 && a.vy > b.vy) {
                  a.vy = Math.min(a.vy, b.vy * 0.25);
                  a.vx *= 0.86;
                  a.va *= 0.8;
                } else if (sign < 0 && b.vy > a.vy) {
                  b.vy = Math.min(b.vy, a.vy * 0.25);
                  b.vx *= 0.86;
                  b.va *= 0.8;
                }
              }

              clampBodyToBounds(a, false);
              clampBodyToBounds(b, false);
            }
          }
        }
      }

      let allSettled = true;
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const node = blockRefs.current[i];
        if (!b.released || Math.abs(b.vx) > 0.35 || Math.abs(b.vy) > 0.35 || Math.abs(b.va) > 0.008) {
          allSettled = false;
        }
        if (!node) continue;
        node.style.opacity = b.released ? "1" : "0";
        node.style.transform = `translate3d(${b.x - b.w * 0.5}px, ${b.y - b.h * 0.5}px, 0) rotate(${b.angle}rad)`;
      }

      if (!allSettled) {
        rafId = requestAnimationFrame(step);
      }
    };

    const visObserver = new IntersectionObserver(
      (entries) => {
        isStageVisible = Boolean(entries[0]?.isIntersecting);
        if (isStageVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(step);
        } else if (!isStageVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" },
    );
    visObserver.observe(stage);
    rafId = requestAnimationFrame(step);

    return () => {
      visObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
    };
  }, [triggered, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="stacks"
      data-scroll-band="true"
      data-theme="dark"
      className="stack-cinema-wrap"
      aria-labelledby="stack-gravity-title"
    >
      <div ref={stageRef} className="stack-gravity-stage is-cinema">
        <div className="stack-cinema-spotlight" aria-hidden="true" />

        <div className="stack-gravity-copy is-blend-safe">
          <h2 id="stack-gravity-title" className="stack-gravity-title is-difference-blend">
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={idx}
                className="stack-cinema-word"
                data-thread-contrast="dark"
                initial={{ opacity: 0, y: 26 }}
                animate={triggered ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
                transition={{
                  duration: 0.65,
                  delay: 0.45 + idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}{" "}
              </motion.span>
            ))}
          </h2>
        </div>

        <div className={`stack-gravity-blocks ${prefersReducedMotion ? "is-static" : ""}`}>
          {STACK_BLOCKS.map((block, i) => (
            <div
              key={block.name}
              ref={(el) => {
                blockRefs.current[i] = el;
              }}
              className="stack-physics-block"
              style={{
                backgroundColor: block.bg,
                color: block.fg,
              }}
            >
              <StackWatermarkIcon id={block.icon} />
              <span className="stack-block-cat">{block.category}</span>
              <strong className="stack-block-name">{block.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
