import { useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PassSwayState } from "@/components/webgl/BlueRoom3DStage";

// Deterministic crisp QR code matrix for https://cachiluvia.com (21x21 Version-1 pattern)
const QR_SIZE = 21;
function buildQrCells(): Array<[number, number]> {
  const cells: Array<[number, number]> = [];
  const isFinder = (r: number, c: number) => {
    const inBox = (br: number, bc: number) => r >= br && r < br + 7 && c >= bc && c < bc + 7;
    if (inBox(0, 0) || inBox(0, QR_SIZE - 7) || inBox(QR_SIZE - 7, 0)) {
      const lr = r >= QR_SIZE - 7 ? r - (QR_SIZE - 7) : r;
      const lc = c >= QR_SIZE - 7 ? c - (QR_SIZE - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    }
    return null;
  };

  for (let r = 0; r < QR_SIZE; r++) {
    for (let c = 0; c < QR_SIZE; c++) {
      const f = isFinder(r, c);
      if (f === true) {
        cells.push([c, r]);
        continue;
      }
      if (f === false) continue;
      if ((r === 7 && (c <= 7 || c >= QR_SIZE - 8)) || (c === 7 && (r <= 7 || r >= QR_SIZE - 8))) {
        continue;
      }
      if ((r === QR_SIZE - 8 && c <= 7) || (c === QR_SIZE - 8 && r <= 7)) continue;
      const h = Math.sin((r * 31 + c * 17 + 42) * 12.9898) * 43758.5453;
      if (h - Math.floor(h) > 0.48) {
        cells.push([c, r]);
      }
    }
  }
  return cells;
}

const QR_CELLS = buildQrCells();

/**
 * Shared Swiss-Editorial Physical Executive Credential Front Face
 * Used identically on BOTH /sobre (CeoLanyardPass3D) and Home (HowWeWorkSection).
 */
export function CeoCredentialFrontBody({ holeBg = "#1436a6" }: { holeBg?: string }) {
  return (
    <>
      <div className="cch-id-light-wash" aria-hidden="true" />
      <div className="cch-id-foil-edge" aria-hidden="true" />

      <div
        className="cch-id-punch-hole"
        style={{ background: holeBg }}
        aria-hidden="true"
      />

      <div className="cch-id-header">
        <div className="cch-id-brand">
          <img
            src="/cachiluvia-cs-icon.png"
            alt="Cachiluvia CS"
            className="cch-id-cs-mark"
            draggable={false}
          />
          <span className="cch-id-brand-name">CACHILUVIA</span>
        </div>
        <span className="cch-id-serial">NO. 001</span>
      </div>

      <div className="cch-id-portrait-bleed">
        <img
          src="/cachiluvia-ceo-arms-crossed-slim.png"
          alt="CEO da Cachiluvia Soluções"
          draggable={false}
        />
        <div className="cch-id-portrait-fade" aria-hidden="true" />
      </div>

      <div className="cch-id-spec-zone">
        <div className="cch-id-meta-grid cch-id-meta-grid-single">
          <div className="cch-id-meta-cell">
            <small>SEDE</small>
            <strong>Camacupa, Bié</strong>
          </div>
        </div>

        <div className="cch-id-footer-strip">
          <span>PASSE DE SERVIÇO</span>
          <span className="cch-id-micro-bars" aria-hidden="true" />
        </div>
      </div>
    </>
  );
}

interface CeoLanyardPass3DProps {
  scrollProgressRef?: MutableRefObject<number>;
  passSwayRef?: MutableRefObject<PassSwayState>;
}

export function CeoLanyardPass3D({
  scrollProgressRef,
  passSwayRef,
}: CeoLanyardPass3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sheenFrontRef = useRef<HTMLDivElement | null>(null);
  const sheenBackRef = useRef<HTMLDivElement | null>(null);
  const strapLeftRef = useRef<SVGPathElement | null>(null);
  const strapRightRef = useRef<SVGPathElement | null>(null);
  const hardwareGroupRef = useRef<SVGGElement | null>(null);
  const wakeAnimationRef = useRef<() => void>(() => {});
  const [isBack, setIsBack] = useState(false);

  // True Rigid-Body Double-Pendulum + Nonlinear Elastic Lanyard + Directional Impact Torque
  const phys = useRef({
    // Strap pendulum bob (anchor at top of viewport -> swivel clip at L = 142px)
    theta: 0, // Strap angle (rad)
    omega: 0, // Strap angular velocity (rad/s)
    stretch: 0, // Elastic vertical stretch (px)
    vStretch: 0,
    // Card rigid-body orientation relative to swivel joint
    cardZ: 0, // Card secondary whip angle (deg)
    vCardZ: 0,
    rotX: 0, // Pitch (deg): positive tilts top toward viewer / bottom backward
    vRotX: 0,
    rotY: 0, // Full 360° swivel spin (deg)
    vRotY: 0,
    targetRotY: 0,
    // Smooth mid-strap bow for realistic fabric inertia
    midBowX: 0,
    vMidBowX: 0,
    // Pointer interaction state
    dragging: false,
    dragMoved: 0,
    grabOffsetX: 0, // -1..1 horizontal impact point
    grabOffsetY: 0, // -1..1 vertical impact point
    lastPtrX: 0,
    lastPtrY: 0,
    lastPtrTime: 0,
    velPtrX: 0, // px/s smoothed pointer velocity
    velPtrY: 0, // px/s smoothed pointer velocity
    lastScroll: 0,
  });

  useEffect(() => {
    let rafId = 0;
    let isVisible = true;
    let lastNow = performance.now();
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const L = 142; // Lanyard length in SVG coordinates

    // Mobile uses a lighter physical profile and sleeps completely when the pass settles.
    const wakeOnScroll = () => {
      if (!isMobile || !isVisible || rafId) return;
      lastNow = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const step = (now: number) => {
      rafId = 0;
      if (!isVisible) return;
      const dt = Math.min(0.024, Math.max(0.004, (now - lastNow) * 0.001));
      lastNow = now;
      const t = now * 0.001;
      const p = phys.current;

      // Scroll must not wake or drive the card physics on mobile.
      // The card remains fully interactive through direct pointer/touch input.
      if (scrollProgressRef && !isMobile) {
        const curScroll = scrollProgressRef.current;
        const delta = curScroll - p.lastScroll;
        p.lastScroll = curScroll;
        if (Math.abs(delta) > 0.0003 && !p.dragging) {
          const scrollGain = isMobile ? 0.42 : 1;
          p.omega += Math.max(-1.6, Math.min(1.6, delta * 14 * scrollGain));
          p.vCardZ -= Math.max(-24, Math.min(24, delta * 180 * scrollGain));
          p.vRotX += Math.max(-16, Math.min(16, delta * 95 * scrollGain));
        }
      }

      // Desktop keeps four physics substeps; mobile runs one stable step per frame.
      const substeps = isMobile ? 1 : 4;
      const subDt = dt / substeps;
      for (let s = 0; s < substeps; s++) {
        if (!p.dragging) {
          // Gentle studio air current
          const airTorque = isMobile ? 0 : Math.sin(t * 0.78) * 0.08 + Math.cos(t * 1.31) * 0.04;
          const airSpin = isMobile ? 0 : Math.sin(t * 0.54) * 1.8;

          // 1. Real Gravity + Progressive Tension Pendulum:
          // Larger displacement stores much higher restoring torque -> visibly faster swing speed!
          const gOverL = 28.0;
          const nonlinearStrap = 32.0 * p.theta * Math.abs(p.theta);
          const alphaStrap = -(gOverL * Math.sin(p.theta) + nonlinearStrap) - 1.55 * p.omega + airTorque;
          p.omega += alphaStrap * subDt;
          p.theta += p.omega * subDt;

          // 2. True Hooke's Law + Progressive Elastic Snap-Back on Vertical Stretch:
          // Pulling further down stores quadratic energy and rockets back proportionally faster!
          const aStretch =
            -(148 * p.stretch + 1.15 * p.stretch * Math.abs(p.stretch)) - 5.4 * p.vStretch;
          p.vStretch += aStretch * subDt;
          p.stretch += p.vStretch * subDt;

          // 3. Coupled Secondary Rigid-Body Whip on Card at Swivel Joint
          const strapDeg = (p.theta * 180) / Math.PI;
          const coupledAccelZ =
            -56 * (p.cardZ - strapDeg * 1.28) - 2.6 * p.vCardZ - alphaStrap * 34;
          p.vCardZ += coupledAccelZ * subDt;
          p.cardZ += p.vCardZ * subDt;

          // 4. Pitch X Gravitational Restoring Torque (bottom taps rock cleanly forward/back!)
          const centrifugalPitch = Math.min(12, Math.abs(p.vRotY) * 0.011);
          const stretchKickPitch = p.vStretch * 0.025;
          p.vRotX += ((-centrifugalPitch - p.rotX) * 52 - 3.4 * p.vRotX + stretchKickPitch) * subDt;
          p.rotX += p.vRotX * subDt;

          // 5. Low-friction Swivel Bearing 360° Spin:
          // Free-wheels when spinning fast, gently settles to targetRotY once angular momentum decays
          const spinError = p.targetRotY + airSpin - p.rotY;
          const fastSpin = Math.abs(p.vRotY) > 160;
          const spinSpring = fastSpin ? 8 : 26;
          const spinDamp = fastSpin ? 1.55 : 3.2;
          p.vRotY += (spinError * spinSpring - p.vRotY * spinDamp) * subDt;
          p.rotY += p.vRotY * subDt;
        }

        // Fabric strap mid-point inertia bow
        const tipXNow = Math.sin(p.theta) * (L + p.stretch);
        p.vMidBowX += ((tipXNow * 0.44 - p.midBowX) * 115 - 8.4 * p.vMidBowX) * subDt;
        p.midBowX += p.vMidBowX * subDt;
      }

      const tipOffsetX = Math.sin(p.theta) * (L + p.stretch);
      const tipOffsetY = (Math.cos(p.theta) - 1) * L + p.stretch;

      // Feed real-time physical sway to the Blue Cyclorama Studio floor cast shadow
      if (passSwayRef) {
        passSwayRef.current.x = tipOffsetX;
        passSwayRef.current.y = tipOffsetY;
        passSwayRef.current.rotY = p.rotY;
        passSwayRef.current.rotZ = p.cardZ;
      }

      // Apply 3D rigid-body transform
      if (cardRef.current) {
        cardRef.current.style.transform =
          `translate3d(${tipOffsetX.toFixed(2)}px, ${tipOffsetY.toFixed(2)}px, 0px) ` +
          `rotateZ(${(-p.cardZ).toFixed(2)}deg) ` +
          `rotateX(${p.rotX.toFixed(2)}deg) ` +
          `rotateY(${p.rotY.toFixed(2)}deg)`;
      }

      // Dynamic studio softbox specular sheen reacting smoothly to 3D orientation
      const isMoving =
        p.dragging || Math.abs(p.vRotY) > 0.3 || Math.abs(p.vCardZ) > 0.25 || Math.abs(p.vRotX) > 0.25;
      if (isMoving && !isMobile) {
        const normY = ((p.rotY % 360) + 360) % 360;
        const sheenPos = 50 + Math.sin((normY * Math.PI) / 180) * 46 + p.rotX * 0.9;
        const sheenBg = `linear-gradient(${(116 - p.cardZ * 1.2).toFixed(1)}deg, transparent ${(sheenPos - 26).toFixed(1)}%, rgba(255,255,255,0.24) ${sheenPos.toFixed(1)}%, rgba(124,226,255,0.12) ${(sheenPos + 8).toFixed(1)}%, transparent ${(sheenPos + 26).toFixed(1)}%)`;
        if (sheenFrontRef.current) sheenFrontRef.current.style.background = sheenBg;
        if (sheenBackRef.current) sheenBackRef.current.style.background = sheenBg;
      }

      // Update double-layer woven black ribbed lanyard strap with natural fabric bow
      const tipX = 180 + tipOffsetX;
      const tipY = 118 + tipOffsetY;
      const ctrlX = 180 + p.midBowX;
      const ctrlY = tipY * 0.52;

      const dBack = `M 148 -24 Q ${ctrlX - 18} ${ctrlY} ${tipX - 19} ${tipY} L ${tipX + 12} ${tipY} Q ${ctrlX + 6} ${ctrlY} 178 -24 Z`;
      const dFront = `M 182 -24 Q ${ctrlX + 2} ${ctrlY} ${tipX - 16} ${tipY} L ${tipX + 20} ${tipY} Q ${ctrlX + 22} ${ctrlY} 214 -24 Z`;

      if (strapLeftRef.current) strapLeftRef.current.setAttribute("d", dBack);
      if (strapRightRef.current) strapRightRef.current.setAttribute("d", dFront);

      if (hardwareGroupRef.current) {
        const hwRot = -(p.theta * 180) / Math.PI * 0.92;
        hardwareGroupRef.current.setAttribute(
          "transform",
          `translate(${tipX.toFixed(2)}, ${tipY.toFixed(2)}) rotate(${hwRot.toFixed(2)})`,
        );
      }

      const hasResidualMotion =
        Math.abs(p.theta) > 0.002 ||
        Math.abs(p.omega) > 0.012 ||
        Math.abs(p.stretch) > 0.08 ||
        Math.abs(p.vStretch) > 0.12 ||
        Math.abs(p.cardZ) > 0.025 ||
        Math.abs(p.vCardZ) > 0.12 ||
        Math.abs(p.rotX) > 0.025 ||
        Math.abs(p.vRotX) > 0.12 ||
        Math.abs(p.rotY - p.targetRotY) > 0.04 ||
        Math.abs(p.vRotY) > 0.2 ||
        Math.abs(p.midBowX) > 0.08 ||
        Math.abs(p.vMidBowX) > 0.12;

      if (!isMobile || p.dragging || hasResidualMotion) {
        rafId = requestAnimationFrame(step);
      }
    };

    wakeAnimationRef.current = () => {
      if (!isVisible || rafId) return;
      lastNow = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const targetEl = cardRef.current;
    const io =
      targetEl && typeof IntersectionObserver !== "undefined"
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
            { rootMargin: "140px 0px" },
          )
        : null;
    if (targetEl && io) io.observe(targetEl);

    // Mobile scroll is deliberately decoupled from the physical simulation.
    // Touch/drag still wakes the simulation through wakeAnimationRef.
    if (!isMobile) window.addEventListener("scroll", wakeOnScroll, { passive: true });
    rafId = requestAnimationFrame(step);
    return () => {
      io?.disconnect();
      if (!isMobile) window.removeEventListener("scroll", wakeOnScroll);
      wakeAnimationRef.current = () => {};
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollProgressRef, passSwayRef]);

  /**
   * True 3D Rigid-Body Directional Impact Impulse (tau = r x F):
   * - Hitting the BOTTOM or CENTER (|hitX| < 0.42) pitches the card backward/forward
   *   and rocks the lanyard WITHOUT flipping it 180°!
   * - Hitting the LEFT or RIGHT side edges (|hitX| >= 0.42) imparts real yaw lever torque
   *   around the swivel pin, spinning the card cleanly to the other face!
   */
  const knockCard = (hitX: number, hitY: number) => {
    const p = phys.current;
    const absX = Math.abs(hitX);
    const dirX = hitX >= 0 ? 1 : -1;

    if (absX < 0.42) {
      // Face / Bottom / Top Push: real pitch torque + pendulum bob, ZERO 180° flip!
      const pitchDir = hitY >= 0 ? 1 : -1;
      const pitchMag = 165 + Math.abs(hitY) * 230;
      p.vRotX += pitchDir * pitchMag;
      p.vStretch += hitY > 0.2 ? -55 : 40;
      p.omega += hitX * 2.2;
      p.vCardZ += hitX * 52;
      // Tiny realistic yaw tremor proportional to slight off-center offset, settles right back to same face
      p.vRotY += hitX * 145;
      return;
    }

    // Side-Edge Strike (|hitX| >= 0.42): strong horizontal lever-arm torque -> real swivel flip!
    const nextBack = !isBack;
    setIsBack(nextBack);
    p.targetRotY += 180 * dirX;
    p.vRotY += (360 + absX * 260) * dirX;
    p.omega += (1.8 + absX * 1.5) * dirX;
    p.vCardZ += (44 + absX * 36) * dirX;
    p.vRotX += hitY * 95;
    p.vStretch += 28;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    wakeAnimationRef.current();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    const p = phys.current;
    p.dragging = true;
    p.dragMoved = 0;
    p.grabOffsetX = (e.clientX - (rect.left + rect.width * 0.5)) / Math.max(1, rect.width * 0.5);
    p.grabOffsetY = (e.clientY - (rect.top + rect.height * 0.5)) / Math.max(1, rect.height * 0.5);
    p.lastPtrX = e.clientX;
    p.lastPtrY = e.clientY;
    p.lastPtrTime = performance.now();
    p.velPtrX = 0;
    p.velPtrY = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    if (!p.dragging) return;
    wakeAnimationRef.current();
    const now = performance.now();
    const dtPtr = Math.max(0.004, (now - p.lastPtrTime) * 0.001);
    const dx = e.clientX - p.lastPtrX;
    const dy = e.clientY - p.lastPtrY;
    p.lastPtrX = e.clientX;
    p.lastPtrY = e.clientY;
    p.lastPtrTime = now;
    p.dragMoved += Math.hypot(dx, dy);

    // Smooth pointer velocity (px/s) for authentic flick momentum
    const instVx = dx / dtPtr;
    const instVy = dy / dtPtr;
    p.velPtrX = p.velPtrX * 0.55 + instVx * 0.45;
    p.velPtrY = p.velPtrY * 0.55 + instVy * 0.45;

    // Wide, expressive physical pull with progressive elastic tension:
    // Pulling further stores dramatically more potential energy -> much faster snap-back!
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const pullGain = isMobile ? 0.0042 : 0.0062;
    const stretchGain = isMobile ? 0.48 : 0.72;
    p.theta = Math.max(-1.12, Math.min(1.12, p.theta + dx * pullGain));
    p.stretch = Math.max(-36, Math.min(126, p.stretch + dy * stretchGain));
    p.cardZ = (p.theta * 180) / Math.PI * 1.24 + dx * (isMobile ? 0.11 : 0.16);

    // Mobile keeps the same 3D interaction with a calmer, less expensive response.
    const yawFactor = (isMobile ? 0.36 : 0.55) + Math.abs(p.grabOffsetX) * (isMobile ? 0.42 : 0.65);
    p.rotY += dx * yawFactor;
    const pitchLimit = isMobile ? 30 : 38;
    p.rotX = Math.max(-pitchLimit, Math.min(pitchLimit, p.rotX - dy * (isMobile ? 0.24 : 0.34)));
  };

  const handlePointerUp = () => {
    const p = phys.current;
    if (!p.dragging) return;
    p.dragging = false;

    if (p.dragMoved < 10) {
      knockCard(p.grabOffsetX, p.grabOffsetY);
    } else {
      // Transfer genuine pointer release velocity + stored displacement energy
      const stale = performance.now() - p.lastPtrTime > 70;
      const vx = stale ? 0 : p.velPtrX;
      const vy = stale ? 0 : p.velPtrY;

      p.omega = Math.max(-12, Math.min(12, vx * 0.0055));
      p.vStretch = Math.max(-520, Math.min(520, vy * 0.55));
      p.vCardZ = Math.max(-360, Math.min(360, vx * 0.18));
      p.vRotY = Math.max(-960, Math.min(960, vx * 0.65));
      p.vRotX = Math.max(-280, Math.min(280, -vy * 0.22));

      // Snap to whichever face the real spin momentum carries it past 90°
      const projected = p.rotY + p.vRotY * 0.24;
      const snapped = Math.round(projected / 180) * 180;
      p.targetRotY = snapped;
      const mod = ((snapped % 360) + 360) % 360;
      setIsBack(mod === 180);
    }
  };

  return (
    <div className="ceo-lanyard-stage">
      {/* Authentic Matte Black Woven Ribbed Lanyard + Chrome D-Ring + Swivel Lobster-Claw Clasp */}
      <svg
        className="ceo-lanyard-svg"
        viewBox="0 0 360 218"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cchNylonWeave" width="6" height="4" patternUnits="userSpaceOnUse">
            <rect width="6" height="4" fill="#18191e" />
            <rect y="0" width="6" height="1.6" fill="#272930" />
            <rect y="2" width="6" height="1" fill="#101116" />
          </pattern>
          <pattern id="cchNylonWeaveDark" width="6" height="4" patternUnits="userSpaceOnUse">
            <rect width="6" height="4" fill="#101115" />
            <rect y="0" width="6" height="1.5" fill="#1c1e24" />
          </pattern>
          <linearGradient id="cchSilverMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#cfd6e2" />
            <stop offset="56%" stopColor="#6c7484" />
            <stop offset="82%" stopColor="#e9eef6" />
            <stop offset="100%" stopColor="#8b94a5" />
          </linearGradient>
          <linearGradient id="cchSilverVert" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#778091" />
            <stop offset="35%" stopColor="#f8fafd" />
            <stop offset="68%" stopColor="#9aa3b4" />
            <stop offset="100%" stopColor="#586070" />
          </linearGradient>
        </defs>

        <path
          ref={strapLeftRef}
          d="M 148 -24 Q 162 62 161 118 L 192 118 Q 186 62 178 -24 Z"
          fill="url(#cchNylonWeaveDark)"
        />
        <path
          ref={strapRightRef}
          d="M 182 -24 Q 182 62 164 118 L 200 118 Q 202 62 214 -24 Z"
          fill="url(#cchNylonWeave)"
        />

        <g ref={hardwareGroupRef} transform="translate(180, 118)">
          <rect x="-21" y="-12" width="42" height="22" rx="3" fill="url(#cchNylonWeave)" stroke="#0c0d11" strokeWidth="1" />
          <line x1="-18" y1="-5" x2="18" y2="-5" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="-18" y1="4" x2="18" y2="4" stroke="rgba(0,0,0,0.55)" strokeWidth="1.2" />

          <path
            d="M -21 10 L 21 10 C 31 10 31 24 21 31 L 6 41 C 2 43 -2 43 -6 41 L -21 31 C -31 24 -31 10 -21 10 Z"
            fill="none"
            stroke="url(#cchSilverMetal)"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />

          <rect x="-8" y="39" width="16" height="6" rx="2.5" fill="url(#cchSilverVert)" />
          <rect x="-5.5" y="45" width="11" height="11" rx="2" fill="url(#cchSilverVert)" />
          <circle cx="0" cy="50.5" r="2.2" fill="#2c323e" />

          <path
            d="M -4 56 L -10 74 C -13 84 -6 94 1 94 C 9 94 13 85 11 75 L 5 56 Z"
            fill="url(#cchSilverMetal)"
            stroke="#5a6272"
            strokeWidth="0.9"
          />
          <path
            d="M -7 66 L -13 69 L -11 73 L -6 71"
            fill="url(#cchSilverVert)"
            stroke="#4c5464"
            strokeWidth="0.8"
          />
          <ellipse cx="0.5" cy="79" rx="4.5" ry="7.5" fill="#132266" opacity="0.65" />
          <path
            d="M 5 73 C 10 77 10 88 1 95 C -6 95 -9 88 -6 82"
            fill="none"
            stroke="url(#cchSilverMetal)"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* 3D Interactive Double-Sided Swiss-Editorial Physical Credential */}
      <div className="ceo-pass-3d-viewport">
        <div
          ref={cardRef}
          className="ceo-pass-3d-body"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="button"
          tabIndex={0}
          aria-label="Passe de serviço 3D da Cachiluvia. Toque nas laterais ou arraste para girar e ver o verso com QR Code e redes sociais."
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              knockCard(0.75, 0.1);
            }
          }}
        >
          {/* FRONT FACE */}
          <div className="ceo-pass-face is-front cch-id-card">
            <div ref={sheenFrontRef} className="ceo-pass-sheen" aria-hidden="true" />
            <CeoCredentialFrontBody holeBg="#1436a6" />
          </div>

          {/* BACK FACE */}
          <div className="ceo-pass-face is-back cch-id-card-back">
            <div ref={sheenBackRef} className="ceo-pass-sheen" aria-hidden="true" />
            <div className="cch-id-punch-hole is-light" aria-hidden="true" />

            <div className="cch-id-back-header">
              <img
                src="/cachiluvia-cs-icon.png"
                alt="Cachiluvia CS"
                className="cch-id-back-mark"
                draggable={false}
              />
              <span>CREDENCIAL OFICIAL</span>
            </div>

            <div className="cch-id-qr-stage">
              <span className="cch-id-reg tl" aria-hidden="true" />
              <span className="cch-id-reg tr" aria-hidden="true" />
              <span className="cch-id-reg bl" aria-hidden="true" />
              <span className="cch-id-reg br" aria-hidden="true" />
              <svg
                viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
                className="cch-id-qr-svg"
                role="img"
                aria-label="QR Code cachiluvia.com"
              >
                {QR_CELLS.map(([c, r], idx) => (
                  <rect
                    key={idx}
                    x={c}
                    y={r}
                    width={0.94}
                    height={0.94}
                    fill="#0d0f14"
                  />
                ))}
              </svg>
            </div>

            <div className="cch-id-back-directory" aria-label="Redes sociais da CEO">
              <a
                href="https://www.facebook.com/cachiluvia"
                target="_blank"
                rel="noreferrer"
                className="cch-id-dir-row"
              >
                <small>FACEBOOK</small>
                <span>
                  @cachiluvia <ArrowUpRight size={12} />
                </span>
              </a>
              <a
                href="https://www.instagram.com/cachiluvia"
                target="_blank"
                rel="noreferrer"
                className="cch-id-dir-row"
              >
                <small>INSTAGRAM</small>
                <span>
                  @cachiluvia <ArrowUpRight size={12} />
                </span>
              </a>
              <a
                href="https://cachiluvia.com"
                target="_blank"
                rel="noreferrer"
                className="cch-id-dir-row"
              >
                <small>WEBSITE</small>
                <span>
                  cachiluvia.com <ArrowUpRight size={12} />
                </span>
              </a>
            </div>

            <div className="cch-id-back-colophon">
              <span>CACHILUVIA, LDA.</span>
              <span>CAMACUPA · ANGOLA</span>
            </div>
          </div>
        </div>
      </div>

      <span className="ceo-pass-hint-text">
        {isBack
          ? "Toque nas laterais ou arraste para voltar à frente"
          : "Toque nas laterais para girar · Puxe para balançar"}
      </span>
    </div>
  );
}
