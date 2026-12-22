import { useEffect, useRef, useState } from "react";

/**
 * Zero-dependency Web Audio API procedural soundscape & micro-interaction engine.
 * Muted by default until the user toggles audio on.
 */
export function SoundEngine() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const droneOsc1Ref = useRef<OscillatorNode | null>(null);
  const droneOsc2Ref = useRef<OscillatorNode | null>(null);

  const playTone = (freq: number, duration: number, peakGain: number, type: OscillatorType = "sine") => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.06, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  };

  const toggleSound = () => {
    if (typeof window === "undefined") return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!enabled) {
      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.connect(ctx.destination);

        // Warm low-pass ambient harmonic drone (D2 + A2)
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(190, ctx.currentTime);

        const droneGain = ctx.createGain();
        droneGain.gain.setValueAtTime(0.055, ctx.currentTime);

        const osc1 = ctx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(73.42, ctx.currentTime);

        const osc2 = ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(110.0, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(droneGain);
        droneGain.connect(master);

        osc1.start();
        osc2.start();

        ctxRef.current = ctx;
        masterGainRef.current = master;
        droneOsc1Ref.current = osc1;
        droneOsc2Ref.current = osc2;
      }

      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (ctx && master) {
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.42, ctx.currentTime, 0.25);
        setEnabled(true);
        window.setTimeout(() => playTone(523.25, 0.16, 0.06, "sine"), 40);
      }
    } else {
      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      }
      setEnabled(false);
    }
  };

  useEffect(() => {
    if (!enabled) return;
    let lastHoverTime = 0;

    const onPointerOver = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest(
        "a, button, [role='button'], [data-cursor-label]",
      );
      if (!target) return;
      const now = performance.now();
      if (now - lastHoverTime < 110) return;
      lastHoverTime = now;
      // Subtle glass-like harmonic tick
      playTone(440 + Math.random() * 90, 0.08, 0.032, "sine");
    };

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest("a, button, [role='button']");
      if (!target) return;
      playTone(293.66, 0.14, 0.055, "triangle");
    };

    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    return () => {
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("click", onClick);
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      try {
        droneOsc1Ref.current?.stop();
        droneOsc2Ref.current?.stop();
        void ctxRef.current?.close();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  return (
    <button
      type="button"
      className={`cch-sound-toggle ${enabled ? "is-active" : ""}`}
      onClick={toggleSound}
      aria-pressed={enabled}
      aria-label={enabled ? "Desactivar som ambiente" : "Activar som ambiente"}
      data-cursor-label={enabled ? "SILENCIAR" : "SOM"}
    >
      <span className="cch-sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="cch-sound-label">{enabled ? "SOM ON" : "SOM OFF"}</span>
    </button>
  );
}
