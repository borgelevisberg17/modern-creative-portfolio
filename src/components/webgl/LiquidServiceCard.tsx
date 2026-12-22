import { useEffect, useRef } from "react";

interface LiquidPalette {
  base: [number, number, number];
  liquidA: [number, number, number];
  liquidB: [number, number, number];
  spec: [number, number, number];
  cssBg: string;
  cssBlob1: string;
  cssBlob2: string;
}

// Distinct vibrant glossy liquid colorways per service (no single-color repetition!)
export const LIQUID_PALETTES: LiquidPalette[] = [
  {
    // Electric CS Cobalt + Cyan Mercury
    base: [0.03, 0.05, 0.14],
    liquidA: [0.10, 0.19, 0.98],
    liquidB: [0.0, 0.78, 0.96],
    spec: [0.85, 0.96, 1.0],
    cssBg: "#070c24",
    cssBlob1: "radial-gradient(circle at 32% 30%, #63b3ff 0%, #1a2ffb 48%, #0a1466 100%)",
    cssBlob2: "radial-gradient(circle at 35% 30%, #80f0ff 0%, #00b4e8 52%, #0a2566 100%)",
  },
  {
    // Molten Violet + Magenta Glass
    base: [0.08, 0.03, 0.14],
    liquidA: [0.49, 0.22, 0.95],
    liquidB: [0.94, 0.24, 0.62],
    spec: [1.0, 0.88, 0.96],
    cssBg: "#140724",
    cssBlob1: "radial-gradient(circle at 32% 28%, #c084fc 0%, #7c3aed 48%, #2e1065 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #f9a8d4 0%, #ec4899 50%, #500724 100%)",
  },
  {
    // Liquid Emerald + Aqua Jade
    base: [0.02, 0.09, 0.10],
    liquidA: [0.04, 0.72, 0.52],
    liquidB: [0.02, 0.82, 0.86],
    spec: [0.86, 1.0, 0.96],
    cssBg: "#051719",
    cssBlob1: "radial-gradient(circle at 32% 28%, #6ee7b7 0%, #10b981 48%, #064e3b 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #67e8f9 0%, #06b6d4 52%, #164e63 100%)",
  },
  {
    // Solar Amber + Coral Chrome
    base: [0.13, 0.04, 0.04],
    liquidA: [0.98, 0.45, 0.09],
    liquidB: [0.95, 0.20, 0.32],
    spec: [1.0, 0.94, 0.86],
    cssBg: "#210a0a",
    cssBlob1: "radial-gradient(circle at 32% 28%, #fdba74 0%, #f97316 48%, #7c2d12 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #fda4af 0%, #f43f5e 52%, #4c0519 100%)",
  },
  {
    // Deep Indigo + Ice Cerulean
    base: [0.04, 0.04, 0.14],
    liquidA: [0.31, 0.27, 0.92],
    liquidB: [0.22, 0.74, 0.97],
    spec: [0.90, 0.96, 1.0],
    cssBg: "#0a0a24",
    cssBlob1: "radial-gradient(circle at 32% 28%, #a5b4fc 0%, #4f46e5 48%, #1e1b4b 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #bae6fd 0%, #38bdf8 52%, #0c4a6e 100%)",
  },
  {
    // Crimson Ruby + Rose Gold Liquid
    base: [0.12, 0.02, 0.07],
    liquidA: [0.88, 0.11, 0.28],
    liquidB: [0.98, 0.44, 0.52],
    spec: [1.0, 0.90, 0.92],
    cssBg: "#1f0512",
    cssBlob1: "radial-gradient(circle at 32% 28%, #fda4af 0%, #e11d48 48%, #4c0519 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #fecdd3 0%, #fb7185 52%, #881337 100%)",
  },
  {
    // Teal Obsidian + Mint Mercury
    base: [0.02, 0.08, 0.11],
    liquidA: [0.05, 0.58, 0.53],
    liquidB: [0.18, 0.83, 0.75],
    spec: [0.88, 1.0, 0.98],
    cssBg: "#05141c",
    cssBlob1: "radial-gradient(circle at 32% 28%, #5eead4 0%, #0d9488 48%, #134e4a 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #99f6e4 0%, #2dd4bf 52%, #115e59 100%)",
  },
  {
    // Royal Sapphire + Electric Orchid
    base: [0.04, 0.03, 0.13],
    liquidA: [0.15, 0.39, 0.92],
    liquidB: [0.66, 0.33, 0.97],
    spec: [0.94, 0.90, 1.0],
    cssBg: "#0a0821",
    cssBlob1: "radial-gradient(circle at 32% 28%, #93c5fd 0%, #2563eb 48%, #1e3a8a 100%)",
    cssBlob2: "radial-gradient(circle at 35% 28%, #d8b4fe 0%, #a855f7 52%, #3b0764 100%)",
  },
];

interface LiquidServiceCardProps {
  active: boolean;
  seed: number;
  pointerX?: number;
  pointerY?: number;
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// TRUE 3D Glossy Liquid Metaballs (Smooth-Min SDF + Crisp Wet Specular + Fresnel Rim, ZERO fog!)
const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform float u_seed;
uniform vec2 u_mouse;
uniform vec3 u_base;
uniform vec3 u_liqA;
uniform vec3 u_liqB;
uniform vec3 u_spec;

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

float mapLiquid(vec3 p, float t, vec2 m) {
  // 5 viscous orbiting 3D liquid droplets merging via smooth-min
  vec3 c1 = vec3(sin(t * 0.9 + u_seed) * 0.42, cos(t * 0.75 + u_seed) * 0.38, sin(t * 0.6) * 0.18);
  vec3 c2 = vec3(cos(t * 0.8 + u_seed * 1.7) * 0.48, sin(t * 1.05 + u_seed) * 0.34, cos(t * 0.7) * 0.16);
  vec3 c3 = vec3(sin(t * 0.65 + 2.1 + u_seed) * 0.34, cos(t * 0.9 + 1.4) * 0.46, sin(t * 0.85) * 0.15);
  vec3 c4 = vec3((m.x - 0.5) * 0.95, (m.y - 0.5) * 0.95, 0.08);
  vec3 c5 = vec3(cos(t * 0.55 + 3.8) * 0.28, sin(t * 0.7 + 2.5) * 0.26, -0.05);

  float d1 = length(p - c1) - 0.44;
  float d2 = length(p - c2) - 0.38;
  float d3 = length(p - c3) - 0.36;
  float d4 = length(p - c4) - 0.34;
  float d5 = length(p - c5) - 0.40;

  float d = smin(d1, d2, 0.36);
  d = smin(d, d3, 0.36);
  d = smin(d, d4, 0.34);
  d = smin(d, d5, 0.38);
  return d;
}

vec3 calcNormal(vec3 p, float t, vec2 m) {
  vec2 e = vec2(0.004, 0.0);
  return normalize(vec3(
    mapLiquid(p + e.xyy, t, m) - mapLiquid(p - e.xyy, t, m),
    mapLiquid(p + e.yxy, t, m) - mapLiquid(p - e.yxy, t, m),
    mapLiquid(p + e.yyx, t, m) - mapLiquid(p - e.yyx, t, m)
  ));
}

void main() {
  vec2 uv = (v_uv - 0.5) * 2.0;
  float t = u_time * 0.85;

  vec3 ro = vec3(0.0, 0.0, 2.35);
  vec3 rd = normalize(vec3(uv, -1.65));

  // Raymarch crisp glossy liquid surface
  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 36; i++) {
    vec3 p = ro + rd * dist;
    float d = mapLiquid(p, t, u_mouse);
    if (d < 0.003) {
      hit = true;
      break;
    }
    dist += d;
    if (dist > 4.2) break;
  }

  // Deep glossy studio basin background
  vec3 bg = u_base * (1.15 - 0.38 * length(uv));

  if (!hit) {
    gl_FragColor = vec4(bg, 1.0);
    return;
  }

  vec3 p = ro + rd * dist;
  vec3 n = calcNormal(p, t, u_mouse);
  vec3 v = -rd;

  // Dual physical studio key + rim lighting for true wet liquid gloss
  vec3 l1 = normalize(vec3(0.65, 0.85, 0.95));
  vec3 l2 = normalize(vec3(-0.75, -0.45, 0.65));
  vec3 h1 = normalize(l1 + v);
  vec3 h2 = normalize(l2 + v);

  float diff1 = max(dot(n, l1), 0.0);
  float diff2 = max(dot(n, l2), 0.0);
  float spec1 = pow(max(dot(n, h1), 0.0), 54.0);
  float spec2 = pow(max(dot(n, h2), 0.0), 28.0);
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Chromatic blend across the liquid curvature
  float blend = smoothstep(-0.6, 0.7, n.x * 0.7 + n.y * 0.5 + sin(p.x * 2.4 + t) * 0.25);
  vec3 albedo = mix(u_liqA, u_liqB, blend);

  // Glossy liquid shading: deep translucent core + crisp wet highlights + bright Fresnel edge
  vec3 col = albedo * (0.28 + 0.72 * diff1) + u_liqB * diff2 * 0.24;
  col += u_spec * spec1 * 0.92;
  col += mix(u_liqB, u_spec, 0.5) * spec2 * 0.34;
  col += mix(u_liqA, u_spec, 0.65) * fresnel * 0.72;

  gl_FragColor = vec4(col, 1.0);
}
`;

export function LiquidServiceCard({
  active,
  seed,
  pointerX = 0.5,
  pointerY = 0.5,
}: LiquidServiceCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: pointerX, y: pointerY });
  pointerRef.current = { x: pointerX, y: pointerY };

  const palette = LIQUID_PALETTES[(seed - 1) % LIQUID_PALETTES.length];

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uSeed = gl.getUniformLocation(prog, "u_seed");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uBase = gl.getUniformLocation(prog, "u_base");
    const uLiqA = gl.getUniformLocation(prog, "u_liqA");
    const uLiqB = gl.getUniformLocation(prog, "u_liqB");
    const uSpec = gl.getUniformLocation(prog, "u_spec");

    gl.useProgram(prog);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform3fv(uBase, palette.base);
    gl.uniform3fv(uLiqA, palette.liquidA);
    gl.uniform3fv(uLiqB, palette.liquidB);
    gl.uniform3fv(uSpec, palette.spec);

    canvas.width = 280;
    canvas.height = 280;
    gl.viewport(0, 0, 280, 280);

    let rafId = 0;
    let mx = 0.5;
    let my = 0.5;
    const t0 = performance.now();

    const tick = (now: number) => {
      const target = pointerRef.current;
      mx += (target.x - mx) * 0.08;
      my += (target.y - my) * 0.08;

      gl.uniform1f(uTime, (now - t0) * 0.001);
      gl.uniform1f(uSeed, seed);
      gl.uniform2f(uMouse, mx, 1.0 - my);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [active, seed, palette]);

  if (!active) {
    // Crisp glossy liquid-blob spheres for flanking cards in each service's unique palette!
    return (
      <div
        className="svc-cf-liquid-fallback"
        style={{ background: palette.cssBg }}
        aria-hidden="true"
      >
        <span
          className="svc-cf-liquid-drop is-primary"
          style={{ background: palette.cssBlob1 }}
        />
        <span
          className="svc-cf-liquid-drop is-secondary"
          style={{ background: palette.cssBlob2 }}
        />
      </div>
    );
  }

  return <canvas ref={canvasRef} className="svc-cf-liquid-canvas" aria-hidden="true" />;
}
