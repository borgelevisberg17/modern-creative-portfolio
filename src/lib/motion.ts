import type { Transition } from "framer-motion";

export const motionEase = {
  enter: [0.22, 1, 0.36, 1] as const,
  route: [0.65, 0, 0.35, 1] as const,
};

export const reducedMotionFadeDuration = 0.18;

export function entranceInitialState(reducedMotion: boolean, distance = 12) {
  return {
    opacity: 0.84,
    y: reducedMotion ? 0 : distance,
  };
}

export function entranceTransition(
  reducedMotion: boolean,
  duration: number,
  delay = 0,
): Transition {
  return {
    duration: reducedMotion ? reducedMotionFadeDuration : duration,
    delay: reducedMotion ? 0 : delay,
    ease: reducedMotion ? "easeOut" : motionEase.enter,
  };
}
