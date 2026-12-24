import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  alpha: number;
  crystal: boolean;
  rot: number;
  rotSpeed: number;
}

const DARK_BAND_SELECTOR = '[data-theme="dark"], .is-dark-band, .about-studio-runway, .ns-tunnel-runway, .venom-hero';

function drawCrystalFlake(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    ctx.moveTo(0, 0);
    ctx.lineTo(x, y);
    const bx = Math.cos(angle) * (r * 0.58);
    const by = Math.sin(angle) * (r * 0.58);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(angle + 0.65) * (r * 0.28), by + Math.sin(angle + 0.65) * (r * 0.28));
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(angle - 0.65) * (r * 0.28), by + Math.sin(angle - 0.65) * (r * 0.28));
  }
  ctx.stroke();
}

/**
 * Full-viewport snow overlay strictly clipped to visible dark/black and blue sections.
 * Light/white bands stay completely clean. Respects prefers-reduced-motion.
 */
export function ChristmasSnowOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.25 : 1.5);

    const makeFlakes = (): Flake[] => {
      const count = vw < 768 ? 44 : 84;
      return Array.from({ length: count }, (_, i) => {
        const crystal = i % 9 === 0;
        return {
          x: Math.random() * vw,
          y: Math.random() * vh,
          r: crystal ? 3.8 + Math.random() * 2.8 : 0.9 + Math.random() * 2.2,
          speedY: crystal ? 16 + Math.random() * 14 : 20 + Math.random() * 34,
          driftAmp: 10 + Math.random() * 20,
          driftFreq: 0.45 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          alpha: crystal ? 0.34 + Math.random() * 0.22 : 0.28 + Math.random() * 0.5,
          crystal,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.55,
        };
      });
    };

    let flakes = makeFlakes();

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.25 : 1.5);
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = makeFlakes();
    };
    resize();

    // Cache dark band elements and update list on route/DOM size changes
    let bandEls: HTMLElement[] = [];
    const queryBands = () => {
      bandEls = Array.from(document.querySelectorAll<HTMLElement>(DARK_BAND_SELECTOR));
    };
    queryBands();
    const rescanTimer = window.setInterval(queryBands, 1200);

    let rafId = 0;
    let lastNow = performance.now();
    const t0 = lastNow;
    let disposed = false;

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const elapsed = (now - t0) * 0.001;

      ctx.clearRect(0, 0, vw, vh);

      // Update positions once per frame
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]!;
        if (!prefersReducedMotion) {
          f.y += f.speedY * dt;
          f.rot += f.rotSpeed * dt;
          if (f.y - f.r > vh) {
            f.y = -f.r - 4;
            f.x = Math.random() * vw;
          }
        }
      }

      // Compute visible dark-band vertical rectangles
      const darkClips: Array<{ x: number; y: number; w: number; h: number }> = [];
      for (let i = 0; i < bandEls.length; i++) {
        const el = bandEls[i]!;
        if (!el.isConnected) continue;
        const r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;
        const top = Math.max(0, r.top);
        const bottom = Math.min(vh, r.bottom);
        const left = Math.max(0, r.left);
        const right = Math.min(vw, r.right);
        if (bottom - top > 8 && right - left > 8) {
          darkClips.push({ x: left, y: top, w: right - left, h: bottom - top });
        }
      }

      // 1) Delicate ice-blue snow across ALL light/white zones so the whole site feels festive
      ctx.save();
      ctx.strokeStyle = "rgba(116, 162, 214, 0.72)";
      ctx.lineWidth = 0.8;
      ctx.lineCap = "round";
      for (let i = 0; i < flakes.length; i++) {
        if (i % 2 === 1) continue; // calmer density on white backgrounds
        const f = flakes[i]!;
        const x =
          f.x +
          (prefersReducedMotion ? 0 : Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp);
        ctx.globalAlpha = f.crystal ? 0.28 : 0.2;
        if (f.crystal) {
          ctx.save();
          ctx.translate(x, f.y);
          ctx.rotate(f.rot);
          drawCrystalFlake(ctx, f.r);
          ctx.restore();
        } else {
          ctx.fillStyle = "#8ab4e4";
          ctx.beginPath();
          ctx.arc(x, f.y, f.r * 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 2) Crisp bright white snow clipped over all dark/black and blue zones
      if (darkClips.length > 0) {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < darkClips.length; i++) {
          const c = darkClips[i]!;
          ctx.rect(c.x, c.y, c.w, c.h);
        }
        ctx.clip();

        ctx.strokeStyle = "rgba(235, 245, 255, 0.92)";
        ctx.lineWidth = 0.85;
        ctx.lineCap = "round";

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i]!;
          const x =
            f.x +
            (prefersReducedMotion ? 0 : Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp);

          ctx.globalAlpha = f.alpha;
          if (f.crystal) {
            ctx.save();
            ctx.translate(x, f.y);
            ctx.rotate(f.rot);
            drawCrystalFlake(ctx, f.r);
            ctx.restore();
          } else {
            ctx.fillStyle = "#f2f7ff";
            ctx.beginPath();
            ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    let onReducedScroll: (() => void) | null = null;
    if (prefersReducedMotion) {
      renderFrame(performance.now());
      onReducedScroll = () => renderFrame(performance.now());
      window.addEventListener("scroll", onReducedScroll, { passive: true });
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    window.addEventListener("resize", resize, { passive: true });

    return () => {
      disposed = true;
      window.clearInterval(rescanTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (onReducedScroll) window.removeEventListener("scroll", onReducedScroll);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion]);

  return <canvas ref={canvasRef} className="cch-snow-canvas" aria-hidden="true" />;
}

/** Crisp minimalist Santa hat perched on the CS brand logo during Dec 1–30. */
export function ChristmasSantaHat() {
  return (
    <svg
      className="cch-santa-hat"
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 19C6.5 9.5 14 3.5 23.5 5.2C27.2 5.9 29.8 8.3 30.8 11.4L27.5 13C25.5 9.2 21.5 9.5 19 11.8L22 19H5Z"
        fill="#D62828"
      />
      <path
        d="M8.5 16.5C10.5 10.2 16 6.2 23 7.2"
        stroke="#FF7B7B"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect x="3.5" y="17.5" width="21" height="5.5" rx="2.75" fill="#F8FAFC" />
      <circle cx="30.5" cy="13.5" r="3.4" fill="#F8FAFC" />
    </svg>
  );
}

/** Tasteful small red & gold gift box accent on the hero headline. */
export function ChristmasHeroGift() {
  return (
    <svg
      className="cch-hero-gift"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect x="6" y="15" width="28" height="21" rx="2.5" fill="#C92424" />
      <rect x="4.5" y="11" width="31" height="6" rx="2" fill="#E03131" />
      <rect x="17.5" y="11" width="5" height="25" fill="#F6C453" />
      <rect x="6" y="23.5" width="28" height="4" fill="#F6C453" />
      <path
        d="M20 11C16.5 11 12.5 9.2 12.8 6.4C13.1 4.1 16.8 4.4 20 11ZM20 11C23.5 11 27.5 9.2 27.2 6.4C26.9 4.1 23.2 4.4 20 11Z"
        fill="#F6C453"
        stroke="#E4A92C"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/** Photorealistic transparent-background golden Santa sleigh & reindeer orbiting the blue globe in 3D perspective. */
export function ChristmasHeroSleigh() {
  return (
    <div className="cch-hero-sleigh-layer" aria-hidden="true">
      <div className="cch-sleigh-orbit-stage">
        <img
          src="/christmas-sleigh.png"
          alt=""
          className="cch-hero-sleigh-img"
          decoding="async"
        />
      </div>
    </div>
  );
}
