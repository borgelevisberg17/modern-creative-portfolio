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
    (ProjectPortalPayload & { phase: "enter" | "exit" }) | null
  >(null);
  const [brandPortal, setBrandPortal] = useState<
    (BrandPortalPayload & { phase: "enter" | "zoom" }) | null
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

      setProjectPortal({ ...detail, phase: "enter" });
      t1 = window.setTimeout(() => {
        void navigate({ to: detail.to });
        window.scrollTo({ top: 0, behavior: "auto" });
        setProjectPortal((prev) => (prev ? { ...prev, phase: "exit" } : null));
      }, 260);
      t2 = window.setTimeout(() => {
        setProjectPortal(null);
      }, 600);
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
        setBrandPortal((prev) => (prev ? { ...prev, phase: "zoom" } : null));
      }, 280);
      t2 = window.setTimeout(() => {
        setBrandPortal(null);
      }, 740);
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
      {/* 1. SOFT, LIGHTWEIGHT GPU-ONLY PROJECT CROSSFADE TRANSITION */}
      <AnimatePresence>
        {projectPortal && (
          <motion.div
            key="cch-project-soft"
            className="cch-project-soft-overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: projectPortal.phase === "enter" ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: projectPortal.phase === "enter" ? 0.24 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.img
              src={projectPortal.image || "/og-cover.jpg"}
              alt=""
              className="cch-project-soft-img"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={
                projectPortal.phase === "enter"
                  ? { opacity: 0.42, scale: 1.015 }
                  : { opacity: 0, scale: 1.05 }
              }
              transition={{
                duration: projectPortal.phase === "enter" ? 0.26 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            {projectPortal.title && (
              <motion.span
                className="cch-project-soft-title"
                initial={{ opacity: 0, y: 10 }}
                animate={
                  projectPortal.phase === "enter"
                    ? { opacity: 0.96, y: 0 }
                    : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {projectPortal.title}
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. PURE ROYAL-BLUE PAGE TRANSITION: ONLY THE CS LINE-LOGO ZOOMING IN THROUGH ITS LINES */}
      <AnimatePresence>
        {brandPortal && (
          <motion.div
            key="cch-brand-blue-zoom"
            className="cch-blue-logo-overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: brandPortal.phase === "enter" ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: brandPortal.phase === "enter" ? 0.22 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.svg
              className="cch-blue-logo-svg"
              viewBox="0 0 260 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ scale: 0.78, opacity: 0 }}
              animate={
                brandPortal.phase === "enter"
                  ? { scale: 1.0, opacity: 1 }
                  : { scale: 22, opacity: 0 }
              }
              transition={{
                duration: brandPortal.phase === "enter" ? 0.28 : 0.46,
                ease: brandPortal.phase === "enter" ? [0.22, 1, 0.36, 1] : [0.68, 0, 0.24, 1],
              }}
            >
              {/* Geometric Parallel-Line Cachiluvia "C" */}
              <path
                d="M116 34 H64 L32 66 V94 L64 126 H116"
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M116 48 H70 L46 72 V88 L70 112 H116"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
                opacity="0.92"
              />
              <path
                d="M116 62 H76 L60 78 V82 L76 98 H116"
                stroke="#ffffff"
                strokeWidth="2.8"
                strokeLinecap="square"
                strokeLinejoin="miter"
                opacity="0.84"
              />

              {/* Geometric Parallel-Line Cachiluvia "S" */}
              <path
                d="M228 34 H158 L142 50 V66 L158 80 H212 L228 96 V110 L212 126 H142"
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M220 48 H164 L156 56 V62 L164 68 H206 L214 76 V104 L206 112 H148"
                stroke="#ffffff"
                strokeWidth="3.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
                opacity="0.9"
              />
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
