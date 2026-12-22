import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

interface VortexBeat {
  kind: "intro" | "question" | "answer" | "outro";
  text: string;
  start: number;
  end: number;
}

const VORTEX_BEATS: VortexBeat[] = [
  {
    kind: "intro",
    text: "Quais destas perguntas nunca te fizeste?",
    start: 0.02,
    end: 0.14,
  },
  {
    kind: "question",
    text: "Quanto tempo da tua semana desaparece a pedir números que já deviam estar num só ecrã?",
    start: 0.14,
    end: 0.26,
  },
  {
    kind: "answer",
    text: "A tua equipa não é lenta. Falta um sistema único com histórico pesquisável e relatórios na hora.",
    start: 0.26,
    end: 0.38,
  },
  {
    kind: "question",
    text: "Quem abre o teu site hoje sente o verdadeiro peso da empresa que construíste?",
    start: 0.38,
    end: 0.50,
  },
  {
    kind: "answer",
    text: "Os clientes decidem antes da primeira reunião. Construímos sites rápidos e pensados para impor respeito.",
    start: 0.50,
    end: 0.62,
  },
  {
    kind: "question",
    text: "Quantas horas a tua equipa gasta a repetir à mão o que o software resolvia em segundos?",
    start: 0.62,
    end: 0.74,
  },
  {
    kind: "answer",
    text: "Ligamos automações e IA directamente ao WhatsApp, ao email e à rotina da equipa.",
    start: 0.74,
    end: 0.86,
  },
  {
    kind: "outro",
    text: "Tudo isto resolve-se com execução real.",
    start: 0.86,
    end: 0.94,
  },
];

// Deterministic hash for stable 3D circuit topology & lightning arc geometry
function hash01(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface DiagnosticSectionProps {
  onSelectSolution?: (solutionIndex: number) => void;
  onChooseTopic?: (topic: string) => void;
}

export function DiagnosticSection(_props: DiagnosticSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beatRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hudFillRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 900px)").matches : false,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 900px)");
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    let trackTop = 0;
    let trackHeight = vh * 5;
    let isVisible = false;
    let needsDraw = true;
    let resizeTimer = 0;

    const measureTrack = () => {
      const rect = track.getBoundingClientRect();
      trackTop = rect.top + window.scrollY;
      trackHeight = Math.max(vh * 2, rect.height);
    };

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      measureTrack();
      needsDraw = true;
    };
    resize();

    let mouseNX = 0;
    let mouseNY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      mouseNX = (e.clientX / Math.max(1, vw) - 0.5) * 2;
      mouseNY = (e.clientY / Math.max(1, vh) - 0.5) * 2;
      needsDraw = true;
    };

    const onScroll = () => {
      if (isVisible) needsDraw = true;
    };

    const scheduleMeasure = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measureTrack, 120);
    };

    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    resizeObs?.observe(document.body);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // =========================================================================
    // CACHILUVIA 3D CIRCUIT VORTEX (Exact Brand PCB DNA from cachiluvia-logo.png)
    // - Left Hemisphere ("C"): Royal Cobalt (#081B8C / #1A2FFB / #6E94FF)
    // - Right Hemisphere ("S"): Electric Cerulean (#007BB8 / #00B4E8 / #8CE8FF)
    // - 8-Sided 45°-Chamfered Silicon Conduit + Triple Parallel Traces + Hollow Vias
    // - Live Scroll-Driven Current Pulses & Branching Electric Arcs Between Nodes!
    // =========================================================================
    const RX = 1.66;
    const RY = 1.02;
    const CHAMFER = 0.56;
    const DEPTH_CELLS = 14;
    const CELL_DEPTH = 0.96;
    const MAX_Z = DEPTH_CELLS * CELL_DEPTH;
    const SCROLL_TRAVEL_Z = 32;

    // 8-vertex chamfered octagon matching the exact 45° corners of the CS circuit logo
    const OCT_VERTS: Array<[number, number]> = [
      [-RX * CHAMFER, -RY], // 0: top-left
      [RX * CHAMFER, -RY], // 1: top-right
      [RX, -RY * CHAMFER], // 2: right-upper
      [RX, RY * CHAMFER], // 3: right-lower
      [RX * CHAMFER, RY], // 4: bottom-right
      [-RX * CHAMFER, RY], // 5: bottom-left
      [-RX, RY * CHAMFER], // 6: left-lower
      [-RX, -RY * CHAMFER], // 7: left-upper
    ];

    // Map wall index (0..7) + lane position (u in 0..1) -> 3D point on the octagonal silicon conduit
    const wallPoint = (wall: number, u: number): [number, number] => {
      const a = OCT_VERTS[wall % 8];
      const b = OCT_VERTS[(wall + 1) % 8];
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    };

    // Cachiluvia Logo Dual-Hemisphere Brand Colors:
    // Walls 1,2,3,4 (right side = "S" Cerulean Cyan) | Walls 5,6,7,0 (left side = "C" Royal Cobalt)
    const getWallPalette = (wall: number) => {
      const isCyanSide = wall === 1 || wall === 2 || wall === 3 || wall === 4;
      if (isCyanSide) {
        return {
          baseTrace: "rgba(0, 152, 214, ",
          litTrace: "#00b8f0",
          hotCore: "#ccf6ff",
          glow: "rgba(0, 184, 240, ",
          hex: "#00b4e8",
        };
      }
      return {
        baseTrace: "rgba(26, 56, 235, ",
        litTrace: "#2a4bff",
        hotCore: "#dbe6ff",
        glow: "rgba(38, 76, 255, ",
        hex: "#1a2ffb",
      };
    };

    // 180 micro-charge sparks flowing strictly with scroll along the circuit channels
    // Pre-baked offscreen glow sprites (eliminates ~50 per-frame createRadialGradient allocations!)
    const makeGlowSprite = (rgb: string) => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 64;
      const g = c.getContext("2d");
      if (g) {
        const rg = g.createRadialGradient(32, 32, 2, 32, 32, 32);
        rg.addColorStop(0, `rgba(${rgb}, 0.85)`);
        rg.addColorStop(0.45, `rgba(${rgb}, 0.28)`);
        rg.addColorStop(1, `rgba(${rgb}, 0)`);
        g.fillStyle = rg;
        g.fillRect(0, 0, 64, 64);
      }
      return c;
    };
    const blueGlowSprite = makeGlowSprite("38, 76, 255");
    const cyanGlowSprite = makeGlowSprite("0, 184, 240");

    const CHARGE_PARTICLES = Array.from({ length: 110 }, (_, i) => {
      const wall = i % 8;
      const laneU = 0.2 + ((i * 0.6180339) % 0.6);
      const [wx, wy] = wallPoint(wall, laneU);
      const inward = 0.84 + (i % 5) * 0.035;
      const isCyan = wall === 1 || wall === 2 || wall === 3 || wall === 4;
      return {
        x: wx * inward,
        y: wy * inward,
        z: 0.4 + (i / 110) * (MAX_Z - 0.6),
        speed: 0.85 + (i % 4) * 0.28,
        phase: i * 0.67,
        size: i % 7 === 0 ? 2.8 : i % 3 === 0 ? 1.7 : 1.1,
        color: i % 10 === 0 ? "#ffffff" : isCyan ? "#00c6f0" : "#3a5bff",
      };
    });

    let rafId = 0;
    let lastNow = performance.now();
    let smoothP = 0;
    let prevP = 0;
    let smoothVel = 0;
    let camMouseX = 0;
    let camMouseY = 0;

    // Pure GPU-composited beat updates directly on DOM refs (ZERO React re-renders!)
    const updateBeatsDOM = (p: number) => {
      for (let idx = 0; idx < VORTEX_BEATS.length; idx++) {
        const el = beatRefs.current[idx];
        if (!el) continue;
        const beat = VORTEX_BEATS[idx];
        const span = beat.end - beat.start;
        const local = (p - beat.start) / span;

        if (local < 0 || local > 1) {
          if (el.style.opacity !== "0") {
            el.style.opacity = "0";
            el.style.visibility = "hidden";
          }
          continue;
        }

        let opacity = 0;
        let scale = 0.86;
        let translateY = 18;

        if (local < 0.24) {
          const u = local / 0.24;
          const ease = 1 - Math.pow(1 - u, 3);
          opacity = ease;
          scale = 0.86 + ease * 0.14;
          translateY = (1 - ease) * 18;
        } else if (local <= 0.76) {
          const hold = (local - 0.24) / 0.52;
          opacity = 1;
          scale = 1 + hold * 0.032;
          translateY = 0;
        } else {
          const u = (local - 0.76) / 0.24;
          const ease = u * u;
          opacity = 1 - ease;
          scale = 1.032 + ease * 0.16;
          translateY = -ease * 14;
        }

        el.style.visibility = opacity > 0.01 ? "visible" : "hidden";
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (hudFillRef.current) {
        hudFillRef.current.style.transform = `scaleX(${Math.min(1, p / 0.94).toFixed(4)})`;
      }
    };

    const render = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      const maxScroll = Math.max(1, trackHeight - vh);
      const rawP = Math.max(0, Math.min(1, (window.scrollY - trackTop) / maxScroll));

      const diff = rawP - smoothP;
      const damp = 1 - Math.exp(-11.5 * dt);
      if (Math.abs(diff) < 0.00008) {
        smoothP = rawP;
      } else {
        smoothP += diff * damp;
        needsDraw = true;
      }

      const instVel = (Math.abs(smoothP - prevP) / Math.max(0.008, dt)) * 0.016;
      smoothVel += (instVel - smoothVel) * (1 - Math.exp(-14 * dt));
      if (smoothVel < 0.00005) smoothVel = 0;
      else needsDraw = true;
      prevP = smoothP;

      const mouseDamp = 1 - Math.exp(-5.5 * dt);
      const mdx = mouseNX - camMouseX;
      const mdy = mouseNY - camMouseY;
      if (Math.abs(mdx) > 0.0008 || Math.abs(mdy) > 0.0008) {
        camMouseX += mdx * mouseDamp;
        camMouseY += mdy * mouseDamp;
        needsDraw = true;
      }

      if (!needsDraw) {
        rafId = requestAnimationFrame(render);
        return;
      }
      needsDraw = false;

      updateBeatsDOM(smoothP);

      const entryDive = Math.max(0, Math.min(1, smoothP / 0.08));
      const entryEase = entryDive * entryDive * (3 - 2 * entryDive);
      const converge = Math.max(0, Math.min(1, (smoothP - 0.90) / 0.10));
      const tunnelAlpha = Math.max(0, (0.24 + entryEase * 0.76) * (1 - converge * 1.12));
      const activeMotion = 1 - converge;

      // 100% STRICT SCROLL-DRIVEN DEPTH
      const camZ = smoothP * SCROLL_TRAVEL_Z;
      const warp = Math.min(1, smoothVel * 170);

      const focal = Math.min(vw, vh) * (0.64 + entryEase * 0.24 - warp * 0.07);
      const camX = camMouseX * 0.15 * activeMotion;
      const camY = camMouseY * 0.11 * activeMotion;
      const cx = vw * 0.5;
      const cy = vh * 0.5;

      const project = (wx: number, wy: number, wz: number): [number, number] => {
        const invZ = focal / Math.max(0.14, wz);
        return [cx + (wx - camX) * invZ, cy + (wy - camY) * invZ];
      };

      // Draw a realistic multi-segment jagged electric current arc between two 3D points
      const drawElectricArc = (
        ax: number,
        ay: number,
        az: number,
        bx: number,
        by: number,
        bz: number,
        seed: number,
        intensity: number,
        colorOuter: string,
      ) => {
        const steps = 9;
        const pts: Array<[number, number]> = [];
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const midBell = Math.sin(t * Math.PI);
          // Jitter tied strictly to scroll camZ + seed so arcs crackle alive while scrolling!
          const jitterPhase = Math.floor(camZ * 6.5) * 13.7 + seed + s * 19.3;
          const jx = (hash01(jitterPhase) - 0.5) * 0.24 * midBell * (0.6 + warp * 0.8);
          const jy = (hash01(jitterPhase + 5.1) - 0.5) * 0.24 * midBell * (0.6 + warp * 0.8);
          const wx = ax + (bx - ax) * t + jx;
          const wy = ay + (by - ay) * t + jy;
          const wz = az + (bz - az) * t;
          pts.push(project(wx, wy, wz));
        }

        // Outer ionized plasma halo
        ctx.strokeStyle = colorOuter;
        ctx.lineWidth = 4.2 * intensity;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = 0.32 * intensity * tunnelAlpha;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let s = 1; s <= steps; s++) ctx.lineTo(pts[s][0], pts[s][1]);
        ctx.stroke();

        // Crisp electric filament core
        ctx.strokeStyle = "#e6f7ff";
        ctx.lineWidth = 1.45 * intensity;
        ctx.globalAlpha = 0.88 * intensity * tunnelAlpha;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let s = 1; s <= steps; s++) ctx.lineTo(pts[s][0], pts[s][1]);
        ctx.stroke();
        ctx.globalAlpha = 1;
      };

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep anodized silicon substrate (#02040a)
      ctx.fillStyle = "#02040a";
      ctx.fillRect(0, 0, vw, vh);

      if (tunnelAlpha > 0.01) {
        const baseRing = Math.floor(camZ / CELL_DEPTH);
        const fracZ = camZ - baseRing * CELL_DEPTH;

        // Collect energized solder-pad vias in mid-depth to connect with electric current arcs!
        const activeNodes: Array<{
          wx: number;
          wy: number;
          wz: number;
          wall: number;
          ringIdx: number;
          fog: number;
        }> = [];

        // 1. Back-to-front Octagonal Silicon Ribs + Chamfered PCB Circuit Traces + Hollow Vias
        for (let d = DEPTH_CELLS - 1; d >= 0; d--) {
          const zFar = (d + 1) * CELL_DEPTH - fracZ;
          const zNear = Math.max(0.16, d * CELL_DEPTH - fracZ);
          if (zFar <= 0.2) continue;

          const fog = Math.exp(-zNear * 0.21);
          const ringIdx = baseRing + d;

          // Subtle octagonal silicon rib frame
          ctx.strokeStyle = `rgba(92, 148, 255, ${(0.015 + fog * 0.14) * tunnelAlpha})`;
          ctx.lineWidth = 0.75 + fog * 0.85;
          ctx.beginPath();
          for (let v = 0; v < 8; v++) {
            const [px, py] = project(OCT_VERTS[v][0], OCT_VERTS[v][1], zNear);
            if (v === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();

          // 2. Triple-Lane Parallel PCB Traces with 45° Chamfered Jogs & Hollow Circular Vias on all 8 walls
          for (let wall = 0; wall < 8; wall++) {
            const pal = getWallPalette(wall);
            const wallSeed = wall * 47.3 + ringIdx * 19.7;

            // 3 parallel tracks echoing the exact triple-line CS monogram in cachiluvia-logo.png
            for (let lane = 0; lane < 3; lane++) {
              const laneHash = hash01(wallSeed + lane * 11.3);
              if (laneHash < 0.24) continue;

              const uStart = 0.22 + lane * 0.28;
              // 45° chamfered PCB jog into adjacent lane on ~45% of segments
              const jogDir = laneHash > 0.72 ? 1 : laneHash < 0.42 ? -1 : 0;
              const uEnd = Math.max(0.12, Math.min(0.88, uStart + jogDir * 0.22));
              const zMid1 = zNear + (zFar - zNear) * 0.36;
              const zMid2 = zNear + (zFar - zNear) * 0.64;

              const [x0, y0] = wallPoint(wall, uStart);
              const [x1, y1] = wallPoint(wall, uEnd);

              const p0 = project(x0, y0, zFar);
              const p1 = project(x0, y0, zMid2);
              const p2 = project(x1, y1, zMid1);
              const p3 = project(x1, y1, zNear);

              // Base etched copper/silicon PCB trace
              ctx.strokeStyle = `${pal.baseTrace}${(0.08 + fog * 0.48) * tunnelAlpha})`;
              ctx.lineWidth = (0.9 + fog * 1.9);
              ctx.lineCap = "round";
              ctx.lineJoin = "round";
              ctx.beginPath();
              ctx.moveTo(p0[0], p0[1]);
              ctx.lineTo(p1[0], p1[1]);
              ctx.lineTo(p2[0], p2[1]);
              ctx.lineTo(p3[0], p3[1]);
              ctx.stroke();

              // Live Electric Current Pulse racing along the trace (strictly tied to scroll camZ!)
              const pulsePhase = (camZ * 1.65 + wall * 0.9 + lane * 0.53 + ringIdx * 0.31) % 3.6;
              if (pulsePhase < 1.0) {
                // Highlight energized trace with crisp luminous current wave
                const pulseStrength = Math.sin(pulsePhase * Math.PI) * (0.62 + warp * 0.55);
                ctx.save();
                ctx.globalCompositeOperation = "screen";

                // Outer bloom
                ctx.strokeStyle = `${pal.glow}${Math.min(0.85, fog * 0.72 * pulseStrength) * tunnelAlpha})`;
                ctx.lineWidth = (3.4 + fog * 5.2) * (0.7 + warp * 0.4);
                ctx.beginPath();
                ctx.moveTo(p0[0], p0[1]);
                ctx.lineTo(p1[0], p1[1]);
                ctx.lineTo(p2[0], p2[1]);
                ctx.lineTo(p3[0], p3[1]);
                ctx.stroke();

                // Hot white-blue current filament
                ctx.strokeStyle = pal.hotCore;
                ctx.globalAlpha = Math.min(0.95, fog * 0.92 * pulseStrength) * tunnelAlpha;
                ctx.lineWidth = 1.1 + fog * 1.4;
                ctx.beginPath();
                ctx.moveTo(p0[0], p0[1]);
                ctx.lineTo(p1[0], p1[1]);
                ctx.lineTo(p2[0], p2[1]);
                ctx.lineTo(p3[0], p3[1]);
                ctx.stroke();
                ctx.restore();
              }

              // Iconic Hollow Circular Solder Pad / Via ("o") from the Cachiluvia Logo
              if (laneHash > 0.56) {
                const viaR = Math.max(1.4, (focal / Math.max(0.3, zMid1)) * 0.026);
                const isEnergized = pulsePhase < 1.0;

                if (isEnergized && zMid1 > 1.2 && zMid1 < 8.5) {
                  activeNodes.push({
                    wx: x1,
                    wy: y1,
                    wz: zMid1,
                    wall,
                    ringIdx,
                    fog,
                  });
                }

                // Soft via bloom via pre-baked GPU sprite (zero per-frame gradient allocation)
                if (isEnergized && fog > 0.14) {
                  const glowR = viaR * (3.6 + warp * 2.0);
                  const sprite = wall >= 1 && wall <= 4 ? cyanGlowSprite : blueGlowSprite;
                  ctx.globalAlpha = Math.min(0.85, fog * tunnelAlpha * 0.82);
                  ctx.drawImage(sprite, p2[0] - glowR, p2[1] - glowR, glowR * 2, glowR * 2);
                  ctx.globalAlpha = 1;
                }

                // Dark hollow core + crisp metallic/luminous ring (exact CS logo terminal pad!)
                ctx.fillStyle = "#02040a";
                ctx.beginPath();
                ctx.arc(p2[0], p2[1], viaR, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = isEnergized ? pal.hotCore : pal.litTrace;
                ctx.globalAlpha = Math.min(0.96, (0.25 + fog * 0.75) * tunnelAlpha);
                ctx.lineWidth = Math.max(1.0, viaR * 0.44);
                ctx.beginPath();
                ctx.arc(p2[0], p2[1], viaR, 0, Math.PI * 2);
                ctx.stroke();
                ctx.globalAlpha = 1;
              }
            }
          }
        }

        // 3. Longitudinal Octagonal Corner Spine Rails converging to the vanishing point
        const zStart = 0.22;
        const zEnd = MAX_Z * 0.94;
        ctx.lineWidth = 1.0;
        for (let v = 0; v < 8; v++) {
          const pal = getWallPalette(v);
          const a = project(OCT_VERTS[v][0], OCT_VERTS[v][1], zStart);
          const b = project(OCT_VERTS[v][0], OCT_VERTS[v][1], zEnd);
          ctx.strokeStyle = `${pal.baseTrace}${0.22 * tunnelAlpha})`;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }

        // 4. REALISTIC CONNECTING ELECTRIC ARCS ("Raios de Corrente") jumping between energized vias!
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const maxArcs = Math.min(7, activeNodes.length - 1);
        for (let i = 0; i < maxArcs; i++) {
          const nA = activeNodes[i];
          const nB = activeNodes[(i + 2) % activeNodes.length];
          if (!nA || !nB || nA === nB) continue;
          const dist3D = Math.hypot(nA.wx - nB.wx, nA.wy - nB.wy, nA.wz - nB.wz);
          if (dist3D < 0.35 || dist3D > 3.6) continue;
          const isCyanArc = nA.wall >= 1 && nA.wall <= 4;
          const arcIntensity = Math.min(1, (0.45 + warp * 0.75) * Math.max(nA.fog, nB.fog));
          drawElectricArc(
            nA.wx,
            nA.wy,
            nA.wz,
            nB.wx,
            nB.wy,
            nB.wz,
            nA.ringIdx * 17 + i * 31,
            arcIntensity,
            isCyanArc ? "#00c6f0" : "#2a4bff",
          );
        }
        ctx.restore();
      }

      // 5. Pitch-black infinity void at the vanishing point (preserves razor-sharp center readability for beats)
      const [vanX, vanY] = project(0, 0, MAX_Z * 0.95);
      const voidDepth = ctx.createRadialGradient(
        vanX,
        vanY,
        12,
        vanX,
        vanY,
        Math.min(vw, vh) * 0.45,
      );
      voidDepth.addColorStop(0, "rgba(2, 4, 10, 0.99)");
      voidDepth.addColorStop(0.55, "rgba(2, 4, 10, 0.78)");
      voidDepth.addColorStop(1, "rgba(2, 4, 10, 0)");
      ctx.fillStyle = voidDepth;
      ctx.fillRect(0, 0, vw, vh);

      // 6. 180 Scroll-Scrubbed Electric Charge Particles streaming along the circuit walls -> converge at exit!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < CHARGE_PARTICLES.length; i++) {
        const p = CHARGE_PARTICLES[i];
        const rawZ = (((p.z - camZ * p.speed) % MAX_Z) + MAX_Z) % MAX_Z;
        const wz = Math.max(0.24, rawZ);
        const fog = Math.exp(-wz * 0.17);

        const driftX = Math.sin(camZ * 1.1 + p.phase) * (0.03 + warp * 0.045) * activeMotion;
        const driftY = Math.cos(camZ * 0.9 + p.phase) * (0.03 + warp * 0.04) * activeMotion;
        const [sx, sy] = project(p.x + driftX, p.y + driftY, wz);

        const convEase = converge * converge;
        const swirlAngle = p.phase + converge * 5.0;
        const swirlRad = (1 - convEase) * 20 * converge;
        const targetX = cx + Math.cos(swirlAngle) * swirlRad;
        const targetY = vh - 10;

        const fx = sx + (targetX - sx) * convEase;
        const fy = sy + (targetY - sy) * convEase;

        const col = converge > 0.42 ? "#1a2ffb" : p.color;
        ctx.globalAlpha = Math.min(0.95, (0.14 + fog * 0.84) * (0.85 + warp * 0.25));

        if (warp > 0.04 && converge < 0.45) {
          const tailZ = wz + warp * 2.2;
          const [pxPrev, pyPrev] = project(p.x + driftX, p.y + driftY, tailZ);
          ctx.strokeStyle = col;
          ctx.lineWidth = p.size * (0.45 + fog * 0.65);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(pxPrev, pyPrev);
          ctx.stroke();
        } else {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * (0.48 + fog * 0.78), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        lastNow = performance.now();
        needsDraw = true;
        rafId = requestAnimationFrame(render);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting);
        isVisible = nextVisible;
        if (isVisible) {
          measureTrack();
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(track);

    return () => {
      io.disconnect();
      resizeObs?.disconnect();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [prefersReducedMotion, isMobileViewport]);

  if (prefersReducedMotion || isMobileViewport) {
    return (
      <section
        className="vortex-diag-reduced is-dark-band"
        id="problema"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <h2 className="vortex-reduced-title" data-thread-reveal="true">Quais destas perguntas nunca te fizeste?</h2>
          <div className="vortex-reduced-list">
            {VORTEX_BEATS.filter((b) => b.kind === "question" || b.kind === "answer").map((b, i) => (
              <div key={i} className={`vortex-reduced-item is-${b.kind}`} data-thread-reveal="true">
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="vortex-diag-track is-cinema-vortex is-dark-band"
      id="problema"
      data-scroll-band="true"
      data-theme="dark"
      aria-label="Diagnóstico interactivo"
    >
      <div className="vortex-diag-sticky">
        <canvas ref={canvasRef} className="vortex-diag-canvas" aria-hidden="true" />

        <div className="vortex-beats-stage">
          {VORTEX_BEATS.map((beat, idx) => (
            <div
              key={idx}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              className={`vortex-beat-item is-${beat.kind}`}
              style={{
                opacity: 0,
                visibility: "hidden",
                willChange: "transform, opacity",
              }}
            >
              <p className="vortex-beat-text">{beat.text}</p>
            </div>
          ))}
        </div>

        <div className="vortex-hud-bar" aria-hidden="true">
          <div className="vortex-hud-track">
            <div
              ref={hudFillRef}
              className="vortex-hud-fill"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
