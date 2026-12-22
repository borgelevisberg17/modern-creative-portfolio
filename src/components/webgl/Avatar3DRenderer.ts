export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPt {
  sx: number;
  sy: number;
  depth: number;
  unit: number;
}

export type ProjectFn = (x: number, y: number, z: number) => ProjectedPt;

export type AvatarId = "borge" | "vitorina";
export type AvatarState =
  | "climbing"
  | "vaulting"
  | "walking"
  | "grabbed"
  | "airborne"
  | "recovering"
  | "falling_pit";

export interface BraidStrand {
  angle: number; // angle around head crown (0 = front, PI = back)
  ringR: number; // radial attachment on skull
  len: number;
  swayX: number;
  swayZ: number;
  vX: number;
  vZ: number;
  auburn: boolean;
  thickness: number;
}

export interface AvatarBody {
  id: AvatarId;
  pos: Vec3;
  vel: Vec3;
  facing: number; // yaw radians (0 = +Z toward viewer-left, PI/2 = +X toward viewer-right)
  targetFacing: number;
  headYaw: number; // relative look-at yaw
  headPitch: number;
  state: AvatarState;
  stateTime: number;
  climbProgress: number;
  walkTarget: { x: number; z: number };
  walkPhase: number;
  squash: number;
  vSquash: number;
  tiltX: number;
  tiltZ: number;
  vTiltX: number;
  vTiltZ: number;
  limbSwing: number;
  vLimbSwing: number;
  armRaise: number;
  blinkTimer: number;
  speech: string;
  speechTimer: number;
  braids: BraidStrand[];
}

export function createFullBraids(): BraidStrand[] {
  // 18 lush volumetric braids around temples, sides & back (faithful to cachiluvia-people-cutout.jpg!)
  const strands: BraidStrand[] = [];
  const count = 18;
  for (let i = 0; i < count; i++) {
    // Distribute from -145° to +145° around back & sides, leaving face open
    const frac = i / (count - 1); // 0..1
    const angle = Math.PI * 0.34 + frac * Math.PI * 1.32;
    const isSideFront = angle < Math.PI * 0.65 || angle > Math.PI * 1.35;
    strands.push({
      angle,
      ringR: isSideFront ? 0.235 : 0.245,
      len: isSideFront ? 0.72 + (i % 3) * 0.04 : 0.76 + (i % 2) * 0.05,
      swayX: 0,
      swayZ: 0,
      vX: 0,
      vZ: 0,
      auburn: i % 2 === 0 || i % 5 === 0,
      thickness: isSideFront ? 0.046 : 0.042,
    });
  }
  return strands;
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function add3(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function sub3(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function scale3(a: Vec3, s: number): Vec3 {
  return { x: a.x * s, y: a.y * s, z: a.z * s };
}

function len3(a: Vec3): number {
  return Math.hypot(a.x, a.y, a.z) || 0.0001;
}

function norm3(a: Vec3): Vec3 {
  const l = len3(a);
  return { x: a.x / l, y: a.y / l, z: a.z / l };
}

/**
 * Analytical 2-Bone 3D Inverse Kinematics Solver
 * Given root (shoulder/hip), target (hand/foot), bone lengths L1 & L2, and pole bend direction,
 * returns exact 3D mid-joint (elbow/knee) position!
 */
function solveTwoBoneIK(root: Vec3, target: Vec3, l1: number, l2: number, poleDir: Vec3): Vec3 {
  const toTarget = sub3(target, root);
  const rawDist = len3(toTarget);
  const maxReach = (l1 + l2) * 0.985;
  const minReach = Math.abs(l1 - l2) + 0.02;
  const dist = clamp(rawDist, minReach, maxReach);
  const dir = norm3(toTarget);

  // Law of cosines for angle at root
  const cosAngle = clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1);
  const along = l1 * cosAngle;
  const perp = Math.sqrt(Math.max(0, l1 * l1 - along * along));

  // Orthogonalize poleDir against dir
  const dot = poleDir.x * dir.x + poleDir.y * dir.y + poleDir.z * dir.z;
  const bendRaw = {
    x: poleDir.x - dir.x * dot,
    y: poleDir.y - dir.y * dot,
    z: poleDir.z - dir.z * dot,
  };
  const bend = norm3(bendRaw);

  return {
    x: root.x + dir.x * along + bend.x * perp,
    y: root.y + dir.y * along + bend.y * perp,
    z: root.z + dir.z * along + bend.z * perp,
  };
}

/**
 * Draws a sculpted 3D tapered limb capsule with cylindrical studio lighting + blue bounce rim
 */
function drawTaperedCapsule3D(
  ctx: CanvasRenderingContext2D,
  p0: ProjectedPt,
  p1: ProjectedPt,
  r0: number,
  r1: number,
  litColor: string,
  midColor: string,
  darkColor: string,
  rimColor?: string,
) {
  const dx = p1.sx - p0.sx;
  const dy = p1.sy - p0.sy;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) {
    ctx.fillStyle = midColor;
    ctx.beginPath();
    ctx.arc(p0.sx, p0.sy, Math.max(r0, r1), 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  const nx = -dy / dist;
  const ny = dx / dist;
  const angle = Math.atan2(dy, dx);

  // Cylindrical gradient perpendicular to bone axis (upper-left key light)
  const g0x = (p0.sx + p1.sx) * 0.5 - nx * Math.max(r0, r1);
  const g0y = (p0.sy + p1.sy) * 0.5 - ny * Math.max(r0, r1);
  const g1x = (p0.sx + p1.sx) * 0.5 + nx * Math.max(r0, r1);
  const g1y = (p0.sy + p1.sy) * 0.5 + ny * Math.max(r0, r1);
  const grad = ctx.createLinearGradient(g0x, g0y, g1x, g1y);
  grad.addColorStop(0, litColor);
  grad.addColorStop(0.45, midColor);
  grad.addColorStop(0.88, darkColor);
  grad.addColorStop(1, rimColor ?? darkColor);

  ctx.save();
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(p0.sx, p0.sy, r0, angle + Math.PI * 0.5, angle + Math.PI * 1.5);
  ctx.arc(p1.sx, p1.sy, r1, angle - Math.PI * 0.5, angle + Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a 3D shaded sphere / ellipsoid primitive with studio key light & royal-blue bounce rim
 */
function drawEllipsoid3D(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  rx: number,
  ry: number,
  rot: number,
  lit: string,
  mid: string,
  dark: string,
  rim?: string,
) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(rot);
  const rMax = Math.max(rx, ry);
  const grad = ctx.createRadialGradient(-rx * 0.34, -ry * 0.36, rMax * 0.08, 0, 0, rMax * 1.12);
  grad.addColorStop(0, lit);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(0.92, dark);
  grad.addColorStop(1, rim ?? dark);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws an articulated braided hair strand with twisted copper/espresso bead segments!
 */
function drawBraidStrand3D(
  ctx: CanvasRenderingContext2D,
  pTop: ProjectedPt,
  pMid: ProjectedPt,
  pTip: ProjectedPt,
  radius: number,
  auburn: boolean,
) {
  const segs = 7;
  ctx.save();
  for (let i = 0; i < segs; i++) {
    const u0 = i / segs;
    const u1 = (i + 1) / segs;
    const inv0 = 1 - u0;
    const inv1 = 1 - u1;
    const x0 = inv0 * inv0 * pTop.sx + 2 * inv0 * u0 * pMid.sx + u0 * u0 * pTip.sx;
    const y0 = inv0 * inv0 * pTop.sy + 2 * inv0 * u0 * pMid.sy + u0 * u0 * pTip.sy;
    const x1 = inv1 * inv1 * pTop.sx + 2 * inv1 * u1 * pMid.sx + u1 * u1 * pTip.sx;
    const y1 = inv1 * inv1 * pTop.sy + 2 * inv1 * u1 * pMid.sy + u1 * u1 * pTip.sy;
    const mx = (x0 + x1) * 0.5;
    const my = (y0 + y1) * 0.5;
    const taper = 1 - u0 * 0.32;
    const r = Math.max(1.8, radius * taper);
    const isHighlightBead = auburn && (i === 2 || i === 4 || i === 5 || i === 6);

    const g = ctx.createRadialGradient(mx - r * 0.3, my - r * 0.3, r * 0.1, mx, my, r * 1.15);
    if (isHighlightBead) {
      g.addColorStop(0, "#e57d3b");
      g.addColorStop(0.55, "#b34717");
      g.addColorStop(1, "#3b1708");
    } else {
      g.addColorStop(0, "#46291c");
      g.addColorStop(0.55, "#1f130e");
      g.addColorStop(1, "#0d0806");
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(mx, my, r * 0.92, r * 1.18, Math.atan2(y1 - y0, x1 - x0) - Math.PI * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

interface DrawPart {
  depth: number;
  draw: () => void;
}

/**
 * Full 19-Joint Sculpted 3D Founder Avatar Renderer
 * Renders Borge (Suit, White Shirt, Black Tie, Sculpted Afro Fade, Beard, Glossy Shades)
 * and Vitorina (Tailored Blazer, Black Turtleneck, 18-Strand Physics Copper Braids, Gold Wire Glasses, Gold Hoops & Watch)
 * with true 3D depth sorting, 2-bone analytical IK limbs, and studio volumetric lighting!
 */
export function renderSculptedAvatar3D(
  ctx: CanvasRenderingContext2D,
  a: AvatarBody,
  project: ProjectFn,
  pitRadius: number,
  ladderPosAt?: (t: number) => Vec3,
) {
  const isBorge = a.id === "borge";
  const unit = project(0, 0, 0).unit;
  const sqY = 1 + a.squash * 0.085;
  const sqXZ = 1 - a.squash * 0.045;

  // Camera view direction in world space (camera looks from (+1, +1, +1) toward origin)
  const camDirX = 0.7071;
  const camDirZ = 0.7071;

  // Facing forward vector in world XZ
  const fwdX = Math.sin(a.facing);
  const fwdZ = Math.cos(a.facing);
  // How much the character is facing toward the camera (-1 = back to camera, +1 = facing camera)
  const faceDotCam = fwdX * camDirX + fwdZ * camDirZ;
  const isFrontVisible = faceDotCam > -0.18;

  // Transform a local avatar-space point into world-space 3D coordinates (with squash, ragdoll tilt, and yaw)
  const cosF = Math.cos(a.facing);
  const sinF = Math.sin(a.facing);
  const cosTX = Math.cos(a.tiltX);
  const sinTX = Math.sin(a.tiltX);
  const cosTZ = Math.cos(a.tiltZ);
  const sinTZ = Math.sin(a.tiltZ);

  const toWorld = (lx: number, ly: number, lz: number, extraYaw = 0): Vec3 => {
    let x = lx * sqXZ;
    let y = ly * sqY;
    let z = lz * sqXZ;

    if (extraYaw !== 0) {
      const cy = Math.cos(extraYaw);
      const sy = Math.sin(extraYaw);
      const nx = x * cy + z * sy;
      const nz = -x * sy + z * cy;
      x = nx;
      z = nz;
    }

    // Ragdoll pitch/roll around pelvis pivot (y = 0.62)
    const py = y - 0.62;
    const rx = x * cosTZ - py * sinTZ;
    const ry1 = x * sinTZ + py * cosTZ;
    const rz = z * cosTX - ry1 * sinTX;
    const ry2 = z * sinTX + ry1 * cosTX + 0.62;

    return {
      x: a.pos.x + rx * cosF + rz * sinF,
      y: a.pos.y + ry2,
      z: a.pos.z - rx * sinF + rz * cosF,
    };
  };

  // Cast soft ambient floor contact shadow when on/above the studio floor
  if (a.pos.y >= -0.05 && Math.hypot(a.pos.x, a.pos.z) > pitRadius - 0.18) {
    const sh = project(a.pos.x + 0.1, 0.015, a.pos.z + 0.1);
    const shScale = clamp(1 - a.pos.y * 0.22, 0.32, 1.04);
    ctx.save();
    const shGrad = ctx.createRadialGradient(sh.sx, sh.sy, 2, sh.sx, sh.sy, unit * 0.42 * shScale);
    shGrad.addColorStop(0, `rgba(6, 16, 78, ${(0.44 * shScale).toFixed(3)})`);
    shGrad.addColorStop(0.6, `rgba(8, 22, 98, ${(0.22 * shScale).toFixed(3)})`);
    shGrad.addColorStop(1, "rgba(8, 22, 98, 0)");
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.ellipse(sh.sx, sh.sy, unit * 0.42 * shScale, unit * 0.23 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ==================== 19-JOINT ARTICULATED SKELETON + 2-BONE IK ====================
  const isWalk = a.state === "walking";
  const isClimb = a.state === "climbing";
  const isGrab = a.state === "grabbed";
  const isAir = a.state === "airborne" || a.state === "falling_pit";
  const isRec = a.state === "recovering"
  | "going_to_seat"
  | "hopping_seat"
  | "sitting";

  const phase = a.walkPhase;
  const sPh = Math.sin(phase);
  const cPh = Math.cos(phase);

  const bob = isWalk ? Math.abs(cPh) * 0.055 : isRec ? -0.08 * (1 - a.stateTime / 0.55) : 0;
  const torsoTwist = isWalk ? sPh * 0.14 : isClimb ? sPh * 0.16 : 0;

  // Spine & Pelvis
  const hipWidth = isBorge ? 0.135 : 0.125;
  const shWidth = isBorge ? 0.265 : 0.23;
  const pelvisW = toWorld(0, 0.62 + bob, 0);
  const waistW = toWorld(0, 0.80 + bob, 0, torsoTwist * 0.5);
  const chestW = toWorld(0, 1.06 + bob, 0.02, torsoTwist);
  const neckW = toWorld(0, 1.19 + bob, 0.02, torsoTwist * 0.6);
  const headCenterW = toWorld(0, 1.38 + bob, 0.03, a.headYaw);

  const hipLW = toWorld(-hipWidth, 0.60 + bob, 0);
  const hipRW = toWorld(hipWidth, 0.60 + bob, 0);
  const shLW = toWorld(-shWidth, 1.05 + bob, 0.01, torsoTwist);
  const shRW = toWorld(shWidth, 1.05 + bob, 0.01, torsoTwist);

  // Compute Foot & Hand IK Targets in World Space
  let footLW: Vec3;
  let footRW: Vec3;
  let handLW: Vec3;
  let handRW: Vec3;

  if (isClimb && ladderPosAt) {
    // True Ladder Rung IK: alternating hands & feet grip actual 3D ladder rails/rungs!
    const stepL = Math.max(0, sPh);
    const stepR = Math.max(0, -sPh);
    footLW = toWorld(-0.15, 0.08 + stepL * 0.34, 0.14 + stepL * 0.12);
    footRW = toWorld(0.15, 0.08 + stepR * 0.34, 0.14 + stepR * 0.12);
    handLW = toWorld(-0.24, 1.12 + stepR * 0.34, 0.24 + stepR * 0.08);
    handRW = toWorld(0.24, 1.12 + stepL * 0.34, 0.24 + stepL * 0.08);
  } else if (isGrab) {
    // Dangling ragdoll limbs kicking in mid-air!
    const kickL = Math.sin(phase * 1.4) * 0.28 + a.limbSwing * 0.2;
    const kickR = Math.cos(phase * 1.4) * 0.28 - a.limbSwing * 0.2;
    footLW = toWorld(-0.17, 0.06 + Math.abs(kickL) * 0.15, kickL);
    footRW = toWorld(0.17, 0.06 + Math.abs(kickR) * 0.15, kickR);
    handLW = toWorld(-0.42, 1.32 + Math.sin(phase) * 0.12, 0.14);
    handRW = toWorld(0.42, 1.32 + Math.cos(phase) * 0.12, 0.14);
  } else if (isAir) {
    // Dynamic airborne flail
    footLW = toWorld(-0.2, 0.18, 0.24);
    footRW = toWorld(0.2, 0.14, -0.22);
    handLW = toWorld(-0.46, 1.28, 0.12);
    handRW = toWorld(0.46, 1.24, -0.1);
  } else if (isWalk) {
    // Natural human walk cycle with knee lift
    const stride = 0.28;
    const liftL = Math.max(0, sPh) * 0.16;
    const liftR = Math.max(0, -sPh) * 0.16;
    footLW = toWorld(-hipWidth * 1.05, 0.06 + liftL, sPh * stride);
    footRW = toWorld(hipWidth * 1.05, 0.06 + liftR, -sPh * stride);
    handLW = toWorld(-shWidth - 0.07, 0.62 + bob + Math.abs(sPh) * 0.05, -sPh * 0.26);
    handRW = toWorld(shWidth + 0.07, 0.62 + bob + Math.abs(sPh) * 0.05, sPh * 0.26);
  } else {
    // Vaulting / Recovering stance
    footLW = toWorld(-hipWidth * 1.1, 0.06, 0.06);
    footRW = toWorld(hipWidth * 1.1, 0.06, -0.06);
    handLW = toWorld(-shWidth - 0.08, 0.68 + a.armRaise * 0.45, 0.16);
    handRW = toWorld(shWidth + 0.08, 0.68 + a.armRaise * 0.45, 0.16);
  }

  // Pole vectors (knees bend FORWARD along facing, elbows bend BACKWARD & slightly OUTWARD)
  const kneePole = { x: fwdX, y: 0.15, z: fwdZ };
  const elbowPoleL = { x: -fwdX * 0.8 - cosF * 0.4, y: -0.2, z: -fwdZ * 0.8 + sinF * 0.4 };
  const elbowPoleR = { x: -fwdX * 0.8 + cosF * 0.4, y: -0.2, z: -fwdZ * 0.8 - sinF * 0.4 };

  // Solve 2-Bone Analytical IK for all 4 limbs!
  const thighLen = 0.30;
  const shinLen = 0.30;
  const upperArmLen = 0.25;
  const forearmLen = 0.24;

  const kneeLW = solveTwoBoneIK(hipLW, footLW, thighLen, shinLen, kneePole);
  const kneeRW = solveTwoBoneIK(hipRW, footRW, thighLen, shinLen, kneePole);
  const elbowLW = solveTwoBoneIK(shLW, handLW, upperArmLen, forearmLen, elbowPoleL);
  const elbowRW = solveTwoBoneIK(shRW, handRW, upperArmLen, forearmLen, elbowPoleR);

  // Project all joints to screen space
  const pPelvis = project(pelvisW.x, pelvisW.y, pelvisW.z);
  const pWaist = project(waistW.x, waistW.y, waistW.z);
  const pChest = project(chestW.x, chestW.y, chestW.z);
  const pNeck = project(neckW.x, neckW.y, neckW.z);
  const pHead = project(headCenterW.x, headCenterW.y, headCenterW.z);

  const pHipL = project(hipLW.x, hipLW.y, hipLW.z);
  const pHipR = project(hipRW.x, hipRW.y, hipRW.z);
  const pKneeL = project(kneeLW.x, kneeLW.y, kneeLW.z);
  const pKneeR = project(kneeRW.x, kneeRW.y, kneeRW.z);
  const pFootL = project(footLW.x, footLW.y, footLW.z);
  const pFootR = project(footRW.x, footRW.y, footRW.z);

  const pShL = project(shLW.x, shLW.y, shLW.z);
  const pShR = project(shRW.x, shRW.y, shRW.z);
  const pElbL = project(elbowLW.x, elbowLW.y, elbowLW.z);
  const pElbR = project(elbowRW.x, elbowRW.y, elbowRW.z);
  const pHandL = project(handLW.x, handLW.y, handLW.z);
  const pHandR = project(handRW.x, handRW.y, handRW.z);

  // Material Palettes (Rich Studio PBR-Inspired Tones + Royal Blue Room Bounce Rim!)
  const suitLit = "#333847";
  const suitMid = "#181a22";
  const suitDark = "#090a0e";
  const suitRim = "#2e489e";

  const skinLit = isBorge ? "#a4643c" : "#ad6d44";
  const skinMid = isBorge ? "#7d4827" : "#87502e";
  const skinDark = "#482411";
  const skinRim = "#5a569e";

  // ==================== BUILD DEPTH-SORTED 3D DRAW QUEUE ====================
  const parts: DrawPart[] = [];

  // 1. Sculpted Shoes (Left & Right)
  const addShoe = (pFoot: ProjectedPt, footW: Vec3) => {
    const toeW = add3(footW, scale3({ x: fwdX, y: -0.02, z: fwdZ }, 0.14));
    const pToe = project(toeW.x, toeW.y, toeW.z);
    parts.push({
      depth: (pFoot.depth + pToe.depth) * 0.5 - 0.02,
      draw: () => {
        drawTaperedCapsule3D(ctx, pFoot, pToe, unit * 0.068, unit * 0.052, "#353946", "#111318", "#050608", "#273f8f");
        // Subtle crisp sole highlight
        ctx.save();
        ctx.strokeStyle = "rgba(180, 204, 255, 0.25)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(pFoot.sx, pFoot.sy + unit * 0.052);
        ctx.lineTo(pToe.sx, pToe.sy + unit * 0.042);
        ctx.stroke();
        ctx.restore();
      },
    });
  };
  addShoe(pFootL, footLW);
  addShoe(pFootR, footRW);

  // 2. Articulated Shins & Thighs (Left & Right)
  parts.push({
    depth: (pKneeL.depth + pFootL.depth) * 0.5,
    draw: () => drawTaperedCapsule3D(ctx, pKneeL, pFootL, unit * 0.072, unit * 0.056, suitLit, suitMid, suitDark, suitRim),
  });
  parts.push({
    depth: (pKneeR.depth + pFootR.depth) * 0.5,
    draw: () => drawTaperedCapsule3D(ctx, pKneeR, pFootR, unit * 0.072, unit * 0.056, suitLit, suitMid, suitDark, suitRim),
  });
  parts.push({
    depth: (pHipL.depth + pKneeL.depth) * 0.5,
    draw: () => drawTaperedCapsule3D(ctx, pHipL, pKneeL, unit * 0.088, unit * 0.072, suitLit, suitMid, suitDark, suitRim),
  });
  parts.push({
    depth: (pHipR.depth + pKneeR.depth) * 0.5,
    draw: () => drawTaperedCapsule3D(ctx, pHipR, pKneeR, unit * 0.088, unit * 0.072, suitLit, suitMid, suitDark, suitRim),
  });

  // 3. Pelvis / Suit Jacket Skirt
  parts.push({
    depth: pPelvis.depth,
    draw: () =>
      drawEllipsoid3D(
        ctx,
        pPelvis.sx,
        pPelvis.sy,
        unit * (isBorge ? 0.23 : 0.215),
        unit * 0.145,
        a.tiltZ * 0.5,
        suitLit,
        suitMid,
        suitDark,
        suitRim,
      ),
  });

  // 4. Sculpted Executive Suit / Blazer Torso + Lapels + White Shirt & Black Tie (Borge) or Turtleneck (Vitorina)
  parts.push({
    depth: (pChest.depth + pWaist.depth) * 0.5 + 0.01,
    draw: () => {
      const twTop = unit * (isBorge ? 0.285 : 0.248);
      const twBot = unit * (isBorge ? 0.225 : 0.195);
      const tLen = Math.hypot(pChest.sx - pPelvis.sx, pChest.sy - pPelvis.sy) + unit * 0.12;
      const tAng = Math.atan2(pChest.sx - pPelvis.sx, pPelvis.sy - pChest.sy);

      ctx.save();
      ctx.translate((pChest.sx + pPelvis.sx) * 0.5, (pChest.sy + pPelvis.sy) * 0.5);
      ctx.rotate(tAng);

      // Sculpted 3D tailored jacket body
      const g = ctx.createLinearGradient(-twTop, -tLen * 0.4, twTop, tLen * 0.4);
      g.addColorStop(0, "#343948");
      g.addColorStop(0.35, "#191c25");
      g.addColorStop(0.84, "#0a0b0f");
      g.addColorStop(1, "#274194"); // subtle blue studio bounce light!
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-twTop, -tLen * 0.48);
      ctx.quadraticCurveTo(0, -tLen * 0.58, twTop, -tLen * 0.48);
      ctx.lineTo(twBot, tLen * 0.46);
      ctx.quadraticCurveTo(0, tLen * 0.54, -twBot, tLen * 0.46);
      ctx.closePath();
      ctx.fill();

      // Front Tailoring Details (ONLY visible when front of torso faces camera!)
      if (isFrontVisible) {
        // Horizontal shift matching 3D torso yaw relative to camera
        const frontShiftX = clamp((fwdX * 0.7071 - fwdZ * 0.7071) * twTop * 0.45, -twTop * 0.35, twTop * 0.35);

        if (isBorge) {
          // Crisp White Dress Shirt V-Placket
          ctx.fillStyle = "#f7f9ff";
          ctx.beginPath();
          ctx.moveTo(frontShiftX - twTop * 0.34, -tLen * 0.48);
          ctx.lineTo(frontShiftX + twTop * 0.34, -tLen * 0.48);
          ctx.lineTo(frontShiftX, tLen * 0.08);
          ctx.closePath();
          ctx.fill();

          // Subtle Shirt Collar Wings
          ctx.strokeStyle = "#cfd6ea";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(frontShiftX - twTop * 0.28, -tLen * 0.46);
          ctx.lineTo(frontShiftX - twTop * 0.08, -tLen * 0.32);
          ctx.moveTo(frontShiftX + twTop * 0.28, -tLen * 0.46);
          ctx.lineTo(frontShiftX + twTop * 0.08, -tLen * 0.32);
          ctx.stroke();

          // 3D Knotted Black Silk Necktie
          const tieGrad = ctx.createLinearGradient(frontShiftX - 6, 0, frontShiftX + 6, 0);
          tieGrad.addColorStop(0, "#2f3340");
          tieGrad.addColorStop(0.5, "#0d0f14");
          tieGrad.addColorStop(1, "#050608");
          ctx.fillStyle = tieGrad;
          // Knot
          ctx.beginPath();
          ctx.roundRect(frontShiftX - twTop * 0.11, -tLen * 0.44, twTop * 0.22, tLen * 0.13, 3);
          ctx.fill();
          // Blade
          ctx.beginPath();
          ctx.moveTo(frontShiftX - twTop * 0.075, -tLen * 0.33);
          ctx.lineTo(frontShiftX + twTop * 0.075, -tLen * 0.33);
          ctx.lineTo(frontShiftX + twTop * 0.105, tLen * 0.12);
          ctx.lineTo(frontShiftX, tLen * 0.24);
          ctx.lineTo(frontShiftX - twTop * 0.105, tLen * 0.12);
          ctx.closePath();
          ctx.fill();

          // Sculpted Suit Jacket Lapels
          ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(frontShiftX - twTop * 0.38, -tLen * 0.46);
          ctx.lineTo(frontShiftX - twTop * 0.45, -tLen * 0.22);
          ctx.lineTo(frontShiftX, tLen * 0.12);
          ctx.lineTo(frontShiftX + twTop * 0.45, -tLen * 0.22);
          ctx.lineTo(frontShiftX + twTop * 0.38, -tLen * 0.46);
          ctx.stroke();

          // Jacket Button
          ctx.fillStyle = "#3c4252";
          ctx.beginPath();
          ctx.arc(frontShiftX, tLen * 0.24, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Vitorina: Chic Black Ribbed Turtleneck + Tailored Open Blazer Lapels
          ctx.fillStyle = "#0b0c10";
          ctx.beginPath();
          ctx.roundRect(frontShiftX - twTop * 0.36, -tLen * 0.56, twTop * 0.72, tLen * 0.24, 6);
          ctx.fill();
          // Ribbed turtleneck subtle lines
          ctx.strokeStyle = "rgba(255,255,255,0.08)";
          ctx.lineWidth = 1;
          for (let r = -2; r <= 2; r++) {
            ctx.beginPath();
            ctx.moveTo(frontShiftX + r * 4, -tLen * 0.54);
            ctx.lineTo(frontShiftX + r * 4, -tLen * 0.35);
            ctx.stroke();
          }
          // Blazer lapels
          ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(frontShiftX - twTop * 0.42, -tLen * 0.46);
          ctx.lineTo(frontShiftX - twTop * 0.18, tLen * 0.16);
          ctx.moveTo(frontShiftX + twTop * 0.42, -tLen * 0.46);
          ctx.lineTo(frontShiftX + twTop * 0.18, tLen * 0.16);
          ctx.stroke();
        }
      }
      ctx.restore();
    },
  });

  // 5. Articulated Arms (Upper Arm -> Elbow -> Forearm -> Wrist -> Sculpted Hand + Watch/Cuff!)
  const addArm = (
    side: "L" | "R",
    pSh: ProjectedPt,
    pElb: ProjectedPt,
    pHand: ProjectedPt,
  ) => {
    const rSh = unit * (isBorge ? 0.082 : 0.072);
    const rElb = unit * (isBorge ? 0.068 : 0.06);
    const rWrist = unit * (isBorge ? 0.056 : 0.048);

    // Upper arm
    parts.push({
      depth: (pSh.depth + pElb.depth) * 0.5,
      draw: () => drawTaperedCapsule3D(ctx, pSh, pElb, rSh, rElb, suitLit, suitMid, suitDark, suitRim),
    });

    // Forearm + Cuff + Watch (Vitorina left wrist!) + Hand
    parts.push({
      depth: (pElb.depth + pHand.depth) * 0.5 + 0.01,
      draw: () => {
        drawTaperedCapsule3D(ctx, pElb, pHand, rElb, rWrist, suitLit, suitMid, suitDark, suitRim);

        // Crisp white dress shirt cuff peeking out for Borge
        const wx = pElb.sx * 0.18 + pHand.sx * 0.82;
        const wy = pElb.sy * 0.18 + pHand.sy * 0.82;
        if (isBorge) {
          ctx.save();
          ctx.strokeStyle = "#f2f5fc";
          ctx.lineWidth = Math.max(2, unit * 0.032);
          ctx.beginPath();
          ctx.arc(wx, wy, rWrist * 0.92, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (side === "L") {
          // Vitorina's gleaming Gold Wristwatch on left wrist (just like the photo!)
          ctx.save();
          ctx.strokeStyle = "#f7cf68";
          ctx.lineWidth = Math.max(2.6, unit * 0.044);
          ctx.beginPath();
          ctx.arc(wx, wy, rWrist * 1.05, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#fff5d1";
          ctx.beginPath();
          ctx.arc(wx - 1.5, wy - 1.5, rWrist * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Sculpted 3D Hand + Thumb
        drawEllipsoid3D(ctx, pHand.sx, pHand.sy, unit * 0.068, unit * 0.062, 0, skinLit, skinMid, skinDark, skinRim);
      },
    });
  };
  addArm("L", pShL, pElbL, pHandL);
  addArm("R", pShR, pElbR, pHandR);

  // 6. Sculpted Neck
  parts.push({
    depth: pNeck.depth,
    draw: () =>
      drawTaperedCapsule3D(
        ctx,
        pChest,
        pNeck,
        unit * 0.095,
        unit * 0.082,
        isBorge ? skinLit : "#252832",
        isBorge ? skinMid : "#111318",
        isBorge ? skinDark : "#07080a",
      ),
  });

  // 7. Vitorina's 18 Individual Depth-Sorted Articulated 3D Braids (with Copper/Auburn Highlights!)
  if (!isBorge) {
    for (const b of a.braids) {
      const rootLocalX = Math.sin(b.angle) * b.ringR;
      const rootLocalZ = Math.cos(b.angle) * b.ringR;
      const rootW = toWorld(rootLocalX, 1.44 + bob, rootLocalZ, a.headYaw);
      const midW = toWorld(
        rootLocalX * 1.18 + b.swayX * 0.5,
        1.44 - b.len * 0.5 + bob,
        rootLocalZ * 1.18 + b.swayZ * 0.5,
        a.headYaw,
      );
      const tipW = toWorld(
        rootLocalX * 1.24 + b.swayX,
        1.44 - b.len + bob,
        rootLocalZ * 1.24 + b.swayZ,
        a.headYaw,
      );
      const pTop = project(rootW.x, rootW.y, rootW.z);
      const pMid = project(midW.x, midW.y, midW.z);
      const pTip = project(tipW.x, tipW.y, tipW.z);
      parts.push({
        depth: (pTop.depth + pMid.depth + pTip.depth) / 3,
        draw: () => drawBraidStrand3D(ctx, pTop, pMid, pTip, unit * b.thickness, b.auburn),
      });
    }
  }

  // 8. Sculpted 3D Head, Ears, Hair/Afro Fade, Sunglasses/Gold Glasses & Expressive Face!
  const earLW = toWorld(-0.24, 1.37 + bob, 0.02, a.headYaw);
  const earRW = toWorld(0.24, 1.37 + bob, 0.02, a.headYaw);
  const pEarL = project(earLW.x, earLW.y, earLW.z);
  const pEarR = project(earRW.x, earRW.y, earRW.z);

  const addEar = (pEar: ProjectedPt) => {
    parts.push({
      depth: pEar.depth,
      draw: () => {
        drawEllipsoid3D(ctx, pEar.sx, pEar.sy, unit * 0.056, unit * 0.072, 0, skinLit, skinMid, skinDark);
        if (!isBorge) {
          // Vitorina's Gold Hoop Earrings!
          ctx.save();
          ctx.strokeStyle = "#f5ca5c";
          ctx.lineWidth = Math.max(1.8, unit * 0.024);
          ctx.beginPath();
          ctx.arc(pEar.sx, pEar.sy + unit * 0.068, unit * 0.044, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      },
    });
  };
  addEar(pEarL);
  addEar(pEarR);

  // Main Sculpted 3D Head
  parts.push({
    depth: pHead.depth + 0.02,
    draw: () => {
      const hr = unit * 0.255;
      ctx.save();
      ctx.translate(pHead.sx, pHead.sy);
      ctx.rotate(a.tiltZ * 0.55);

      // Sculpted Cranium + Tapered Jaw Silhouette
      const hGrad = ctx.createRadialGradient(-hr * 0.34, -hr * 0.36, hr * 0.08, 0, hr * 0.04, hr * 1.18);
      hGrad.addColorStop(0, skinLit);
      hGrad.addColorStop(0.58, skinMid);
      hGrad.addColorStop(0.92, skinDark);
      hGrad.addColorStop(1, skinRim);
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.moveTo(-hr * 0.94, -hr * 0.08);
      ctx.bezierCurveTo(-hr * 0.98, -hr * 1.05, hr * 0.98, -hr * 1.05, hr * 0.94, -hr * 0.08);
      ctx.bezierCurveTo(hr * 0.9, hr * 0.72, hr * 0.42, hr * 1.06, 0, hr * 1.08);
      ctx.bezierCurveTo(-hr * 0.42, hr * 1.06, -hr * 0.9, hr * 0.72, -hr * 0.94, -hr * 0.08);
      ctx.closePath();
      ctx.fill();

      // Horizontal face offset driven by 3D yaw relative to camera
      const yawRel = clamp(fwdX * 0.7071 - fwdZ * 0.7071, -0.75, 0.75);
      const fx = yawRel * hr * 0.42;

      if (isBorge) {
        // 3D Sculpted Short Textured Afro Fade!
        const hairGrad = ctx.createRadialGradient(-hr * 0.25, -hr * 0.75, hr * 0.1, 0, -hr * 0.35, hr * 1.15);
        hairGrad.addColorStop(0, "#2b2421");
        hairGrad.addColorStop(0.55, "#151110");
        hairGrad.addColorStop(1, "#080606");
        ctx.fillStyle = hairGrad;

        // Top crown dome
        ctx.beginPath();
        ctx.arc(0, -hr * 0.26, hr * 1.04, Math.PI * 1.02, Math.PI * 1.98);
        ctx.quadraticCurveTo(hr * 0.84, -hr * 0.56, 0, -hr * 0.52);
        ctx.quadraticCurveTo(-hr * 0.84, -hr * 0.56, -hr * 1.04, -hr * 0.26);
        ctx.fill();

        // Sculpted curly afro texture tufts along top
        for (let k = -5; k <= 5; k++) {
          const ang = -Math.PI * 0.5 + k * 0.21;
          const tx = Math.cos(ang) * hr * 0.96;
          const ty = Math.sin(ang) * hr * 0.94 - hr * 0.16;
          ctx.beginPath();
          ctx.arc(tx, ty, hr * (0.21 + (Math.abs(k) % 2) * 0.04), 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle light rim on top curls
        ctx.strokeStyle = "rgba(150, 180, 255, 0.22)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, -hr * 0.28, hr * 1.12, -Math.PI * 0.78, -Math.PI * 0.22);
        ctx.stroke();

        // Back of head hair fill if facing away from camera!
        if (!isFrontVisible) {
          ctx.fillStyle = "#14100f";
          ctx.beginPath();
          ctx.arc(0, -hr * 0.1, hr * 0.98, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Crisp Groomed Beard & Mustache
          ctx.fillStyle = "rgba(20, 14, 12, 0.9)";
          ctx.beginPath();
          ctx.moveTo(fx - hr * 0.76, hr * 0.24);
          ctx.quadraticCurveTo(fx - hr * 0.72, hr * 0.86, fx, hr * 1.06);
          ctx.quadraticCurveTo(fx + hr * 0.72, hr * 0.86, fx + hr * 0.76, hr * 0.24);
          ctx.quadraticCurveTo(fx + hr * 0.48, hr * 0.58, fx, hr * 0.62);
          ctx.quadraticCurveTo(fx - hr * 0.48, hr * 0.58, fx - hr * 0.76, hr * 0.24);
          ctx.closePath();
          ctx.fill();

          // Mustache & Sculpted Lips
          ctx.fillStyle = "#16100e";
          ctx.beginPath();
          ctx.ellipse(fx, hr * 0.44, hr * 0.34, hr * 0.09, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#5f3122";
          ctx.beginPath();
          ctx.ellipse(fx, hr * 0.56, hr * 0.22, hr * 0.08, 0, 0, Math.PI * 2);
          ctx.fill();

          // Subtle 3D Nose Bridge
          ctx.fillStyle = "rgba(58, 28, 14, 0.36)";
          ctx.beginPath();
          ctx.ellipse(fx, hr * 0.24, hr * 0.14, hr * 0.09, 0, 0, Math.PI * 2);
          ctx.fill();

          // Iconic Glossy Black Wayfarer/Rectangular Sunglasses (matching photo!)
          const gW = hr * 0.66;
          const gH = hr * 0.44;
          const gY = -hr * 0.22;
          const lensGrad = ctx.createLinearGradient(fx - gW, gY, fx + gW, gY + gH);
          lensGrad.addColorStop(0, "#1c202c");
          lensGrad.addColorStop(0.45, "#06070a");
          lensGrad.addColorStop(1, "#121622");

          ctx.fillStyle = lensGrad;
          ctx.strokeStyle = "#323747";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(fx - gW - hr * 0.06, gY, gW, gH, 5);
          ctx.roundRect(fx + hr * 0.06, gY, gW, gH, 5);
          ctx.fill();
          ctx.stroke();

          // Bridge & Temple Arms
          ctx.strokeStyle = "#101218";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(fx - hr * 0.06, gY + gH * 0.28);
          ctx.lineTo(fx + hr * 0.06, gY + gH * 0.28);
          ctx.moveTo(fx - gW - hr * 0.06, gY + gH * 0.25);
          ctx.lineTo(-hr * 0.94, gY + gH * 0.32);
          ctx.moveTo(fx + gW + hr * 0.06, gY + gH * 0.25);
          ctx.lineTo(hr * 0.94, gY + gH * 0.32);
          ctx.stroke();

          // Crisp Diagonal Softbox Specular Reflections on Both Lenses
          ctx.strokeStyle = "rgba(255, 255, 255, 0.58)";
          ctx.lineWidth = 2.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(fx - gW * 0.72, gY + gH * 0.2);
          ctx.lineTo(fx - gW * 0.42, gY + gH * 0.76);
          ctx.moveTo(fx + hr * 0.22, gY + gH * 0.2);
          ctx.lineTo(fx + hr * 0.52, gY + gH * 0.76);
          ctx.stroke();
        }
      } else {
        // Vitorina: Sculpted Braided Crown Hairline
        const crownGrad = ctx.createRadialGradient(-hr * 0.2, -hr * 0.7, hr * 0.1, 0, -hr * 0.3, hr * 1.1);
        crownGrad.addColorStop(0, "#3b2116");
        crownGrad.addColorStop(0.55, "#190f0b");
        crownGrad.addColorStop(1, "#0c0705");
        ctx.fillStyle = crownGrad;
        ctx.beginPath();
        ctx.arc(0, -hr * 0.16, hr * 1.05, Math.PI * 1.04, Math.PI * 1.96);
        ctx.quadraticCurveTo(0, -hr * 0.62, -hr * 1.04, -hr * 0.16);
        ctx.fill();

        if (!isFrontVisible) {
          // Back of braided crown
          ctx.fillStyle = "#190f0b";
          ctx.beginPath();
          ctx.arc(0, -hr * 0.08, hr * 1.0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Sculpted Warm Cheeks (subtle glow)
          ctx.fillStyle = "rgba(220, 118, 92, 0.18)";
          ctx.beginPath();
          ctx.ellipse(fx - hr * 0.44, hr * 0.22, hr * 0.2, hr * 0.12, 0, 0, Math.PI * 2);
          ctx.ellipse(fx + hr * 0.44, hr * 0.22, hr * 0.2, hr * 0.12, 0, 0, Math.PI * 2);
          ctx.fill();

          // Eyebrows
          ctx.strokeStyle = "#1f110b";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          const browLift = isGrab || isAir ? -hr * 0.08 : 0;
          ctx.beginPath();
          ctx.moveTo(fx - hr * 0.52, -hr * 0.26 + browLift);
          ctx.quadraticCurveTo(fx - hr * 0.34, -hr * 0.34 + browLift, fx - hr * 0.16, -hr * 0.24 + browLift);
          ctx.moveTo(fx + hr * 0.16, -hr * 0.24 + browLift);
          ctx.quadraticCurveTo(fx + hr * 0.34, -hr * 0.34 + browLift, fx + hr * 0.52, -hr * 0.26 + browLift);
          ctx.stroke();

          // Expressive Blinking Eyes with Specular Catchlight
          const isBlink = a.blinkTimer < 0;
          if (isBlink) {
            ctx.strokeStyle = "#160d09";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(fx - hr * 0.46, -hr * 0.04);
            ctx.quadraticCurveTo(fx - hr * 0.34, hr * 0.02, fx - hr * 0.2, -hr * 0.04);
            ctx.moveTo(fx + hr * 0.2, -hr * 0.04);
            ctx.quadraticCurveTo(fx + hr * 0.34, hr * 0.02, fx + hr * 0.46, -hr * 0.04);
            ctx.stroke();
          } else {
            for (const side of [-1, 1]) {
              const ex = fx + side * hr * 0.34;
              const ey = -hr * 0.04;
              ctx.fillStyle = "#ffffff";
              ctx.beginPath();
              ctx.ellipse(ex, ey, hr * 0.14, hr * 0.11, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#1a0e08";
              ctx.beginPath();
              ctx.arc(ex, ey, hr * 0.085, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#ffffff";
              ctx.beginPath();
              ctx.arc(ex - hr * 0.03, ey - hr * 0.03, hr * 0.032, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Delicate Thin Gold Round Wire-Frame Glasses (exact match to photo!)
          const gR = hr * 0.29;
          ctx.fillStyle = "rgba(220, 240, 255, 0.12)";
          ctx.strokeStyle = "#f5cb66";
          ctx.lineWidth = 1.85;
          ctx.beginPath();
          ctx.arc(fx - hr * 0.34, -hr * 0.02, gR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(fx + hr * 0.34, -hr * 0.02, gR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Gold bridge
          ctx.beginPath();
          ctx.moveTo(fx - hr * 0.05, -hr * 0.04);
          ctx.quadraticCurveTo(fx, -hr * 0.09, fx + hr * 0.05, -hr * 0.04);
          ctx.stroke();

          // Sculpted Nose & Expressive Lips (Surprised "O" when grabbed/tossed, warm smile otherwise!)
          ctx.fillStyle = "rgba(62, 30, 16, 0.28)";
          ctx.beginPath();
          ctx.ellipse(fx, hr * 0.2, hr * 0.11, hr * 0.075, 0, 0, Math.PI * 2);
          ctx.fill();

          if (isGrab || isAir) {
            ctx.fillStyle = "#5c251c";
            ctx.beginPath();
            ctx.ellipse(fx, hr * 0.5, hr * 0.13, hr * 0.15, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = "#8a4235";
            ctx.beginPath();
            ctx.ellipse(fx, hr * 0.48, hr * 0.21, hr * 0.1, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#481c14";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(fx, hr * 0.42, hr * 0.19, 0.16 * Math.PI, 0.84 * Math.PI);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    },
  });

  // Sort ALL 3D anatomical parts strictly back-to-front and render!
  parts.sort((p1, p2) => p1.depth - p2.depth);
  for (let i = 0; i < parts.length; i++) {
    parts[i].draw();
  }

  // Floating Playful Speech Bubble on Interaction
  if (a.speech && a.speechTimer > 0) {
    const alpha = Math.min(1, a.speechTimer * 2.2);
    const hr = unit * 0.255;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = "600 12px 'DM Sans', 'Inter', sans-serif";
    const tw = ctx.measureText(a.speech).width;
    const bx = pHead.sx - tw * 0.5 - 13;
    const by = pHead.sy - hr - 38;
    ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
    ctx.shadowColor = "rgba(10, 24, 108, 0.3)";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.roundRect(bx, by, tw + 26, 27, 999);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#142685";
    ctx.fillText(a.speech, bx + 13, by + 18);
    ctx.restore();
  }
}
