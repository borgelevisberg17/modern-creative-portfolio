import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/lib/site-data";
import { useMotionPreference } from "@/components/site/MotionPreference";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";
import { isChristmasSeason } from "@/lib/holiday-theme";

interface WireframeTunnelShowcaseProps {
  projects: Project[];
}

// Curated architectural gallery placement: ONLY right wall, left wall, and ceiling (zero floor cards)
type Surface = "right" | "left" | "ceiling";
const SURFACE_PATTERN: Surface[] = [
  "right",
  "left",
  "ceiling",
  "right",
  "left",
  "ceiling",
  "right",
  "left",
  "ceiling",
];

// --- Minimal Zero-Dependency 4x4 Column-Major Matrix Math ---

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
    const b0 = b[col * 4];
    const b1 = b[col * 4 + 1];
    const b2 = b[col * 4 + 2];
    const b3 = b[col * 4 + 3];
    out[col * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

function mat4Invert(m: Float32Array): Float32Array | null {
  const inv = new Float32Array(16);
  inv[0] =
    m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] +
    m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10];
  inv[4] =
    -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] -
    m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10];
  inv[8] =
    m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] +
    m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9];
  inv[12] =
    -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] -
    m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9];
  inv[1] =
    -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] -
    m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10];
  inv[5] =
    m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] +
    m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10];
  inv[9] =
    -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] -
    m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9];
  inv[13] =
    m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] +
    m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9];
  inv[2] =
    m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] +
    m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6];
  inv[6] =
    -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] -
    m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6];
  inv[10] =
    m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] +
    m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5];
  inv[14] =
    -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] -
    m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5];
  inv[3] =
    -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] -
    m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6];
  inv[7] =
    m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] +
    m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6];
  inv[11] =
    -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] -
    m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5];
  inv[15] =
    m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] +
    m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5];

  const det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12];
  if (Math.abs(det) < 1e-8) return null;
  const invDet = 1.0 / det;
  for (let i = 0; i < 16; i++) inv[i] *= invDet;
  return inv;
}

function mat4CardModel(
  tx: number,
  ty: number,
  tz: number,
  rx: number,
  ry: number,
  sx: number,
  sy: number,
): Float32Array {
  const cx = Math.cos(rx);
  const snx = Math.sin(rx);
  const cy = Math.cos(ry);
  const sny = Math.sin(ry);
  const m = new Float32Array(16);
  m[0] = cy * sx;
  m[2] = -sny * sx;
  m[4] = sny * snx * sy;
  m[5] = cx * sy;
  m[6] = cy * snx * sy;
  m[8] = sny * cx;
  m[9] = -snx;
  m[10] = cy * cx;
  m[12] = tx;
  m[13] = ty;
  m[14] = tz;
  m[15] = 1;
  return m;
}

function unprojectPoint(invVP: Float32Array, ndcX: number, ndcY: number, ndcZ: number): [number, number, number] {
  const x = invVP[0] * ndcX + invVP[4] * ndcY + invVP[8] * ndcZ + invVP[12];
  const y = invVP[1] * ndcX + invVP[5] * ndcY + invVP[9] * ndcZ + invVP[13];
  const z = invVP[2] * ndcX + invVP[6] * ndcY + invVP[10] * ndcZ + invVP[14];
  const w = invVP[3] * ndcX + invVP[7] * ndcY + invVP[11] * ndcZ + invVP[15] || 1;
  return [x / w, y / w, z / w];
}

function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return [0.78, 0.84, 1.0];
  const n = parseInt(clean, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function easeInOutQuart(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

// Gentle, realistic architectural corridor sweep
function tunnelBend(z: number, travelZ: number): [number, number] {
  const d = Math.max(0, -z);
  const ramp = Math.min(1, (d * d) / 620);
  const bx = (Math.sin(travelZ * 0.048 + d * 0.030) - Math.sin(travelZ * 0.048)) * 1.95 * ramp;
  const by = (Math.cos(travelZ * 0.038 + d * 0.025) - Math.cos(travelZ * 0.038)) * 0.48 * ramp;
  return [bx, by];
}

const GLSL_PREC = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const GLSL_BEND = `
  vec2 calcBend(float z, float tr) {
    float d = max(0.0, -z);
    float ramp = min(1.0, (d * d) / 620.0);
    float bx = (sin(tr * 0.048 + d * 0.030) - sin(tr * 0.048)) * 1.95 * ramp;
    float by = (cos(tr * 0.038 + d * 0.025) - cos(tr * 0.038)) * 0.48 * ramp;
    return vec2(bx, by);
  }
`;

// --- PASS 0: Photorealistic Cachiluvia Sobre-Blue 3D Architectural Gallery Corridor (Zero Grids) ---
const SHELL_VERT = `${GLSL_PREC}
  attribute vec3 aPos;
  attribute float aSurf;
  uniform mat4 uVP;
  uniform float uTravelZ;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vSurf;
  ${GLSL_BEND}

  void main() {
    vec2 bend = calcBend(aPos.z, uTravelZ);
    vec3 world = vec3(aPos.x + bend.x, aPos.y + bend.y, aPos.z);
    vWorldPos = world;
    vLocalPos = aPos;
    vSurf = aSurf;
    gl_Position = uVP * vec4(world, 1.0);
  }
`;

const SHELL_FRAG = `${GLSL_PREC}
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vSurf;
  uniform float uTunnelAlpha;
  uniform float uTravelZ;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uChristmas;
  uniform vec3 uGlowPos0;
  uniform vec3 uGlowCol0;
  uniform vec3 uGlowPos1;
  uniform vec3 uGlowCol1;
  uniform vec3 uGlowPos2;
  uniform vec3 uGlowCol2;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec3 galleryLight(vec3 wp, float surf, vec3 lpos, vec3 lcol, float strength) {
    float dist3 = length(wp - lpos);
    float wallWash = exp(-dist3 * 0.34) * 0.20 * strength;
    float floorSpec = 0.0;
    if (surf < 0.5) {
      float dx = (wp.x - lpos.x * 0.85) * 0.58;
      float dz = (wp.z - lpos.z) * 0.22;
      floorSpec = exp(-(dx * dx + dz * dz) * 1.1) * 0.28 * strength;
    }
    return lcol * (wallWash + floorSpec);
  }

  void main() {
    float dist = max(0.0, -vWorldPos.z);
    float fog = exp(-dist * 0.036);

    // Exact Cachiluvia Sobre Studio Cyclorama Blue palette (sampled from /sobre-sala-azul-3d.jpg)
    vec3 colFloor   = vec3(0.165, 0.355, 0.645); // Satin cyclorama blue floor (#2a5aa4)
    vec3 colCeiling = vec3(0.068, 0.185, 0.395); // Deep studio ceiling blue (#112f65)
    vec3 colWall    = vec3(0.018, 0.215, 0.505); // Royal Cachiluvia cobalt wall (#053781)
    vec3 colFog     = vec3(0.012, 0.058, 0.168); // Atmospheric midnight cobalt vanishing depth (#030f2b)

    vec3 baseCol = colWall;
    float nx = clamp(vLocalPos.x / max(0.1, uHalfW), -1.0, 1.0);
    float ny = clamp(vLocalPos.y / max(0.1, uHalfH), -1.0, 1.0);

    // Physical architectural cove / corner ambient occlusion (reads 3D room shape cleanly with zero grids)
    float coveAO = 1.0;

    if (vSurf < 0.5) {
      // Floor: brighter center softbox reflection, softly shaded cyclorama coves meeting walls
      baseCol = colFloor;
      float centerSheen = exp(-nx * nx * 1.8) * 0.18;
      baseCol += vec3(0.14, 0.26, 0.44) * centerSheen;
      float edgeAO = 1.0 - smoothstep(0.76, 1.0, abs(nx)) * 0.16;
      coveAO = edgeAO;
    } else if (vSurf < 1.5) {
      // Ceiling: recessed studio overhead softbox pools moving smoothly with corridor depth
      baseCol = colCeiling;
      float edgeAO = 1.0 - smoothstep(0.74, 1.0, abs(nx)) * 0.18;
      coveAO = edgeAO;
    } else if (vSurf < 3.5) {
      // Left & Right Walls: realistic vertical studio light gradient + soft top/bottom cove AO
      baseCol = colWall;
      float vertGrad = smoothstep(-1.0, 0.65, ny);
      baseCol = mix(colWall * 0.78, colWall * 1.18 + vec3(0.03, 0.06, 0.10), vertGrad);
      float topBottomAO = (1.0 - smoothstep(0.76, 1.0, abs(ny)) * 0.15);
      coveAO = topBottomAO;
    } else {
      // End Back Wall closing the gallery corridor
      baseCol = mix(colWall * 0.88, colWall * 1.16 + vec3(0.03, 0.06, 0.12), smoothstep(-1.0, 0.65, ny));
      float cornerAO = 1.0 - smoothstep(0.78, 1.0, max(abs(nx), abs(ny))) * 0.16;
      coveAO = cornerAO;
    }

    // Rhythmic overhead architectural studio softbox pools down the corridor (scrolling live in world Z)
    float worldZ = vLocalPos.z - uTravelZ;
    float bayWave = pow(0.5 + 0.5 * cos(worldZ * 0.635), 3.0);
    float softbox = 0.0;
    if (vSurf < 0.5) {
      softbox = bayWave * exp(-nx * nx * 2.2) * 0.11;
    } else if (vSurf < 1.5) {
      softbox = bayWave * exp(-nx * nx * 3.0) * 0.14;
    } else {
      softbox = bayWave * smoothstep(-0.3, 0.85, ny) * 0.085;
    }

    // Ultra-subtle painted studio cyclorama plaster micro-texture
    float grainCoordX = (vSurf < 1.5) ? vLocalPos.x : vLocalPos.y;
    float grain = (hash12(floor(vec2(grainCoordX * 26.0, worldZ * 18.0))) - 0.5) * 0.016;

    vec3 surface = (baseCol + vec3(0.42, 0.66, 0.96) * softbox + vec3(grain)) * coveAO;

    // Seasonal Christmas snow drifts & sparkling frost across the gallery corridor floor (Dec 1–30)
    if (uChristmas > 0.5 && vSurf < 0.5) {
      float zDrift = sin(worldZ * 0.42 + nx * 1.9) * 0.5 + 0.5;
      float fineDrift = hash12(floor(vec2(vLocalPos.x * 16.0, worldZ * 12.0)));
      // Deep soft snow banks along left & right floor edges + scattered frosted center patches
      float sideBank = smoothstep(0.32, 0.94, abs(nx) + zDrift * 0.16);
      float midPatch = smoothstep(0.62, 0.92, zDrift * 0.68 + fineDrift * 0.32) * (1.0 - smoothstep(0.0, 0.42, abs(nx))) * 0.55;
      float snowAmt = clamp(sideBank * 0.88 + midPatch, 0.0, 0.92);
      // Subtle icy sparkle glints on snow
      float sparkle = smoothstep(0.965, 0.999, hash12(floor(vec2(vLocalPos.x * 46.0, worldZ * 38.0)))) * snowAmt;
      vec3 snowCol = vec3(0.84, 0.91, 0.99) + vec3(0.18, 0.22, 0.26) * sparkle;
      surface = mix(surface, snowCol, snowAmt * 0.82);
    }

    // Live bounce light & satin floor reflections from the nearest 3 artworks
    vec3 bounce = vec3(0.0);
    bounce += galleryLight(vWorldPos, vSurf, uGlowPos0, uGlowCol0, 1.0);
    bounce += galleryLight(vWorldPos, vSurf, uGlowPos1, uGlowCol1, 0.78);
    bounce += galleryLight(vWorldPos, vSurf, uGlowPos2, uGlowCol2, 0.58);

    vec3 finalCol = mix(colFog, surface + bounce, fog);
    // Gentle dim when a project detail sheet is expanded
    finalCol = mix(colFog * 0.75, finalCol, uTunnelAlpha);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

// --- PASS B: Flush Wall-Mount Contact Shadow + Subtle Gallery Backlight ---
const GLOW_VERT = `${GLSL_PREC}
  attribute vec3 aPos;
  attribute vec2 aUv;
  uniform mat4 uModel;
  uniform mat4 uVP;
  uniform float uTravelZ;
  varying vec2 vUv;
  ${GLSL_BEND}

  void main() {
    vec4 world = uModel * vec4(aPos, 1.0);
    world.xy += calcBend(world.z, uTravelZ);
    vUv = aUv;
    gl_Position = uVP * world;
  }
`;

const GLOW_FRAG = `${GLSL_PREC}
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uAlpha;
  uniform float uShadowMode;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    if (uShadowMode > 0.5) {
      // Crisp, realistic architectural contact shadow grounding the frame flush into the blue wall
      vec2 edge = max(abs(p) - vec2(0.84, 0.84), 0.0);
      float mask = 1.0 - smoothstep(0.0, 0.16, length(edge));
      gl_FragColor = vec4(0.006, 0.025, 0.085, mask * uAlpha);
    } else {
      float d = length(p);
      float falloff = exp(-d * d * 2.6) * smoothstep(1.0, 0.14, d);
      gl_FragColor = vec4(uColor, falloff * uAlpha);
    }
  }
`;

const LOGO_FRAG = `${GLSL_PREC}
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uAlpha;
  uniform float uFog;

  void main() {
    vec4 tex = texture2D(uTex, vUv);
    if (tex.a < 0.02) discard;
    // Boost luminous CS mark brightness with subtle neon cyan-cobalt tint
    vec3 glowTint = mix(tex.rgb, vec3(0.42, 0.78, 1.0), 0.28) * 1.28;
    vec3 col = mix(vec3(0.012, 0.058, 0.168), glowTint, uFog);
    gl_FragColor = vec4(col, tex.a * uAlpha);
  }
`;

// Dedicated crisp photorealistic shader for Christmas trees (zero cyan wash / zero blowout)
const TREE_FRAG = `${GLSL_PREC}
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uAlpha;
  uniform float uFog;

  void main() {
    vec4 tex = texture2D(uTex, vUv);
    if (tex.a < 0.08) discard;
    vec3 fogCol = vec3(0.012, 0.058, 0.168);
    float fogMix = smoothstep(0.0, 0.82, uFog);
    vec3 col = mix(fogCol, tex.rgb, fogMix);
    gl_FragColor = vec4(col, tex.a * uAlpha);
  }
`;

// --- PASS C: Flush-Mounted Realistic Exhibition Frames (Wall-Aligned + Studio Spotlight + Glass Fresnel) ---
const CARD_VERT = `${GLSL_PREC}
  attribute vec3 aPos;
  attribute vec2 aUv;
  uniform mat4 uModel;
  uniform mat4 uVP;
  uniform float uTravelZ;
  uniform float uExpand;
  uniform float uPeel;
  uniform float uPeelAxis;
  uniform float uPeelDir;
  uniform float uVelocity;
  uniform float uHover;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  ${GLSL_BEND}

  void main() {
    vec3 p = aPos;

    // Smooth cylindrical sheet peel / unfurl arc during open & close
    if (uPeel > 0.001) {
      float coord = mix(aPos.x, aPos.y, uPeelAxis);
      float ortho = mix(aPos.y, aPos.x, uPeelAxis);
      float arch = (0.25 - coord * coord) * 2.05 * uPeel;
      float wave = sin(coord * 3.14159) * 0.26 * uPeel * uPeelDir;
      float twist = coord * ortho * 0.28 * uPeel * uPeelDir;
      p.z += arch + wave + twist;
    }

    // Subtle hover forward relief while staying flush-aligned to the wall
    float r2 = aPos.x * aPos.x + aPos.y * aPos.y;
    p.z += uHover * (0.25 - r2) * 0.08 * (1.0 - uExpand);
    p.z += uVelocity * (0.25 - r2) * 0.10 * (1.0 - uExpand);

    vec4 world = uModel * vec4(p, 1.0);
    // Curve every vertex along the exact corridor spline so mounted frames hug the 3D wall seamlessly
    world.xy += calcBend(world.z, uTravelZ) * (1.0 - uExpand);

    vec3 nWorld = normalize((uModel * vec4(0.0, 0.0, 1.0, 0.0)).xyz);

    vUv = aUv;
    vWorldPos = world.xyz;
    vWorldNorm = nWorld;
    gl_Position = uVP * world;
  }
`;

const CARD_FRAG = `${GLSL_PREC}
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  uniform sampler2D uTex;
  uniform vec3 uCamPos;
  uniform float uTexAspect;
  uniform float uQuadAspect;
  uniform float uAlpha;
  uniform float uHover;
  uniform float uExpand;
  uniform float uFogFactor;
  uniform float uFocusBoost;
  uniform vec3 uAccent;

  void main() {
    // Crisp dark architectural gallery frame bezel
    float borderX = 0.014 / max(0.8, uQuadAspect);
    float borderY = 0.014;
    vec2 innerUv = (vUv - vec2(borderX, borderY)) / vec2(1.0 - 2.0 * borderX, 1.0 - 2.0 * borderY);
    bool isBezel = innerUv.x < 0.0 || innerUv.x > 1.0 || innerUv.y < 0.0 || innerUv.y > 1.0;

    vec2 uv = clamp(innerUv, 0.0, 1.0);
    float ratio = uQuadAspect / max(0.01, uTexAspect);
    if (ratio > 1.0) {
      uv.y = (uv.y - 0.5) / ratio + 0.5;
    } else {
      uv.x = (uv.x - 0.5) * ratio + 0.5;
    }

    float zoom = 1.0 + uHover * 0.032 * (1.0 - uExpand);
    uv = (uv - 0.5) / zoom + 0.5;

    vec4 tex = texture2D(uTex, clamp(uv, 0.002, 0.998));
    vec3 color = tex.rgb;

    // Overhead studio gallery spotlight illumination
    vec2 spotVec = (vUv - vec2(0.5, 0.34)) * vec2(1.4, 1.65);
    float spot = 1.0 - dot(spotVec, spotVec) * mix(0.18, 0.06, uExpand);
    color *= clamp(spot, 0.74, 1.06);

    // Subtle anti-reflective museum glass Fresnel reflection catching the blue studio light
    vec3 viewDir = normalize(uCamPos - vWorldPos);
    float ndotv = abs(dot(normalize(vWorldNorm), viewDir));
    float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 2.8);
    float sheenDiag = smoothstep(0.15, 0.85, 1.0 - vUv.y * 0.65 - vUv.x * 0.35);
    color += vec3(0.58, 0.78, 1.0) * fresnel * (0.065 + sheenDiag * 0.05) * (1.0 - uExpand);

    if (isBezel) {
      // Deep architectural anodized navy-slate frame molding
      color = vec3(0.03, 0.055, 0.12) + uAccent * (0.05 + uHover * 0.16);
    }

    // Smooth blue atmospheric depth perspective into the corridor
    float luma = dot(color, vec3(0.299, 0.587, 0.114));
    float sat = mix(0.84 + uFocusBoost * 0.16, 1.0, uExpand);
    color = mix(vec3(luma), color, sat);

    float fogMix = mix(uFogFactor * (0.78 + uFocusBoost * 0.22), 1.0, uExpand);
    color = mix(vec3(0.012, 0.058, 0.168), color, fogMix);

    color += vec3(0.03) * uHover * (1.0 - uExpand);

    // Ultra-fine luminous catchlight along outer edge
    float bx = min(vUv.x, 1.0 - vUv.x);
    float by = min(vUv.y, 1.0 - vUv.y);
    float rim = 1.0 - smoothstep(0.0018, 0.0045, min(bx * uQuadAspect, by));
    vec3 rimCol = mix(vec3(0.88, 0.94, 1.0), uAccent, 0.32);
    float rimAlpha = mix(0.22 + uHover * 0.45, 0.24, uExpand);
    color = mix(color, rimCol, rim * rimAlpha);

    gl_FragColor = vec4(color, uAlpha);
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

function buildSubdividedQuad(segX: number, segY: number): {
  positions: Float32Array;
  uvs: Float32Array;
  indices: Uint16Array;
} {
  const vertCount = (segX + 1) * (segY + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  let pIdx = 0;
  let uIdx = 0;
  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY;
    const y = 0.5 - v;
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX;
      const x = u - 0.5;
      positions[pIdx++] = x;
      positions[pIdx++] = y;
      positions[pIdx++] = 0;
      uvs[uIdx++] = u;
      uvs[uIdx++] = v;
    }
  }
  const indices = new Uint16Array(segX * segY * 6);
  let iIdx = 0;
  const row = segX + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices[iIdx++] = a;
      indices[iIdx++] = c;
      indices[iIdx++] = b;
      indices[iIdx++] = b;
      indices[iIdx++] = c;
      indices[iIdx++] = d;
    }
  }
  return { positions, uvs, indices };
}

function buildGalleryShellGeometry(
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

interface CardSlotState {
  tx: number;
  ty: number;
  tz: number;
  rx: number;
  ry: number;
  w: number;
  h: number;
  alpha: number;
  fog: number;
  focusBoost: number;
  surface: Surface;
  peelAxis: number;
  peelDir: number;
}

export function WireframeTunnelShowcase({ projects }: WireframeTunnelShowcaseProps) {
  const runwayRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorPillRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useMotionPreference();

  const [focusedIndex, setFocusedIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  const focusedIndexRef = useRef(0);
  const expandedIndexRef = useRef<number | null>(null);
  const lastExpandedIndexRef = useRef<number | null>(null);
  const openProgressRef = useRef(0);
  const openTargetRef = useRef(0);
  const hoverStateRef = useRef<Float32Array>(new Float32Array(32));
  const hoveredIdxRef = useRef<number | null>(null);

  const frozenSlotRef = useRef<CardSlotState | null>(null);
  const queuedOpenIndexRef = useRef<number | null>(null);
  const cardSlotsRef = useRef<CardSlotState[]>([]);
  const cardModelsRef = useRef<Float32Array[]>([]);
  const lastInvVPRef = useRef<Float32Array | null>(null);

  const scrollTargetZRef = useRef(0);
  const smoothZRef = useRef(0);
  const velocityRef = useRef(0);
  const pointerRef = useRef({ nx: 0, ny: 0, smoothX: 0, smoothY: 0, px: 0, py: 0, spx: 0, spy: 0 });
  const isVisibleRef = useRef(true);

  const expandedProject = useMemo(
    () => (expandedIndex !== null ? (projects[expandedIndex] ?? null) : null),
    [projects, expandedIndex],
  );
  const activeProject = projects[focusedIndex] ?? projects[0] ?? null;
  const hoveredProject = hoveredIndex !== null ? (projects[hoveredIndex] ?? null) : null;

  const openProject = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= projects.length) return;
      focusedIndexRef.current = idx;
      setFocusedIndex(idx);
      const currentSlot = cardSlotsRef.current[idx];
      if (currentSlot) {
        const [bx, by] = tunnelBend(currentSlot.tz, smoothZRef.current);
        frozenSlotRef.current = {
          ...currentSlot,
          tx: currentSlot.tx + bx,
          ty: currentSlot.ty + by,
        };
      }
      expandedIndexRef.current = idx;
      lastExpandedIndexRef.current = idx;
      openTargetRef.current = 1;
      setExpandedIndex(idx);
    },
    [projects.length],
  );

  const closeProject = useCallback(() => {
    queuedOpenIndexRef.current = null;
    openTargetRef.current = 0;
    expandedIndexRef.current = null;
    setExpandedIndex(null);
  }, []);

  const jumpToIndex = useCallback(
    (nextIdx: number) => {
      const n = projects.length;
      if (n === 0) return;
      const clamped = ((nextIdx % n) + n) % n;

      if (expandedIndexRef.current !== null) {
        if (clamped === expandedIndexRef.current) return;
        if (prefersReducedMotion) {
          openProject(clamped);
          return;
        }
        // Choreographed exit-then-enter at the exact same speed:
        // 1. Outgoing project peels back to its wall slot (openTarget -> 0)
        // 2. Simultaneously queue incoming project and glide corridor Z toward it
        queuedOpenIndexRef.current = clamped;
        openTargetRef.current = 0;
        expandedIndexRef.current = null;
        setExpandedIndex(null);
        focusedIndexRef.current = clamped;
        setFocusedIndex(clamped);

        const runway = runwayRef.current;
        if (runway && n > 1) {
          const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
          const maxTravelPx = Math.max(1, runway.offsetHeight - window.innerHeight);
          const frac = clamped / (n - 1);
          window.scrollTo({
            top: runwayTop + frac * maxTravelPx,
            behavior: "smooth",
          });
        }
        return;
      }

      focusedIndexRef.current = clamped;
      setFocusedIndex(clamped);
      const runway = runwayRef.current;
      if (!runway) return;
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const maxTravelPx = Math.max(1, runway.offsetHeight - window.innerHeight);
      const frac = n > 1 ? clamped / (n - 1) : 0;
      window.scrollTo({
        top: runwayTop + frac * maxTravelPx,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [projects.length, openProject, prefersReducedMotion],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Escape" && expandedIndexRef.current !== null) {
        e.preventDefault();
        closeProject();
        return;
      }
      if (!isVisibleRef.current) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        jumpToIndex(focusedIndexRef.current + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        jumpToIndex(focusedIndexRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeProject, jumpToIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const runway = runwayRef.current;
    const canvas = canvasRef.current;
    if (!runway || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      depth: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const shellProg = createProgram(gl, SHELL_VERT, SHELL_FRAG);
    const glowProg = createProgram(gl, GLOW_VERT, GLOW_FRAG);
    const cardProg = createProgram(gl, CARD_VERT, CARD_FRAG);
    const logoProg = createProgram(gl, GLOW_VERT, LOGO_FRAG);
    const treeProg = createProgram(gl, GLOW_VERT, TREE_FRAG);
    if (!shellProg || !glowProg || !cardProg || !logoProg || !treeProg) {
      setWebglReady(false);
      return;
    }

    const shellLoc = {
      aPos: gl.getAttribLocation(shellProg, "aPos"),
      aSurf: gl.getAttribLocation(shellProg, "aSurf"),
      uVP: gl.getUniformLocation(shellProg, "uVP"),
      uTravelZ: gl.getUniformLocation(shellProg, "uTravelZ"),
      uTunnelAlpha: gl.getUniformLocation(shellProg, "uTunnelAlpha"),
      uHalfW: gl.getUniformLocation(shellProg, "uHalfW"),
      uHalfH: gl.getUniformLocation(shellProg, "uHalfH"),
      uChristmas: gl.getUniformLocation(shellProg, "uChristmas"),
      uGlowPos0: gl.getUniformLocation(shellProg, "uGlowPos0"),
      uGlowCol0: gl.getUniformLocation(shellProg, "uGlowCol0"),
      uGlowPos1: gl.getUniformLocation(shellProg, "uGlowPos1"),
      uGlowCol1: gl.getUniformLocation(shellProg, "uGlowCol1"),
      uGlowPos2: gl.getUniformLocation(shellProg, "uGlowPos2"),
      uGlowCol2: gl.getUniformLocation(shellProg, "uGlowCol2"),
    };

    const glowLoc = {
      aPos: gl.getAttribLocation(glowProg, "aPos"),
      aUv: gl.getAttribLocation(glowProg, "aUv"),
      uModel: gl.getUniformLocation(glowProg, "uModel"),
      uVP: gl.getUniformLocation(glowProg, "uVP"),
      uTravelZ: gl.getUniformLocation(glowProg, "uTravelZ"),
      uColor: gl.getUniformLocation(glowProg, "uColor"),
      uAlpha: gl.getUniformLocation(glowProg, "uAlpha"),
      uShadowMode: gl.getUniformLocation(glowProg, "uShadowMode"),
    };

    const logoLoc = {
      aPos: gl.getAttribLocation(logoProg, "aPos"),
      aUv: gl.getAttribLocation(logoProg, "aUv"),
      uModel: gl.getUniformLocation(logoProg, "uModel"),
      uVP: gl.getUniformLocation(logoProg, "uVP"),
      uTravelZ: gl.getUniformLocation(logoProg, "uTravelZ"),
      uTex: gl.getUniformLocation(logoProg, "uTex"),
      uAlpha: gl.getUniformLocation(logoProg, "uAlpha"),
      uFog: gl.getUniformLocation(logoProg, "uFog"),
    };

    const treeLoc = {
      aPos: gl.getAttribLocation(treeProg, "aPos"),
      aUv: gl.getAttribLocation(treeProg, "aUv"),
      uModel: gl.getUniformLocation(treeProg, "uModel"),
      uVP: gl.getUniformLocation(treeProg, "uVP"),
      uTravelZ: gl.getUniformLocation(treeProg, "uTravelZ"),
      uTex: gl.getUniformLocation(treeProg, "uTex"),
      uAlpha: gl.getUniformLocation(treeProg, "uAlpha"),
      uFog: gl.getUniformLocation(treeProg, "uFog"),
    };

    const cardLoc = {
      aPos: gl.getAttribLocation(cardProg, "aPos"),
      aUv: gl.getAttribLocation(cardProg, "aUv"),
      uModel: gl.getUniformLocation(cardProg, "uModel"),
      uVP: gl.getUniformLocation(cardProg, "uVP"),
      uCamPos: gl.getUniformLocation(cardProg, "uCamPos"),
      uTravelZ: gl.getUniformLocation(cardProg, "uTravelZ"),
      uExpand: gl.getUniformLocation(cardProg, "uExpand"),
      uPeel: gl.getUniformLocation(cardProg, "uPeel"),
      uPeelAxis: gl.getUniformLocation(cardProg, "uPeelAxis"),
      uPeelDir: gl.getUniformLocation(cardProg, "uPeelDir"),
      uVelocity: gl.getUniformLocation(cardProg, "uVelocity"),
      uTex: gl.getUniformLocation(cardProg, "uTex"),
      uTexAspect: gl.getUniformLocation(cardProg, "uTexAspect"),
      uQuadAspect: gl.getUniformLocation(cardProg, "uQuadAspect"),
      uAlpha: gl.getUniformLocation(cardProg, "uAlpha"),
      uHover: gl.getUniformLocation(cardProg, "uHover"),
      uFogFactor: gl.getUniformLocation(cardProg, "uFogFactor"),
      uFocusBoost: gl.getUniformLocation(cardProg, "uFocusBoost"),
      uAccent: gl.getUniformLocation(cardProg, "uAccent"),
    };

    const quad = buildSubdividedQuad(26, 18);
    const quadPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, quad.positions, gl.STATIC_DRAW);

    const quadUvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadUvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, quad.uvs, gl.STATIC_DRAW);

    const quadIdxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, quadIdxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, quad.indices, gl.STATIC_DRAW);

    const shellBuf = gl.createBuffer();
    let shellCount = 0;

    // Back-wall plane buffer for closing the end of the corridor
    const endWallBuf = gl.createBuffer();

    // Immersive live 3D Cachiluvia blue gallery corridor proportions
    const Z_NEAR = 2.0;
    const Z_FAR = -66.0;
    let halfW = 3.55;
    let halfH = 2.55;

    const rebuildCorridor = (aspect: number) => {
      const mobile = aspect < 0.88;
      halfW = mobile ? 2.55 : 3.55;
      halfH = mobile ? 3.05 : 2.55;
      const shellVerts = buildGalleryShellGeometry(halfW, halfH, Z_NEAR, Z_FAR);
      shellCount = shellVerts.length / 4;
      gl.bindBuffer(gl.ARRAY_BUFFER, shellBuf);
      gl.bufferData(gl.ARRAY_BUFFER, shellVerts, gl.STATIC_DRAW);
    };

    const christmasActive = isChristmasSeason();

    // Photorealistic transparent Christmas tree with snow, warm lights, star & wrapped gifts (Dec 1–30)
    const treeTex = gl.createTexture()!;
    let treeReady = false;
    let treeAspect = 0.621;
    if (christmasActive) {
      gl.bindTexture(gl.TEXTURE_2D, treeTex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0]),
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      const treeImg = new Image();
      treeImg.crossOrigin = "anonymous";
      treeImg.decoding = "async";
      treeImg.onload = () => {
        if (disposed) return;
        treeAspect = treeImg.naturalWidth / Math.max(1, treeImg.naturalHeight);
        gl.bindTexture(gl.TEXTURE_2D, treeTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, treeImg);
        // Enable mipmaps for crisp pine needles & fairy lights at every depth in the corridor
        const isPOT =
          (treeImg.naturalWidth & (treeImg.naturalWidth - 1)) === 0 &&
          (treeImg.naturalHeight & (treeImg.naturalHeight - 1)) === 0;
        if (isPOT) {
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        } else {
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        }
        treeReady = true;
      };
      treeImg.src = "/christmas-tree.png";
    }

    // Load Cachiluvia CS icon texture for the neon-lit back wall at the end of the corridor
    const logoTex = gl.createTexture()!;
    let logoLoaded = false;
    let logoAspect = 1;
    gl.bindTexture(gl.TEXTURE_2D, logoTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([255, 255, 255, 0]),
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.decoding = "async";
    logoImg.onload = () => {
      if (disposed) return;
      logoAspect = logoImg.naturalWidth / Math.max(1, logoImg.naturalHeight);
      gl.bindTexture(gl.TEXTURE_2D, logoTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, logoImg);
      logoLoaded = true;
    };
    logoImg.src = "/cachiluvia-cs-icon.png";

    const textures: Array<{ tex: WebGLTexture; aspect: number; accent: [number, number, number] }> =
      projects.map((p) => {
        const tex = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        const [r, g, b] = hexToRgbNorm(p.brand.bg || "#0c1018");
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          1,
          1,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          new Uint8Array([Math.round(r * 255), Math.round(g * 255), Math.round(b * 255), 255]),
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        const entry = {
          tex,
          aspect: 1.5,
          accent: hexToRgbNorm(p.brand.accent || "#ffffff"),
        };
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.decoding = "async";
        img.onload = () => {
          if (disposed) return;
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          entry.aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        };
        img.src = p.img ?? "/og-cover.jpg";
        return entry;
      });

    let disposed = false;
    let vw = canvas.clientWidth || window.innerWidth;
    let vh = canvas.clientHeight || window.innerHeight;
    let lastAspectBucket = -1;

    const resize = () => {
      vw = canvas.clientWidth || window.innerWidth;
      vh = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.5 : 2);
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
    };
    resize();

    const pickCard = (clientX: number, clientY: number): number | null => {
      if (openProgressRef.current > 0.12) return null;
      const invVP = lastInvVPRef.current;
      if (!invVP) return null;
      const rect = canvas.getBoundingClientRect();
      const ndcX = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ndcY = 1 - ((clientY - rect.top) / Math.max(1, rect.height)) * 2;

      const p0 = unprojectPoint(invVP, ndcX, ndcY, -1);
      const p1 = unprojectPoint(invVP, ndcX, ndcY, 1);
      let dx = p1[0] - p0[0];
      let dy = p1[1] - p0[1];
      let dz = p1[2] - p0[2];
      const len = Math.hypot(dx, dy, dz) || 1;
      dx /= len;
      dy /= len;
      dz /= len;

      let bestIdx: number | null = null;
      let bestDist = Infinity;

      for (let i = 0; i < projects.length; i++) {
        const slot = cardSlotsRef.current[i];
        const model = cardModelsRef.current[i];
        if (!slot || !model || slot.alpha < 0.16) continue;
        const invM = mat4Invert(model);
        if (!invM) continue;

        const roX = invM[0] * p0[0] + invM[4] * p0[1] + invM[8] * p0[2] + invM[12];
        const roY = invM[1] * p0[0] + invM[5] * p0[1] + invM[9] * p0[2] + invM[13];
        const roZ = invM[2] * p0[0] + invM[6] * p0[1] + invM[10] * p0[2] + invM[14];
        const rdX = invM[0] * dx + invM[4] * dy + invM[8] * dz;
        const rdY = invM[1] * dx + invM[5] * dy + invM[9] * dz;
        const rdZ = invM[2] * dx + invM[6] * dy + invM[10] * dz;

        if (Math.abs(rdZ) < 1e-5) continue;
        const t = -roZ / rdZ;
        if (t <= 0) continue;

        const hx = roX + rdX * t;
        const hy = roY + rdY * t;
        if (Math.abs(hx) <= 0.52 && Math.abs(hy) <= 0.52 && t < bestDist) {
          bestDist = t;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerRef.current.ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      pointerRef.current.px = e.clientX - rect.left + 16;
      pointerRef.current.py = e.clientY - rect.top + 16;

      const hit = pickCard(e.clientX, e.clientY);
      if (hit !== hoveredIdxRef.current) {
        hoveredIdxRef.current = hit;
        setHoveredIndex(hit);
      }
    };

    const onPointerLeave = () => {
      if (hoveredIdxRef.current !== null) {
        hoveredIdxRef.current = null;
        setHoveredIndex(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (expandedIndexRef.current !== null) return;
      const hit = pickCard(e.clientX, e.clientY);
      if (hit !== null) openProject(hit);
    };

    // Generous museum exhibition spacing: 9.9 units apart
    const Z_SPACING = 9.9;
    const FOCAL_Z = -8.6;

    const syncScrollTarget = () => {
      if (expandedIndexRef.current !== null) return;
      const rect = runway.getBoundingClientRect();
      const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(maxScroll, -rect.top));
      const progress = scrolled / maxScroll;
      const totalSpan = Math.max(1, projects.length - 1) * Z_SPACING + 3.2;
      scrollTargetZRef.current = progress * totalSpan;
    };
    syncScrollTarget();
    smoothZRef.current = scrollTargetZRef.current;

    const onScroll = () => syncScrollTarget();

    let rafId = 0;
    let lastNow = performance.now();

    const render = (now: number) => {
      rafId = 0;
      if (disposed || !isVisibleRef.current) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      const prevZ = smoothZRef.current;
      const zLambda = prefersReducedMotion ? 24 : 5.4;
      smoothZRef.current += (scrollTargetZRef.current - smoothZRef.current) * (1 - Math.exp(-zLambda * dt));
      const instantVel = (smoothZRef.current - prevZ) / dt;
      velocityRef.current += (instantVel - velocityRef.current) * (1 - Math.exp(-10 * dt));

      const ptr = pointerRef.current;
      ptr.spx += (ptr.px - ptr.spx) * (1 - Math.exp(-16 * dt));
      ptr.spy += (ptr.py - ptr.spy) * (1 - Math.exp(-16 * dt));
      if (cursorPillRef.current) {
        cursorPillRef.current.style.transform = `translate3d(${ptr.spx.toFixed(1)}px, ${ptr.spy.toFixed(1)}px, 0)`;
      }

      // Identical calm choreographed speed for opening and returning to the wall
      const openSpeed = 0.78;
      if (prefersReducedMotion) {
        openProgressRef.current = openTargetRef.current;
      } else {
        const diff = openTargetRef.current - openProgressRef.current;
        if (Math.abs(diff) < 0.001) {
          openProgressRef.current = openTargetRef.current;
        } else {
          openProgressRef.current += Math.sign(diff) * Math.min(Math.abs(diff), dt * openSpeed);
        }
      }

      // Once the outgoing project finishes returning to its wall slot, launch the queued next project
      if (
        openTargetRef.current === 0 &&
        openProgressRef.current <= 0.002 &&
        queuedOpenIndexRef.current !== null
      ) {
        const nextQueued = queuedOpenIndexRef.current;
        queuedOpenIndexRef.current = null;
        openProject(nextQueued);
      }

      const openEase = easeInOutQuart(openProgressRef.current);
      const peelWave = Math.sin(openProgressRef.current * Math.PI);

      for (let i = 0; i < projects.length; i++) {
        const target = hoveredIdxRef.current === i && openEase < 0.05 ? 1 : 0;
        hoverStateRef.current[i] += (target - hoverStateRef.current[i]) * (1 - Math.exp(-11 * dt));
      }

      const aspect = vw / Math.max(1, vh);
      const isMobile = aspect < 0.88;
      const ampX = isMobile || prefersReducedMotion ? 0 : 0.28 * (1 - openEase);
      const ampY = isMobile || prefersReducedMotion ? 0 : 0.16 * (1 - openEase);
      ptr.smoothX += (ptr.nx * ampX - ptr.smoothX) * (1 - Math.exp(-4.8 * dt));
      ptr.smoothY += (-ptr.ny * ampY - ptr.smoothY) * (1 - Math.exp(-4.8 * dt));

      // Natural architectural 35mm gallery FOV
      const baseFov = isMobile ? 62 : 52;
      const openFov = isMobile ? 50 : 44;
      const fovDeg = baseFov + (openFov - baseFov) * openEase;
      const camPos: [number, number, number] = [ptr.smoothX, ptr.smoothY, 0];
      const proj = mat4Perspective((fovDeg * Math.PI) / 180, aspect, 0.1, 110);
      const view = mat4LookAt(
        camPos[0],
        camPos[1],
        camPos[2],
        ptr.smoothX * 0.22,
        ptr.smoothY * 0.22,
        -18,
      );
      const vp = mat4Multiply(proj, view);
      lastInvVPRef.current = mat4Invert(vp);

      const n = projects.length;
      const slots: CardSlotState[] = [];
      let bestFocus = focusedIndexRef.current;
      let bestFocusDist = Infinity;
      const glowCandidates: Array<{ dist: number; pos: [number, number, number]; col: [number, number, number] }> = [];

      // Flush-mounted architectural wall inset (tightly seated on the blue wall plane!)
      const inset = 0.035;

      for (let i = 0; i < n; i++) {
        const z = FOCAL_Z - i * Z_SPACING + smoothZRef.current;
        const surface = SURFACE_PATTERN[i % SURFACE_PATTERN.length] ?? "right";
        const texAspect = textures[i]?.aspect ?? 1.5;
        const natAspect = Math.max(1.18, Math.min(1.72, texAspect));

        const hoverLift = (hoverStateRef.current[i] ?? 0) * 0.12;
        let tx = 0;
        let ty = 0;
        let rx = 0;
        let ry = 0;
        let w = 3.6;
        let h = 2.4;
        let peelAxis = 0;
        let peelDir = 1;

        if (surface === "right") {
          tx = halfW - inset - hoverLift;
          ty = 0.12;
          ry = -Math.PI * 0.5; // Strictly flush with the right architectural wall plane
          h = isMobile ? 1.85 : halfH * 0.98;
          w = h * natAspect;
          peelAxis = 0;
          peelDir = 1;
        } else if (surface === "left") {
          tx = -halfW + inset + hoverLift;
          ty = 0.12;
          ry = Math.PI * 0.5; // Strictly flush with the left architectural wall plane
          h = isMobile ? 1.85 : halfH * 0.98;
          w = h * natAspect;
          peelAxis = 0;
          peelDir = -1;
        } else {
          // Ceiling ("top") exhibition — flush-mounted overhead
          tx = 0;
          ty = halfH - inset - hoverLift;
          rx = Math.PI * 0.5;
          w = isMobile ? 2.5 : halfW * 1.02;
          h = w / natAspect;
          peelAxis = 1;
          peelDir = -1;
        }

        let alpha = 1.0;
        if (z < -50) {
          alpha = Math.max(0, (z + 60) / 10);
        } else if (z > -2.4) {
          alpha = Math.max(0, (-0.3 - z) / 2.1);
        }
        const dist = Math.max(0, -z);
        const fog = Math.exp(-dist * 0.032);
        const focusDist = Math.abs(z - FOCAL_Z);
        const focusBoost = Math.exp(-focusDist * 0.14);

        slots.push({
          tx,
          ty,
          tz: z,
          rx,
          ry,
          w,
          h,
          alpha,
          fog,
          focusBoost,
          surface,
          peelAxis,
          peelDir,
        });

        if (focusDist < bestFocusDist) {
          bestFocusDist = focusDist;
          bestFocus = i;
        }

        if (alpha > 0.05 && z < 1.0 && z > -52) {
          const [bx, by] = tunnelBend(z, smoothZRef.current);
          glowCandidates.push({
            dist: focusDist,
            pos: [tx + bx, ty + by, z],
            col: textures[i]?.accent ?? [0.85, 0.9, 1.0],
          });
        }
      }

      cardSlotsRef.current = slots;

      if (bestFocus !== focusedIndexRef.current && expandedIndexRef.current === null && openEase < 0.08) {
        focusedIndexRef.current = bestFocus;
        setFocusedIndex(bestFocus);
      }

      glowCandidates.sort((a, b) => a.dist - b.dist);
      const g0 = glowCandidates[0] ?? { pos: [0, 0, -999], col: [1, 1, 1] };
      const g1 = glowCandidates[1] ?? { pos: [0, 0, -999], col: [1, 1, 1] };
      const g2 = glowCandidates[2] ?? { pos: [0, 0, -999], col: [1, 1, 1] };

      gl.clearColor(0.012, 0.058, 0.168, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const tunnelAlpha = 1.0 - openEase * 0.58;

      // PASS 0: Cachiluvia Sobre-Blue 3D Architectural Gallery Corridor (Zero Grids)
      gl.disable(gl.DEPTH_TEST);
      gl.useProgram(shellProg);
      gl.uniformMatrix4fv(shellLoc.uVP, false, vp);
      gl.uniform1f(shellLoc.uTravelZ, smoothZRef.current);
      gl.uniform1f(shellLoc.uTunnelAlpha, tunnelAlpha);
      gl.uniform1f(shellLoc.uHalfW, halfW);
      gl.uniform1f(shellLoc.uHalfH, halfH);
      gl.uniform1f(shellLoc.uChristmas, christmasActive ? 1.0 : 0.0);
      gl.uniform3fv(shellLoc.uGlowPos0, g0.pos);
      gl.uniform3fv(shellLoc.uGlowCol0, g0.col);
      gl.uniform3fv(shellLoc.uGlowPos1, g1.pos);
      gl.uniform3fv(shellLoc.uGlowCol1, g1.col);
      gl.uniform3fv(shellLoc.uGlowPos2, g2.pos);
      gl.uniform3fv(shellLoc.uGlowCol2, g2.col);

      gl.bindBuffer(gl.ARRAY_BUFFER, shellBuf);
      gl.enableVertexAttribArray(shellLoc.aPos);
      gl.vertexAttribPointer(shellLoc.aPos, 3, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(shellLoc.aSurf);
      gl.vertexAttribPointer(shellLoc.aSurf, 1, gl.FLOAT, false, 16, 12);
      gl.drawArrays(gl.TRIANGLES, 0, shellCount);

      // End-of-corridor back wall closing the room behind the last project
      const endWallZ = FOCAL_Z - Math.max(0, projects.length - 1) * Z_SPACING - 9.4 + smoothZRef.current;
      if (endWallZ > -64 && endWallZ < -0.4) {
        const ew = new Float32Array([
          -halfW, -halfH, endWallZ, 4.0,
          halfW, -halfH, endWallZ, 4.0,
          halfW, halfH, endWallZ, 4.0,
          -halfW, -halfH, endWallZ, 4.0,
          halfW, halfH, endWallZ, 4.0,
          -halfW, halfH, endWallZ, 4.0,
        ]);
        gl.bindBuffer(gl.ARRAY_BUFFER, endWallBuf);
        gl.bufferData(gl.ARRAY_BUFFER, ew, gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(shellLoc.aPos, 3, gl.FLOAT, false, 16, 0);
        gl.vertexAttribPointer(shellLoc.aSurf, 1, gl.FLOAT, false, 16, 12);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      // PASS B: Flush Contact Shadow + Subtle Wall Light Wash
      if (openEase < 0.85) {
        gl.useProgram(glowProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
        gl.enableVertexAttribArray(glowLoc.aPos);
        gl.vertexAttribPointer(glowLoc.aPos, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadUvBuf);
        gl.enableVertexAttribArray(glowLoc.aUv);
        gl.vertexAttribPointer(glowLoc.aUv, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, quadIdxBuf);

        gl.uniformMatrix4fv(glowLoc.uVP, false, vp);
        gl.uniform1f(glowLoc.uTravelZ, smoothZRef.current);

        // B1: Subtle warm/accent wall wash
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.uniform1f(glowLoc.uShadowMode, 0.0);
        for (let i = 0; i < n; i++) {
          const s = slots[i];
          const ti = textures[i];
          if (!s || !ti || s.alpha <= 0.05) continue;
          const haloAlpha = s.alpha * s.fog * (0.09 + s.focusBoost * 0.11) * (1 - openEase);
          if (haloAlpha <= 0.008) continue;
          const wx = s.surface === "right" ? halfW - 0.01 : s.surface === "left" ? -halfW + 0.01 : 0;
          const wy = s.surface === "ceiling" ? halfH - 0.01 : s.ty;
          const gModel = mat4CardModel(wx, wy, s.tz, s.rx, s.ry, s.w * 1.55, s.h * 1.55);
          gl.uniformMatrix4fv(glowLoc.uModel, false, gModel);
          gl.uniform3fv(glowLoc.uColor, ti.accent);
          gl.uniform1f(glowLoc.uAlpha, haloAlpha);
          gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);
        }

        // B2: Crisp contact shadow directly behind the flush-mounted frame
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform1f(glowLoc.uShadowMode, 1.0);
        for (let i = 0; i < n; i++) {
          const s = slots[i];
          if (!s || s.alpha <= 0.05) continue;
          const shadowAlpha = s.alpha * s.fog * 0.72 * (1 - openEase);
          if (shadowAlpha <= 0.01) continue;
          const wx = s.surface === "right" ? halfW - 0.015 : s.surface === "left" ? -halfW + 0.015 : 0;
          const wy = s.surface === "ceiling" ? halfH - 0.015 : s.ty - 0.03;
          const sModel = mat4CardModel(wx, wy, s.tz, s.rx, s.ry, s.w * 1.08, s.h * 1.08);
          gl.uniformMatrix4fv(glowLoc.uModel, false, sModel);
          gl.uniform3fv(glowLoc.uColor, [0, 0, 0]);
          gl.uniform1f(glowLoc.uAlpha, shadowAlpha);
          gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);
        }
      }

      // PASS C: Flush-Mounted Realistic Exhibition Frames
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(false);
      gl.useProgram(cardProg);

      gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
      gl.enableVertexAttribArray(cardLoc.aPos);
      gl.vertexAttribPointer(cardLoc.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadUvBuf);
      gl.enableVertexAttribArray(cardLoc.aUv);
      gl.vertexAttribPointer(cardLoc.aUv, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, quadIdxBuf);

      const heroZ = isMobile ? -5.8 : -5.6;
      const visH = 2 * Math.abs(heroZ) * Math.tan(((fovDeg * Math.PI) / 180) * 0.5);
      const visW = visH * aspect;
      const heroW = isMobile ? visW * 0.86 : Math.min(visW * 0.45, visH * 0.70 * 1.5);
      const heroH = heroW / 1.5;
      const heroX = isMobile ? 0 : -visW * 0.2;
      const heroY = isMobile ? visH * 0.21 : 0.0;

      const activeExpIdx =
        expandedIndexRef.current !== null ? expandedIndexRef.current : lastExpandedIndexRef.current;

      const drawOrder = Array.from({ length: n }, (_, i) => i).sort((a, b) => {
        if (a === activeExpIdx && openEase > 0.005) return 1;
        if (b === activeExpIdx && openEase > 0.005) return -1;
        return (slots[a]?.tz ?? -99) - (slots[b]?.tz ?? -99);
      });

      const clampedVel = Math.max(-1.0, Math.min(1.0, velocityRef.current * 0.032));
      const models: Float32Array[] = new Array(n);

      for (const i of drawOrder) {
        const slot = slots[i];
        const texInfo = textures[i];
        if (!slot || !texInfo) continue;

        const isHero = i === activeExpIdx && openEase > 0.005;
        let tx = slot.tx;
        let ty = slot.ty;
        let tz = slot.tz;
        let rx = slot.rx;
        let ry = slot.ry;
        let w = slot.w;
        let h = slot.h;
        let alpha = slot.alpha;
        let cardPeel = 0;
        let shaderExpand = 0;

        if (isHero) {
          const origin = frozenSlotRef.current ?? slot;
          const t = openEase;
          const arc = Math.sin(t * Math.PI) * 1.1;
          tx = origin.tx + (heroX - origin.tx) * t;
          ty = origin.ty + (heroY - origin.ty) * t;
          tz = origin.tz + (heroZ - origin.tz) * t + arc;
          rx = origin.rx * (1 - t);
          ry = origin.ry * (1 - t);
          w = origin.w + (heroW - origin.w) * t;
          h = origin.h + (heroH - origin.h) * t;
          alpha = Math.max(origin.alpha, 0.45) + (1 - Math.max(origin.alpha, 0.45)) * t;
          cardPeel = peelWave;
          shaderExpand = 1.0;
          gl.disable(gl.DEPTH_TEST);
        } else {
          alpha *= 1 - openEase * 0.88;
          gl.enable(gl.DEPTH_TEST);
        }

        if (alpha <= 0.01) continue;

        const model = mat4CardModel(tx, ty, tz, rx, ry, w, h);
        const [bx, by] = isHero ? [0, 0] : tunnelBend(tz, smoothZRef.current);
        models[i] = mat4CardModel(tx + bx, ty + by, tz, rx, ry, w, h);

        gl.uniformMatrix4fv(cardLoc.uModel, false, model);
        gl.uniformMatrix4fv(cardLoc.uVP, false, vp);
        gl.uniform3fv(cardLoc.uCamPos, camPos);
        gl.uniform1f(cardLoc.uTravelZ, smoothZRef.current);
        gl.uniform1f(cardLoc.uExpand, shaderExpand);
        gl.uniform1f(cardLoc.uPeel, cardPeel);
        gl.uniform1f(cardLoc.uPeelAxis, slot.peelAxis);
        gl.uniform1f(cardLoc.uPeelDir, slot.peelDir);
        gl.uniform1f(cardLoc.uVelocity, clampedVel);
        gl.uniform1f(cardLoc.uTexAspect, texInfo.aspect);
        gl.uniform1f(cardLoc.uQuadAspect, w / Math.max(0.01, h));
        gl.uniform1f(cardLoc.uAlpha, alpha);
        gl.uniform1f(cardLoc.uHover, hoverStateRef.current[i] ?? 0);
        gl.uniform1f(cardLoc.uFogFactor, slot.fog);
        gl.uniform1f(cardLoc.uFocusBoost, slot.focusBoost);
        gl.uniform3fv(cardLoc.uAccent, texInfo.accent);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texInfo.tex);
        gl.uniform1i(cardLoc.uTex, 0);

        gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);
      }

      cardModelsRef.current = models;

      // Render festive Christmas trees with wrapped gifts lining the corridor floor (Dec 1–30)
      if (christmasActive && treeReady) {
        const treeH = isMobile ? 2.15 : 2.55;
        const treeW = treeH * treeAspect;
        const treeItems: Array<{ z: number; idx: number }> = [];
        const stride = 11.2;
        const startWorldZ = -6.0;
        const endWorldZ = -(Math.max(1, n - 1) * Z_SPACING + 4.5);
        let treeIdx = 0;
        for (let wz = startWorldZ; wz > endWorldZ; wz -= stride) {
          const z = wz + smoothZRef.current;
          if (z > -56.0 && z < -2.2) treeItems.push({ z, idx: treeIdx });
          treeIdx++;
        }
        // Sort back-to-front for crisp alpha layering while keeping each tree's permanent idx/side
        treeItems.sort((a, b) => a.z - b.z);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(treeProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
        gl.enableVertexAttribArray(treeLoc.aPos);
        gl.vertexAttribPointer(treeLoc.aPos, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadUvBuf);
        gl.enableVertexAttribArray(treeLoc.aUv);
        gl.vertexAttribPointer(treeLoc.aUv, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, quadIdxBuf);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, treeTex);
        gl.uniform1i(treeLoc.uTex, 0);

        for (let t = 0; t < treeItems.length; t++) {
          const item = treeItems[t]!;
          const tz = item.z;
          const dist = Math.max(0, -tz);
          const fog = Math.exp(-dist * 0.036);
          const alpha = (1 - openEase * 0.94) * Math.min(0.96, fog * 1.18);
          if (alpha <= 0.03) continue;

          const xOff = halfW - (isMobile ? 0.65 : 0.88);
          const yPos = -halfH + treeH * 0.495;
          const sides = isMobile ? [item.idx % 2 === 0 ? -1 : 1] : [-1, 1];
          for (const side of sides) {
            const tm = mat4CardModel(side * xOff, yPos, tz, 0, 0, treeW, treeH);
            gl.uniformMatrix4fv(treeLoc.uModel, false, tm);
            gl.uniformMatrix4fv(treeLoc.uVP, false, vp);
            gl.uniform1f(treeLoc.uTravelZ, smoothZRef.current);
            gl.uniform1f(treeLoc.uAlpha, alpha);
            gl.uniform1f(treeLoc.uFog, fog);
            gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);
          }
        }
      }

      // Render Cachiluvia CS mark with neon studio glow on the end-of-corridor back wall
      if (logoLoaded && endWallZ > -62 && endWallZ < -0.6) {
        const logoH = isMobile ? 1.55 : 1.95;
        const logoW = logoH * Math.max(0.5, logoAspect);
        const logoModel = mat4CardModel(0, 0.06, endWallZ + 0.06, 0, 0, logoW, logoH);
        const logoDist = Math.max(0, -endWallZ);
        const logoFog = Math.exp(-logoDist * 0.032);
        const logoAlpha = (1 - openEase * 0.9) * Math.min(1, logoFog * 1.15);

        if (logoAlpha > 0.02) {
          gl.disable(gl.DEPTH_TEST);
          gl.enable(gl.BLEND);
          gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, quadIdxBuf);

          // 1. Additive neon royal-blue & cyan halo behind CS mark
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
          gl.useProgram(glowProg);
          gl.enableVertexAttribArray(glowLoc.aPos);
          gl.vertexAttribPointer(glowLoc.aPos, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, quadUvBuf);
          gl.enableVertexAttribArray(glowLoc.aUv);
          gl.vertexAttribPointer(glowLoc.aUv, 2, gl.FLOAT, false, 0, 0);

          const haloModel = mat4CardModel(0, 0.06, endWallZ + 0.03, 0, 0, logoW * 2.5, logoH * 2.5);
          gl.uniformMatrix4fv(glowLoc.uModel, false, haloModel);
          gl.uniformMatrix4fv(glowLoc.uVP, false, vp);
          gl.uniform1f(glowLoc.uTravelZ, smoothZRef.current);
          gl.uniform1f(glowLoc.uShadowMode, 0.0);
          gl.uniform3fv(glowLoc.uColor, [0.16, 0.56, 1.0]);
          gl.uniform1f(glowLoc.uAlpha, logoAlpha * 0.68);
          gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);

          // 2. Crisp luminous CS mark on top
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
          gl.useProgram(logoProg);
          gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
          gl.enableVertexAttribArray(logoLoc.aPos);
          gl.vertexAttribPointer(logoLoc.aPos, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, quadUvBuf);
          gl.enableVertexAttribArray(logoLoc.aUv);
          gl.vertexAttribPointer(logoLoc.aUv, 2, gl.FLOAT, false, 0, 0);

          gl.uniformMatrix4fv(logoLoc.uModel, false, logoModel);
          gl.uniformMatrix4fv(logoLoc.uVP, false, vp);
          gl.uniform1f(logoLoc.uTravelZ, smoothZRef.current);
          gl.uniform1f(logoLoc.uAlpha, logoAlpha);
          gl.uniform1f(logoLoc.uFog, logoFog);

          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, logoTex);
          gl.uniform1i(logoLoc.uTex, 0);
          gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);
        }
      }

      gl.depthMask(true);
      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
        if (isVisibleRef.current && !rafId) {
          lastNow = performance.now();
          rafId = requestAnimationFrame(render);
        } else if (!isVisibleRef.current && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "140px 0px" },
    );
    io.observe(runway);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("click", onClick);

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
      for (const t of textures) gl.deleteTexture(t.tex);
      gl.deleteTexture(treeTex);
      gl.deleteTexture(logoTex);
      gl.deleteBuffer(quadPosBuf);
      gl.deleteBuffer(quadUvBuf);
      gl.deleteBuffer(quadIdxBuf);
      gl.deleteBuffer(shellBuf);
      gl.deleteBuffer(endWallBuf);
      gl.deleteProgram(shellProg);
      gl.deleteProgram(glowProg);
      gl.deleteProgram(cardProg);
      gl.deleteProgram(logoProg);
      gl.deleteProgram(treeProg);
    };
  }, [projects, prefersReducedMotion, openProject]);

  const runwayHeightStyle = useMemo(
    () => ({ height: `${Math.max(280, projects.length * 76)}svh` }),
    [projects.length],
  );

  return (
    <section
      ref={runwayRef}
      className="ns-tunnel-runway is-dark-band"
      style={runwayHeightStyle}
      id="galeria-projectos"
      data-scroll-band="true"
      data-theme="dark"
      aria-label="Vitrine interativa de projectos em corredor 3D"
    >
      <div className="ns-tunnel-sticky">
        <canvas
          ref={canvasRef}
          className={`ns-tunnel-canvas ${hoveredIndex !== null && !expandedProject ? "is-hovering" : ""}`}
          aria-label="Corredor 3D interativo de projectos"
        />

        {/* Subtle Royal-Navy Cinema Vignette Scrim */}
        <div className="ns-tunnel-vignette" aria-hidden="true" />

        {/* Floating Cursor Pill ("● ABRIR  NOME") */}
        <div
          ref={cursorPillRef}
          className={`ns-tunnel-cursor-pill ${hoveredProject && !expandedProject ? "is-visible" : ""}`}
          aria-hidden="true"
        >
          <span
            className="ns-tunnel-cursor-dot"
            style={{ background: hoveredProject?.brand.accent ?? "#ffffff" }}
          />
          <span className="ns-tunnel-cursor-action">ABRIR</span>
          <span className="ns-tunnel-cursor-name">{hoveredProject?.name ?? ""}</span>
        </div>

        {!webglReady && (
          <div className="ns-tunnel-fallback">
            {projects.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                className="ns-tunnel-fallback-card"
                onClick={() => openProject(idx)}
              >
                <img src={p.img ?? "/og-cover.jpg"} alt={p.imageAlt ?? p.name} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Minimalist Gallery HUD (No top subnav or filters) */}
        <div className="ns-tunnel-hud">
          {expandedProject && (
            <div className="ns-tunnel-hud-top is-close-only">
              <button
                type="button"
                className="ns-tunnel-close-circle"
                onClick={closeProject}
                aria-label="Fechar detalhes"
              >
                <X size={14} />
              </button>
            </div>
          )}

          {/* Right-Edge Minimalist Vertical Tick Rail */}
          {!expandedProject && projects.length > 1 && (
            <nav className="ns-tunnel-tick-rail" aria-label="Navegação rápida de projectos">
              {projects.map((p, idx) => {
                const isActive = idx === focusedIndex;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    className={`ns-tunnel-tick-item ${isActive ? "is-active" : ""}`}
                    onClick={() => jumpToIndex(idx)}
                    aria-label={`Ir para ${p.name}`}
                  >
                    {isActive && <span className="ns-tunnel-tick-label">{p.name}</span>}
                    <span className="ns-tunnel-tick-line" />
                  </button>
                );
              })}
            </nav>
          )}

          {/* Bottom-Left Clean Project Title */}
          <AnimatePresence mode="wait">
            {!expandedProject && activeProject && (
              <motion.div
                key="tunnel-bottom-hud"
                className="ns-tunnel-hud-bottom"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="ns-tunnel-title-mask">
                  <motion.button
                    key={activeProject.slug}
                    type="button"
                    className="ns-tunnel-active-title-btn"
                    onClick={() => openProject(focusedIndex)}
                    initial={prefersReducedMotion ? { opacity: 1 } : { y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { y: "-105%", opacity: 0 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeProject.name}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Split Editorial Detail Overlay */}
        <AnimatePresence>
          {expandedProject && (
            <motion.div
              className="ns-tunnel-expanded-layer"
              role="dialog"
              aria-modal="true"
              aria-label={`Detalhes de ${expandedProject.name}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) closeProject();
              }}
            >
              <div
                className="ns-tunnel-expanded-media-spacer"
                onClick={closeProject}
                aria-hidden="true"
              />

              <motion.div
                key={expandedProject.slug}
                className="ns-tunnel-expanded-editorial"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.38, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="ns-tunnel-panel-title">{expandedProject.name}</h2>
                <p className="ns-tunnel-panel-client">
                  {expandedProject.client === "Produto Cachiluvia"
                    ? "Produto próprio"
                    : expandedProject.client}{" "}
                  · {expandedProject.year}
                </p>

                <p className="ns-tunnel-panel-desc">{expandedProject.desc}</p>

                <p className="ns-tunnel-panel-services">
                  {expandedProject.services.join(" · ")}
                </p>

                <div className="ns-tunnel-panel-actions">
                  <a
                    href={`/portfolio/${expandedProject.slug}`}
                    className="ns-tunnel-cta-pill"
                    onClick={(e) =>
                      triggerProjectPortal(e, {
                        to: `/portfolio/${expandedProject.slug}`,
                        image: expandedProject.img ?? "/og-cover.jpg",
                        title: expandedProject.name,
                      })
                    }
                  >
                    <span>Ver caso completo</span>
                    <ArrowUpRight size={14} />
                  </a>

                  <button
                    type="button"
                    className="ns-tunnel-next-link"
                    onClick={() => jumpToIndex((expandedIndex ?? 0) + 1)}
                  >
                    <span>Próximo</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
