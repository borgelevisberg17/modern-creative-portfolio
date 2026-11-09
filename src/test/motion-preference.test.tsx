import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const motionSetting = vi.hoisted(() => ({ reduced: true }));

vi.mock("framer-motion", () => ({
  useReducedMotion: () => motionSetting.reduced,
}));

import {
  MotionPreferenceControl,
  MotionPreferenceProvider,
} from "@/components/site/MotionPreference";

function renderControl() {
  return render(
    <MotionPreferenceProvider>
      <MotionPreferenceControl />
    </MotionPreferenceProvider>,
  );
}

describe("Motion preference", () => {
  beforeEach(() => {
    motionSetting.reduced = true;
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-motion");
  });

  afterEach(() => cleanup());

  it("respects reduced motion by default and persists an explicit opt-in", async () => {
    renderControl();

    const activateButton = await screen.findByRole("button", { name: "Ativar animações" });
    expect(document.documentElement.dataset["motion"]).toBe("reduce");

    fireEvent.click(activateButton);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Usar preferência do dispositivo" })).toBeVisible();
      expect(document.documentElement.dataset["motion"]).toBe("full");
      expect(window.localStorage.getItem("cachiluvia-motion-mode")).toBe("full");
    });
  });

  it("does not show an opt-in control when the system already allows motion", async () => {
    motionSetting.reduced = false;
    renderControl();

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    await waitFor(() => expect(document.documentElement.dataset["motion"]).toBe("full"));
  });
});
