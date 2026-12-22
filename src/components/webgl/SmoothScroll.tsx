import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

/**
 * Delta-time normalized Lenis-grade inertial scroll on desktop:
 * - Exponential damping (1 - exp(-lambda * dt)) for identical butter smoothness on 60Hz/120Hz/144Hz
 * - Cached maxScroll via ResizeObserver (zero scrollHeight layout reads in rAF)
 * - Zero root CSS custom property writes per frame (GPU-only scaleX on progress rail)
 * - Sleeps completely at rest (zero idle CPU)
 */
export function SmoothScroll() {
  const prefersReducedMotion = useMotionPreference();
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let velocity = 0;
    let maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    let wheelActive = false;
    let rafId = 0;
    let lastNow = 0;
    let lastPaintedProgress = -1;
    let resizeTimer = 0;

    const updateMaxScroll = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      if (targetY > maxScroll) targetY = maxScroll;
    };

    const scheduleMaxScroll = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(updateMaxScroll, 120);
    };

    const paintProgress = (y: number) => {
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      window.__cchScrollProgress = progress;
      if (barRef.current && Math.abs(progress - lastPaintedProgress) > 0.00025) {
        lastPaintedProgress = progress;
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(update);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (prefersReducedMotion || !isFinePointer) return;
      if (event.ctrlKey || event.metaKey) return;

      // Hero Venom Portal Scroll Gate: keep user anchored in Hero until Venom orb pulls them in
      if (window.__cchHeroLocked && window.scrollY <= 12 && event.deltaY > 0) {
        event.preventDefault();
        window.scrollTo(0, 0);
        targetY = 0;
        currentY = 0;
        window.dispatchEvent(new CustomEvent("cch-hero-scroll-attempt"));
        return;
      }

      // Skip if scrolling inside a nested scrollable container
      const target = event.target as HTMLElement | null;
      if (target?.closest("textarea, select, [role='dialog'], [data-native-scroll]")) {
        return;
      }

      event.preventDefault();
      updateMaxScroll();

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 32;
      else if (event.deltaMode === 2) delta *= window.innerHeight * 0.85;

      if (!wheelActive) {
        targetY = window.scrollY;
        currentY = window.scrollY;
        wheelActive = true;
      }

      targetY = Math.min(maxScroll, Math.max(0, targetY + delta * 1.0));
      ensureLoop();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!window.__cchHeroLocked || window.scrollY > 12) return;
      if (["ArrowDown", "PageDown", "Space", " "].includes(event.key)) {
        const active = document.activeElement;
        if (active && ["INPUT", "TEXTAREA", "BUTTON", "A"].includes(active.tagName)) return;
        event.preventDefault();
        window.dispatchEvent(new CustomEvent("cch-hero-scroll-attempt"));
      }
    };

    const onNativeScroll = () => {
      if (window.__cchHeroLocked && window.scrollY > 4) {
        window.scrollTo(0, 0);
        targetY = 0;
        currentY = 0;
        return;
      }
      if (!wheelActive) {
        const nextY = window.scrollY;
        velocity = nextY - currentY;
        currentY = nextY;
        targetY = nextY;
        window.__cchScrollVelocity = prefersReducedMotion ? 0 : velocity;
        paintProgress(currentY);
      }
    };

    const update = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      if (wheelActive && !prefersReducedMotion && isFinePointer && !window.__cchHeroLocked) {
        const diff = targetY - currentY;
        // Frame-rate independent exponential damping (silky Lusion inertia across 60Hz–240Hz)
        const alpha = 1 - Math.exp(-10.5 * dt);
        const step = diff * alpha;
        currentY += step;
        velocity = velocity * 0.78 + step * 0.22;

        window.scrollTo(0, currentY);
        window.__cchScrollVelocity = velocity;
        paintProgress(currentY);

        if (Math.abs(diff) < 0.25) {
          currentY = targetY;
          window.scrollTo(0, targetY);
          velocity = 0;
          window.__cchScrollVelocity = 0;
          paintProgress(currentY);
          wheelActive = false;
          return;
        }

        rafId = requestAnimationFrame(update);
      } else {
        velocity = 0;
        window.__cchScrollVelocity = 0;
      }
    };

    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMaxScroll) : null;
    resizeObs?.observe(document.body);

    paintProgress(currentY);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", scheduleMaxScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeObs?.disconnect();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", scheduleMaxScroll);
      window.__cchScrollVelocity = 0;
    };
  }, [prefersReducedMotion]);

  return (
    <div className="cch-scroll-rail" aria-hidden="true">
      <div ref={barRef} className="cch-scroll-rail-fill" />
    </div>
  );
}
