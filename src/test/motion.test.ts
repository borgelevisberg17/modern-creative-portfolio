import { describe, expect, it } from "vitest";
import {
  entranceInitialState,
  entranceTransition,
  motionEase,
  reducedMotionFadeDuration,
} from "@/lib/motion";

describe("motion tokens", () => {
  it("uses a short fade without spatial movement when reduced motion is preferred", () => {
    expect(entranceInitialState(true, 18)).toEqual({ opacity: 0.84, y: 0 });
    expect(entranceTransition(true, 0.6, 0.2)).toEqual({
      duration: reducedMotionFadeDuration,
      delay: 0,
      ease: "easeOut",
    });
  });

  it("keeps the requested duration and delay with a shared easing in normal mode", () => {
    expect(entranceInitialState(false, 18)).toEqual({ opacity: 0.84, y: 18 });
    expect(entranceTransition(false, 0.6, 0.2)).toEqual({
      duration: 0.6,
      delay: 0.2,
      ease: motionEase.enter,
    });
  });
});
