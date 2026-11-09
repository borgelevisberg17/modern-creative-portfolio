import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionPreference } from "@/components/site/MotionPreference";

const spring = { damping: 32, stiffness: 280, mass: 0.45 };

export function CursorFollower() {
  const prefersReducedMotion = useMotionPreference();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const ringX = useSpring(pointerX, spring);
  const ringY = useSpring(pointerY, spring);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);
      setIsHovering(
        Boolean(
          (event.target as Element | null)?.closest(
            "a, button, [role='button'], [data-cursor='hover']",
          ),
        ),
      );
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) {
        setVisible(false);
        setIsHovering(false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerout", handlePointerOut, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerOut);
    };
  }, [prefersReducedMotion, pointerX, pointerY]);

  return (
    <>
      <motion.span
        aria-hidden="true"
        className="cursor-follower-dot"
        style={{ x: pointerX, y: pointerY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="cursor-follower-ring"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? (isHovering ? 0.95 : 0.72) : 0,
          width: isHovering ? 64 : 42,
          height: isHovering ? 64 : 42,
          scale: isHovering ? 1.08 : 1,
        }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      />
    </>
  );
}
