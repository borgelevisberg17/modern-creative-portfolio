import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

type MotionMode = "system" | "full";
type MotionPreference = {
  mode: MotionMode;
  reducedMotion: boolean;
  toggle: () => void;
};

const STORAGE_KEY = "cachiluvia-motion-mode";
const MotionPreferenceContext = createContext<MotionPreference | null>(null);

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const systemPrefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<MotionMode>("system");
  const [storageReady, setStorageReady] = useState(false);
  const reducedMotion = mode === "system" && systemPrefersReducedMotion === true;

  useEffect(() => {
    try {
      const savedMode = window.localStorage.getItem(STORAGE_KEY);
      if (savedMode === "full") setMode(savedMode);
    } catch {
      // Storage may be unavailable in private or restricted browsing contexts.
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset["motion"] = reducedMotion ? "reduce" : "full";
  }, [reducedMotion]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      if (mode === "system") window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // The preference still applies for this session when storage is unavailable.
    }
  }, [mode, storageReady]);

  const toggle = useCallback(() => {
    setMode((currentMode) => {
      return currentMode === "system" ? "full" : "system";
    });
  }, []);

  return (
    <MotionPreferenceContext.Provider value={{ mode, reducedMotion, toggle }}>
      {children}
    </MotionPreferenceContext.Provider>
  );
}

// This shared hook intentionally lives next to the provider that owns the preference context.
// eslint-disable-next-line react-refresh/only-export-components
export function useMotionPreference() {
  const preference = useContext(MotionPreferenceContext);
  if (!preference) {
    throw new Error("useMotionPreference must be used within MotionPreferenceProvider");
  }
  return preference.reducedMotion;
}

export function MotionPreferenceControl() {
  const preference = useContext(MotionPreferenceContext);
  if (!preference) return null;

  if (preference.mode === "system" && !preference.reducedMotion) return null;

  const label = preference.mode === "full" ? "Usar preferência do dispositivo" : "Ativar animações";

  return (
    <button
      type="button"
      className="motion-preference-control"
      aria-label={label}
      onClick={preference.toggle}
    >
      {label}
    </button>
  );
}
