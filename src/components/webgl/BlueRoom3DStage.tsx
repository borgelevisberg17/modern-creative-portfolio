import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";

export interface PassSwayState {
  x: number;
  y: number;
  rotY: number;
  rotZ: number;
}

interface BlueRoom3DStageProps {
  scrollProgressRef: MutableRefObject<number>;
  passSwayRef: MutableRefObject<PassSwayState>;
}

export function BlueRoom3DStage({
  scrollProgressRef,
  passSwayRef,
}: BlueRoom3DStageProps) {
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const rootEl = cameraRef.current?.parentElement?.parentElement ?? canvas;

    let rafId = 0;
    let isVisible = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDesktop = width > 980;
    // Soft ambient studio light & floor shadow look identical at DPR 1.0 with ~56% less fill-rate
    let dpr = 1;

    let targetPtrX = 0;
    let targetPtrY = 0;
    let curPtrX = 0;
    let curPtrY = 0;
    let curScroll = scrollProgressRef.current;
    let lastCamTransform = "";
    let lastCanvasDraw = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isDesktop = width > 980;
      dpr = 1;
      if (canvas) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      lastCanvasDraw = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !isDesktop) return;
      targetPtrX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetPtrY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const frame = (now: number) => {
      rafId = 0;
      if (!isVisible) return;
      const t = now * 0.001;

      curPtrX += (targetPtrX - curPtrX) * 0.055;
      curPtrY += (targetPtrY - curPtrY) * 0.055;
      curScroll += (scrollProgressRef.current - curScroll) * 0.08;

      if (cameraRef.current) {
        let nextTransform = "";
        if (isDesktop) {
          // Gentle studio camera parallax & subtle scroll dolly across the blue cyclorama cove
          const dollyScale = 1.07 + curScroll * 0.09;
          const tx = -curPtrX * 1.8;
          const ty = 0.6 - curScroll * 1.4 - curPtrY * 1.1;
          const rotY = curPtrX * 1.9;
          const rotX = -curPtrY * 1.2;
          nextTransform =
            `perspective(1400px) translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0px) ` +
            `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${dollyScale.toFixed(4)})`;
        } else {
          // Ultra-light GPU-only scale on mobile (zero 3D perspective thrash)
          nextTransform = `translate3d(0, 0, 0) scale(${(1.03 + curScroll * 0.04).toFixed(3)})`;
        }
        if (nextTransform !== lastCamTransform) {
          lastCamTransform = nextTransform;
          cameraRef.current.style.transform = nextTransform;
        }
      }

      if (isDesktop && canvas && ctx && now - lastCanvasDraw >= 32) {
        lastCanvasDraw = now;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const sway = passSwayRef.current;

        // 1. Overhead studio softbox keylight spill onto the right-side cyclorama subject area
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const keyX = width * (isDesktop ? 0.72 : 0.5) - curPtrX * 18;
        const keyBreath = 0.92 + Math.sin(t * 0.6) * 0.08;
        const keyGrad = ctx.createRadialGradient(
          keyX,
          height * 0.08,
          12,
          keyX,
          height * 0.36,
          width * (isDesktop ? 0.38 : 0.65),
        );
        keyGrad.addColorStop(0, `rgba(170, 214, 255, ${(0.16 * keyBreath).toFixed(3)})`);
        keyGrad.addColorStop(0.45, `rgba(82, 148, 255, ${(0.07 * keyBreath).toFixed(3)})`);
        keyGrad.addColorStop(1, "rgba(26, 47, 251, 0)");
        ctx.fillStyle = keyGrad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();

        // 2. Real-time Physics-Coupled Soft Cast Shadow on the Blue Cyclorama Floor under the RIGHT-side CEO Pass
        if (isDesktop) {
          const floorY = height * 0.875;
          const passCenterX = width * 0.735 + sway.x * 0.78 - curPtrX * 10;
          const faceWidthFactor = 0.44 + 0.56 * Math.abs(Math.cos((sway.rotY * Math.PI) / 180));
          const liftFactor = Math.max(0.78, Math.min(1.16, 1 - sway.y * 0.0028));
          const shadowRx = 118 * faceWidthFactor * liftFactor;
          const shadowRy = 18 * liftFactor;

          ctx.save();
          const shadowGrad = ctx.createRadialGradient(
            passCenterX,
            floorY,
            4,
            passCenterX,
            floorY,
            shadowRx,
          );
          shadowGrad.addColorStop(0, "rgba(2, 8, 36, 0.44)");
          shadowGrad.addColorStop(0.55, "rgba(4, 14, 58, 0.2)");
          shadowGrad.addColorStop(1, "rgba(4, 14, 58, 0)");

          ctx.translate(passCenterX, floorY);
          ctx.scale(1, shadowRy / Math.max(1, shadowRx));
          ctx.fillStyle = shadowGrad;
          ctx.beginPath();
          ctx.arc(0, 0, shadowRx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Mobile atmosphere is intentionally rendered once: no perpetual RAF,
      // no per-frame canvas gradients, and no scroll-linked camera work.
      if (isDesktop) rafId = requestAnimationFrame(frame);
    };

    const handleResize = () => {
      resize();
      if (isVisible && !rafId) rafId = requestAnimationFrame(frame);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const io =
      rootEl && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible && !rafId) {
                rafId = requestAnimationFrame(frame);
              } else if (!isVisible && rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { rootMargin: "140px 0px" },
          )
        : null;
    if (rootEl && io) io.observe(rootEl);

    rafId = requestAnimationFrame(frame);

    return () => {
      io?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [scrollProgressRef, passSwayRef]);

  return (
    <div className="about-room-bg-layer" aria-hidden="true">
      <div className="about-room-camera-wrap">
        <div ref={cameraRef} className="about-room-camera-rig">
          <img
            src="/sobre-sala-azul-3d.jpg"
            alt=""
            className="about-room-photo"
            draggable={false}
          />
        </div>
      </div>

      {/* Subtle Cachiluvia Royal Blue Studio Grade & Soft Edge Vignette */}
      <div className="about-room-cobalt-grade" />
      <div className="about-room-readability-veil" />

      {/* Live Studio Softbox Fill & Physics-Coupled Cyclorama Floor Shadow */}
      <canvas ref={canvasRef} className="about-room-atmosphere-canvas" />
    </div>
  );
}
