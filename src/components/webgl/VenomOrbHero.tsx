import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMotionPreference } from "@/components/site/MotionPreference";
import { ChristmasHeroGift, ChristmasHeroSleigh } from "@/components/site/ChristmasSnowOverlay";
import { useChristmasSeason } from "@/lib/holiday-theme";

declare global {
  interface Window {
    __cchHeroLocked?: boolean;
    __cchVenomPull?: {
      active: boolean;
      targetX: number;
      targetY: number;
      strength: number;
      tension: number;
    };
  }
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Lusion-inspired sculptural studio WebGL: matte obsidian stage (#08080b) + tactile
// liquid-cobalt/obsidian 3D sphere with smooth-min (smin) viscous tendrils lit by
// soft studio key lights (zero cyberpunk neon cyan, zero cheesy starfield).
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_hand;
  uniform float u_grab;
  uniform float u_tension;
  uniform float u_pull;
  uniform float u_warp;
  uniform float u_pulse;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = m * p * 2.02 + vec2(1.3, 2.7);
      a *= 0.5;
    }
    return v;
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / max(k, 0.0001), 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdTaperCapsule(vec3 p, vec3 a, vec3 b, float r1, float r2) {
    vec3 pa = p - a;
    vec3 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
    float r = mix(r1, r2, h);
    return length(pa - ba * h) - r;
  }

  float mapScene(vec3 p) {
    float t = u_time;

    vec3 orbCenter = vec3(
      u_hand.x * 0.12 * u_grab,
      -1.36 + u_pull * 0.20 + u_warp * 0.28,
      -0.25 + u_warp * 0.55
    );
    float radius = 1.44 + u_pull * 0.07 + u_pulse * 0.025;

    vec3 q = p - orbCenter;
    float rotSpeed = t * (0.24 + u_grab * 0.18 + u_pull * 0.45);
    q.xz *= rot2(rotSpeed);
    q.xy *= rot2(sin(t * 0.2) * 0.1);

    // Subtle velvety surface undulation
    float disp = sin(q.x * 3.8 + t * 1.2) * sin(q.y * 3.8 - t * 1.0) * sin(q.z * 3.8 + t * 0.9);
    float d = length(q) - radius + disp * (0.032 + u_grab * 0.02 + u_tension * 0.025);

    // Viscous 3D liquid tendrils extruded directly from the sphere surface
    if (u_grab > 0.015) {
      vec3 target = vec3(u_hand.x * 1.92, u_hand.y * 1.92, 0.30 + u_pull * 0.20);
      vec3 dirToTarget = normalize(target - orbCenter);
      vec3 anchorMain = orbCenter + dirToTarget * (radius * 0.88);

      float tautThin = mix(1.0, 0.54, u_tension);
      float vib = sin(t * 22.0 + p.y * 14.0) * 0.008 * u_tension;

      vec3 mid0 = mix(anchorMain, target, 0.48)
        + vec3(sin(t * 2.1) * 0.09 * (1.0 - u_tension * 0.7) + vib, 0.05, 0.12);
      float dMain1 = sdTaperCapsule(p, anchorMain, mid0, 0.21 * u_grab * tautThin, 0.088 * u_grab * tautThin);
      float dMain2 = sdTaperCapsule(p, mid0, target, 0.088 * u_grab * tautThin, 0.042 * u_grab);
      d = smin(d, dMain1, 0.32);
      d = smin(d, dMain2, 0.15);

      // Two organic secondary filaments
      vec3 anchorL = orbCenter + normalize(dirToTarget + vec3(-0.30, 0.05, 0.10)) * (radius * 0.88);
      vec3 midL = mix(anchorL, target, 0.52)
        + vec3(-0.16 * (1.0 - u_tension * 0.45) + sin(t * 2.5 + 1.1) * 0.05, 0.06, 0.08);
      float dL1 = sdTaperCapsule(p, anchorL, midL, 0.14 * u_grab * tautThin, 0.055 * u_grab * tautThin);
      float dL2 = sdTaperCapsule(p, midL, target + vec3(-0.03, -0.02, 0.02), 0.055 * u_grab * tautThin, 0.022 * u_grab);
      d = smin(d, dL1, 0.24);
      d = smin(d, dL2, 0.12);

      vec3 anchorR = orbCenter + normalize(dirToTarget + vec3(0.30, 0.04, 0.09)) * (radius * 0.88);
      vec3 midR = mix(anchorR, target, 0.50)
        + vec3(0.16 * (1.0 - u_tension * 0.45) + cos(t * 2.3 + 2.1) * 0.05, 0.05, 0.07);
      float dR1 = sdTaperCapsule(p, anchorR, midR, 0.13 * u_grab * tautThin, 0.052 * u_grab * tautThin);
      float dR2 = sdTaperCapsule(p, midR, target + vec3(0.03, -0.01, 0.02), 0.052 * u_grab * tautThin, 0.020 * u_grab);
      d = smin(d, dR1, 0.24);
      d = smin(d, dR2, 0.12);

      float dTip = length(p - target) - (0.072 + u_pull * 0.04) * u_grab;
      d = smin(d, dTip, 0.14);
    }

    return d;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0045, 0.0);
    return normalize(vec3(
      mapScene(p + e.xyy) - mapScene(p - e.xyy),
      mapScene(p + e.yxy) - mapScene(p - e.yxy),
      mapScene(p + e.yyx) - mapScene(p - e.yyx)
    ));
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    float t = u_time;

    // Pure matte architectural studio dark (#08080b) with ultra-subtle film grain
    vec3 col = vec3(0.031, 0.032, 0.043);
    float grain = (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.012;
    col += grain;

    // Soft studio overhead falloff (no sci-fi nebula)
    col += vec3(0.018, 0.024, 0.055) * exp(-length(p - vec2(0.0, -0.35)) * 1.4) * 0.55;

    vec3 ro = vec3(0.0, 0.0, 3.25 - u_warp * 0.48);
    vec3 rd = normalize(vec3(p, -1.65));

    float dist = 0.0;
    float minDist = 99.0;
    bool hit = false;
    vec3 hitPos = vec3(0.0);

    for (int i = 0; i < 52; i++) {
      vec3 pos = ro + rd * dist;
      float d = mapScene(pos);
      minDist = min(minDist, d);
      if (d < 0.0038) {
        hit = true;
        hitPos = pos;
        break;
      }
      dist += d * 0.82;
      if (dist > 7.2) break;
    }

    // Disciplined Lusion palette: deep matte obsidian + rich Klein cobalt + warm ivory studio highlight
    vec3 cObs    = vec3(0.020, 0.024, 0.045);
    vec3 cCobalt = vec3(0.10, 0.21, 0.96);
    vec3 cIndigo = vec3(0.24, 0.39, 1.00);
    vec3 cIvory  = vec3(0.94, 0.95, 0.98);

    // Restrained physical rim scatter (no neon bloom)
    float rimGlow = exp(-max(minDist, 0.0) * 8.5);
    col += cCobalt * rimGlow * (0.24 + u_grab * 0.14 + u_pulse * 0.18);

    if (hit) {
      vec3 n = calcNormal(hitPos);
      vec3 v = -rd;
      vec3 refl = reflect(-v, n);
      float ndv = max(dot(n, v), 0.0);
      float fresnel = pow(1.0 - ndv, 3.2);

      // Slow, silky studio liquid-metal folds
      vec2 swirlCoord = vec2(atan(n.z, n.x) * 1.2 + t * 0.28, hitPos.y * 1.8 + n.y * 1.4);
      float w1 = fbm(swirlCoord * 1.4 + vec2(t * 0.18, -t * 0.14));
      float w2 = fbm(swirlCoord * 2.4 + vec2(w1 * 2.0, -w1 * 1.5));
      float ribbon = smoothstep(0.28, 0.76, sin(w2 * 6.2 + swirlCoord.x * 1.8) * 0.5 + 0.5);

      vec3 liquidCol = mix(cObs, cCobalt, ribbon * 0.88);
      liquidCol = mix(liquidCol, cIndigo, smoothstep(0.56, 0.92, w2) * 0.55);

      // Crisp architectural softbox reflections
      vec3 l1 = normalize(vec3(0.35 + (u_mouse.x - 0.5) * 0.6, 0.92, 0.72));
      vec3 l2 = normalize(vec3(-0.82, 0.35, 0.50));
      float spec1 = pow(max(dot(reflect(-l1, n), v), 0.0), 56.0);
      float spec2 = pow(max(dot(reflect(-l2, n), v), 0.0), 22.0);
      float studioStrip = smoothstep(0.62, 0.94, dot(refl, normalize(vec3(0.15, 0.92, 0.36))));

      vec3 surf = liquidCol;
      surf += cIndigo * fresnel * (0.95 + u_tension * 0.45);
      surf += cIvory * spec1 * 1.25;
      surf += cCobalt * spec2 * 0.65;
      surf += cIvory * studioStrip * 0.34;

      col = surf;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileOrbShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

type HeroPhase = "idle" | "latched" | "resisting" | "yielding" | "unlocked";

interface VenomOrbHeroProps {
  onUnlockScroll: () => void;
}

export function VenomOrbHero({ onUnlockScroll }: VenomOrbHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const isChristmas = useChristmasSeason();
  const [phase, setPhase] = useState<HeroPhase>("idle");
  const [scrollBlockedHint, setScrollBlockedHint] = useState(false);

  const stateRef = useRef({
    locked: true,
    unlockedOnce: false,
    grab: 0,
    tension: 0,
    pull: 0,
    warp: 0,
    pulse: 0,
    latched: false,
    pointerInside: false,
    pointerX: 0,
    pointerY: 0,
    prevPointerX: 0,
    prevPointerY: 0,
    velX: 0,
    velY: 0,
    normX: 0.5,
    normY: 0.25,
    handClientX: 0,
    handClientY: 0,
    lastPhase: "idle" as HeroPhase,
  });

  const triggerEnter = () => {
    const st = stateRef.current;
    if (st.unlockedOnce) return;
    st.unlockedOnce = true;
    st.locked = false;
    st.latched = false;
    st.warp = 1.0;
    window.__cchHeroLocked = false;
    window.__cchVenomPull = { active: false, targetX: 0, targetY: 0, strength: 0, tension: 0 };
    st.lastPhase = "unlocked";
    setPhase("unlocked");
    onUnlockScroll();

    window.setTimeout(() => {
      const next = document.getElementById("ritmo") || document.getElementById("manifesto");
      if (next) {
        next.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 260);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion) {
      window.__cchHeroLocked = false;
      stateRef.current.locked = false;
      stateRef.current.unlockedOnce = true;
      setPhase("unlocked");
      return;
    }

    window.__cchHeroLocked = false;
    stateRef.current.locked = false;
    setPhase("idle");

    let hintTimer = 0;
    const onScrollAttempt = () => {
      stateRef.current.pulse = 1.0;
      setScrollBlockedHint(true);
      if (hintTimer) window.clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => setScrollBlockedHint(false), 1800);
    };

    const onForceUnlock = () => {
      stateRef.current.locked = false;
      stateRef.current.unlockedOnce = true;
      stateRef.current.latched = false;
      window.__cchHeroLocked = false;
      window.__cchVenomPull = { active: false, targetX: 0, targetY: 0, strength: 0, tension: 0 };
      setPhase("unlocked");
    };

    window.addEventListener("cch-hero-scroll-attempt", onScrollAttempt);
    window.addEventListener("cch-hero-unlock", onForceUnlock);

    return () => {
      window.__cchHeroLocked = false;
      window.__cchVenomPull = { active: false, targetX: 0, targetY: 0, strength: 0, tension: 0 };
      if (hintTimer) window.clearTimeout(hintTimer);
      window.removeEventListener("cch-hero-scroll-attempt", onScrollAttempt);
      window.removeEventListener("cch-hero-unlock", onForceUnlock);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;
    const glCanvas = glCanvasRef.current;
    const section = sectionRef.current;
    if (!glCanvas || !section) return;

    const gl =
      glCanvas.getContext("webgl", {
        alpha: false,
        antialias: true,
        powerPreference: "high-performance",
      }) || (glCanvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return;

    const vs = compileOrbShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileOrbShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uHand = gl.getUniformLocation(program, "u_hand");
    const uGrab = gl.getUniformLocation(program, "u_grab");
    const uTension = gl.getUniformLocation(program, "u_tension");
    const uPull = gl.getUniformLocation(program, "u_pull");
    const uWarp = gl.getUniformLocation(program, "u_warp");
    const uPulse = gl.getUniformLocation(program, "u_pulse");

    let cssW = section.clientWidth;
    let cssH = section.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 0.72 : 1.4);

    const resize = () => {
      const rect = section.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 0.72 : 1.4);
      const w = Math.floor(cssW * dpr);
      const h = Math.floor(cssH * dpr);
      if (glCanvas.width !== w || glCanvas.height !== h) {
        glCanvas.width = w;
        glCanvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const st = stateRef.current;

      if (!st.pointerInside) {
        st.prevPointerX = lx;
        st.prevPointerY = ly;
        st.handClientX = lx;
        st.handClientY = ly;
      }

      st.pointerX = lx;
      st.pointerY = ly;
      st.pointerInside = true;
      st.normX = lx / Math.max(cssW, 1);
      st.normY = 1.0 - ly / Math.max(cssH, 1);
    };

    const onPointerLeave = () => {
      const st = stateRef.current;
      st.pointerInside = false;
      st.latched = false;
    };

    let rafId = 0;
    let isHeroVisible = true;
    let lastTime = performance.now();
    const startTime = lastTime;

    const render = (now: number) => {
      rafId = 0;
      if (!isHeroVisible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;
      const st = stateRef.current;

      st.pulse = Math.max(0, st.pulse - dt * 1.4);
      st.warp = Math.max(0, st.warp - dt * 1.35);

      const orbX = cssW * 0.5;
      const orbY = cssH * 0.94;
      const latchRadius = Math.min(cssW * 0.36, cssH * 0.48);
      const snapRadius = Math.min(cssW * 0.52, cssH * 0.68);

      const instVx = (st.pointerX - st.prevPointerX) / dt;
      const instVy = (st.pointerY - st.prevPointerY) / dt;
      st.prevPointerX = st.pointerX;
      st.prevPointerY = st.pointerY;
      st.velX += (instVx - st.velX) * Math.min(1, dt * 14);
      st.velY += (instVy - st.velY) * Math.min(1, dt * 14);

      const dx = orbX - st.pointerX;
      const dy = orbY - st.pointerY;
      const dist = Math.hypot(dx, dy) || 1;
      const toOrbX = dx / dist;
      const toOrbY = dy / dist;

      const radialSpeed = st.velX * toOrbX + st.velY * toOrbY;

      if (st.pointerInside && !st.unlockedOnce) {
        if (!st.latched && dist < latchRadius) {
          st.latched = true;
        } else if (st.latched && dist > snapRadius) {
          st.latched = false;
          st.pulse = 0.55;
        }
      } else if (!st.pointerInside) {
        st.latched = false;
      }

      const isResisting = st.latched && radialSpeed < -45;
      const isStrongResist = st.latched && radialSpeed < -160;

      if (st.latched && !st.unlockedOnce) {
        st.grab += (1 - st.grab) * Math.min(1, dt * 7.5);

        if (isResisting) {
          const resistForce = Math.min(1, Math.abs(radialSpeed) / 380);
          st.tension = Math.min(1, st.tension + dt * (1.8 + resistForce * 2.2));
          st.pull = Math.max(0, st.pull - dt * (0.28 + resistForce * 0.65));
          if (isStrongResist && dist > latchRadius * 1.12) {
            st.latched = false;
          }
        } else {
          st.tension = Math.max(0, st.tension - dt * 2.2);
          const proximityBoost = Math.max(0.45, 1.35 - dist / latchRadius);
          st.pull = Math.min(1, st.pull + dt * 0.56 * proximityBoost);
        }

        if (st.pull >= 0.99 && st.locked) {
          triggerEnter();
        }
      } else {
        st.grab = Math.max(0, st.grab - dt * 4.2);
        st.tension = Math.max(0, st.tension - dt * 3.5);
        st.pull = Math.max(0, st.pull - dt * (st.locked ? 1.1 : 1.8));
      }

      const pullLerp = Math.max(0, Math.min(0.92, st.pull * 0.84 + st.grab * 0.10 - st.tension * 0.14));
      const desiredX = st.pointerX + (orbX - st.pointerX) * pullLerp;
      const desiredY = st.pointerY + (orbY - st.pointerY) * pullLerp;

      st.handClientX += (desiredX - st.handClientX) * Math.min(1, dt * 16);
      st.handClientY += (desiredY - st.handClientY) * Math.min(1, dt * 16);

      if (st.latched && st.grab > 0.08 && !st.unlockedOnce) {
        const rect = section.getBoundingClientRect();
        window.__cchVenomPull = {
          active: true,
          targetX: rect.left + st.handClientX,
          targetY: rect.top + st.handClientY,
          strength: Math.max(st.pull, st.grab * 0.25),
          tension: st.tension,
        };
      } else if (window.__cchVenomPull?.active) {
        window.__cchVenomPull = { active: false, targetX: 0, targetY: 0, strength: 0, tension: 0 };
      }

      let nextPhase: HeroPhase = "idle";
      if (st.unlockedOnce) {
        nextPhase = "unlocked";
      } else if (st.latched) {
        if (st.tension > 0.28) nextPhase = "resisting";
        else if (st.pull > 0.28) nextPhase = "yielding";
        else nextPhase = "latched";
      }
      if (nextPhase !== st.lastPhase) {
        st.lastPhase = nextPhase;
        setPhase(nextPhase);
      }

      const aspect = cssW / Math.max(cssH, 1);
      const handPx = (st.handClientX / Math.max(cssW, 1) - 0.5) * aspect;
      const handPy = 0.5 - st.handClientY / Math.max(cssH, 1);

      gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, st.normX, st.normY);
      gl.uniform2f(uHand, handPx, handPy);
      gl.uniform1f(uGrab, st.grab);
      gl.uniform1f(uTension, st.tension);
      gl.uniform1f(uPull, st.pull);
      gl.uniform1f(uWarp, st.warp);
      gl.uniform1f(uPulse, st.pulse);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(render);
    };

    const onResize = () => resize();
    const io = new IntersectionObserver(
      (entries) => {
        isHeroVisible = Boolean(entries[0]?.isIntersecting);
        if (isHeroVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(render);
        } else if (!isHeroVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(section);
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      window.__cchVenomPull = { active: false, targetX: 0, targetY: 0, strength: 0, tension: 0 };
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [prefersReducedMotion]);

  const whisperText = (() => {
    if (scrollBlockedHint && phase !== "unlocked") return "Aproxime o cursor da esfera para entrar.";
    if (phase === "resisting") return "Resista ou ceda.";
    if (phase === "yielding") return "A entrar.";
    if (phase === "latched") return "Mantenha-se perto.";
    return "Aproxime-se da esfera.";
  })();

  return (
    <section
      ref={sectionRef}
      className={`venom-hero ${phase === "unlocked" ? "is-unlocked" : "is-locked"}`}
      aria-label="Cachiluvia Soluções"
    >
      <canvas ref={glCanvasRef} className="venom-hero-canvas" aria-hidden="true" />

      {isChristmas && <ChristmasHeroSleigh />}

      <div className="venom-hero-content">
        <motion.h1
          className="venom-hero-title"
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          Engenharia{" "}
          <span className="cch-gift-word">
            com{isChristmas && <ChristmasHeroGift />}
          </span>
          <br />
          <span>gravidade própria.</span>
        </motion.h1>

        <motion.p
          className="venom-hero-sub"
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Cachiluvia Soluções · Software, inteligência artificial e identidade digital desenhados para permanecer.
        </motion.p>
      </div>

      <div
        className={`venom-whisper ${phase === "unlocked" ? "is-hidden" : ""}`}
        aria-live="polite"
      >
        <span>{whisperText}</span>
        {phase !== "unlocked" && (
          <button
            type="button"
            className="venom-skip-btn"
            onClick={triggerEnter}
            aria-label="Avançar para a página"
          >
            Entrar ↓
          </button>
        )}
      </div>
    </section>
  );
}
