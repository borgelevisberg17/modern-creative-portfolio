/**
 * Zero-Dependency WebGL2 glTF 2.0 (.glb) Skinned Mesh + Interactive 3D Rigid-Body Renderer
 * - True Beveled Extruded 3D Numeral "4" Mesh (Cinema4D architectural geometry, zero stair-steps)
 * - Smooth Warm-Wood 3D Ladder Mesh (removable from pit, throwable, snap-back)
 * - Exact Character-Space Anatomical Bone Conjugation + Hips Y-Offset (zero floating, natural walk/sit/climb)
 * - Real 3D Founder Eyewear mounted on each character's Head bone
 */

type Mat4 = Float32Array;
type Quat = [number, number, number, number];

function mat4Create(): Mat4 {
  const m = new Float32Array(16);
  m[0] = m[5] = m[10] = m[15] = 1;
  return m;
}

function mat4Identity(m: Mat4): Mat4 {
  m.fill(0);
  m[0] = m[5] = m[10] = m[15] = 1;
  return m;
}

function mat4Multiply(out: Mat4, a: Mat4, b: Mat4): Mat4 {
  const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
  let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
  out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7];
  out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11];
  out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15];
  out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  return out;
}

function mat4Invert(out: Mat4, a: Mat4): Mat4 {
  const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) return mat4Identity(out);
  det = 1.0 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
  return out;
}

function mat4FromTRS(
  out: Mat4,
  t: [number, number, number],
  q: Quat,
  s: [number, number, number],
): Mat4 {
  const x = q[0], y = q[1], z = q[2], w = q[3];
  const x2 = x + x, y2 = y + y, z2 = z + z;
  const xx = x * x2, xy = x * y2, xz = x * z2;
  const yy = y * y2, yz = y * z2, zz = z * z2;
  const wx = w * x2, wy = w * y2, wz = w * z2;
  const sx = s[0], sy = s[1], sz = s[2];
  out[0] = (1 - (yy + zz)) * sx;
  out[1] = (xy + wz) * sx;
  out[2] = (xz - wy) * sx;
  out[3] = 0;
  out[4] = (xy - wz) * sy;
  out[5] = (1 - (xx + zz)) * sy;
  out[6] = (yz + wx) * sy;
  out[7] = 0;
  out[8] = (xz + wy) * sz;
  out[9] = (yz - wx) * sz;
  out[10] = (1 - (xx + yy)) * sz;
  out[11] = 0;
  out[12] = t[0];
  out[13] = t[1];
  out[14] = t[2];
  out[15] = 1;
  return out;
}

function quatFromEuler(rx: number, ry: number, rz: number): Quat {
  const cx = Math.cos(rx * 0.5), sx = Math.sin(rx * 0.5);
  const cy = Math.cos(ry * 0.5), sy = Math.sin(ry * 0.5);
  const cz = Math.cos(rz * 0.5), sz = Math.sin(rz * 0.5);
  return [
    sx * cy * cz + cx * sy * sz,
    cx * sy * cz - sx * cy * sz,
    cx * cy * sz + sx * sy * cz,
    cx * cy * cz - sx * sy * sz,
  ];
}

function quatMul(a: Quat, b: Quat): Quat {
  const ax = a[0], ay = a[1], az = a[2], aw = a[3];
  const bx = b[0], by = b[1], bz = b[2], bw = b[3];
  return [
    ax * bw + aw * bx + ay * bz - az * by,
    ay * bw + aw * by + az * bx - ax * bz,
    az * bw + aw * bz + ax * by - ay * bx,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
}

function quatConj(q: Quat): Quat {
  return [-q[0], -q[1], -q[2], q[3]];
}

function quatFromMat4(m: Mat4): Quat {
  const sx = Math.hypot(m[0], m[1], m[2]) || 1;
  const sy = Math.hypot(m[4], m[5], m[6]) || 1;
  const sz = Math.hypot(m[8], m[9], m[10]) || 1;
  const m00 = m[0] / sx, m10 = m[1] / sx, m20 = m[2] / sx;
  const m01 = m[4] / sy, m11 = m[5] / sy, m21 = m[6] / sy;
  const m02 = m[8] / sz, m12 = m[9] / sz, m22 = m[10] / sz;

  const trace = m00 + m11 + m22;
  let x = 0, y = 0, z = 0, w = 1;
  if (trace > 0) {
    const s = 0.5 / Math.sqrt(trace + 1.0);
    w = 0.25 / s;
    x = (m21 - m12) * s;
    y = (m02 - m20) * s;
    z = (m10 - m01) * s;
  } else if (m00 > m11 && m00 > m22) {
    const s = 2.0 * Math.sqrt(1.0 + m00 - m11 - m22);
    w = (m21 - m12) / s;
    x = 0.25 * s;
    y = (m01 + m10) / s;
    z = (m02 + m20) / s;
  } else if (m11 > m22) {
    const s = 2.0 * Math.sqrt(1.0 + m11 - m00 - m22);
    w = (m02 - m20) / s;
    x = (m01 + m10) / s;
    y = 0.25 * s;
    z = (m12 + m21) / s;
  } else {
    const s = 2.0 * Math.sqrt(1.0 + m22 - m00 - m11);
    w = (m10 - m01) / s;
    x = (m02 + m20) / s;
    y = (m12 + m21) / s;
    z = 0.25 * s;
  }
  const len = Math.hypot(x, y, z, w) || 1;
  return [x / len, y / len, z / len, w / len];
}

function mat4TransformPoint(m: Mat4, x: number, y: number, z: number): [number, number, number] {
  return [
    m[0] * x + m[4] * y + m[8] * z + m[12],
    m[1] * x + m[5] * y + m[9] * z + m[13],
    m[2] * x + m[6] * y + m[10] * z + m[14],
  ];
}

interface GltfNode {
  name: string;
  children: number[];
  mesh?: number;
  skin?: number;
  hasMatrix: boolean;
  matrix: Mat4;
  translation: [number, number, number];
  rotation: Quat;
  scale: [number, number, number];
}

interface DrawPrimitive {
  vao: WebGLVertexArrayObject;
  indexCount: number;
  indexType: number;
  hasIndices: boolean;
  vertexCount: number;
  baseColorFactor: [number, number, number, number];
  texture: WebGLTexture | null;
  nodeIdx: number;
  skinIdx: number;
}

export interface RigidMesh {
  vao: WebGLVertexArrayObject;
  vertexCount: number;
  color: [number, number, number, number];
}

export interface BonePoseOffsets {
  [boneKey: string]: [number, number, number];
}

export interface LoadedGlbAvatar {
  nodes: GltfNode[];
  rootNodes: number[];
  worldMats: Mat4[];
  bindWorldQuats: Quat[];
  skins: Array<{
    joints: number[];
    invBindMats: Mat4[];
  }>;
  primitives: DrawPrimitive[];
  boneMap: Record<string, number>;
  normScale: number;
  normOffsetY: number;
  jointTex: WebGLTexture;
  jointBuf: Float32Array;
  maxJoints: number;
}

const VERT_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUv;
layout(location = 3) in vec4 aJoints;
layout(location = 4) in vec4 aWeights;

uniform mat4 uModel;
uniform mat4 uViewProj;
uniform int uSkinned;
uniform sampler2D uJointTex;

out vec3 vNormal;
out vec2 vUv;
out vec3 vWorldPos;

mat4 getJointMat(int j) {
  vec4 c0 = texelFetch(uJointTex, ivec2(0, j), 0);
  vec4 c1 = texelFetch(uJointTex, ivec2(1, j), 0);
  vec4 c2 = texelFetch(uJointTex, ivec2(2, j), 0);
  vec4 c3 = texelFetch(uJointTex, ivec2(3, j), 0);
  return mat4(c0, c1, c2, c3);
}

void main() {
  vec4 localPos = vec4(aPos, 1.0);
  vec3 localNorm = aNormal;

  if (uSkinned == 1) {
    float wSum = aWeights.x + aWeights.y + aWeights.z + aWeights.w;
    if (wSum > 0.001) {
      vec4 w = aWeights / wSum;
      mat4 skinMat =
        w.x * getJointMat(int(aJoints.x)) +
        w.y * getJointMat(int(aJoints.y)) +
        w.z * getJointMat(int(aJoints.z)) +
        w.w * getJointMat(int(aJoints.w));
      localPos = skinMat * localPos;
      localNorm = mat3(skinMat) * localNorm;
    }
  }

  vec4 worldPos = uModel * localPos;
  vWorldPos = worldPos.xyz;
  vNormal = normalize(mat3(uModel) * localNorm);
  vUv = aUv;
  gl_Position = uViewProj * worldPos;
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec3 vNormal;
in vec2 vUv;
in vec3 vWorldPos;

uniform vec4 uBaseColor;
uniform int uHasTex;
uniform sampler2D uBaseTex;
uniform float uAlpha;

out vec4 outColor;

void main() {
  vec3 albedo = uBaseColor.rgb;
  if (uHasTex == 1) {
    albedo *= texture(uBaseTex, vUv).rgb;
  }

  vec3 N = normalize(vNormal);
  // Warm overhead-left Cinema4D softbox key light
  vec3 L1 = normalize(vec3(-0.38, 0.90, 0.44));
  float diff1 = max(dot(N, L1), 0.0);

  // Soft royal-blue studio floor bounce fill
  vec3 L2 = normalize(vec3(0.45, -0.45, 0.65));
  float bounce = max(dot(N, L2), 0.0);

  // Smooth studio sky/floor hemisphere ambient
  float hemi = N.y * 0.5 + 0.5;
  vec3 ambient = mix(vec3(0.16, 0.28, 0.62), vec3(0.58, 0.64, 0.78), hemi);

  // Subtle soft specular sheen for bevels & fabrics
  vec3 V = normalize(vec3(0.58, 0.56, 0.58));
  vec3 H = normalize(L1 + V);
  float spec = pow(max(dot(N, H), 0.0), 28.0);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.4);

  vec3 lit = albedo * (ambient + vec3(1.02, 0.99, 0.96) * diff1 * 0.84 + vec3(0.24, 0.46, 1.0) * bounce * 0.26);
  lit += vec3(0.75, 0.85, 1.0) * spec * 0.14;
  lit += vec3(0.45, 0.66, 1.0) * rim * 0.16;

  outColor = vec4(lit, uAlpha);
}
`;

const ACCESSOR_COMPONENTS: Record<string, number> = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT4: 16,
};

function readAccessorTyped(gltf: any, bin: ArrayBuffer, accIdx: number): {
  data: Float32Array | Uint16Array | Uint32Array | Uint8Array;
  componentType: number;
  count: number;
  numComp: number;
} {
  const acc = gltf.accessors[accIdx];
  const bv = gltf.bufferViews[acc.bufferView];
  const byteOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const numComp = ACCESSOR_COMPONENTS[acc.type] || 1;
  const count = acc.count;
  const ct = acc.componentType;
  const byteStride = bv.byteStride || 0;
  const elemBytes = ct === 5126 || ct === 5125 ? 4 : ct === 5123 ? 2 : 1;
  const tightStride = numComp * elemBytes;

  if (byteStride && byteStride !== tightStride) {
    const out =
      ct === 5126
        ? new Float32Array(count * numComp)
        : ct === 5125
          ? new Uint32Array(count * numComp)
          : ct === 5123
            ? new Uint16Array(count * numComp)
            : new Uint8Array(count * numComp);
    const view = new DataView(bin);
    for (let i = 0; i < count; i++) {
      const base = byteOffset + i * byteStride;
      for (let c = 0; c < numComp; c++) {
        const off = base + c * elemBytes;
        out[i * numComp + c] =
          ct === 5126
            ? view.getFloat32(off, true)
            : ct === 5125
              ? view.getUint32(off, true)
              : ct === 5123
                ? view.getUint16(off, true)
                : view.getUint8(off);
      }
    }
    return { data: out, componentType: ct, count, numComp };
  }

  const len = count * numComp;
  const data =
    ct === 5126
      ? new Float32Array(bin, byteOffset, len)
      : ct === 5125
        ? new Uint32Array(bin, byteOffset, len)
        : ct === 5123
          ? new Uint16Array(bin, byteOffset, len)
          : new Uint8Array(bin, byteOffset, len);
  return { data, componentType: ct, count, numComp };
}

function pushTri(
  pos: number[],
  norm: number[],
  a: [number, number, number],
  b: [number, number, number],
  c: [number, number, number],
) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len; ny /= len; nz /= len;
  pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  norm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
}

function pushQuad(
  pos: number[],
  norm: number[],
  a: [number, number, number],
  b: [number, number, number],
  c: [number, number, number],
  d: [number, number, number],
) {
  pushTri(pos, norm, a, b, c);
  pushTri(pos, norm, a, c, d);
}

/**
 * Extrudes an arbitrary 2D convex quad in the XZ floor plane into a crisp beveled 3D prism
 * with angled top bevels so Cinema4D overhead light catches every edge smoothly!
 */
function pushBeveledXZQuad(
  pos: number[],
  norm: number[],
  pts: Array<[number, number]>, // 4 CCW points in XZ
  height: number,
  bevel = 0.045,
) {
  const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) * 0.25;
  const cz = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) * 0.25;
  const inset = pts.map(([x, z]): [number, number] => {
    const dx = x - cx, dz = z - cz;
    const d = Math.hypot(dx, dz) || 1;
    const f = Math.max(0.2, (d - bevel) / d);
    return [cx + dx * f, cz + dz * f];
  });

  const y0 = 0;
  const y1 = height - bevel;
  const y2 = height;

  // Top flat cap
  pushQuad(
    pos, norm,
    [inset[0][0], y2, inset[0][1]],
    [inset[1][0], y2, inset[1][1]],
    [inset[2][0], y2, inset[2][1]],
    [inset[3][0], y2, inset[3][1]],
  );

  // Bottom cap
  pushQuad(
    pos, norm,
    [pts[3][0], y0, pts[3][1]],
    [pts[2][0], y0, pts[2][1]],
    [pts[1][0], y0, pts[1][1]],
    [pts[0][0], y0, pts[0][1]],
  );

  // Side walls + 45-deg top bevel strip
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[j];
    const [ix0, iz0] = inset[i];
    const [ix1, iz1] = inset[j];

    // Vertical wall
    pushQuad(pos, norm, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    // Top bevel chamfer
    pushQuad(pos, norm, [x0, y1, z0], [x1, y1, z1], [ix1, y2, iz1], [ix0, y2, iz0]);
  }
}

function pushBox(
  pos: number[],
  norm: number[],
  cx: number,
  cy: number,
  cz: number,
  sx: number,
  sy: number,
  sz: number,
) {
  const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
  const faces: Array<[ [number, number, number], [number, number, number], [number, number, number], [number, number, number] ]> = [
    [[cx-hx, cy-hy, cz+hz], [cx+hx, cy-hy, cz+hz], [cx+hx, cy+hy, cz+hz], [cx-hx, cy+hy, cz+hz]],
    [[cx+hx, cy-hy, cz-hz], [cx-hx, cy-hy, cz-hz], [cx-hx, cy+hy, cz-hz], [cx+hx, cy+hy, cz-hz]],
    [[cx+hx, cy-hy, cz+hz], [cx+hx, cy-hy, cz-hz], [cx+hx, cy+hy, cz-hz], [cx+hx, cy+hy, cz+hz]],
    [[cx-hx, cy-hy, cz-hz], [cx-hx, cy-hy, cz+hz], [cx-hx, cy+hy, cz+hz], [cx-hx, cy+hy, cz-hz]],
    [[cx-hx, cy+hy, cz+hz], [cx+hx, cy+hy, cz+hz], [cx+hx, cy+hy, cz-hz], [cx-hx, cy+hy, cz-hz]],
    [[cx-hx, cy-hy, cz-hz], [cx+hx, cy-hy, cz-hz], [cx+hx, cy-hy, cz+hz], [cx-hx, cy-hy, cz+hz]],
  ];
  for (const f of faces) pushQuad(pos, norm, f[0], f[1], f[2], f[3]);
}

export class GlbSkinnedRenderer {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  uModel: WebGLUniformLocation | null;
  uViewProj: WebGLUniformLocation | null;
  uSkinned: WebGLUniformLocation | null;
  uJointTex: WebGLUniformLocation | null;
  uBaseColor: WebGLUniformLocation | null;
  uHasTex: WebGLUniformLocation | null;
  uBaseTex: WebGLUniformLocation | null;
  uAlpha: WebGLUniformLocation | null;

  fourMesh: RigidMesh;
  ladderMesh: RigidMesh;
  borgeGlassesMesh: RigidMesh;
  vitorinaGlassesMesh: RigidMesh;
  vitorinaBraidsDarkMesh: RigidMesh;
  vitorinaBraidsCopperMesh: RigidMesh;
  vitorinaHoopsMesh: RigidMesh;

  constructor(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      depth: true,
    });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || "Shader compile error");
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(prog) || "Program link error");
    }
    this.program = prog;

    this.uModel = gl.getUniformLocation(prog, "uModel");
    this.uViewProj = gl.getUniformLocation(prog, "uViewProj");
    this.uSkinned = gl.getUniformLocation(prog, "uSkinned");
    this.uJointTex = gl.getUniformLocation(prog, "uJointTex");
    this.uBaseColor = gl.getUniformLocation(prog, "uBaseColor");
    this.uHasTex = gl.getUniformLocation(prog, "uHasTex");
    this.uBaseTex = gl.getUniformLocation(prog, "uBaseTex");
    this.uAlpha = gl.getUniformLocation(prog, "uAlpha");

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    this.fourMesh = this.buildFourMesh();
    this.ladderMesh = this.buildLadderMesh();
    this.borgeGlassesMesh = this.buildEyewearMesh("borge");
    this.vitorinaGlassesMesh = this.buildEyewearMesh("vitorina");
    const vHair = this.buildVitorinaBraidsMeshes();
    this.vitorinaBraidsDarkMesh = vHair.dark;
    this.vitorinaBraidsCopperMesh = vHair.copper;
    this.vitorinaHoopsMesh = vHair.hoops;
  }

  private createRigidMesh(pos: number[], norm: number[], color: [number, number, number, number]): RigidMesh {
    const gl = this.gl;
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);

    const bindAttr = (loc: number, arr: Float32Array, size: number) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    const count = pos.length / 3;
    bindAttr(0, new Float32Array(pos), 3);
    bindAttr(1, new Float32Array(norm), 3);
    bindAttr(2, new Float32Array(count * 2), 2);
    bindAttr(3, new Float32Array(count * 4), 4);
    bindAttr(4, new Float32Array(count * 4), 4);
    gl.bindVertexArray(null);

    return { vao, vertexCount: count, color };
  }

  /**
   * Cinema4D-grade smooth beveled 3D Numeral "4" (3 clean continuous beveled strokes:
   * vertical stem + horizontal crossbar + razor-clean angled diagonal strut — ZERO stair-steps!)
   */
  private buildFourMesh(): RigidMesh {
    const pos: number[] = [];
    const norm: number[] = [];
    const h = 0.46;

    // 1. Vertical stem (right side of the "4")
    pushBeveledXZQuad(pos, norm, [
      [0.14, 0.94],
      [0.52, 0.94],
      [0.52, -0.94],
      [0.14, -0.94],
    ], h, 0.045);

    // 2. Horizontal crossbar
    pushBeveledXZQuad(pos, norm, [
      [-0.86, 0.48],
      [0.78, 0.48],
      [0.78, 0.14],
      [-0.86, 0.14],
    ], h, 0.045);

    // 3. Smooth continuous angled diagonal stroke connecting top of stem to left end of crossbar!
    pushBeveledXZQuad(pos, norm, [
      [-0.86, 0.22],
      [-0.48, 0.22],
      [0.44, -0.94],
      [0.08, -0.94],
    ], h, 0.045);

    return this.createRigidMesh(pos, norm, [0.23, 0.45, 0.99, 1.0]);
  }

  /**
   * Warm natural oak/pine 3D wooden ladder (2 beveled side rails + 6 crisp rungs)
   * Bottom sits at y=0, extends to y=2.68 along +Y
   */
  private buildLadderMesh(): RigidMesh {
    const pos: number[] = [];
    const norm: number[] = [];
    const len = 2.68;
    const halfW = 0.30;
    pushBox(pos, norm, -halfW, len * 0.5, 0, 0.08, len, 0.09);
    pushBox(pos, norm, halfW, len * 0.5, 0, 0.08, len, 0.09);
    for (let i = 0; i < 6; i++) {
      const y = 0.28 + i * 0.42;
      pushBox(pos, norm, 0, y, 0, halfW * 2 - 0.02, 0.06, 0.075);
    }
    return this.createRigidMesh(pos, norm, [0.90, 0.70, 0.47, 1.0]);
  }

  private buildEyewearMesh(id: "borge" | "vitorina"): RigidMesh {
    const pos: number[] = [];
    const norm: number[] = [];
    if (id === "borge") {
      pushBox(pos, norm, -0.044, 0, 0.005, 0.064, 0.036, 0.012);
      pushBox(pos, norm, 0.044, 0, 0.005, 0.064, 0.036, 0.012);
      pushBox(pos, norm, 0, 0.008, 0.006, 0.036, 0.01, 0.01);
      pushBox(pos, norm, -0.076, 0.006, -0.05, 0.008, 0.009, 0.11);
      pushBox(pos, norm, 0.076, 0.006, -0.05, 0.008, 0.009, 0.11);
      return this.createRigidMesh(pos, norm, [0.06, 0.07, 0.1, 1.0]);
    } else {
      const rim = (cx: number) => {
        pushBox(pos, norm, cx, 0.018, 0.005, 0.058, 0.006, 0.007);
        pushBox(pos, norm, cx, -0.018, 0.005, 0.058, 0.006, 0.007);
        pushBox(pos, norm, cx - 0.028, 0, 0.005, 0.006, 0.038, 0.007);
        pushBox(pos, norm, cx + 0.028, 0, 0.005, 0.006, 0.038, 0.007);
      };
      rim(-0.042);
      rim(0.042);
      pushBox(pos, norm, 0, 0.006, 0.006, 0.028, 0.006, 0.007);
      pushBox(pos, norm, -0.072, 0.006, -0.05, 0.005, 0.006, 0.11);
      pushBox(pos, norm, 0.072, 0.006, -0.05, 0.005, 0.006, 0.11);
      return this.createRigidMesh(pos, norm, [0.95, 0.78, 0.34, 1.0]);
    }
  }

  private buildVitorinaBraidsMeshes(): { dark: RigidMesh; copper: RigidMesh; hoops: RigidMesh } {
    const darkPos: number[] = [];
    const darkNorm: number[] = [];
    const copPos: number[] = [];
    const copNorm: number[] = [];
    const hoopPos: number[] = [];
    const hoopNorm: number[] = [];

    // 20 cascading 3D box braids draped around the crown, temples, and back past the shoulders
    const numStrands = 20;
    for (let i = 0; i < numStrands; i++) {
      // Leave the front face open: angles from +0.26*PI around the back to +1.74*PI
      const frac = i / (numStrands - 1);
      const ang = 0.24 * Math.PI + frac * 1.52 * Math.PI;
      const sideFactor = Math.abs(Math.sin(ang));
      const baseR = 0.088 + sideFactor * 0.016;
      const sx = Math.sin(ang) * baseR;
      const sz = Math.cos(ang) * baseR - 0.015;
      const strandLen = 0.34 + (i % 3) * 0.045;
      const segs = 7;

      for (let s = 0; s < segs; s++) {
        const t = s / (segs - 1);
        const y = 0.165 - t * strandLen;
        // Natural outward flare over shoulders + gentle curly wave
        const flare = t * t * 0.045;
        const wave = Math.sin(t * 9.0 + i * 1.3) * 0.008;
        const bx = sx + Math.sin(ang) * flare + wave;
        const bz = sz + Math.cos(ang) * flare * 0.65;
        const thick = 0.0185 * (1 - t * 0.2);
        const segH = strandLen / segs + 0.008;

        // Lower-to-mid strands carry Vitorina's signature copper-auburn curly highlights!
        const isCopper = t >= 0.35 && ((i + s) % 3 === 0);
        if (isCopper) {
          pushBox(copPos, copNorm, bx, y, bz, thick * 1.06, segH, thick * 1.06);
        } else {
          pushBox(darkPos, darkNorm, bx, y, bz, thick, segH, thick);
        }
      }
    }

    // Small sculpted silver-gold hoop earrings at left & right earlobes
    for (const side of [-1, 1]) {
      const ex = side * 0.092;
      const ey = 0.042;
      const ez = 0.004;
      pushBox(hoopPos, hoopNorm, ex, ey - 0.018, ez, 0.006, 0.006, 0.024);
      pushBox(hoopPos, hoopNorm, ex, ey + 0.004, ez + 0.012, 0.006, 0.024, 0.006);
      pushBox(hoopPos, hoopNorm, ex, ey + 0.004, ez - 0.012, 0.006, 0.024, 0.006);
    }

    return {
      dark: this.createRigidMesh(darkPos, darkNorm, [0.06, 0.042, 0.038, 1.0]),
      copper: this.createRigidMesh(copPos, copNorm, [0.64, 0.25, 0.08, 1.0]),
      hoops: this.createRigidMesh(hoopPos, hoopNorm, [0.88, 0.86, 0.82, 1.0]),
    };
  }

  beginPass(width: number, height: number) {
    const gl = this.gl;
    if (gl.canvas.width !== width || gl.canvas.height !== height) {
      gl.canvas.width = width;
      gl.canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  }

  renderRigidMesh(
    mesh: RigidMesh,
    viewProj: Mat4,
    pos: { x: number; y: number; z: number },
    rotX: number,
    rotY: number,
    rotZ: number,
    scale: number | [number, number, number] = 1,
    alpha = 1.0,
    colorOverride?: [number, number, number, number],
  ) {
    const gl = this.gl;
    const s: [number, number, number] = Array.isArray(scale) ? scale : [scale, scale, scale];
    const q = quatMul(quatFromEuler(0, rotY, 0), quatFromEuler(rotX, 0, rotZ));
    const model = mat4FromTRS(mat4Create(), [pos.x, pos.y, pos.z], q, s);

    gl.useProgram(this.program);
    gl.uniformMatrix4fv(this.uViewProj, false, viewProj);
    gl.uniformMatrix4fv(this.uModel, false, model);
    gl.uniform1i(this.uSkinned, 0);
    gl.uniform1i(this.uHasTex, 0);
    gl.uniform4fv(this.uBaseColor, colorOverride ?? mesh.color);
    gl.uniform1f(this.uAlpha, alpha);

    gl.bindVertexArray(mesh.vao);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.vertexCount);
    gl.bindVertexArray(null);
  }

  async loadGlb(url: string, targetHeight = 1.66): Promise<LoadedGlbAvatar> {
    const res = await fetch(url);
    const buf = await res.arrayBuffer();
    const view = new DataView(buf);
    const jsonLen = view.getUint32(12, true);
    const jsonStr = new TextDecoder().decode(new Uint8Array(buf, 20, jsonLen));
    const gltf = JSON.parse(jsonStr);
    const binStart = 20 + jsonLen + 8;
    const bin = buf.slice(binStart);
    const gl = this.gl;

    const glTextures: Array<WebGLTexture | null> = [];
    for (const imgDef of gltf.images || []) {
      const bv = gltf.bufferViews[imgDef.bufferView];
      const raw = new Uint8Array(bin, bv.byteOffset || 0, bv.byteLength);
      const blob = new Blob([raw], { type: imgDef.mimeType || "image/jpeg" });
      try {
        const bmp = await createImageBitmap(blob);
        const tex = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        bmp.close();
        glTextures.push(tex);
      } catch {
        glTextures.push(null);
      }
    }

    const nodes: GltfNode[] = (gltf.nodes || []).map((n: any) => ({
      name: n.name || "",
      children: n.children || [],
      mesh: n.mesh,
      skin: n.skin,
      hasMatrix: Array.isArray(n.matrix),
      matrix: n.matrix ? new Float32Array(n.matrix) : mat4Create(),
      translation: n.translation ? [n.translation[0], n.translation[1], n.translation[2]] : [0, 0, 0],
      rotation: n.rotation ? [n.rotation[0], n.rotation[1], n.rotation[2], n.rotation[3]] : [0, 0, 0, 1],
      scale: n.scale ? [n.scale[0], n.scale[1], n.scale[2]] : [1, 1, 1],
    }));

    const scene = gltf.scenes[gltf.scene ?? 0];
    const rootNodes: number[] = scene.nodes || [];
    const worldMats: Mat4[] = nodes.map(() => mat4Create());

    const boneMap: Record<string, number> = {};
    const targetBones = [
      "Hips",
      "Spine",
      "Spine1",
      "Spine2",
      "Neck",
      "Head",
      "LeftShoulder",
      "LeftArm",
      "LeftForeArm",
      "RightShoulder",
      "RightArm",
      "RightForeArm",
      "LeftUpLeg",
      "LeftLeg",
      "LeftFoot",
      "RightUpLeg",
      "RightLeg",
      "RightFoot",
    ];
    for (let ni = 0; ni < nodes.length; ni++) {
      const nm = nodes[ni].name;
      for (const tb of targetBones) {
        if (!boneMap[tb] && (nm.includes(`:${tb}_`) || nm.endsWith(`:${tb}`) || nm === tb)) {
          boneMap[tb] = ni;
        }
      }
    }

    const skins = (gltf.skins || []).map((sk: any) => {
      const joints: number[] = sk.joints || [];
      const invBindMats: Mat4[] = [];
      if (sk.inverseBindMatrices !== undefined) {
        const { data } = readAccessorTyped(gltf, bin, sk.inverseBindMatrices);
        const f = data as Float32Array;
        for (let i = 0; i < joints.length; i++) {
          invBindMats.push(new Float32Array(f.buffer, f.byteOffset + i * 64, 16));
        }
      } else {
        for (let i = 0; i < joints.length; i++) invBindMats.push(mat4Create());
      }
      return { joints, invBindMats };
    });

    const updateBindWorld = (ni: number, parentMat: Mat4) => {
      const nd = nodes[ni];
      const local = nd.hasMatrix
        ? nd.matrix
        : mat4FromTRS(mat4Create(), nd.translation, nd.rotation, nd.scale);
      mat4Multiply(worldMats[ni], parentMat, local);
      for (const c of nd.children) updateBindWorld(c, worldMats[ni]);
    };
    const ident = mat4Create();
    for (const r of rootNodes) updateBindWorld(r, ident);
    const bindWorldQuats: Quat[] = worldMats.map((wm) => quatFromMat4(wm));

    const primitives: DrawPrimitive[] = [];
    let minY = 1e9;
    let maxY = -1e9;

    for (let ni = 0; ni < nodes.length; ni++) {
      const nd = nodes[ni];
      if (nd.mesh === undefined) continue;
      const mesh = gltf.meshes[nd.mesh];
      const skinIdx = nd.skin !== undefined ? nd.skin : -1;

      for (const prim of mesh.primitives) {
        const vao = gl.createVertexArray()!;
        gl.bindVertexArray(vao);

        const posAcc = readAccessorTyped(gltf, bin, prim.attributes.POSITION);
        const posData = posAcc.data as Float32Array;

        const wm = worldMats[ni];
        for (let v = 0; v < posAcc.count; v += 8) {
          const [, wy] = mat4TransformPoint(wm, posData[v * 3], posData[v * 3 + 1], posData[v * 3 + 2]);
          if (wy < minY) minY = wy;
          if (wy > maxY) maxY = wy;
        }

        const bindFloatAttr = (loc: number, data: Float32Array, size: number) => {
          const b = gl.createBuffer()!;
          gl.bindBuffer(gl.ARRAY_BUFFER, b);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        };

        bindFloatAttr(0, posData, 3);

        if (prim.attributes.NORMAL !== undefined) {
          const normAcc = readAccessorTyped(gltf, bin, prim.attributes.NORMAL);
          bindFloatAttr(1, normAcc.data as Float32Array, 3);
        } else {
          const fallbackN = new Float32Array(posAcc.count * 3);
          for (let i = 1; i < fallbackN.length; i += 3) fallbackN[i] = 1;
          bindFloatAttr(1, fallbackN, 3);
        }

        if (prim.attributes.TEXCOORD_0 !== undefined) {
          const uvAcc = readAccessorTyped(gltf, bin, prim.attributes.TEXCOORD_0);
          bindFloatAttr(2, uvAcc.data as Float32Array, 2);
        } else {
          bindFloatAttr(2, new Float32Array(posAcc.count * 2), 2);
        }

        if (prim.attributes.JOINTS_0 !== undefined && prim.attributes.WEIGHTS_0 !== undefined) {
          const jAcc = readAccessorTyped(gltf, bin, prim.attributes.JOINTS_0);
          const jFloat = new Float32Array(jAcc.count * 4);
          for (let i = 0; i < jFloat.length; i++) jFloat[i] = jAcc.data[i];
          bindFloatAttr(3, jFloat, 4);

          const wAcc = readAccessorTyped(gltf, bin, prim.attributes.WEIGHTS_0);
          const wFloat =
            wAcc.componentType === 5126
              ? (wAcc.data as Float32Array)
              : Float32Array.from(wAcc.data, (v) => v / (wAcc.componentType === 5121 ? 255 : 65535));
          bindFloatAttr(4, wFloat, 4);
        } else {
          bindFloatAttr(3, new Float32Array(posAcc.count * 4), 4);
          bindFloatAttr(4, new Float32Array(posAcc.count * 4), 4);
        }

        let hasIndices = false;
        let indexCount = 0;
        let indexType: number = gl.UNSIGNED_SHORT;
        if (prim.indices !== undefined) {
          const idxAcc = readAccessorTyped(gltf, bin, prim.indices);
          const ibo = gl.createBuffer()!;
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idxAcc.data, gl.STATIC_DRAW);
          hasIndices = true;
          indexCount = idxAcc.count;
          indexType = idxAcc.componentType;
        }

        const mat = prim.material !== undefined ? gltf.materials[prim.material] : null;
        const pbr = mat?.pbrMetallicRoughness || {};
        const bcf: [number, number, number, number] = pbr.baseColorFactor || [1, 1, 1, 1];
        let tex: WebGLTexture | null = null;
        if (pbr.baseColorTexture !== undefined) {
          const srcIdx = gltf.textures[pbr.baseColorTexture.index]?.source;
          if (srcIdx !== undefined) tex = glTextures[srcIdx] || null;
        }

        primitives.push({
          vao,
          indexCount,
          indexType,
          hasIndices,
          vertexCount: posAcc.count,
          baseColorFactor: bcf,
          texture: tex,
          nodeIdx: ni,
          skinIdx,
        });
      }
    }

    gl.bindVertexArray(null);

    const rawH = Math.max(0.001, maxY - minY);
    const normScale = targetHeight / rawH;
    const normOffsetY = -minY * normScale;

    const maxJoints = Math.max(1, ...skins.map((s: any) => s.joints.length));
    const jointBuf = new Float32Array(maxJoints * 16);
    const jointTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, jointTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 4, maxJoints, 0, gl.RGBA, gl.FLOAT, jointBuf);

    return {
      nodes,
      rootNodes,
      worldMats,
      bindWorldQuats,
      skins,
      primitives,
      boneMap,
      normScale,
      normOffsetY,
      jointTex,
      jointBuf,
      maxJoints,
    };
  }

  renderAvatar(
    avatar: LoadedGlbAvatar,
    viewProj: Mat4,
    pos: { x: number; y: number; z: number },
    facingYaw: number,
    tiltX: number,
    tiltZ: number,
    squash: number,
    boneOffsets: BonePoseOffsets,
    alpha = 1.0,
    eyewear?: "borge" | "vitorina",
    hipsOffsetY = 0,
  ) {
    const gl = this.gl;

    const tmpLocal = mat4Create();
    const updateNode = (ni: number, parentMat: Mat4) => {
      const nd = avatar.nodes[ni];
      let delta: [number, number, number] | undefined;
      for (const key in boneOffsets) {
        if (avatar.boneMap[key] === ni) {
          delta = boneOffsets[key];
          break;
        }
      }

      if (nd.hasMatrix && !delta) {
        mat4Multiply(avatar.worldMats[ni], parentMat, nd.matrix);
      } else {
        let q = nd.rotation;
        if (delta) {
          const bwq = avatar.bindWorldQuats[ni];
          const worldDelta = quatFromEuler(delta[0], delta[1], delta[2]);
          const localDelta = quatMul(quatMul(quatConj(bwq), worldDelta), bwq);
          q = quatMul(q, localDelta);
        }
        mat4FromTRS(tmpLocal, nd.translation, q, nd.scale);
        mat4Multiply(avatar.worldMats[ni], parentMat, tmpLocal);
      }

      for (const c of nd.children) updateNode(c, avatar.worldMats[ni]);
    };

    const ident = mat4Create();
    for (const r of avatar.rootNodes) updateNode(r, ident);

    const sqY = 1 + squash * 0.08;
    const sqXZ = 1 - squash * 0.04;
    const s = avatar.normScale;
    const rootQ = quatMul(quatFromEuler(0, facingYaw, 0), quatFromEuler(tiltX, 0, tiltZ));
    const charModel = mat4FromTRS(
      mat4Create(),
      [pos.x, pos.y + avatar.normOffsetY * sqY + hipsOffsetY, pos.z],
      rootQ,
      [s * sqXZ, s * sqY, s * sqXZ],
    );

    gl.useProgram(this.program);
    gl.uniformMatrix4fv(this.uViewProj, false, viewProj);
    gl.uniform1f(this.uAlpha, alpha);

    const invMeshWorld = mat4Create();
    const tmpJoint = mat4Create();
    const tmpJoint2 = mat4Create();
    const primModel = mat4Create();
    let uploadedSkin = -2;

    for (const prim of avatar.primitives) {
      if (prim.skinIdx >= 0) {
        if (uploadedSkin !== prim.skinIdx) {
          const skin = avatar.skins[prim.skinIdx];
          mat4Invert(invMeshWorld, avatar.worldMats[prim.nodeIdx]);
          for (let j = 0; j < skin.joints.length; j++) {
            mat4Multiply(tmpJoint, avatar.worldMats[skin.joints[j]], skin.invBindMats[j]);
            mat4Multiply(tmpJoint2, invMeshWorld, tmpJoint);
            avatar.jointBuf.set(tmpJoint2, j * 16);
          }
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, avatar.jointTex);
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 4, avatar.maxJoints, gl.RGBA, gl.FLOAT, avatar.jointBuf);
          gl.uniform1i(this.uJointTex, 0);
          uploadedSkin = prim.skinIdx;
        }
        mat4Multiply(primModel, charModel, avatar.worldMats[prim.nodeIdx]);
        gl.uniformMatrix4fv(this.uModel, false, primModel);
        gl.uniform1i(this.uSkinned, 1);
      } else {
        mat4Multiply(primModel, charModel, avatar.worldMats[prim.nodeIdx]);
        gl.uniformMatrix4fv(this.uModel, false, primModel);
        gl.uniform1i(this.uSkinned, 0);
      }

      gl.uniform4fv(this.uBaseColor, prim.baseColorFactor);
      if (prim.texture) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, prim.texture);
        gl.uniform1i(this.uBaseTex, 1);
        gl.uniform1i(this.uHasTex, 1);
      } else {
        gl.uniform1i(this.uHasTex, 0);
      }

      gl.bindVertexArray(prim.vao);
      if (prim.hasIndices) {
        gl.drawElements(gl.TRIANGLES, prim.indexCount, prim.indexType, 0);
      } else {
        gl.drawArrays(gl.TRIANGLES, 0, prim.vertexCount);
      }
    }

    if (eyewear === "vitorina" && avatar.boneMap["Head"] !== undefined) {
      const headIdx = avatar.boneMap["Head"];
      const headWorld = mat4Multiply(mat4Create(), charModel, avatar.worldMats[headIdx]);
      const hx = headWorld[12];
      const hy = headWorld[13];
      const hz = headWorld[14];
      const headYaw = facingYaw + (boneOffsets["Head"]?.[1] ?? 0);
      const headPitch = tiltX + (boneOffsets["Head"]?.[0] ?? 0);
      const fwdX = Math.sin(headYaw);
      const fwdZ = Math.cos(headYaw);
      const glassesPos = {
        x: hx + fwdX * 0.115,
        y: hy + 0.095,
        z: hz + fwdZ * 0.115,
      };
      this.renderRigidMesh(
        this.vitorinaGlassesMesh,
        viewProj,
        glassesPos,
        headPitch,
        headYaw,
        tiltZ,
        1.15,
        alpha,
      );
      const headAnchor = { x: hx, y: hy, z: hz };
      this.renderRigidMesh(this.vitorinaBraidsDarkMesh, viewProj, headAnchor, headPitch, headYaw, tiltZ, 1.08, alpha);
      this.renderRigidMesh(this.vitorinaBraidsCopperMesh, viewProj, headAnchor, headPitch, headYaw, tiltZ, 1.08, alpha);
      this.renderRigidMesh(this.vitorinaHoopsMesh, viewProj, headAnchor, headPitch, headYaw, tiltZ, 1.08, alpha);
    }

    gl.bindVertexArray(null);
  }
}

export function buildIsometricViewProj(
  vw: number,
  vh: number,
  pitCx: number,
  pitCy: number,
  unit: number,
): Mat4 {
  const cosA = 0.8660254;
  const sinA = 0.51;
  const kX = (2 * cosA * unit) / vw;
  const kY = -(2 * sinA * unit) / vh;
  const kUp = (2 * 0.98 * unit) / vh;
  const tx = (2 * pitCx) / vw - 1;
  const ty = 1 - (2 * pitCy) / vh;

  const kD = -0.045;
  const m = new Float32Array(16);
  m[0] = kX;
  m[1] = kY;
  m[2] = kD;
  m[3] = 0;

  m[4] = 0;
  m[5] = kUp;
  m[6] = kD * 0.25;
  m[7] = 0;

  m[8] = -kX;
  m[9] = kY;
  m[10] = kD;
  m[11] = 0;

  m[12] = tx;
  m[13] = ty;
  m[14] = 0.0;
  m[15] = 1;
  return m;
}
