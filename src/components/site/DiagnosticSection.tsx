import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

interface VortexBeat {
  kind: "intro" | "question" | "answer" | "outro";
  text: string;
  start: number;
  end: number;
}

const VORTEX_BEATS: VortexBeat[] = [
  {
    kind: "intro",
    text: "Quais destas perguntas nunca te fizeste?",
    start: 0.02,
    end: 0.14,
  },
  {
    kind: "question",
    text: "Quanto tempo da tua semana desaparece a pedir números que já deviam estar num só ecrã?",
    start: 0.14,
    end: 0.26,
  },
  {
    kind: "answer",
    text: "A tua equipa não é lenta. Falta um sistema único com histórico pesquisável e relatórios na hora.",
    start: 0.26,
    end: 0.38,
  },
  {
    kind: "question",
    text: "Quem abre o teu site hoje sente o verdadeiro peso da empresa que construíste?",
    start: 0.38,
    end: 0.50,
  },
  {
    kind: "answer",
    text: "Os clientes decidem antes da primeira reunião. Construímos sites rápidos e pensados para impor respeito.",
    start: 0.50,
    end: 0.62,
  },
  {
    kind: "question",
    text: "Quantas horas a tua equipa gasta a repetir à mão o que o software resolvia em segundos?",
    start: 0.62,
    end: 0.74,
  },
  {
    kind: "answer",
    text: "Ligamos automações e IA directamente ao WhatsApp, ao email e à rotina da equipa.",
    start: 0.74,
    end: 0.86,
  },
  {
    kind: "outro",
    text: "Tudo isto resolve-se com execução real.",
    start: 0.86,
    end: 0.94,
  },
];

// --- Minimal Zero-Dependency 4x4 Column-Major Matrix Math (matching Projects 3D Corridor) ---

function mat4Perspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1.0 / (near - far);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) * nf;
  m[11] = -1;
  m[14] = 2 * far * near * nf;
  return m;
}

function mat4LookAt(
  eyeX: number,
  eyeY: number,
  eyeZ: number,
  targetX: number,
  targetY: number,
  targetZ: number,
): Float32Array {
  let zx = eyeX - targetX;
  let zy = eyeY - targetY;
  let zz = eyeZ - targetZ;
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len;
  zy /= len;
  zz /= len;

  let xx = zz;
  let xy = 0;
  let xz = -zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len;
  xy /= len;
  xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  const m = new Float32Array(16);
  m[0] = xx;
  m[1] = yx;
  m[2] = zx;
  m[4] = xy;
  m[5] = yy;
  m[6] = zy;
  m[8] = xz;
  m[9] = yz;
  m[10] = zz;
  m[12] = -(xx * eyeX + xy * eyeY + xz * eyeZ);
  m[13] = -(yx * eyeX + yy * eyeY + yz * eyeZ);
  m[14] = -(zx * eyeX + zy * eyeY + zz * eyeZ);
  m[15] = 1;
  return m;
}

function mat4Multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    const b0 = b[col * 4]!;
    const b1 = b[col * 4 + 1]!;
    const b2 = b[col * 4 + 2]!;
    const b3 = b[col * 4 + 3]!;
    out[col * 4] = a[0]! * b0 + a[4]! * b1 + a[8]! * b2 + a[12]! * b3;
    out[col * 4 + 1] = a[1]! * b0 + a[5]! * b1 + a[9]! * b2 + a[13]! * b3;
    out[col * 4 + 2] = a[2]! * b0 + a[6]! * b1 + a[10]! * b2 + a[14]! * b3;
    out[col * 4 + 3] = a[3]! * b0 + a[7]! * b1 + a[11]! * b2 + a[15]! * b3;
  }
  return out;
}

function buildCorridorGeometry(
  halfW: number,
  halfH: number,
  zNear: number,
  zFar: number,
): Float32Array {
  const verts: number[] = [];
  const zSegs = 56;
  const hw = halfW;
  const hh = halfH;

  const pushTri = (
    x0: number, y0: number, z0: number,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    surf: number,
  ) => {
    verts.push(x0, y0, z0, surf, x1, y1, z1, surf, x2, y2, z2, surf);
  };

  for (let s = 0; s < zSegs; s++) {
    const z0 = zNear + (zFar - zNear) * (s / zSegs);
    const z1 = zNear + (zFar - zNear) * ((s + 1) / zSegs);
    // Floor (surf = 0)
    pushTri(-hw, -hh, z0, hw, -hh, z0, hw, -hh, z1, 0);
    pushTri(-hw, -hh, z0, hw, -hh, z1, -hw, -hh, z1, 0);
    // Ceiling (surf = 1)
    pushTri(-hw, hh, z0, hw, hh, z1, hw, hh, z0, 1);
    pushTri(-hw, hh, z0, -hw, hh, z1, hw, hh, z1, 1);
    // Left wall (surf = 2)
    pushTri(-hw, -hh, z0, -hw, -hh, z1, -hw, hh, z1, 2);
    pushTri(-hw, -hh, z0, -hw, hh, z1, -hw, hh, z0, 2);
    // Right wall (surf = 3)
    pushTri(hw, -hh, z0, hw, hh, z1, hw, -hh, z1, 3);
    pushTri(hw, -hh, z0, hw, hh, z0, hw, hh, z1, 3);
  }
  return new Float32Array(verts);
}

const GLSL_PREC = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const GALAXY_VERT = `${GLSL_PREC}
  attribute vec3 aPos;
  attribute float aSurf;
  uniform mat4 uVP;
  uniform float uTravelZ;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vSurf;

  vec2 calcBend(float z, float tr) {
    float d = max(0.0, -z);
    float ramp = min(1.0, (d * d) / 620.0);
    float bx = (sin(tr * 0.045 + d * 0.028) - sin(tr * 0.045)) * 1.65 * ramp;
    float by = (cos(tr * 0.036 + d * 0.022) - cos(tr * 0.036)) * 0.44 * ramp;
    return vec2(bx, by);
  }

  void main() {
    vec2 bend = calcBend(aPos.z, uTravelZ);
    vec3 world = vec3(aPos.x + bend.x, aPos.y + bend.y, aPos.z);
    vWorldPos = world;
    vLocalPos = aPos;
    vSurf = aSurf;
    gl_Position = uVP * vec4(world, 1.0);
  }
`;

// Realistic 3D Galactic Nebula + Starfield + Branching Electric Lightning Corridor
const GALAXY_FRAG = `${GLSL_PREC}
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vSurf;
  uniform float uTime;
  uniform float uTravelZ;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uMobileQuality;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 3.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float dist = max(0.0, -vWorldPos.z);
    float fog = exp(-dist * 0.036);

    float nx = clamp(vLocalPos.x / max(0.1, uHalfW), -1.0, 1.0);
    float ny = clamp(vLocalPos.y / max(0.1, uHalfH), -1.0, 1.0);

    // Seamless wall-space coordinates traveling with the corridor
    float worldZ = vLocalPos.z - uTravelZ;
    float u = (vSurf < 1.5) ? nx : ny;
    vec2 wallUv = vec2(u * 2.1, worldZ * 0.16);
    float surfSeed = vSurf * 7.31;

    // Mobile path: preserve the moving nebula, stars and electric traces while
    // avoiding the multi-octave domain-warped FBM that saturates mobile GPUs.
    if (uMobileQuality > 0.5) {
      float cloudA = noise(wallUv * 1.05 + vec2(surfSeed, uTime * 0.035));
      float cloudB = noise(wallUv * 2.0 + vec2(-uTime * 0.025, surfSeed + 4.2));
      vec3 mobileCol = vec3(0.012, 0.018, 0.048);
      mobileCol += vec3(0.06, 0.16, 0.62) * smoothstep(0.28, 0.82, cloudA) * 0.9;
      mobileCol += vec3(0.04, 0.56, 0.88) * smoothstep(0.48, 0.9, cloudB) * 0.42;

      vec2 starCell = floor(vec2(u * 17.0, worldZ * 1.25) + vec2(surfSeed * 3.1, 0.0));
      float star = hash12(starCell);
      float starDot = smoothstep(0.045, 0.0, length(fract(vec2(u * 17.0, worldZ * 1.25) + vec2(surfSeed * 3.1, 0.0)) - 0.5));
      mobileCol += vec3(0.78, 0.9, 1.0) * starDot * step(0.965, star) * (0.7 + 0.3 * sin(uTime * 2.0 + star * 30.0));

      float lanePhase = mod(worldZ + surfSeed * 1.4, 5.5) / 5.5;
      float laneShift = (smoothstep(0.18, 0.34, lanePhase) - smoothstep(0.66, 0.82, lanePhase) - 0.5) * 0.62;
      float laneDist = abs(u - laneShift);
      float pulse = pow(max(0.0, 1.0 - abs(fract(worldZ * 0.11 - uTime * 0.48 + surfSeed * 0.13) - 0.5) * 5.2), 2.0);
      float trace = exp(-laneDist * 42.0) * (0.22 + pulse * 1.15);
      vec3 electric = (vSurf < 1.5) ? vec3(0.14, 0.42, 1.0) : vec3(0.05, 0.78, 1.0);
      mobileCol += electric * trace;
      mobileCol *= 1.0 - smoothstep(0.76, 1.0, abs(u)) * 0.12;
      gl_FragColor = vec4(mix(vec3(0.008, 0.016, 0.048), mobileCol, fog), 1.0);
      return;
    }

    // 1. Galactic Nebula Clouds (Domain-warped cosmic dust in Obsidian, Royal Cobalt & Cerulean)
    vec2 warp = vec2(
      fbm(wallUv * 0.9 + vec2(surfSeed, uTime * 0.035)),
      fbm(wallUv * 0.9 + vec2(-uTime * 0.028, surfSeed + 4.2))
    );
    float neb1 = fbm(wallUv * 1.15 + warp * 1.65);
    float neb2 = fbm(wallUv * 2.35 - warp * 1.2 + vec2(0.0, uTime * 0.04));

    vec3 cVoid   = vec3(0.012, 0.018, 0.048); // Deep space obsidian
    vec3 cCobalt = vec3(0.06, 0.16, 0.62);    // Cachiluvia royal cobalt nebula
    vec3 cIndigo = vec3(0.18, 0.12, 0.48);    // Deep cosmic violet-indigo
    vec3 cCyan   = vec3(0.04, 0.56, 0.88);    // Electric cerulean gas

    vec3 col = cVoid;
    col += cCobalt * smoothstep(0.28, 0.88, neb1) * 0.85;
    col += cIndigo * smoothstep(0.42, 0.92, neb2) * 0.52;
    col += cCyan * smoothstep(0.54, 0.95, neb1 * neb2 * 1.65) * 0.62;

    // 2. Crisp Procedural Galactic Starfield on All 4 Walls
    vec2 starGrid = vec2(u * 14.0, worldZ * 1.15) + vec2(surfSeed * 3.1, 0.0);
    vec2 sc = floor(starGrid);
    vec2 sf = fract(starGrid) - 0.5;
    float sr = hash12(sc);
    if (sr > 0.78) {
      vec2 off = (vec2(hash12(sc + 11.3), hash12(sc + 27.7)) - 0.5) * 0.68;
      float d = length(sf - off);
      float twinkle = 0.62 + 0.38 * sin(uTime * 2.4 + sr * 40.0);
      vec3 starCol = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.96, 0.92), hash12(sc + 5.9));
      col += starCol * smoothstep(0.065, 0.008, d) * twinkle * 1.05;
    }

    // Secondary micro stardust layer
    vec2 dustGrid = vec2(u * 28.0, worldZ * 2.3) + vec2(surfSeed * 5.7, 9.1);
    vec2 dc = floor(dustGrid);
    vec2 df = fract(dustGrid) - 0.5;
    float dr = hash12(dc);
    if (dr > 0.86) {
      float dd = length(df);
      col += vec3(0.52, 0.78, 1.0) * smoothstep(0.09, 0.015, dd) * 0.45;
    }

    // 3. Cachiluvia CS-Logo Inspired Circuit Electric Signals (Triple Parallel Traces + 45° Chamfered Traveling Pulses)
    float segLen = 5.5;
    float localZ = mod(worldZ + surfSeed * 1.4, segLen) / segLen;
    // 45° chamfered zig-zag shift matching the CS geometric logo traces
    float chamfer = smoothstep(0.18, 0.34, localZ) - smoothstep(0.66, 0.82, localZ);
    float baseLane = (chamfer - 0.5) * 0.62;

    float dLane0 = abs(u - baseLane);
    float dLane1 = abs(u - (baseLane + 0.16));
    float dLane2 = abs(u - (baseLane - 0.16));

    // Faint continuous PCB silicon tracks
    float trace = (exp(-dLane0 * 44.0) + exp(-dLane1 * 52.0) * 0.7 + exp(-dLane2 * 52.0) * 0.7) * 0.36;

    // Traveling electric signal pulses surging forward along each parallel track
    float pulseHead0 = pow(max(0.0, 1.0 - abs(fract(worldZ * 0.11 - uTime * 0.52 + surfSeed * 0.13) - 0.5) * 5.2), 2.2);
    float pulseHead1 = pow(max(0.0, 1.0 - abs(fract(worldZ * 0.11 - uTime * 0.44 + surfSeed * 0.29 + 0.33) - 0.5) * 5.8), 2.2);
    float pulseHead2 = pow(max(0.0, 1.0 - abs(fract(worldZ * 0.11 - uTime * 0.48 + surfSeed * 0.41 + 0.66) - 0.5) * 5.8), 2.2);

    float signalCore =
      exp(-dLane0 * 52.0) * pulseHead0 * 1.25 +
      exp(-dLane1 * 60.0) * pulseHead1 * 0.95 +
      exp(-dLane2 * 60.0) * pulseHead2 * 0.95;
    float signalGlow =
      exp(-dLane0 * 12.0) * pulseHead0 * 0.42 +
      exp(-dLane1 * 14.0) * pulseHead1 * 0.30 +
      exp(-dLane2 * 14.0) * pulseHead2 * 0.30;

    // Hollow circular circuit vias at bend joints
    float viaDist = length(vec2(u - baseLane, (localZ - 0.26) * 2.4));
    float viaRing = smoothstep(0.095, 0.068, viaDist) * smoothstep(0.032, 0.052, viaDist);
    float viaGlow = viaRing * (0.28 + pulseHead0 * 0.85);

    // Subtle corner guide signal rails where walls meet floor/ceiling
    float cornerEdge = abs(u);
    float cornerPulse = 0.22 + 0.78 * pow(0.5 + 0.5 * sin(worldZ * 0.28 - uTime * 2.4 + vSurf), 3.0);
    float cornerRail = exp(-abs(cornerEdge - 0.94) * 42.0) * cornerPulse * 0.68;

    // Color-coded Cachiluvia DNA: Left/Ceiling Cobalt-Blue (#1a2ffb), Right/Floor Electric Cerulean (#00b4e8)
    vec3 arcColor = (vSurf < 1.5) ? vec3(0.14, 0.42, 1.0) : (vSurf < 2.5 ? vec3(0.18, 0.32, 1.0) : vec3(0.05, 0.78, 1.0));
    col += arcColor * (trace + signalGlow + viaGlow * 0.6 + cornerRail * 0.55);
    col += mix(arcColor, vec3(0.92, 0.97, 1.0), 0.82) * (signalCore + viaGlow * 0.5 + cornerRail * 0.45);

    // Gentle realistic architectural cove shading at junctions (soft, never pitch black)
    float coveAO = 1.0 - smoothstep(0.76, 1.0, abs(u)) * 0.16;
    col *= coveAO;

    // Deep cosmic horizon vanishing fog
    vec3 colFog = vec3(0.008, 0.016, 0.048);
    vec3 finalCol = mix(colFog, col, fog);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

interface DiagnosticSectionProps {
  onSelectSolution?: (solutionIndex: number) => void;
  onChooseTopic?: (topic: string) => void;
}

export function DiagnosticSection(_props: DiagnosticSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beatRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hudFillRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const prog = createProgram(gl, GALAXY_VERT, GALAXY_FRAG);
    if (!prog) {
      setWebglFailed(true);
      return;
    }

    const loc = {
      aPos: gl.getAttribLocation(prog, "aPos"),
      aSurf: gl.getAttribLocation(prog, "aSurf"),
      uVP: gl.getUniformLocation(prog, "uVP"),
      uTime: gl.getUniformLocation(prog, "uTime"),
      uTravelZ: gl.getUniformLocation(prog, "uTravelZ"),
      uHalfW: gl.getUniformLocation(prog, "uHalfW"),
      uHalfH: gl.getUniformLocation(prog, "uHalfH"),
      uMobileQuality: gl.getUniformLocation(prog, "uMobileQuality"),
    };

    const shellBuf = gl.createBuffer();
    let shellCount = 0;
    const Z_NEAR = 2.0;
    const Z_FAR = -62.0;
    let halfW = 3.5;
    let halfH = 2.55;
    let lastAspectBucket = -1;

    const rebuildCorridor = (aspect: number) => {
      const mobile = aspect < 0.88;
      halfW = mobile ? 2.55 : 3.55;
      halfH = mobile ? 3.1 : 2.55;
      const verts = buildCorridorGeometry(halfW, halfH, Z_NEAR, Z_FAR);
      shellCount = verts.length / 4;
      gl.bindBuffer(gl.ARRAY_BUFFER, shellBuf);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    };

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let trackTop = 0;
    let trackHeight = vh * 4.5;
    let isVisible = false;
    let resizeTimer = 0;

    const measureTrack = () => {
      const rect = track.getBoundingClientRect();
      trackTop = rect.top + window.scrollY;
      trackHeight = Math.max(vh * 2, rect.height);
    };

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.15 : 1.5);
      const w = Math.max(1, Math.floor(vw * dpr));
      const h = Math.max(1, Math.floor(vh * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      const aspect = vw / Math.max(1, vh);
      const bucket = aspect < 0.88 ? 0 : 1;
      if (bucket !== lastAspectBucket) {
        lastAspectBucket = bucket;
        rebuildCorridor(aspect);
      }
      measureTrack();
    };
    resize();

    let mouseNX = 0;
    let mouseNY = 0;
    let smoothMX = 0;
    let smoothMY = 0;
    let smoothProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || e.pointerType === "touch") return;
      mouseNX = (e.clientX / Math.max(1, vw) - 0.5) * 2;
      mouseNY = (e.clientY / Math.max(1, vh) - 0.5) * 2;
    };

    const scheduleMeasure = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measureTrack, 120);
    };

    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    resizeObs?.observe(document.body);

    let rafId = 0;
    let lastNow = performance.now();
    let beatStateInit = false;
    const beatVis: boolean[] = [];
    const beatAlpha: number[] = [];
    const beatY: number[] = [];
    const beatScale: number[] = [];
    const startTime = lastNow;

    const render = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const elapsed = (now - startTime) * 0.001;

      const maxScroll = Math.max(1, trackHeight - vh);
      const targetProgress = Math.max(0, Math.min(1, (window.scrollY - trackTop) / maxScroll));
      // On touch devices, drive typography directly from scroll position.
      // The extra exponential smoothing adds perceptible lag at every text handoff.
      smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-9.0 * dt));
      const textProgress = vw / Math.max(1, vh) < 0.88 ? targetProgress : smoothProgress;

      const isMobile = vw / Math.max(1, vh) < 0.88;
      smoothMX += ((isMobile ? 0 : mouseNX * 0.34) - smoothMX) * (1 - Math.exp(-5.0 * dt));
      smoothMY += ((isMobile ? 0 : -mouseNY * 0.22) - smoothMY) * (1 - Math.exp(-5.0 * dt));

      // Travel smoothly down the galactic corridor with subtle ambient forward drift
      const travelZ = smoothProgress * 64.0 + elapsed * 1.45;

      const fovDeg = isMobile ? 64 : 54;
      const proj = mat4Perspective((fovDeg * Math.PI) / 180, vw / Math.max(1, vh), 0.1, 100);
      const view = mat4LookAt(smoothMX, smoothMY, 0, smoothMX * 0.24, smoothMY * 0.24, -18);
      const vp = mat4Multiply(proj, view);

      gl.clearColor(0.008, 0.016, 0.048, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniformMatrix4fv(loc.uVP, false, vp);
      gl.uniform1f(loc.uTime, elapsed);
      gl.uniform1f(loc.uTravelZ, travelZ);
      gl.uniform1f(loc.uHalfW, halfW);
      gl.uniform1f(loc.uHalfH, halfH);
      gl.uniform1f(loc.uMobileQuality, isMobile ? 1 : 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, shellBuf);
      gl.enableVertexAttribArray(loc.aPos);
      gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(loc.aSurf);
      gl.vertexAttribPointer(loc.aSurf, 1, gl.FLOAT, false, 16, 12);
      gl.drawArrays(gl.TRIANGLES, 0, shellCount);

      // Update HUD progress bar
      if (hudFillRef.current) {
        hudFillRef.current.style.transform = `scaleX(${smoothProgress.toFixed(4)})`;
      }

      // Cache beat DOM state to eliminate redundant style writes and layout/paint stutter during text swaps
      if (!beatStateInit) {
        beatStateInit = true;
        for (let i = 0; i < VORTEX_BEATS.length; i++) {
          beatVis[i] = false;
          beatAlpha[i] = -1;
          beatY[i] = 9999;
          beatScale[i] = -1;
        }
      }

      // Synchronize VORTEX_BEATS smoothly along the corridor travel
      for (let i = 0; i < VORTEX_BEATS.length; i++) {
        const beat = VORTEX_BEATS[i]!;
        const el = beatRefs.current[i];
        if (!el) continue;

        const span = Math.max(0.01, beat.end - beat.start);
        const u = (textProgress - beat.start) / span;

        if (u <= -0.15 || u >= 1.15) {
          if (beatVis[i]) {
            beatVis[i] = false;
            beatAlpha[i] = 0;
            el.style.opacity = "0";
            el.style.visibility = "hidden";
          }
          continue;
        }

        // Mobile keeps the same scroll-linked animation, with a calmer crossfade
        // and less travel to prevent long lines from feeling abrupt on narrow screens.
        const fadeRange = isMobile ? 0.32 : 0.25;
        const fadeInT = Math.max(0, Math.min(1, (u + (isMobile ? 0.08 : 0.05)) / fadeRange));
        const fadeOutT = Math.max(0, Math.min(1, ((isMobile ? 1.08 : 1.05) - u) / fadeRange));
        const alpha = Math.min(fadeInT * fadeInT * (3 - 2 * fadeInT), fadeOutT * fadeOutT * (3 - 2 * fadeOutT));
        const vis = alpha > 0.01;
        const progress = Math.max(0, Math.min(1.15, u));
        const scale = isMobile ? 0.96 + progress * 0.08 : 0.88 + progress * 0.2;
        const yOff = (0.5 - u) * (isMobile ? 12 : 24);

        if (beatVis[i] !== vis) {
          beatVis[i] = vis;
          el.style.visibility = vis ? "visible" : "hidden";
        }
        if (Math.abs(alpha - (beatAlpha[i] ?? -1)) > 0.005) {
          beatAlpha[i] = alpha;
          el.style.opacity = alpha.toFixed(3);
        }
        if (
          Math.abs(yOff - (beatY[i] ?? 9999)) > 0.25 ||
          Math.abs(scale - (beatScale[i] ?? -1)) > 0.002
        ) {
          beatY[i] = yOff;
          beatScale[i] = scale;
          el.style.transform = `translate3d(0, ${yOff.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId) {
          measureTrack();
          lastNow = performance.now();
          rafId = requestAnimationFrame(render);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "140px 0px" },
    );
    io.observe(track);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      io.disconnect();
      resizeObs?.disconnect();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(shellBuf);
      gl.deleteProgram(prog);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || webglFailed) {
    return (
      <section
        className="vortex-diag-reduced is-dark-band"
        id="problema"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <h2 className="vortex-reduced-title" data-thread-reveal="true">
            Quais destas perguntas nunca te fizeste?
          </h2>
          <div className="vortex-reduced-list">
            {VORTEX_BEATS.filter((b) => b.kind === "question" || b.kind === "answer").map((b, i) => (
              <div key={i} className={`vortex-reduced-item is-${b.kind}`} data-thread-reveal="true">
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="vortex-diag-track is-cinema-vortex is-dark-band"
      id="problema"
      data-scroll-band="true"
      data-theme="dark"
      aria-label="Diagnóstico interactivo"
    >
      <div className="vortex-diag-sticky">
        <canvas ref={canvasRef} className="vortex-diag-canvas" aria-hidden="true" />

        <div className="vortex-beats-stage">
          {VORTEX_BEATS.map((beat, idx) => (
            <div
              key={idx}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              className={`vortex-beat-item is-${beat.kind}`}
              style={{
                opacity: 0,
                visibility: "hidden",
                willChange: "transform, opacity",
              }}
            >
              <p className="vortex-beat-text">{beat.text}</p>
            </div>
          ))}
        </div>

        <div className="vortex-hud-bar" aria-hidden="true">
          <div className="vortex-hud-track">
            <div
              ref={hudFillRef}
              className="vortex-hud-fill"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
