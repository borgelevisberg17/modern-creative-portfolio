import { useEffect, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

export function EditorialPreloader() {
  const prefersReducedMotion = useMotionPreference();
  // Start in "loading" on SSR & first paint so there is ZERO flash of unrendered content before hydration.
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isCrawler =
      /bot|crawl|spider|googlebot|bingbot|duckduckbot|slurp|yandex|gptbot|oai-searchbot|claudebot|perplexitybot|lighthouse/i.test(
        navigator.userAgent,
      );
    if (prefersReducedMotion || isCrawler) {
      setPhase("done");
      return;
    }
    let rafId = 0;
    let exitTimer = 0;
    let isDisposed = false;
    let siteReady = document.readyState === "complete";
    let fontsReady = false;
    const minDurationMs = 950;
    const maxDurationMs = 2600;
    const start = performance.now();

    const onWindowLoad = () => {
      siteReady = true;
    };
    if (!siteReady) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsReady = true;
        })
        .catch(() => {
          fontsReady = true;
        });
    } else {
      fontsReady = true;
    }

    const tick = (now: number) => {
      if (isDisposed) return;
      const elapsed = now - start;
      setElapsedSec(elapsed / 1000);

      const readyToReveal = (elapsed >= minDurationMs && siteReady && fontsReady) || elapsed >= maxDurationMs;

      if (!readyToReveal) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
        exitTimer = window.setTimeout(() => {
          if (!isDisposed) setPhase("done");
        }, 560);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      window.removeEventListener("load", onWindowLoad);
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, [prefersReducedMotion]);

  if (phase === "done") return null;

  return (
    <div
      className={`cch-preloader is-minimal-black ${phase === "exiting" ? "is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="A carregar Cachiluvia Soluções"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#000000",
        color: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: phase === "exiting" ? "none" : "auto",
        opacity: phase === "exiting" ? 0 : 1,
        transition: "opacity 0.56s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <span
        className="cch-preloader-minimal-label"
        style={{
          fontFamily: '"DM Sans", "Inter", sans-serif',
          fontSize: "clamp(0.95rem, 1.4vw, 1.12rem)",
          fontWeight: 400,
          letterSpacing: "0.06em",
          color: "rgba(255, 255, 255, 0.9)",
        }}
      >
        Carregando...
      </span>

      <span
        className="cch-preloader-minimal-timer"
        style={{
          position: "absolute",
          left: "clamp(20px, 4vw, 48px)",
          bottom: "clamp(20px, 4vh, 42px)",
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: "clamp(0.88rem, 1.2vw, 1.05rem)",
          fontWeight: 500,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "0.04em",
          color: "rgba(255, 255, 255, 0.72)",
        }}
      >
        {elapsedSec.toFixed(1)}s
      </span>
    </div>
  );
}
