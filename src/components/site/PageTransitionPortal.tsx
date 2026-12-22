import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { useMotionPreference } from "@/components/site/MotionPreference";

export interface ProjectPortalPayload {
  to: string;
  image?: string;
  title?: string;
  rect: { left: number; top: number; width: number; height: number };
}

export interface BrandPortalPayload {
  to: string;
  label?: string;
}

const PROJECT_EVENT = "cch-project-portal";
const BRAND_EVENT = "cch-brand-portal";

export function triggerProjectPortal(
  e: React.MouseEvent<HTMLElement>,
  payload: Omit<ProjectPortalPayload, "rect">,
) {
  if (typeof window === "undefined") return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();

  const card =
    (e.currentTarget.closest(
      ".lusion-featured-card, .port-lu-spotlight-card, .port-scanner-card",
    ) as HTMLElement | null) || e.currentTarget;
  const mediaEl =
    (card.querySelector(
      ".lusion-featured-media, .port-lu-spotlight-media, .port-scanner-layer.is-reality",
    ) as HTMLElement | null) || card;
  const r = mediaEl.getBoundingClientRect();

  // Always resolve a real visible project image from payload or live DOM fallback (never blank black!)
  const domImg =
    (mediaEl.querySelector("img") as HTMLImageElement | null)?.currentSrc ||
    (mediaEl.querySelector("img") as HTMLImageElement | null)?.getAttribute("src") ||
    (card.querySelector("img") as HTMLImageElement | null)?.currentSrc ||
    (card.querySelector("img") as HTMLImageElement | null)?.getAttribute("src") ||
    "/og-cover.jpg";

  const resolvedImage = payload.image && payload.image.length > 0 ? payload.image : domImg;
  const resolvedTitle =
    payload.title ||
    (card.querySelector("h3")?.textContent?.trim() ?? "");

  window.dispatchEvent(
    new CustomEvent<ProjectPortalPayload>(PROJECT_EVENT, {
      detail: {
        to: payload.to,
        image: resolvedImage,
        title: resolvedTitle,
        rect: {
          left: r.left,
          top: r.top,
          width: Math.max(140, r.width),
          height: Math.max(100, r.height),
        },
      },
    }),
  );
}

export function triggerBrandLogoTransition(payload: BrandPortalPayload) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<BrandPortalPayload>(BRAND_EVENT, { detail: payload }));
}

export function PageTransitionPortal() {
  const navigate = useNavigate();
  const prefersReducedMotion = useMotionPreference();
  const [projectPortal, setProjectPortal] = useState<
    (ProjectPortalPayload & { phase: "expand" | "exit" }) | null
  >(null);
  const [brandPortal, setBrandPortal] = useState<
    (BrandPortalPayload & { phase: "enter" | "dive" }) | null
  >(null);

  useEffect(() => {
    let t1 = 0;
    let t2 = 0;

    const onProject = (ev: Event) => {
      const detail = (ev as CustomEvent<ProjectPortalPayload>).detail;
      if (!detail) return;
      window.clearTimeout(t1);
      window.clearTimeout(t2);

      if (prefersReducedMotion) {
        void navigate({ to: detail.to });
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      setProjectPortal({ ...detail, phase: "expand" });
      t1 = window.setTimeout(() => {
        void navigate({ to: detail.to });
        window.scrollTo({ top: 0, behavior: "auto" });
        setProjectPortal((prev) => (prev ? { ...prev, phase: "exit" } : null));
      }, 460);
      t2 = window.setTimeout(() => {
        setProjectPortal(null);
      }, 920);
    };

    const onBrand = (ev: Event) => {
      const detail = (ev as CustomEvent<BrandPortalPayload>).detail;
      if (!detail) return;
      window.clearTimeout(t1);
      window.clearTimeout(t2);

      if (prefersReducedMotion) {
        void navigate({ to: detail.to });
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      setBrandPortal({ ...detail, phase: "enter" });
      t1 = window.setTimeout(() => {
        void navigate({ to: detail.to });
        window.scrollTo({ top: 0, behavior: "auto" });
        setBrandPortal((prev) => (prev ? { ...prev, phase: "dive" } : null));
      }, 420);
      t2 = window.setTimeout(() => {
        setBrandPortal(null);
      }, 1260);
    };

    window.addEventListener(PROJECT_EVENT, onProject);
    window.addEventListener(BRAND_EVENT, onBrand);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener(PROJECT_EVENT, onProject);
      window.removeEventListener(BRAND_EVENT, onBrand);
    };
  }, [navigate, prefersReducedMotion]);

  return (
    <>
      {/* 1. PROJECT DIVE-IN PORTAL: The real project image expands full-bleed so you literally enter the project */}
      <AnimatePresence>
        {projectPortal && (
          <motion.div
            key="cch-project-portal"
            className="cch-project-portal-overlay is-bright-dive"
            aria-hidden="true"
            initial={{
              left: projectPortal.rect.left,
              top: projectPortal.rect.top,
              width: projectPortal.rect.width,
              height: projectPortal.rect.height,
              borderRadius: 18,
              opacity: 0.9,
              scale: 0.985,
            }}
            animate={
              projectPortal.phase === "expand"
                ? {
                    left: 0,
                    top: 0,
                    width: "100vw",
                    height: "100vh",
                    borderRadius: 0,
                    opacity: 0.94,
                    scale: 1,
                  }
                : {
                    left: 0,
                    top: 0,
                    width: "100vw",
                    height: "100vh",
                    borderRadius: 0,
                    opacity: 0,
                    scale: 1.08,
                  }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration: projectPortal.phase === "expand" ? 0.48 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.img
              src={projectPortal.image || "/og-cover.jpg"}
              alt=""
              className="cch-project-portal-img"
              initial={{ scale: 1 }}
              animate={{ scale: projectPortal.phase === "expand" ? 1.035 : 1.12, opacity: projectPortal.phase === "expand" ? 0.96 : 0.82 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            />
            {projectPortal.title && (
              <motion.div
                className="cch-project-portal-caption"
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: projectPortal.phase === "expand" ? 1 : 0,
                  y: projectPortal.phase === "expand" ? 0 : -12,
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{projectPortal.title}</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MINIMAL BRAND PORTAL: the CS mark is the only element, zooming through its central negative space. */}
      <AnimatePresence>
        {brandPortal && (
          <motion.div
            key="cch-brand-portal"
            className="cch-cs-tunnel-overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: brandPortal.phase === "enter" ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: brandPortal.phase === "enter" ? 0.32 : 0.56,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.svg
              className="cch-brand-zoom-mark"
              viewBox="0 0 420 260"
              fill="none"
              initial={{ scale: 0.72, opacity: 0.92 }}
              animate={
                brandPortal.phase === "enter"
                  ? { scale: 1, opacity: 1 }
                  : { scale: 8.5, opacity: 0 }
              }
              transition={{
                duration: brandPortal.phase === "enter" ? 0.38 : 0.78,
                ease: [0.65, 0, 0.35, 1],
              }}
            >
              <g strokeLinecap="round" strokeLinejoin="round">
                <path d="M 194 44 L 112 44 L 58 98 L 58 162 L 112 216 L 194 216" stroke="#ffffff" strokeWidth="8" />
                <path d="M 180 66 L 122 66 L 80 108 L 80 152 L 122 194 L 180 194" stroke="#b9d7ff" strokeWidth="4.5" />
                <path d="M 226 44 L 308 44 L 362 98 L 362 122 L 330 130 L 270 130 L 238 146 L 238 162 L 292 216 L 374 216" stroke="#ffffff" strokeWidth="8" />
                <path d="M 240 66 L 298 66 L 340 108 L 340 116 L 318 116 L 278 116 L 252 150 L 252 156 L 298 194 L 360 194" stroke="#b9d7ff" strokeWidth="4.5" />
              </g>
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
