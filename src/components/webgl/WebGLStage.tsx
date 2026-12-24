import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

declare global {
  interface Window {
    __cchScrollVelocity?: number;
    __cchScrollProgress?: number;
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

// SOLID LUSION 3D ENGINE:
// Real-time 3D raymarched liquid-chrome / obsidian-glass metaball sculpture
// with interactive pointer-magnet metaball, chromatic Fresnel dispersion,
// scroll-choreographed camera orbit, and subtle 3D depth particles.
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_mouseVel;
  uniform float u_scroll;
  uniform float u_scrollVel;
  uniform float u_isMobile;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Lusion organic ferrofluid / liquid-glass 3D metaball cluster
  float mapScene(vec3 p, float t, vec2 m, float scroll) {
    // Scroll choreography: centerpiece starts hero-right, glides across viewport as user scrolls
    float shiftX = mix(0.52, -0.32, smoothstep(0.0, 0.55, scroll)) + smoothstep(0.55, 1.0, scroll) * 0.42;
    float shiftY = sin(scroll * 3.14159 * 2.0) * 0.22;
    vec3 q = p - vec3(shiftX, shiftY, 0.0);

    // Smooth 3D rotation driven by time, pointer tilt, and scroll
    q.xz *= rot2(t * 0.28 + m.x * 0.9 + scroll * 3.4);
    q.xy *= rot2(t * 0.19 - m.y * 0.65 + scroll * 1.1);

    // Central sculptural twisted ring
    vec3 qt = q;
    qt.xz *= rot2(sin(qt.y * 2.2 + t) * 0.35);
    float dRing = length(vec2(length(qt.xz) - 1.05, qt.y)) - 0.30;

    // 5 orbiting liquid metaballs fusing organically into the ring
    vec3 b1 = vec3(cos(t * 0.72) * 1.15, sin(t * 0.91) * 0.62, sin(t * 0.53) * 0.92);
    vec3 b2 = vec3(sin(t * 0.64 + 2.1) * 1.08, cos(t * 0.83) * 0.74, cos(t * 0.48) * 0.85);
    vec3 b3 = vec3(cos(t * 0.58 + 4.2) * 0.95, sin(t * 0.77 + 1.5) * 0.88, sin(t * 0.69) * 0.75);
    vec3 b4 = vec3(sin(t * 0.82 + 1.1) * 0.78, cos(t * 0.61 + 3.0) * 0.52, cos(t * 0.92) * 1.12);

    float d = dRing;
    d = smin(d, length(q - b1) - 0.44, 0.55);
    d = smin(d, length(q - b2) - 0.38, 0.52);
    d = smin(d, length(q - b3) - 0.34, 0.48);
    d = smin(d, length(q - b4) - 0.32, 0.48);

    // Interactive pointer-magnet liquid orb pulled toward cursor in 3D space
    vec3 mouseOrb = vec3(m.x * 1.45, m.y * 0.95, 0.45);
    float velBoost = clamp(length(u_mouseVel) * 1.2, 0.0, 0.18);
    d = smin(d, length(p - mouseOrb) - (0.28 + velBoost), 0.62);

    // Micro liquid-surface ripple
    float wave = sin(q.x * 4.2 + t * 1.3) * sin(q.y * 4.2 - t * 1.1) * sin(q.z * 4.2 + t * 0.8);
    d += wave * 0.036;

    return d;
  }

  vec3 calcNormal(vec3 p, float t, vec2 m, float scroll) {
    vec2 e = vec2(0.0035, 0.0);
    return normalize(vec3(
      mapScene(p + e.xyy, t, m, scroll) - mapScene(p - e.xyy, t, m, scroll),
      mapScene(p + e.yxy, t, m, scroll) - mapScene(p - e.yxy, t, m, scroll),
      mapScene(p + e.yyx, t, m, scroll) - mapScene(p - e.yyx, t, m, scroll)
    ));
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * 2.0;

    float t = u_time * 0.82;
    float scroll = u_scroll;

    // Lusion Obsidian Studio Palette + Cachiluvia Klein Blue & Angolan Terracotta
    vec3 cVoid       = vec3(0.018, 0.022, 0.038); // #05060A
    vec3 cDeepSpace  = vec3(0.038, 0.058, 0.145); // #0A0F25
    vec3 cKleinBlue  = vec3(0.110, 0.255, 0.990); // #1C41FC
    vec3 cElectric   = vec3(0.450, 0.620, 1.000); // #739EFF
    vec3 cTerracotta = vec3(0.925, 0.365, 0.205); // #EC5D34
    vec3 cIvory      = vec3(0.968, 0.955, 0.930); // #F7F4ED

    // Studio backdrop with volumetric light pools
    vec3 bg = mix(cVoid, cDeepSpace, smoothstep(-0.7, 0.9, p.y * 0.5 + 0.35 * sin(p.x * 1.8 + t * 0.3)));

    // Key studio softbox glow behind sculpture
    vec2 keyPos = vec2(0.32 - scroll * 0.24 + m.x * 0.12, 0.08 + m.y * 0.1);
    bg += cKleinBlue * exp(-length(p - keyPos) * 1.38) * 0.38;

    // Warm terracotta studio rim bounce
    vec2 rimPos = vec2(-0.55 + scroll * 0.45, -0.32);
    bg += cTerracotta * exp(-length(p - rimPos) * 1.75) * 0.18;

    // Subtle floating 3D bokeh dust particles
    vec2 gUv = p * 7.0 + vec2(t * 0.06, scroll * 2.8);
    vec2 cell = floor(gUv);
    vec2 local = fract(gUv) - 0.5;
    float rnd = hash(cell);
    if (rnd > 0.76) {
      vec2 off = vec2(hash(cell + 17.3), hash(cell + 53.1)) - 0.5;
      float dStar = length(local - off * 0.65);
      float pulse = 0.55 + 0.45 * sin(t * 2.0 + rnd * 28.0);
      bg += mix(cElectric, cIvory, 0.55) * smoothstep(0.05, 0.004, dStar) * pulse * 0.42;
    }

    // Raymarch camera (pulls slightly on scroll velocity)
    float camZ = 4.25 + clamp(abs(u_scrollVel) * 0.008, 0.0, 0.28) - smoothstep(0.78, 1.0, scroll) * 0.35;
    vec3 ro = vec3(m.x * 0.22, m.y * 0.18, camZ);
    vec3 rd = normalize(vec3(p, -1.72));

    float dist = 0.0;
    float minDist = 99.0;
    bool hit = false;
    vec3 hitPos = vec3(0.0);

    for (int i = 0; i < 48; i++) {
      if (u_isMobile > 0.5 && i >= 28) break;
      vec3 pos = ro + rd * dist;
      float d = mapScene(pos, t, m, scroll);
      minDist = min(minDist, d);
      if (d < 0.0035) {
        hit = true;
        hitPos = pos;
        break;
      }
      dist += d * 0.85;
      if (dist > 9.0) break;
    }

    vec3 col = bg;

    // Soft atmospheric bloom around the 3D liquid sculpture
    col += mix(cKleinBlue, cElectric, 0.4) * exp(-max(minDist, 0.0) * 5.0) * 0.34;

    if (hit) {
      vec3 n = calcNormal(hitPos, t, m, scroll);
      vec3 v = -rd;
      vec3 r = reflect(-v, n);
      float ndv = max(dot(n, v), 0.0);
      float fresnel = pow(1.0 - ndv, 3.2);

      // Lusion 3-point liquid-chrome studio environment reflection
      float envStrip1 = smoothstep(0.35, 0.92, dot(r, normalize(vec3(0.65, 0.8, 0.55))));
      float envStrip2 = smoothstep(0.4, 0.95, dot(r, normalize(vec3(-0.85, -0.25, 0.45))));
      float envHorizon = exp(-abs(r.y) * 4.5);

      // Chromatic iridescence across Fresnel grazing angles
      vec3 irid = 0.5 + 0.5 * cos(6.28318 * (fresnel * 0.92 + vec3(0.0, 0.14, 0.32) + t * 0.05));

      vec3 mat = vec3(0.025, 0.036, 0.085); // Deep obsidian chrome core
      mat += cKleinBlue * envHorizon * 0.72;
      mat += cIvory * envStrip1 * 1.15;
      mat += cTerracotta * envStrip2 * 0.82;
      mat += mix(cElectric, mix(cTerracotta, cIvory, 0.35), irid.r * 0.55) * fresnel * 1.35;

      // Crisp specular highlights
      vec3 l1 = normalize(vec3(0.8 + m.x * 0.4, 0.9 + m.y * 0.3, 0.85));
      float spec = pow(max(dot(reflect(-l1, n), v), 0.0), 48.0);
      mat += cIvory * spec * 1.1;

      float depthFade = smoothstep(8.2, 2.0, dist);
      // Slight dim in mid-scroll showcase so project cards have maximum contrast
      float showcaseDim = 1.0 - smoothstep(0.45, 0.65, scroll) * (1.0 - smoothstep(0.75, 0.92, scroll)) * 0.28;
      col = mix(bg, mat, depthFade * 0.95 * showcaseDim);
    }

    // Subtle tone-mapping + cinema grain
    col = col / (col + vec3(0.78)) * 1.34;
    float vig = smoothstep(1.55, 0.28, length(p * vec2(0.84, 1.0)));
    col *= mix(0.70, 1.0, vig);
    col += (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.018;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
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

export function WebGLStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion) {
      setFallbackActive(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      setFallbackActive(true);
      return;
    }

    setFallbackActive(false);

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let uResolution: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uMouseVel: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;
    let uScrollVel: WebGLUniformLocation | null = null;
    let uIsMobile: WebGLUniformLocation | null = null;

    const initGL = () => {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) {
        setFallbackActive(true);
        return false;
      }

      program = gl.createProgram();
      if (!program) return false;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        setFallbackActive(true);
        return false;
      }

      gl.useProgram(program);

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const posLoc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      uResolution = gl.getUniformLocation(program, "u_resolution");
      uTime = gl.getUniformLocation(program, "u_time");
      uMouse = gl.getUniformLocation(program, "u_mouse");
      uMouseVel = gl.getUniformLocation(program, "u_mouseVel");
      uScroll = gl.getUniformLocation(program, "u_scroll");
      uScrollVel = gl.getUniformLocation(program, "u_scrollVel");
      uIsMobile = gl.getUniformLocation(program, "u_isMobile");
      return true;
    };

    if (!initGL()) return;

    let isMobile = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
    let cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

    const resize = () => {
      isMobile = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
      cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.35);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();

    const targetMouse = { x: 0.62, y: 0.5 };
    const currentMouse = { x: 0.62, y: 0.5 };
    const mouseVel = { x: 0, y: 0 };
    let smoothScroll = 0;
    let rafId = 0;
    let paused = document.hidden;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      mouseVel.x = (nx - targetMouse.x) * 0.65;
      mouseVel.y = (ny - targetMouse.y) * 0.65;
      targetMouse.x = nx;
      targetMouse.y = ny;
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onContextRestored = () => {
      if (initGL()) {
        resize();
        rafId = requestAnimationFrame(render);
      }
    };

    const render = (now: number) => {
      rafId = 0;
      if (paused) return;

      const elapsed = (now - startTime) * 0.001;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;
      mouseVel.x *= 0.9;
      mouseVel.y *= 0.9;

      const targetScroll =
        typeof window.__cchScrollProgress === "number"
          ? window.__cchScrollProgress
          : window.scrollY / cachedMaxScroll;
      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      const scrollVel = window.__cchScrollVelocity ?? 0;

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      gl.uniform2f(uMouseVel, mouseVel.x, mouseVel.y);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform1f(uScrollVel, scrollVel);
      gl.uniform1f(uIsMobile, isMobile ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="cch-webgl-backdrop" aria-hidden="true">
      {!fallbackActive ? (
        <canvas ref={canvasRef} className="cch-webgl-canvas" />
      ) : (
        <div className="cch-webgl-fallback" />
      )}
      <div className="cch-webgl-grid-overlay" />
    </div>
  );
}
