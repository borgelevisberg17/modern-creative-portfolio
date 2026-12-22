import { useEffect, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

const PRELOADER_SESSION_KEY = "cachiluvia-webgl-preloader-seen";

export function EditorialPreloader() {
  const prefersReducedMotion = useMotionPreference();
  const [phase, setPhase] = useState<"idle" | "loading" | "exiting" | "done">("idle");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }

    try {
      if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1") {
        setPhase("done");
        return;
      }
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private browsing
    }

    setPhase("loading");
    let rafId = 0;
    let exitTimer = 0;
    const duration = 1150;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Fast start, silky deceleration near 100
      const eased = 1 - Math.pow(1 - t, 3.2);
      setPercent(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
        exitTimer = window.setTimeout(() => {
          setPhase("done");
        }, 760);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, [prefersReducedMotion]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      className={`cch-preloader ${phase === "exiting" ? "is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="A carregar Cachiluvia Soluções"
    >
      <div className="cch-preloader-inner">
        <div className="cch-preloader-top">
          <span className="cch-preloader-brand">CACHILUVIA SOLUÇÕES</span>
          <span className="cch-preloader-loc">ANGOLA · WEBGL EXPERIENCE</span>
        </div>

        <div className="cch-preloader-center">
          <span className="cch-preloader-count">
            {String(percent).padStart(2, "0")}
          </span>
          <span className="cch-preloader-symbol">%</span>
        </div>

        <div className="cch-preloader-bottom">
          <div className="cch-preloader-bar">
            <span style={{ transform: `scaleX(${percent / 100})` }} />
          </div>
          <span className="cch-preloader-tagline">
            Engenharia de Software · IA · Marca
          </span>
        </div>
      </div>
    </div>
  );
}
