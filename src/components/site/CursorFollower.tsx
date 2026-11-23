import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionPreference } from "@/components/site/MotionPreference";

const spring = { damping: 28, stiffness: 240, mass: 0.38 };

export function CursorFollower() {
  const prefersReducedMotion = useMotionPreference();
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const ringX = useSpring(pointerX, spring);
  const ringY = useSpring(pointerY, spring);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);
      setIsHovering(Boolean(
        (event.target as Element | null)?.closest(
          "a, button, [role='button'], [data-cursor='hover']",
        ),
      ));
    };
    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) {
        setVisible(false);
        setIsHovering(false);
      }
    };
    const handleWindowBlur = () => {
      setVisible(false);
      setIsHovering(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerout", handlePointerOut, { passive: true });
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [prefersReducedMotion, pointerX, pointerY]);

  return (
    <>
      <motion.span
        aria-hidden="true"
        className="cursor-follower-dot"
        style={{ x: pointerX, y: pointerY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0, scale: isHovering ? 0.72 : 1 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="cursor-follower-ring"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isHovering ? 48 : 34,
          height: isHovering ? 48 : 34,
          backgroundColor: isHovering ? "rgba(27, 59, 245, 0.08)" : "rgba(27, 59, 245, 0)",
          borderColor: isHovering ? "rgba(27, 59, 245, 0.8)" : "rgba(27, 59, 245, 0.42)",
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
}
