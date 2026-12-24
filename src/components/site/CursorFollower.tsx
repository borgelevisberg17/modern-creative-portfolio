import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMotionPreference } from "@/components/site/MotionPreference";

const trailSpring = { damping: 24, stiffness: 260, mass: 0.32 };

export function CursorFollower() {
  const prefersReducedMotion = useMotionPreference();
  const pointerX = useMotionValue(-120);
  const pointerY = useMotionValue(-120);
  const auraX = useSpring(pointerX, trailSpring);
  const auraY = useSpring(pointerY, trailSpring);
  const stretchX = useMotionValue(1);
  const stretchY = useMotionValue(1);
  const angleMV = useMotionValue(0);

  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [venomState, setVenomState] = useState({ strength: 0, tension: 0 });

  const visibleRef = useRef(false);
  const hoverRef = useRef(false);
  const labelRef = useRef("");

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      prefersReducedMotion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    let rawX = -120;
    let rawY = -120;
    let prevX = -120;
    let prevY = -120;
    let rafId = 0;
    let settleTimer = 0;
    let lastStrength = 0;
    let lastTension = 0;

    const tickVenom = () => {
      rafId = 0;
      const pull = window.__cchVenomPull;
      if (pull && pull.active && pull.strength > 0.04) {
        pointerX.set(pull.targetX);
        pointerY.set(pull.targetY);
        if (
          Math.abs(pull.strength - lastStrength) > 0.04 ||
          Math.abs((pull.tension ?? 0) - lastTension) > 0.04
        ) {
          lastStrength = pull.strength;
          lastTension = pull.tension ?? 0;
          setVenomState({ strength: lastStrength, tension: lastTension });
        }
        rafId = requestAnimationFrame(tickVenom);
      } else {
        pointerX.set(rawX);
        pointerY.set(rawY);
        if (lastStrength !== 0 || lastTension !== 0) {
          lastStrength = 0;
          lastTension = 0;
          setVenomState({ strength: 0, tension: 0 });
        }
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      rawX = event.clientX;
      rawY = event.clientY;

      const dx = rawX - prevX;
      const dy = rawY - prevY;
      prevX = rawX;
      prevY = rawY;

      // Velocity-reactive liquid stretch along movement vector (signature Lusion tactile cursor)
      const speed = Math.min(48, Math.hypot(dx, dy));
      if (speed > 2.5 && !hoverRef.current && !labelRef.current) {
        const stretch = Math.min(0.42, speed * 0.0085);
        stretchX.set(1 + stretch);
        stretchY.set(1 - stretch * 0.55);
        angleMV.set((Math.atan2(dy, dx) * 180) / Math.PI);
        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          stretchX.set(1);
          stretchY.set(1);
        }, 90);
      } else {
        stretchX.set(1);
        stretchY.set(1);
      }

      const pull = window.__cchVenomPull;
      if (pull && pull.active && pull.strength > 0.04) {
        if (!rafId) rafId = requestAnimationFrame(tickVenom);
      } else {
        pointerX.set(rawX);
        pointerY.set(rawY);
        if (lastStrength !== 0 || lastTension !== 0) {
          lastStrength = 0;
          lastTension = 0;
          setVenomState({ strength: 0, tension: 0 });
        }
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target as Element | null;
      const labeledEl = target?.closest<HTMLElement>("[data-cursor-label]");
      const nextLabel = labeledEl?.dataset["cursorLabel"]?.trim() ?? "";
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }

      const nextHover = Boolean(
        nextLabel || target?.closest("a, button, [role='button'], [data-cursor='hover'], input, textarea"),
      );
      if (nextHover !== hoverRef.current) {
        hoverRef.current = nextHover;
        setIsHovering(nextHover);
      }
    };

    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);

    const resetCursor = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      if (hoverRef.current) {
        hoverRef.current = false;
        setIsHovering(false);
      }
      if (labelRef.current) {
        labelRef.current = "";
        setLabel("");
      }
      setIsPressed(false);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) resetCursor();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointerout", handlePointerOut, { passive: true });
    window.addEventListener("blur", resetCursor);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", resetCursor);
    };
  }, [prefersReducedMotion, pointerX, pointerY, stretchX, stretchY, angleMV]);

  const isGrabbed = venomState.strength > 0.06;
  const hasLabel = Boolean(!isGrabbed && label);

  if (
    prefersReducedMotion ||
    (typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
  ) {
    return null;
  }

  return (
    <>
      {/* 1. Adaptive Difference-Blend Precision Core (always razor-sharp on BOTH #f0f1fa & #08080b) */}
      <motion.span
        aria-hidden="true"
        className={`lu-cursor-core ${isHovering ? "is-hover" : ""} ${isPressed ? "is-pressed" : ""}`}
        style={{
          x: pointerX,
          y: pointerY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: isPressed ? 0.65 : isGrabbed ? 1.4 : isHovering ? 0.45 : 1,
          rotate: isHovering ? 45 : 0,
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* 2. Velocity-Reactive Elastic Aura / Magnetic Reticle / Cobalt Action Pill */}
      <motion.span
        aria-hidden="true"
        className={`lu-cursor-aura ${hasLabel ? "has-label" : ""} ${isHovering && !hasLabel ? "is-reticle" : ""} ${isGrabbed ? "is-grabbed" : ""}`}
        style={{
          x: auraX,
          y: auraY,
          translateX: "-50%",
          translateY: "-50%",
          scaleX: hasLabel || isHovering ? 1 : stretchX,
          scaleY: hasLabel || isHovering ? 1 : stretchY,
          rotate: hasLabel || isHovering ? 0 : angleMV,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasLabel ? 116 : 30,
          height: hasLabel ? 36 : 30,
          scale: isPressed
            ? 0.86
            : isGrabbed
              ? Math.max(0.86, 1.53 - venomState.strength * 0.4)
              : isHovering && !hasLabel
                ? 1.53
                : 1,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        {hasLabel ? (
          <span className="lu-cursor-pill-text">
            {label}
            <ArrowUpRight size={13} />
          </span>
        ) : (
          isHovering && !isGrabbed && <span className="lu-cursor-reticle-dot" />
        )}
      </motion.span>
    </>
  );
}
