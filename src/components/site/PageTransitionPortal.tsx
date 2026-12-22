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
      }, 380);
      t2 = window.setTimeout(() => {
        setBrandPortal(null);
      }, 940);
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
              opacity: 1,
            }}
            animate={
              projectPortal.phase === "expand"
                ? {
                    left: 0,
                    top: 0,
                    width: "100vw",
                    height: "100vh",
                    borderRadius: 0,
                    opacity: 1,
                  }
                : {
                    left: 0,
                    top: 0,
                    width: "100vw",
                    height: "100vh",
                    borderRadius: 0,
                    opacity: 0,
                    scale: 1.09,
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
              animate={{ scale: projectPortal.phase === "expand" ? 1.05 : 1.14 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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

      {/* 2. CACHILUVIA CS CIRCUIT-LINES DIVE-THROUGH PORTAL:
             Camera literally flies straight BETWEEN the glowing C and S circuit lines into the next page! */}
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
              duration: brandPortal.phase === "enter" ? 0.24 : 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Depth Echo Ring Tunnel rushing past peripheral vision */}
            <motion.div
              className="cch-cs-depth-echo"
              initial={{ scale: 0.38, opacity: 0 }}
              animate={
                brandPortal.phase === "enter"
                  ? { scale: 1, opacity: 0.5 }
                  : { scale: 5.6, opacity: 0 }
              }
              transition={{
                duration: brandPortal.phase === "enter" ? 0.36 : 0.52,
                ease: [0.65, 0, 0.35, 1],
              }}
            />

            {/* Split 3D Vector CS Circuit Assembly: C sweeps LEFT, S sweeps RIGHT as camera enters between them */}
            <div className="cch-cs-tunnel-stage">
              {/* LEFT CIRCUIT CLUSTER: Geometric Multi-Track "C" */}
              <motion.svg
                className="cch-cs-half is-c"
                viewBox="0 0 200 260"
                fill="none"
                initial={{ x: -24, scale: 0.74, opacity: 0 }}
                animate={
                  brandPortal.phase === "enter"
                    ? { x: 0, scale: 1.04, opacity: 1 }
                    : { x: "-58vw", scale: 4.8, opacity: 0 }
                }
                transition={{
                  duration: brandPortal.phase === "enter" ? 0.36 : 0.54,
                  ease: [0.72, 0, 0.28, 1],
                }}
              >
                {/* Outer C Circuit Trace */}
                <path
                  d="M 178 44 L 88 44 L 36 96 L 36 164 L 88 216 L 178 216"
                  stroke="#1a2ffb"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Mid C Circuit Trace */}
                <path
                  d="M 164 66 L 98 66 L 58 106 L 58 154 L 98 194 L 164 194"
                  stroke="#4d73ff"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Inner C Circuit Trace */}
                <path
                  d="M 150 88 L 108 88 L 80 116 L 80 144 L 108 172 L 150 172"
                  stroke="#7ce2ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Glowing Circuit Terminal Nodes */}
                <circle cx="178" cy="44" r="6" fill="#7ce2ff" />
                <circle cx="178" cy="216" r="6" fill="#7ce2ff" />
                <circle cx="164" cy="66" r="4.5" fill="#ffffff" />
                <circle cx="164" cy="194" r="4.5" fill="#ffffff" />
                <circle cx="36" cy="130" r="5" fill="#00b4e8" />
              </motion.svg>

              {/* RIGHT CIRCUIT CLUSTER: Geometric Multi-Track "S" */}
              <motion.svg
                className="cch-cs-half is-s"
                viewBox="0 0 200 260"
                fill="none"
                initial={{ x: 24, scale: 0.74, opacity: 0 }}
                animate={
                  brandPortal.phase === "enter"
                    ? { x: 0, scale: 1.04, opacity: 1 }
                    : { x: "58vw", scale: 4.8, opacity: 0 }
                }
                transition={{
                  duration: brandPortal.phase === "enter" ? 0.36 : 0.54,
                  ease: [0.72, 0, 0.28, 1],
                }}
              >
                {/* Outer S Circuit Trace */}
                <path
                  d="M 166 44 L 74 44 L 34 84 L 34 114 L 66 130 L 134 130 L 166 146 L 166 176 L 126 216 L 26 216"
                  stroke="#00b4e8"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Mid S Circuit Trace */}
                <path
                  d="M 152 66 L 84 66 L 56 94 L 56 106 L 76 116 L 136 116 L 146 156 L 146 168 L 118 194 L 40 194"
                  stroke="#7ce2ff"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Inner S Highlight Trace */}
                <path
                  d="M 136 86 L 92 86 L 76 102 L 124 146 L 110 172 L 56 172"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
                {/* Glowing Circuit Terminal Nodes */}
                <circle cx="166" cy="44" r="6" fill="#ffffff" />
                <circle cx="26" cy="216" r="6" fill="#7ce2ff" />
                <circle cx="152" cy="66" r="4.5" fill="#7ce2ff" />
                <circle cx="40" cy="194" r="4.5" fill="#ffffff" />
                <circle cx="166" cy="160" r="5" fill="#1a2ffb" />
              </motion.svg>
            </div>

            {brandPortal.label && brandPortal.phase === "enter" && (
              <motion.span
                className="cch-cs-tunnel-label"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.9, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {brandPortal.label}
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
