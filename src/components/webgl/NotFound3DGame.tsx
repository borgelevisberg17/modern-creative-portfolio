import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useChristmasSeason } from "@/lib/holiday-theme";
import {
  createFullBraids,
  renderSculptedAvatar3D,
  type AvatarBody,
  type AvatarId,
  type Vec3,
} from "@/components/webgl/Avatar3DRenderer";
import {
  GlbSkinnedRenderer,
  buildIsometricViewProj,
  type BonePoseOffsets,
  type LoadedGlbAvatar,
} from "@/components/webgl/GlbSkinnedRenderer";

interface Ripple {
  x: number;
  z: number;
  radius: number;
  alpha: number;
}

interface FourBody {
  side: "left" | "right";
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rotY: number;
  vRotY: number;
  tiltX: number;
  tiltZ: number;
  vTiltX: number;
  vTiltZ: number;
  radius: number;
  seatFacing: number;
  inPitTimer: number;
}

interface LadderBody {
  mode: "in_pit" | "grabbed" | "floor";
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vRotY: number;
}

interface DialogueBeat {
  speaker: AvatarId;
  text: string;
  mode: "chat" | "signal";
  duration: number;
}

type GrabTarget =
  | { kind: "none" }
  | { kind: "avatar"; idx: number }
  | { kind: "four"; idx: number }
  | { kind: "ladder" };

const PIT_RADIUS = 1.15;
const ROOM_BOUND_MIN_X = -3.55;
const ROOM_BOUND_MAX_X = 3.55;
const ROOM_BOUND_MIN_Z = -3.35;
const ROOM_BOUND_MAX_Z = 2.45;
const GRAVITY = -25.0;

const SPEECH_GRAB = ["Ei!", "Olha o fato!", "Onde vamos?", "Calma!", "Ops!"];
const SPEECH_BOUNCE = ["Ufa!", "404!", "Ai!", "Bateu no 4!"];
const SPEECH_PIT = ["Outra vez?!", "Whoaaa!", "A escada!"];
const SPEECH_TOP = ["Chegámos!", "Vamos sentar no 4!", "Ufa, saímos!"];
const SPEECH_NO_LADDER = ["Ei, devolve a escada!", "Sem escada não dá!", "Põe a escada no buraco!"];

const SEAT_SCRIPT: DialogueBeat[] = [
  {
    speaker: "borge",
    text: "Vitorina, esta página 404 sumiu mesmo!",
    mode: "chat",
    duration: 3.1,
  },
  {
    speaker: "vitorina",
    text: "Pois foi! Vamos avisar para voltar ao início.",
    mode: "chat",
    duration: 3.1,
  },
  {
    speaker: "borge",
    text: "Ei! Estás numa página de erro ↓",
    mode: "signal",
    duration: 3.3,
  },
  {
    speaker: "vitorina",
    text: "Clica em Voltar ao Início ali em baixo ↓",
    mode: "signal",
    duration: 3.5,
  },
  {
    speaker: "vitorina",
    text: "Podes mover os 4s ou tirar a escada!",
    mode: "chat",
    duration: 3.2,
  },
  {
    speaker: "borge",
    text: "Mas a saída para a página principal é ali ↓",
    mode: "signal",
    duration: 3.4,
  },
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function turnToward(current: number, target: number, maxStep: number) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + clamp(diff, -maxStep, maxStep);
}

function createAvatar(id: AvatarId, initialClimb: number): AvatarBody {
  return {
    id,
    pos: { x: 0.56, y: -2.05 + initialClimb * 2.05, z: -0.04 },
    vel: { x: 0, y: 0, z: 0 },
    facing: -Math.PI * 0.75,
    targetFacing: -Math.PI * 0.75,
    headYaw: 0,
    headPitch: 0,
    state: "climbing",
    stateTime: 0,
    climbProgress: initialClimb,
    walkTarget: { x: id === "borge" ? -1.15 : 1.15, z: id === "borge" ? 1.05 : -0.65 },
    walkPhase: id === "borge" ? 0 : Math.PI,
    squash: 0,
    vSquash: 0,
    tiltX: 0,
    tiltZ: 0,
    vTiltX: 0,
    vTiltZ: 0,
    limbSwing: 0,
    vLimbSwing: 0,
    armRaise: 0,
    blinkTimer: 2 + Math.random() * 3,
    speech: "",
    speechTimer: 0,
    braids: id === "vitorina" ? createFullBraids() : [],
  };
}

/**
 * Calibrated Anatomical Pose + Hips Grounding Engine:
 * - Neutralizes Vitorina's wide warrior-stance bind pose into a poised executive stance
 * - Produces natural heel-to-toe walking with double-frequency hip bob & ankle articulation
 * - Grounds hips flush onto the 3D "4" top surface when seated (hipsOffsetY = -0.44, zero floating!)
 * - Syncs rung-by-rung climbing hands & feet to the physical wooden ladder rungs
 */
function computePoseAndHips(
  a: AvatarBody,
  isSignaling: boolean,
  isTalking: boolean,
  lookTowardPartnerYaw: number,
  moveSpeed = 1,
): { pose: BonePoseOffsets; hipsOffsetY: number } {
  const s = Math.sin(a.walkPhase);
  const c = Math.cos(a.walkPhase);
  // Stance neutralization for Vitorina (her source .glb bind pose has a wide crouching warrior stance)
  const isV = a.id === "vitorina";
  const hipAdduct = isV ? 0.14 : 0.02;
  const kneeBias = isV ? -0.22 : 0.0;

  if (a.state === "sitting") {
    const legSwing = Math.sin(a.stateTime * 2.0 + (isV ? 1.5 : 0)) * 0.1;
    const talkGest = isTalking ? Math.sin(a.stateTime * 5.8) * 0.18 : 0;
    const wave = isSignaling ? Math.sin(a.stateTime * 7.2) * 0.22 : 0;
    const pointBob = isSignaling ? Math.sin(a.stateTime * 4.8) * 0.09 : 0;
    const isLeftSeat = a.id === "borge";

    return {
      // Exact pelvis-to-sole drop so glutes & thighs rest DEAD FLUSH on top of the beveled 3D "4" (y=0.46)
      hipsOffsetY: isV ? -0.71 : -0.75,
      pose: {
        Spine: [isSignaling ? 0.1 : 0.04, isTalking ? lookTowardPartnerYaw * 0.26 : 0, 0],
        Spine2: [0.03, isTalking ? lookTowardPartnerYaw * 0.2 : 0, 0],
        Head: [
          isSignaling ? 0.14 : Math.sin(a.stateTime * 2.2) * 0.035,
          isSignaling ? a.headYaw * 0.45 : isTalking ? lookTowardPartnerYaw : a.headYaw,
          0,
        ],
        LeftArm: isSignaling
          ? isLeftSeat
            ? [-2.18 + wave, 0.08, -0.32]
            : [-0.54 + pointBob, 0.18, -0.14]
          : [-0.26 + talkGest, 0.08, -0.08],
        LeftForeArm: isSignaling
          ? isLeftSeat
            ? [-0.42 + wave * 0.35, 0, 0]
            : [-0.14, 0, 0]
          : [-0.62 - Math.abs(talkGest) * 0.3, 0, 0],
        RightArm: isSignaling
          ? isLeftSeat
            ? [-0.54 + pointBob, -0.18, 0.14]
            : [-2.18 + wave, -0.08, 0.32]
          : [-0.26 - talkGest, -0.08, 0.08],
        RightForeArm: isSignaling
          ? isLeftSeat
            ? [-0.14, 0, 0]
            : [-0.42 + wave * 0.35, 0, 0]
          : [-0.62 - Math.abs(talkGest) * 0.3, 0, 0],
        LeftUpLeg: [isV ? -1.42 : -1.54, 0, -hipAdduct],
        LeftLeg: [1.46 + kneeBias + legSwing, 0, 0],
        LeftFoot: [0.12, 0, 0],
        RightUpLeg: [isV ? -1.42 : -1.54, 0, hipAdduct],
        RightLeg: [1.46 + kneeBias - legSwing, 0, 0],
        RightFoot: [0.12, 0, 0],
      },
    };
  }

  if (a.state === "hopping_seat") {
    const u = clamp(a.stateTime / 0.46, 0, 1);
    const arc = Math.sin(u * Math.PI);
    return {
      hipsOffsetY: (isV ? -0.71 : -0.75) * smoothstep(u),
      pose: {
        Spine: [0.16 * arc, 0, 0],
        Head: [-0.06 * arc, 0, 0],
        LeftArm: [-0.68 * arc, 0, -0.2 * arc],
        RightArm: [-0.68 * arc, 0, 0.2 * arc],
        LeftUpLeg: [-0.68 * arc - 0.72 * u, 0, -hipAdduct],
        LeftLeg: [0.88 * arc + 0.5 * u + kneeBias, 0, 0],
        RightUpLeg: [-0.64 * arc - 0.72 * u, 0, hipAdduct],
        RightLeg: [0.84 * arc + 0.5 * u + kneeBias, 0, 0],
      },
    };
  }

  if (a.state === "climbing") {
    // Rung-synced alternating hand & foot placement
    const reachL = Math.max(0, s);
    const reachR = Math.max(0, -s);
    return {
      hipsOffsetY: -0.04 + Math.abs(s) * 0.03,
      pose: {
        Spine: [0.12, 0, s * 0.04],
        Head: [-0.26, s * 0.06, 0],
        LeftArm: [-1.32 - reachL * 0.55, 0, -0.08],
        LeftForeArm: [-0.45 - reachR * 0.55, 0, 0],
        RightArm: [-1.32 - reachR * 0.55, 0, 0.08],
        RightForeArm: [-0.45 - reachL * 0.55, 0, 0],
        LeftUpLeg: [-0.45 - reachR * 0.62, 0, -hipAdduct * 0.6],
        LeftLeg: [0.52 + reachR * 0.68 + kneeBias, 0, 0],
        RightUpLeg: [-0.45 - reachL * 0.62, 0, hipAdduct * 0.6],
        RightLeg: [0.52 + reachL * 0.68 + kneeBias, 0, 0],
      },
    };
  }

  if (a.state === "vaulting") {
    // Smooth 2-phase pit exit: Phase 1 pulls torso over rim; Phase 2 stands cleanly onto studio floor
    const u = clamp(a.stateTime / 0.58, 0, 1);
    const p1 = smoothstep(clamp(u / 0.55, 0, 1));
    const p2 = smoothstep(clamp((u - 0.5) / 0.5, 0, 1));
    const crouch = p1 * (1 - p2);
    return {
      hipsOffsetY: -0.18 * crouch,
      pose: {
        Spine: [0.34 * crouch, 0, 0],
        Head: [-0.14 * crouch, 0, 0],
        LeftArm: [-1.15 * (1 - p2), 0, -0.16 * crouch],
        LeftForeArm: [-0.55 * (1 - p2), 0, 0],
        RightArm: [-1.15 * (1 - p2), 0, 0.16 * crouch],
        RightForeArm: [-0.55 * (1 - p2), 0, 0],
        LeftUpLeg: [-0.88 * crouch, 0, -hipAdduct],
        LeftLeg: [1.05 * crouch + kneeBias, 0, 0],
        RightUpLeg: [-0.42 * crouch, 0, hipAdduct],
        RightLeg: [0.68 * crouch + kneeBias, 0, 0],
      },
    };
  }

  if (a.state === "grabbed") {
    const kick = Math.sin(a.walkPhase * 1.2) * 0.34;
    const flail = Math.cos(a.walkPhase * 1.5) * 0.22;
    return {
      hipsOffsetY: 0,
      pose: {
        Spine: [-0.08, 0, a.tiltZ * 0.22],
        Head: [0.1, Math.sin(a.walkPhase * 0.7) * 0.18, 0],
        LeftArm: [-2.05 + flail, 0, -0.38],
        LeftForeArm: [-0.32, 0, 0],
        RightArm: [-2.05 - flail, 0, 0.38],
        RightForeArm: [-0.32, 0, 0],
        LeftUpLeg: [-0.18 + kick, 0, -hipAdduct],
        LeftLeg: [0.48 + Math.abs(kick) * 0.32 + kneeBias, 0, 0],
        RightUpLeg: [-0.18 - kick, 0, hipAdduct],
        RightLeg: [0.48 + Math.abs(kick) * 0.32 + kneeBias, 0, 0],
      },
    };
  }

  if (a.state === "airborne" || a.state === "falling_pit") {
    const wave = Math.sin(a.stateTime * 11) * 0.32;
    return {
      hipsOffsetY: 0,
      pose: {
        Spine: [0.14, 0, 0],
        Head: [0.12, wave * 0.18, 0],
        LeftArm: [-1.95 + wave, 0, -0.45],
        LeftForeArm: [-0.26, 0, 0],
        RightArm: [-1.95 - wave, 0, 0.45],
        RightForeArm: [-0.26, 0, 0],
        LeftUpLeg: [-0.32 + wave * 0.24, 0, -hipAdduct],
        LeftLeg: [0.72 + kneeBias, 0, 0],
        RightUpLeg: [-0.32 - wave * 0.24, 0, hipAdduct],
        RightLeg: [0.72 + kneeBias, 0, 0],
      },
    };
  }

  if (a.state === "recovering") {
    const k = Math.max(0, 1 - a.stateTime / 0.45);
    return {
      hipsOffsetY: -0.14 * k,
      pose: {
        Spine: [0.18 * k, 0, 0],
        Head: [-0.06 * k, a.headYaw * 0.6, 0],
        LeftArm: [-0.2 * k, 0, -0.14 * k],
        RightArm: [-0.2 * k, 0, 0.14 * k],
        LeftUpLeg: [-0.38 * k, 0, -hipAdduct],
        LeftLeg: [0.65 * k + kneeBias, 0, 0],
        RightUpLeg: [-0.38 * k, 0, hipAdduct],
        RightLeg: [0.65 * k + kneeBias, 0, 0],
      },
    };
  }

  // Smooth blend between poised standing idle (moveSpeed=0) and natural human walking gait (moveSpeed>=0.35)
  const wb = clamp(moveSpeed / 0.35, 0, 1);
  const breathe = Math.sin(a.stateTime * 2.1 + (isV ? 1.2 : 0)) * 0.02;
  const stride = 0.34 * wb;
  const armSwing = 0.24 * wb;
  const leftKnee = (Math.max(0, -c) * 0.56 * wb) + 0.04 + kneeBias;
  const rightKnee = (Math.max(0, c) * 0.56 * wb) + 0.04 + kneeBias;
  const hipBob = -Math.abs(s) * 0.04 * wb;

  return {
    hipsOffsetY: hipBob,
    pose: {
      Hips: [0, s * 0.065 * wb, -c * 0.022 * wb],
      Spine: [0.03 * wb + breathe, -s * 0.055 * wb, c * 0.018 * wb],
      Spine2: [0.02 * wb, -s * 0.065 * wb, 0],
      Head: [0, a.headYaw * 0.68, 0],
      LeftArm: [s * armSwing, 0, -0.05],
      LeftForeArm: [-0.12 - Math.max(0, -s) * 0.24 * wb, 0, 0],
      RightArm: [-s * armSwing, 0, 0.05],
      RightForeArm: [-0.12 - Math.max(0, s) * 0.24 * wb, 0, 0],
      LeftUpLeg: [-s * stride, 0, -hipAdduct],
      LeftLeg: [Math.max(0.02, leftKnee), 0, 0],
      LeftFoot: [c * 0.18 * wb, 0, 0],
      RightUpLeg: [s * stride, 0, hipAdduct],
      RightLeg: [Math.max(0.02, rightKnee), 0, 0],
      RightFoot: [-c * 0.18 * wb, 0, 0],
    },
  };
}

function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  text: string,
  timer: number,
  vw: number,
  highlightSignal = false,
) {
  if (!text || timer <= 0) return;
  const alpha = clamp(timer * 2.4, 0, 1);
  ctx.save();
  ctx.globalAlpha = alpha;
  const isCompact = vw < 520;
  ctx.font = `700 ${isCompact ? 11 : 12}px "Inter", system-ui, sans-serif`;
  const tw = ctx.measureText(text).width;
  const padX = isCompact ? 10 : 12;
  const bw = tw + padX * 2;
  const bh = isCompact ? 26 : 28;
  const clampedX = clamp(sx, bw * 0.5 + 12, vw - bw * 0.5 - 12);
  const bx = clampedX - bw * 0.5;
  const by = Math.max(68, sy - bh - 12);

  ctx.fillStyle = highlightSignal ? "#ffffff" : "rgba(255, 255, 255, 0.96)";
  ctx.shadowColor = highlightSignal ? "rgba(124, 226, 255, 0.5)" : "rgba(10, 24, 96, 0.28)";
  ctx.shadowBlur = highlightSignal ? 16 : 12;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 14);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  const tailX = clamp(sx, bx + 14, bx + bw - 14);
  ctx.beginPath();
  ctx.moveTo(tailX - 5, by + bh - 1);
  ctx.lineTo(tailX + 5, by + bh - 1);
  ctx.lineTo(tailX, by + bh + 6);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = highlightSignal ? "#1430d8" : "#12215e";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, clampedX, by + bh * 0.5 + 0.5);
  ctx.restore();
}

export function NotFound3DGame() {
  const isChristmas = useChristmasSeason();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [homeSignalPulse, setHomeSignalPulse] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let isMobile = vw < 768 || window.matchMedia("(pointer: coarse)").matches;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.75);

    const roomImg = new Image();
    roomImg.src = "/notfound-404-room-3d.jpg";
    let roomImgReady = false;
    roomImg.onload = () => {
      roomImgReady = true;
    };

    const glCanvas = document.createElement("canvas");
    let glbRenderer: GlbSkinnedRenderer | null = null;
    const glbAvatars: Partial<Record<AvatarId, LoadedGlbAvatar>> = {};
    let disposed = false;

    try {
      glbRenderer = new GlbSkinnedRenderer(glCanvas);
      Promise.all([
        glbRenderer.loadGlb("/models/founder-borge.glb", 1.72),
        glbRenderer.loadGlb("/models/founder-vitorina.glb", 1.66),
      ])
        .then(([borgeGlb, vitorinaGlb]) => {
          if (disposed) return;
          glbAvatars.borge = borgeGlb;
          glbAvatars.vitorina = vitorinaGlb;
        })
        .catch(() => {});
    } catch {
      glbRenderer = null;
    }

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      isMobile = vw < 768 || window.matchMedia("(pointer: coarse)").matches;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.75);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const getRoomRect = () => {
      const imgRatio = 1344 / 756;
      const viewRatio = vw / Math.max(1, vh);
      let drawW: number;
      let drawH: number;
      if (viewRatio > imgRatio) {
        drawW = vw;
        drawH = vw / imgRatio;
      } else if (viewRatio < 0.95) {
        drawW = Math.max(vw * 1.48, vh * 0.92);
        drawH = drawW / imgRatio;
      } else {
        drawH = vh;
        drawW = vh * imgRatio;
      }
      const drawX = (vw - drawW) * 0.5;
      const drawY = (vh - drawH) * (viewRatio < 0.95 ? 0.56 : 0.5);
      return { drawX, drawY, drawW, drawH };
    };

    const getPitScreenMetrics = () => {
      const { drawX, drawY, drawW, drawH } = getRoomRect();
      return {
        cx: drawX + drawW * 0.4996,
        cy: drawY + drawH * 0.748,
        rx: drawW * 0.1246,
        ry: drawH * 0.0999,
        unit: drawW * 0.078,
      };
    };

    const project = (x: number, y: number, z: number) => {
      const { cx, cy, unit } = getPitScreenMetrics();
      const cosA = 0.8660254;
      const sinA = 0.51;
      const sx = cx + (x - z) * cosA * unit;
      const sy = cy + (x + z) * sinA * unit - y * unit * 0.98;
      const depth = x + z + y * 0.12;
      return { sx, sy, depth, unit };
    };

    const unprojectToY = (sx: number, sy: number, planeY: number) => {
      const { cx, cy, unit } = getPitScreenMetrics();
      const cosA = 0.8660254;
      const sinA = 0.51;
      const u = (sx - cx) / (cosA * unit);
      const v = (sy - cy + planeY * unit * 0.98) / (sinA * unit);
      return {
        x: (u + v) * 0.5,
        z: (v - u) * 0.5,
      };
    };

    const avatars: AvatarBody[] = [
      createAvatar("borge", 0.58),
      createAvatar("vitorina", 0.14),
    ];

    const fours: FourBody[] = [
      {
        side: "left",
        x: -2.02,
        y: 0,
        z: 0.42,
        vx: 0,
        vy: 0,
        vz: 0,
        rotY: 0.04,
        vRotY: 0,
        tiltX: 0,
        tiltZ: 0,
        vTiltX: 0,
        vTiltZ: 0,
        radius: 0.96,
        seatFacing: 0.18,
        inPitTimer: 0,
      },
      {
        side: "right",
        x: 1.72,
        y: 0,
        z: -1.48,
        vx: 0,
        vy: 0,
        vz: 0,
        rotY: -0.06,
        vRotY: 0,
        tiltX: 0,
        tiltZ: 0,
        vTiltX: 0,
        vTiltZ: 0,
        radius: 0.96,
        seatFacing: -0.14,
        inPitTimer: 0,
      },
    ];

    // Ladder cleanly aligned at 45 deg facing the isometric camera, leaning back against the pit wall!
    const LADDER_PIT_X = 0.14;
    const LADDER_PIT_Y = -2.06;
    const LADDER_PIT_Z = -0.14;
    const LADDER_PIT_ROTX = -0.24;
    const LADDER_PIT_ROTY = Math.PI * 0.25;
    const ladder: LadderBody = {
      mode: "in_pit",
      x: LADDER_PIT_X,
      y: LADDER_PIT_Y,
      z: LADDER_PIT_Z,
      vx: 0,
      vy: 0,
      vz: 0,
      rotX: LADDER_PIT_ROTX,
      rotY: LADDER_PIT_ROTY,
      rotZ: 0,
      vRotY: 0,
    };

    const getAssignedFour = (id: AvatarId) => (id === "borge" ? fours[0] : fours[1]);
    const getSeatPos = (f: FourBody) => {
      // Front beveled edge of the "4" crossbar so thighs sit flat on top & shins hang cleanly over the edge!
      const cosR = Math.cos(f.rotY);
      const sinR = Math.sin(f.rotY);
      const lx = -0.12;
      const lz = 0.44;
      return {
        x: f.x + lx * cosR + lz * sinR,
        y: f.y + 0.46,
        z: f.z - lx * sinR + lz * cosR,
      };
    };
    const getApproachPos = (f: FourBody) => {
      // Approach cleanly right in front of the crossbar ledge (outside the "4" solid collider!)
      const cosR = Math.cos(f.rotY);
      const sinR = Math.sin(f.rotY);
      const lx = -0.12;
      const lz = 1.24;
      return {
        x: clamp(f.x + lx * cosR + lz * sinR, ROOM_BOUND_MIN_X + 0.6, ROOM_BOUND_MAX_X - 0.6),
        z: clamp(f.z - lx * sinR + lz * cosR, ROOM_BOUND_MIN_Z + 0.6, ROOM_BOUND_MAX_Z - 0.6),
      };
    };

    const hopStarts: Record<AvatarId, Vec3> = {
      borge: { x: 0, y: 0, z: 0 },
      vitorina: { x: 0, y: 0, z: 0 },
    };

    const navState: Record<
      AvatarId,
      { moveSpeed: number; stuckTimer: number; detourSign: number; detourTimer: number }
    > = {
      borge: { moveSpeed: 0, stuckTimer: 0, detourSign: 1, detourTimer: 0 },
      vitorina: { moveSpeed: 0, stuckTimer: 0, detourSign: -1, detourTimer: 0 },
    };

    const director = {
      scriptIdx: 0,
      cooldown: 1.2,
      activeSpeaker: null as AvatarId | null,
      activeMode: "chat" as "chat" | "signal",
      lastPulse: false,
    };

    const ripples: Ripple[] = [];

    const pointer = {
      down: false,
      grab: { kind: "none" } as GrabTarget,
      sx: vw * 0.5,
      sy: vh * 0.5,
      worldX: 0,
      worldZ: 1.5,
      lastX: 0,
      lastZ: 0,
      lastTime: 0,
      velX: 0,
      velZ: 0,
      moved: 0,
    };

    // Exact 3D climbing path derived mathematically from the ladder's true rail vector & front normal!
    const ladderPosAt = (t: number): Vec3 => {
      const rungs = 6;
      const scaled = clamp(t, 0, 1) * rungs;
      const stepped = (Math.floor(scaled) + smoothstep(scaled - Math.floor(scaled))) / rungs;
      // Height along ladder rail from rung 1 to top rim
      const railDist = 0.18 + stepped * 2.12;
      // Local rail vector tilted back by LADDER_PIT_ROTX (-0.24 rad -> tilts +Y toward -Z)
      const localY = railDist * Math.cos(LADDER_PIT_ROTX);
      const localZ = railDist * Math.sin(LADDER_PIT_ROTX) + 0.24; // +0.24 in front of the wooden rungs
      const sinY = Math.sin(LADDER_PIT_ROTY);
      const cosY = Math.cos(LADDER_PIT_ROTY);
      return {
        x: LADDER_PIT_X + localZ * sinY,
        y: LADDER_PIT_Y + localY,
        z: LADDER_PIT_Z + localZ * cosY,
      };
    };

    const spawnRipple = (x: number, z: number) => {
      ripples.push({ x, z, radius: 0.16, alpha: 0.72 });
    };

    const findHitTarget = (sx: number, sy: number): GrabTarget => {
      let bestAv = -1;
      let bestDist = isMobile ? 76 : 64;
      for (let i = 0; i < avatars.length; i++) {
        const a = avatars[i];
        const yOff = a.state === "sitting" ? 0.52 : 0.84;
        const p = project(a.pos.x, a.pos.y + yOff, a.pos.z);
        const d = Math.hypot(sx - p.sx, sy - p.sy);
        if (d < bestDist) {
          bestDist = d;
          bestAv = i;
        }
      }
      if (bestAv >= 0) return { kind: "avatar", idx: bestAv };

      const ladMid =
        ladder.mode === "in_pit"
          ? project(LADDER_PIT_X - 0.12, -0.78, LADDER_PIT_Z - 0.12)
          : project(ladder.x, ladder.y + 0.32, ladder.z);
      if (Math.hypot(sx - ladMid.sx, sy - ladMid.sy) < (isMobile ? 78 : 68)) {
        return { kind: "ladder" };
      }

      for (let i = 0; i < fours.length; i++) {
        const f = fours[i];
        const hitPlane = unprojectToY(sx, sy, f.y + 0.25);
        if (Math.hypot(hitPlane.x - f.x, hitPlane.z - f.z) < f.radius + 0.28) {
          return { kind: "four", idx: i };
        }
      }

      return { kind: "none" };
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      pointer.down = true;
      pointer.sx = sx;
      pointer.sy = sy;
      pointer.moved = 0;
      pointer.lastTime = performance.now();
      pointer.velX = 0;
      pointer.velZ = 0;

      const hit = findHitTarget(sx, sy);
      pointer.grab = hit;

      if (hit.kind === "avatar") {
        canvas.setPointerCapture(e.pointerId);
        const a = avatars[hit.idx];
        a.state = "grabbed";
        a.stateTime = 0;
        a.speech = pick(SPEECH_GRAB);
        a.speechTimer = 1.4;
        const world = unprojectToY(sx, sy, 1.35);
        pointer.lastX = world.x;
        pointer.lastZ = world.z;
        return;
      }

      if (hit.kind === "ladder") {
        canvas.setPointerCapture(e.pointerId);
        ladder.mode = "grabbed";
        const world = unprojectToY(sx, sy, 1.15);
        pointer.lastX = world.x;
        pointer.lastZ = world.z;
        for (const a of avatars) {
          if (a.state === "climbing") {
            a.state = "falling_pit";
            a.stateTime = 0;
            a.vel = { x: 0, y: 1.4, z: 0 };
            a.speech = pick(SPEECH_NO_LADDER);
            a.speechTimer = 2.4;
          }
        }
        return;
      }

      if (hit.kind === "four") {
        canvas.setPointerCapture(e.pointerId);
        const f = fours[hit.idx];
        const world = unprojectToY(sx, sy, 0.72);
        pointer.lastX = world.x;
        pointer.lastZ = world.z;
        spawnRipple(f.x, f.z);
        for (const a of avatars) {
          if (a.state === "sitting" && getAssignedFour(a.id) === f) {
            a.state = "airborne";
            a.stateTime = 0;
            a.vel.x = (f.side === "left" ? 1 : -1) * 2.2;
            a.vel.z = 2.4;
            a.vel.y = 5.4;
            a.vTiltZ = (f.side === "left" ? -1 : 1) * 6;
            a.speech = "Ei, mexeste no meu 4!";
            a.speechTimer = 1.6;
          }
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      pointer.moved += Math.hypot(sx - pointer.sx, sy - pointer.sy);
      pointer.sx = sx;
      pointer.sy = sy;

      const lookW = unprojectToY(sx, sy, 0.8);
      pointer.worldX = lookW.x;
      pointer.worldZ = lookW.z;

      if (pointer.down && pointer.grab.kind !== "none") {
        const now = performance.now();
        const dt = Math.max(0.008, (now - pointer.lastTime) * 0.001);
        const planeY =
          pointer.grab.kind === "avatar" ? 1.42 : pointer.grab.kind === "ladder" ? 1.15 : 0.72;
        const world = unprojectToY(sx, sy, planeY);
        const wx = clamp(world.x, ROOM_BOUND_MIN_X + 0.45, ROOM_BOUND_MAX_X - 0.45);
        const wz = clamp(world.z, ROOM_BOUND_MIN_Z + 0.45, ROOM_BOUND_MAX_Z - 0.45);

        const instVx = (wx - pointer.lastX) / dt;
        const instVz = (wz - pointer.lastZ) / dt;
        pointer.velX = pointer.velX * 0.55 + instVx * 0.45;
        pointer.velZ = pointer.velZ * 0.55 + instVz * 0.45;
        pointer.lastX = wx;
        pointer.lastZ = wz;
        pointer.lastTime = now;
      } else if (!isMobile) {
        const hover = findHitTarget(sx, sy);
        canvas.style.cursor = hover.kind !== "none" ? "grab" : "default";
      }
    };

    const onPointerUp = () => {
      if (!pointer.down) return;
      pointer.down = false;
      const grab = pointer.grab;
      pointer.grab = { kind: "none" };
      canvas.style.cursor = "default";

      const stale = performance.now() - pointer.lastTime > 90;
      const vx = stale ? 0 : clamp(pointer.velX * 0.72, -12, 12);
      const vz = stale ? 0 : clamp(pointer.velZ * 0.72, -12, 12);

      if (grab.kind === "avatar") {
        const a = avatars[grab.idx];
        a.state = "airborne";
        a.stateTime = 0;
        if (pointer.moved < 12) {
          a.vel.x = (Math.random() - 0.5) * 3.2;
          a.vel.z = (Math.random() - 0.5) * 3.2;
          a.vel.y = 6.2;
          a.vTiltZ = (Math.random() - 0.5) * 2.2;
        } else {
          a.vel.x = vx * 0.85;
          a.vel.z = vz * 0.85;
          a.vel.y = clamp(3.6 + Math.hypot(vx, vz) * 0.36, 3.4, 8.6);
          a.vTiltZ = clamp(-vx * 0.32, -2.2, 2.2);
          a.vTiltX = clamp(vz * 0.32, -2.2, 2.2);
        }
      } else if (grab.kind === "four") {
        const f = fours[grab.idx];
        f.vx = vx * 0.68;
        f.vz = vz * 0.68;
        f.vy = clamp(2.6 + Math.hypot(vx, vz) * 0.3, 2.2, 6.8);
        f.vRotY = clamp((vx - vz) * 0.42, -4.0, 4.0);
        f.vTiltZ = -vx * 0.5;
        f.vTiltX = vz * 0.5;
      } else if (grab.kind === "ladder") {
        const distPit = Math.hypot(ladder.x, ladder.z);
        if (distPit < PIT_RADIUS + 0.45 && Math.hypot(vx, vz) < 5.0) {
          ladder.mode = "in_pit";
          ladder.vx = ladder.vy = ladder.vz = 0;
          spawnRipple(0, 0);
        } else {
          ladder.mode = "floor";
          ladder.vx = vx * 0.72;
          ladder.vz = vz * 0.72;
          ladder.vy = clamp(2.6 + Math.hypot(vx, vz) * 0.3, 2.0, 6.5);
          ladder.vRotY = clamp(vx * 0.45, -4.2, 4.2);
        }
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    // ==================== FULL 3D RIGID-BODY + AVATAR PHYSICS ====================
    const updatePhysics = (dt: number) => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += dt * 4.8;
        ripples[i].alpha -= dt * 1.15;
        if (ripples[i].alpha <= 0) ripples.splice(i, 1);
      }

      // 1. Update both movable 3D beveled "4" Rigid Bodies
      for (let i = 0; i < fours.length; i++) {
        const f = fours[i];
        if (pointer.down && pointer.grab.kind === "four" && pointer.grab.idx === i) {
          const dx = pointer.lastX - f.x;
          const dz = pointer.lastZ - f.z;
          f.x += dx * Math.min(1, dt * 16);
          f.z += dz * Math.min(1, dt * 16);
          f.y += (0.62 - f.y) * Math.min(1, dt * 14);
          f.vTiltZ += (-dx * 14 - 45 * f.tiltZ - 6 * f.vTiltZ) * dt;
          f.vTiltX += (dz * 14 - 45 * f.tiltX - 6 * f.vTiltX) * dt;
          f.tiltZ = clamp(f.tiltZ + f.vTiltZ * dt, -0.42, 0.42);
          f.tiltX = clamp(f.tiltX + f.vTiltX * dt, -0.42, 0.42);
          f.rotY += clamp(dx * 0.22, -0.05, 0.05);
        } else {
          const dpNow = Math.hypot(f.x, f.z);
          const overPitHole = dpNow < PIT_RADIUS * 0.78;
          const floorY = overPitHole ? -1.42 : 0;

          if (f.y > floorY || f.vy !== 0) {
            f.vy += GRAVITY * dt;
            f.y += f.vy * dt;
            if (f.y <= floorY) {
              f.y = floorY;
              if (Math.abs(f.vy) > 2.2) {
                f.vy = Math.abs(f.vy) * 0.34;
                f.vTiltX += (Math.random() - 0.5) * 3.0;
                f.vTiltZ += (Math.random() - 0.5) * 3.0;
                if (floorY === 0) spawnRipple(f.x, f.z);
              } else {
                f.vy = 0;
              }
            }
          }

          f.x += f.vx * dt;
          f.z += f.vz * dt;
          f.rotY += f.vRotY * dt;
          const onSurface = Math.abs(f.y - floorY) <= 0.02;
          const friction = onSurface ? Math.pow(0.04, dt) : Math.pow(0.68, dt);
          f.vx *= friction;
          f.vz *= friction;
          f.vRotY *= friction;

          // Real pit-rim physics: teetering on rim OR falling & rattling inside the circular pit!
          const dp = Math.hypot(f.x, f.z);
          let targetTiltX = 0;
          let targetTiltZ = 0;

          if (f.y < -0.15) {
            // Inside the circular pit: bounce off inner cylindrical pit wall!
            const maxPitR = PIT_RADIUS - 0.36;
            if (dp > maxPitR && dp > 0.001) {
              const nx = f.x / dp;
              const nz = f.z / dp;
              f.x = nx * maxPitR;
              f.z = nz * maxPitR;
              const dot = f.vx * nx + f.vz * nz;
              if (dot > 0) {
                f.vx -= 1.55 * dot * nx;
                f.vz -= 1.55 * dot * nz;
              }
            }
            targetTiltX = 0.28;
            targetTiltZ = f.side === "left" ? -0.34 : 0.34;
            f.inPitTimer += dt;
            // Playful spring pop-out after 4.5s so the 4 never gets permanently stuck in the pit
            if (f.inPitTimer > 4.5) {
              f.inPitTimer = 0;
              const outAng = f.side === "left" ? 2.85 : -0.65;
              f.vy = 9.4;
              f.vx = Math.cos(outAng) * 3.2;
              f.vz = Math.sin(outAng) * 3.2;
              f.vRotY = (f.side === "left" ? -1 : 1) * 1.8;
              spawnRipple(0, 0);
            }
          } else {
            f.inPitTimer = 0;
            // Overhanging the pit rim: tilt naturally toward the hole and slide in if center crosses threshold!
            if (dp < PIT_RADIUS + 0.42 && dp > PIT_RADIUS * 0.65 && f.y < 0.22) {
              const overhang = clamp((PIT_RADIUS + 0.42 - dp) / 0.65, 0, 1);
              const nx = -f.x / (dp || 1);
              const nz = -f.z / (dp || 1);
              targetTiltZ = -nx * overhang * 0.42;
              targetTiltX = nz * overhang * 0.42;
              if (dp < PIT_RADIUS * 0.94) {
                f.vx += nx * overhang * 4.2 * dt;
                f.vz += nz * overhang * 4.2 * dt;
              }
            }
            if (f.x < ROOM_BOUND_MIN_X + 0.9) { f.x = ROOM_BOUND_MIN_X + 0.9; f.vx = Math.abs(f.vx) * 0.58; f.vRotY += 0.6; }
            if (f.x > ROOM_BOUND_MAX_X - 0.9) { f.x = ROOM_BOUND_MAX_X - 0.9; f.vx = -Math.abs(f.vx) * 0.58; f.vRotY -= 0.6; }
            if (f.z < ROOM_BOUND_MIN_Z + 0.9) { f.z = ROOM_BOUND_MIN_Z + 0.9; f.vz = Math.abs(f.vz) * 0.58; f.vRotY -= 0.6; }
            if (f.z > ROOM_BOUND_MAX_Z - 0.9) { f.z = ROOM_BOUND_MAX_Z - 0.9; f.vz = -Math.abs(f.vz) * 0.58; f.vRotY += 0.6; }
          }

          f.vTiltX += (78 * (targetTiltX - f.tiltX) - 9 * f.vTiltX) * dt;
          f.vTiltZ += (78 * (targetTiltZ - f.tiltZ) - 9 * f.vTiltZ) * dt;
          f.tiltX = clamp(f.tiltX + f.vTiltX * dt, -0.58, 0.58);
          f.tiltZ = clamp(f.tiltZ + f.vTiltZ * dt, -0.58, 0.58);
        }
      }

      // Momentum-conserving elastic collision between the two 3D "4"s
      {
        const f0 = fours[0], f1 = fours[1];
        const dx = f1.x - f0.x, dz = f1.z - f0.z;
        const d = Math.hypot(dx, dz);
        const minD = f0.radius + f1.radius;
        if (d < minD && d > 0.001) {
          const nx = dx / d, nz = dz / d;
          const push = (minD - d) * 0.52;
          f0.x -= nx * push; f0.z -= nz * push;
          f1.x += nx * push; f1.z += nz * push;
          const rvx = f1.vx - f0.vx, rvz = f1.vz - f0.vz;
          const vn = rvx * nx + rvz * nz;
          if (vn < 0) {
            const imp = -0.82 * vn;
            f0.vx -= imp * nx; f0.vz -= imp * nz;
            f1.vx += imp * nx; f1.vz += imp * nz;
            f0.vRotY += imp * 0.3;
            f1.vRotY -= imp * 0.3;
          }
        }
      }

      // 2. Update the Removable 3D Wooden Ladder
      if (ladder.mode === "in_pit") {
        ladder.x += (LADDER_PIT_X - ladder.x) * Math.min(1, dt * 12);
        ladder.y += (LADDER_PIT_Y - ladder.y) * Math.min(1, dt * 12);
        ladder.z += (LADDER_PIT_Z - ladder.z) * Math.min(1, dt * 12);
        ladder.rotX += (LADDER_PIT_ROTX - ladder.rotX) * Math.min(1, dt * 12);
        ladder.rotY += (LADDER_PIT_ROTY - ladder.rotY) * Math.min(1, dt * 12);
        ladder.rotZ += (0 - ladder.rotZ) * Math.min(1, dt * 12);
      } else if (ladder.mode === "grabbed") {
        const dx = pointer.lastX - ladder.x;
        const dz = pointer.lastZ - ladder.z;
        ladder.x += dx * Math.min(1, dt * 16);
        ladder.z += dz * Math.min(1, dt * 16);
        ladder.y += (0.88 - ladder.y) * Math.min(1, dt * 14);
        ladder.rotX += (0.62 - ladder.rotX) * Math.min(1, dt * 10);
        ladder.rotZ += (clamp(-dx * 0.4, -0.5, 0.5) - ladder.rotZ) * Math.min(1, dt * 10);
      } else {
        if (ladder.y > 0.08 || ladder.vy !== 0) {
          ladder.vy += GRAVITY * dt;
          ladder.y += ladder.vy * dt;
          if (ladder.y <= 0.08) {
            ladder.y = 0.08;
            if (Math.abs(ladder.vy) > 2.2) {
              ladder.vy = Math.abs(ladder.vy) * 0.34;
              spawnRipple(ladder.x, ladder.z);
            } else {
              ladder.vy = 0;
            }
          }
        }
        ladder.rotX += (Math.PI * 0.5 - ladder.rotX) * Math.min(1, dt * 8);
        ladder.rotZ *= Math.pow(0.08, dt);
        ladder.x += ladder.vx * dt;
        ladder.z += ladder.vz * dt;
        ladder.rotY += ladder.vRotY * dt;
        const fr = ladder.y <= 0.1 ? Math.pow(0.05, dt) : Math.pow(0.65, dt);
        ladder.vx *= fr;
        ladder.vz *= fr;
        ladder.vRotY *= fr;
        ladder.x = clamp(ladder.x, ROOM_BOUND_MIN_X + 0.65, ROOM_BOUND_MAX_X - 0.65);
        ladder.z = clamp(ladder.z, ROOM_BOUND_MIN_Z + 0.65, ROOM_BOUND_MAX_Z - 0.65);
      }

      // 3. Coordinated conversation & home-button signaling
      const borgeSeated = avatars[0].state === "sitting";
      const vitorinaSeated = avatars[1].state === "sitting";

      if (borgeSeated || vitorinaSeated) {
        director.cooldown -= dt;
        if (director.cooldown <= 0) {
          let beat = SEAT_SCRIPT[director.scriptIdx % SEAT_SCRIPT.length]!;
          director.scriptIdx = (director.scriptIdx + 1) % SEAT_SCRIPT.length;
          const speakerAvatar = beat.speaker === "borge" ? avatars[0] : avatars[1];
          if (speakerAvatar.state !== "sitting") {
            const fallbackSeated = borgeSeated ? avatars[0] : avatars[1];
            beat = {
              speaker: fallbackSeated.id,
              text: "Página 404! Clica em Voltar ao Início ↓",
              mode: "signal",
              duration: 3.3,
            };
          }
          const targetAv = beat.speaker === "borge" ? avatars[0] : avatars[1];
          targetAv.speech = beat.text;
          targetAv.speechTimer = beat.duration;
          director.activeSpeaker = beat.speaker;
          director.activeMode = beat.mode;
          director.cooldown = beat.duration + 0.85;
        }
      } else {
        director.activeSpeaker = null;
      }

      const signalingNow = Boolean(
        director.activeSpeaker &&
          director.activeMode === "signal" &&
          (director.activeSpeaker === "borge" ? avatars[0] : avatars[1]).speechTimer > 0.25 &&
          (director.activeSpeaker === "borge" ? avatars[0] : avatars[1]).state === "sitting",
      );
      if (signalingNow !== director.lastPulse) {
        director.lastPulse = signalingNow;
        setHomeSignalPulse(signalingNow);
      }

      // 4. Update Founders
      for (let i = 0; i < avatars.length; i++) {
        const a = avatars[i];
        const seatFour = getAssignedFour(a.id);
        const seatPos = getSeatPos(seatFour);
        const approachPos = getApproachPos(seatFour);

        a.stateTime += dt;
        if (a.speechTimer > 0) a.speechTimer -= dt;
        a.blinkTimer -= dt;
        if (a.blinkTimer < -0.14) a.blinkTimer = 2.4 + Math.random() * 3.4;

        a.vSquash += (-150 * a.squash - 12 * a.vSquash) * dt;
        a.squash += a.vSquash * dt;

        if (a.state !== "airborne") {
          a.vTiltX += (-68 * a.tiltX - 8.2 * a.vTiltX) * dt;
          a.vTiltZ += (-68 * a.tiltZ - 8.2 * a.vTiltZ) * dt;
          a.tiltX += a.vTiltX * dt;
          a.tiltZ += a.vTiltZ * dt;
        }

        if (a.state === "sitting" || a.state === "going_to_seat" || a.state === "recovering") {
          const desiredAngle = Math.atan2(pointer.worldX - a.pos.x, pointer.worldZ - a.pos.z);
          let rel = desiredAngle - a.facing;
          while (rel > Math.PI) rel -= Math.PI * 2;
          while (rel < -Math.PI) rel += Math.PI * 2;
          a.headYaw += (clamp(rel, -0.48, 0.48) - a.headYaw) * Math.min(1, dt * 6);
        } else {
          a.headYaw *= Math.pow(0.08, dt);
        }

        const prevX = a.pos.x;
        const prevZ = a.pos.z;

        if (a.state === "climbing") {
          if (ladder.mode !== "in_pit") {
            a.pos.x += (0.15 * (i === 0 ? -1 : 1) - a.pos.x) * Math.min(1, dt * 5);
            a.pos.z += (0.05 - a.pos.z) * Math.min(1, dt * 5);
            a.pos.y += (-1.9 - a.pos.y) * Math.min(1, dt * 5);
            if (a.speechTimer <= 0 && Math.random() < dt * 0.45) {
              a.speech = pick(SPEECH_NO_LADDER);
              a.speechTimer = 2.2;
            }
          } else {
            const other = avatars[1 - i];
            const blockedByOther =
              other.state === "climbing" &&
              other.climbProgress > a.climbProgress &&
              other.climbProgress - a.climbProgress < 0.36;

            const climbSpeed = blockedByOther ? 0.02 : 0.22;
            a.climbProgress += climbSpeed * dt;

            const lp = ladderPosAt(a.climbProgress);
            a.pos.x = lp.x;
            a.pos.y = lp.y;
            a.pos.z = lp.z;
            // Sync arm/leg climb phase 1:1 with the 6 physical wooden rungs & face straight into the ladder!
            a.walkPhase = a.climbProgress * 6 * Math.PI;
            a.facing = turnToward(a.facing, LADDER_PIT_ROTY + Math.PI, dt * 10);

            if (a.climbProgress >= 0.96) {
              a.state = "vaulting";
              a.stateTime = 0;
              a.speech = pick(SPEECH_TOP);
              a.speechTimer = 1.4;
            }
          }
        } else if (a.state === "vaulting") {
          const u = clamp(a.stateTime / 0.64, 0, 1);
          const start = ladderPosAt(0.96);
          // Step cleanly onto opposite sides of the pit rim (Borge left-front, Vitorina right-back) so they never cross paths!
          const exitAngle = a.id === "borge" ? 2.45 : -0.78;
          const destX = Math.cos(exitAngle) * (PIT_RADIUS + 0.52);
          const destZ = Math.sin(exitAngle) * (PIT_RADIUS + 0.52);
          const easeU = smoothstep(u);
          a.pos.x = start.x + (destX - start.x) * easeU;
          a.pos.z = start.z + (destZ - start.z) * easeU;
          a.pos.y = start.y * (1 - easeU) + Math.sin(u * Math.PI) * 0.36;
          a.facing = turnToward(a.facing, Math.atan2(destX - start.x, destZ - start.z), dt * 6.5);
          if (u >= 1) {
            a.pos.y = 0;
            a.state = "going_to_seat";
            a.stateTime = 0;
            a.vSquash = -2.2;
            spawnRipple(a.pos.x, a.pos.z);
          }
        } else if (a.state === "going_to_seat") {
          // If their assigned "4" was dropped into the pit, wait calmly at the rim looking down!
          if (seatFour.y < -0.2) {
            const waitAng = a.id === "borge" ? 2.35 : -0.65;
            const wx = Math.cos(waitAng) * (PIT_RADIUS + 0.58);
            const wz = Math.sin(waitAng) * (PIT_RADIUS + 0.58);
            const dx = wx - a.pos.x;
            const dz = wz - a.pos.z;
            const d = Math.hypot(dx, dz);
            if (d > 0.16) {
              const spd = 1.15;
              a.pos.x += (dx / d) * spd * dt;
              a.pos.z += (dz / d) * spd * dt;
              a.facing = turnToward(a.facing, Math.atan2(dx, dz), dt * 5.8);
              a.walkPhase += dt * spd * 4.5;
            } else {
              a.facing = turnToward(a.facing, Math.atan2(-a.pos.x, -a.pos.z), dt * 4.5);
              if (a.speechTimer <= 0 && Math.random() < dt * 0.45) {
                a.speech = "Ei, o meu 4 caiu no buraco!";
                a.speechTimer = 2.2;
              }
            }
          } else {
            const nav = navState[a.id];
            const distToOwnFour = Math.hypot(seatFour.x - a.pos.x, seatFour.z - a.pos.z);
            const dx = approachPos.x - a.pos.x;
            const dz = approachPos.z - a.pos.z;
            const dist = Math.hypot(dx, dz);

            // Hop smoothly onto their assigned "4" from ANY clear side of its perimeter (never trapped behind it!)
            if ((dist < 0.34 || distToOwnFour < seatFour.radius + 0.44) && seatFour.y >= -0.05 && seatFour.y < 0.15) {
              hopStarts[a.id] = { x: a.pos.x, y: a.pos.y, z: a.pos.z };
              nav.stuckTimer = 0;
              nav.detourTimer = 0;
              a.state = "hopping_seat";
              a.stateTime = 0;
              a.vSquash = 1.8;
            } else if (nav.stuckTimer > 1.35) {
              // Gracefully stop walking in a relaxed standing idle if boxed into a corner!
              nav.moveSpeed += (0 - nav.moveSpeed) * Math.min(1, dt * 10);
              a.facing = turnToward(a.facing, Math.atan2(pointer.worldX - a.pos.x, pointer.worldZ - a.pos.z), dt * 4.2);
              if (a.speechTimer <= 0) {
                a.speech = "Ei, tira o 4 da frente!";
                a.speechTimer = 2.4;
              }
              // Automatically resume walking if the blocking obstacle moves away
              if (nav.stuckTimer > 3.2) {
                nav.stuckTimer = 0;
                nav.detourSign *= -1;
                nav.detourTimer = 1.0;
              } else {
                nav.stuckTimer += dt;
              }
            } else {
              const speed = clamp(dist * 1.6, 0.72, 1.28);
              let vx = (dx / (dist || 1)) * speed;
              let vz = (dz / (dist || 1)) * speed;

              if (nav.detourTimer > 0) {
                nav.detourTimer -= dt;
                // Commit to a clean 90-deg detour tangent around the blocking obstacle
                const tx = -vz * nav.detourSign;
                const tz = vx * nav.detourSign;
                vx = vx * 0.25 + tx * 0.95;
                vz = vz * 0.25 + tz * 0.95;
              }

              // Smooth tangential avoidance around the central pit
              const pitDist = Math.hypot(a.pos.x, a.pos.z);
              const pitSafe = PIT_RADIUS + 0.56;
              if (pitDist < pitSafe) {
                const rx = a.pos.x / (pitDist || 1);
                const rz = a.pos.z / (pitDist || 1);
                const push = (pitSafe - pitDist) * 3.6;
                const sideDir = a.id === "borge" ? 1 : -1;
                vx += rx * push - rz * sideDir * 1.1;
                vz += rz * push + rx * sideDir * 1.1;
              }

              // Smooth tangential avoidance around the OTHER 3D "4" (and own "4" until within hop range)
              for (const f of fours) {
                if (f.y < -0.2) continue;
                const fdx = a.pos.x - f.x;
                const fdz = a.pos.z - f.z;
                const fd = Math.hypot(fdx, fdz);
                const safeR = f === seatFour ? f.radius + 0.30 : f.radius + 0.44;
                if (fd < safeR && fd > 0.001) {
                  const nx = fdx / fd;
                  const nz = fdz / fd;
                  const push = (safeR - fd) * 4.8;
                  const tx1 = -nz, tz1 = nx;
                  const dot1 = tx1 * dx + tz1 * dz;
                  const sign = nav.detourTimer > 0 ? nav.detourSign : dot1 >= 0 ? 1 : -1;
                  vx += nx * push + tx1 * sign * 1.45;
                  vz += nz * push + tz1 * sign * 1.45;
                }
              }

              // Smooth personal-space steering around partner founder
              const partner = avatars[1 - i];
              if (partner.state !== "climbing" && partner.state !== "falling_pit") {
                const pdx = a.pos.x - partner.pos.x;
                const pdz = a.pos.z - partner.pos.z;
                const pd = Math.hypot(pdx, pdz);
                if (pd < 0.85 && pd > 0.001) {
                  const nx = pdx / pd;
                  const nz = pdz / pd;
                  const push = (0.85 - pd) * 2.8;
                  vx += nx * push;
                  vz += nz * push;
                }
              }

              const vMag = Math.hypot(vx, vz);
              if (vMag > speed) {
                vx = (vx / vMag) * speed;
                vz = (vz / vMag) * speed;
              }

              a.pos.x = clamp(a.pos.x + vx * dt, ROOM_BOUND_MIN_X + 0.55, ROOM_BOUND_MAX_X - 0.55);
              a.pos.z = clamp(a.pos.z + vz * dt, ROOM_BOUND_MIN_Z + 0.55, ROOM_BOUND_MAX_Z - 0.55);

              if (vMag > 0.15) {
                a.targetFacing = Math.atan2(vx, vz);
                a.facing = turnToward(a.facing, a.targetFacing, dt * 5.6);
              }
            }
          }
        } else if (a.state === "hopping_seat") {
          const u = clamp(a.stateTime / 0.46, 0, 1);
          const hs = hopStarts[a.id];
          const easeU = smoothstep(u);
          a.pos.x = hs.x + (seatPos.x - hs.x) * easeU;
          a.pos.z = hs.z + (seatPos.z - hs.z) * easeU;
          a.pos.y = hs.y + (seatPos.y - hs.y) * easeU + Math.sin(u * Math.PI) * 0.42;
          const desiredSeatFacing = seatFour.rotY + seatFour.seatFacing;
          a.facing = turnToward(a.facing, desiredSeatFacing, dt * 7.5);
          if (u >= 1) {
            a.pos.x = seatPos.x;
            a.pos.y = seatPos.y;
            a.pos.z = seatPos.z;
            a.facing = desiredSeatFacing;
            a.state = "sitting";
            a.stateTime = 0;
            a.vSquash = -2.0;
          }
        } else if (a.state === "sitting") {
          if (seatFour.y < -0.15) {
            // If the 4 drops into the pit while seated, founder hops off gracefully onto the floor!
            a.state = "airborne";
            a.stateTime = 0;
            a.vel = { x: (seatFour.side === "left" ? -1 : 1) * 1.8, y: 4.4, z: 1.6 };
            a.speech = "Whoa! O 4 foi pro buraco!";
            a.speechTimer = 1.8;
          } else {
            a.pos.x += (seatPos.x - a.pos.x) * Math.min(1, dt * 14);
            a.pos.y += (seatPos.y - a.pos.y) * Math.min(1, dt * 14);
            a.pos.z += (seatPos.z - a.pos.z) * Math.min(1, dt * 14);

            const isSignaling = director.activeSpeaker === a.id && director.activeMode === "signal" && a.speechTimer > 0;
            const desiredFacing = isSignaling
              ? a.id === "borge"
                ? 0.48
                : 0.16
              : seatFour.rotY + seatFour.seatFacing;
            a.facing = turnToward(a.facing, desiredFacing, dt * 4.5);
          }
        } else if (a.state === "grabbed") {
          const targetX = clamp(pointer.lastX, ROOM_BOUND_MIN_X + 0.4, ROOM_BOUND_MAX_X - 0.4);
          const targetZ = clamp(pointer.lastZ, ROOM_BOUND_MIN_Z + 0.4, ROOM_BOUND_MAX_Z - 0.4);
          const dx = targetX - a.pos.x;
          const dz = targetZ - a.pos.z;
          a.pos.x += dx * Math.min(1, dt * 18);
          a.pos.z += dz * Math.min(1, dt * 18);
          a.pos.y += (1.42 - a.pos.y) * Math.min(1, dt * 14);
          let fDiff = Math.PI * 0.25 - a.facing;
          while (fDiff > Math.PI) fDiff -= Math.PI * 2;
          while (fDiff < -Math.PI) fDiff += Math.PI * 2;
          a.facing += fDiff * Math.min(1, dt * 8);

          a.vTiltZ += (-dx * 16 - 52 * a.tiltZ - 5.5 * a.vTiltZ) * dt;
          a.vTiltX += (dz * 16 - 52 * a.tiltX - 5.5 * a.vTiltX) * dt;
          a.tiltZ = clamp(a.tiltZ + a.vTiltZ * dt, -0.78, 0.78);
          a.tiltX = clamp(a.tiltX + a.vTiltX * dt, -0.78, 0.78);
          a.walkPhase += dt * 9.5;
        } else if (a.state === "airborne") {
          a.vel.y += GRAVITY * dt;
          a.pos.x += a.vel.x * dt;
          a.pos.y += a.vel.y * dt;
          a.pos.z += a.vel.z * dt;
          a.tiltX = clamp(a.tiltX + a.vTiltX * dt, -0.36, 0.36);
          a.tiltZ = clamp(a.tiltZ + a.vTiltZ * dt, -0.36, 0.36);
          a.vTiltX *= Math.pow(0.22, dt);
          a.vTiltZ *= Math.pow(0.22, dt);

          if (a.pos.x < ROOM_BOUND_MIN_X + 0.4) { a.pos.x = ROOM_BOUND_MIN_X + 0.4; a.vel.x = Math.abs(a.vel.x) * 0.65; }
          if (a.pos.x > ROOM_BOUND_MAX_X - 0.4) { a.pos.x = ROOM_BOUND_MAX_X - 0.4; a.vel.x = -Math.abs(a.vel.x) * 0.65; }
          if (a.pos.z < ROOM_BOUND_MIN_Z + 0.4) { a.pos.z = ROOM_BOUND_MIN_Z + 0.4; a.vel.z = Math.abs(a.vel.z) * 0.65; }
          if (a.pos.z > ROOM_BOUND_MAX_Z - 0.4) { a.pos.z = ROOM_BOUND_MAX_Z - 0.4; a.vel.z = -Math.abs(a.vel.z) * 0.65; }

          for (const f of fours) {
            const dx = a.pos.x - f.x;
            const dz = a.pos.z - f.z;
            const d = Math.hypot(dx, dz);
            if (d < f.radius + 0.22 && a.pos.y < f.y + 0.9) {
              const nx = dx / (d || 1);
              const nz = dz / (d || 1);
              a.pos.x = f.x + nx * (f.radius + 0.24);
              a.pos.z = f.z + nz * (f.radius + 0.24);
              const dot = a.vel.x * nx + a.vel.z * nz;
              if (dot < 0) {
                a.vel.x -= 1.75 * dot * nx;
                a.vel.z -= 1.75 * dot * nz;
                a.vel.y = Math.max(a.vel.y, 3.2);
                f.vx -= nx * 1.8;
                f.vz -= nz * 1.8;
                f.vRotY += (nx * a.vel.z - nz * a.vel.x) * 0.15;
                a.speech = pick(SPEECH_BOUNCE);
                a.speechTimer = 1.2;
                spawnRipple(a.pos.x, a.pos.z);
              }
            }
          }

          if (a.pos.y <= 0) {
            const distPit = Math.hypot(a.pos.x, a.pos.z);
            if (distPit < PIT_RADIUS - 0.12) {
              a.state = "falling_pit";
              a.stateTime = 0;
              a.vel.x *= 0.25;
              a.vel.z *= 0.25;
              a.speech = pick(SPEECH_PIT);
              a.speechTimer = 1.4;
            } else {
              a.pos.y = 0;
              const impact = Math.abs(a.vel.y);
              if (impact > 3.2) {
                a.vel.y = impact * 0.4;
                a.vel.x *= 0.72;
                a.vel.z *= 0.72;
                a.vSquash = -clamp(impact * 0.6, 2, 6.5);
                spawnRipple(a.pos.x, a.pos.z);
              } else {
                a.vel.y = 0;
                a.vel.x *= 0.6;
                a.vel.z *= 0.6;
                a.vSquash = -2.2;
                a.state = "recovering";
                a.stateTime = 0;
              }
            }
          }
        } else if (a.state === "falling_pit") {
          a.vel.y += GRAVITY * 0.85 * dt;
          a.pos.x += (0.24 - a.pos.x) * dt * 3;
          a.pos.z += (0.14 - a.pos.z) * dt * 3;
          a.pos.y += a.vel.y * dt;
          a.tiltZ = clamp(a.tiltZ + dt * 1.4, -0.34, 0.34);
          if (a.pos.y <= -2.08) {
            a.pos.y = -2.08;
            a.vel = { x: 0, y: 0, z: 0 };
            a.tiltX = 0;
            a.tiltZ = 0;
            a.climbProgress = 0.02;
            a.state = "climbing";
            a.stateTime = 0;
          }
        } else if (a.state === "recovering") {
          a.pos.x += a.vel.x * dt;
          a.pos.z += a.vel.z * dt;
          a.vel.x *= Math.pow(0.02, dt);
          a.vel.z *= Math.pow(0.02, dt);
          if (a.stateTime > 0.45) {
            a.state = "going_to_seat";
            a.stateTime = 0;
          }
        }

        // Hard solid-body separation against BOTH 3D "4"s when walking/recovering (zero clipping!)
        if (a.state === "going_to_seat" || a.state === "recovering") {
          for (const f of fours) {
            if (f.y < -0.2) continue;
            const fdx = a.pos.x - f.x;
            const fdz = a.pos.z - f.z;
            const fd = Math.hypot(fdx, fdz);
            const hardR = f.radius + 0.22;
            if (fd < hardR && fd > 0.001) {
              a.pos.x = f.x + (fdx / fd) * hardR;
              a.pos.z = f.z + (fdz / fd) * hardR;
            }
          }
        }

        // Drive walkPhase strictly from ACTUAL ground movement so founders NEVER walk in place!
        if (a.state === "going_to_seat") {
          const nav = navState[a.id];
          const moved = Math.hypot(a.pos.x - prevX, a.pos.z - prevZ);
          const actualSpd = moved / Math.max(0.004, dt);
          nav.moveSpeed += (actualSpd - nav.moveSpeed) * Math.min(1, dt * 12);
          if (actualSpd > 0.08) {
            a.walkPhase += moved * 4.6;
            if (nav.stuckTimer < 1.35) nav.stuckTimer = Math.max(0, nav.stuckTimer - dt * 2.0);
          } else if (seatFour.y >= -0.2 && nav.stuckTimer <= 1.35) {
            nav.stuckTimer += dt;
            if (nav.stuckTimer > 0.35 && nav.detourTimer <= 0) {
              nav.detourTimer = 0.95;
            }
          }
        } else {
          navState[a.id].moveSpeed = 0;
          navState[a.id].stuckTimer = 0;
        }

        if (a.braids.length > 0) {
          const accX = (a.pos.x - prevX) / Math.max(0.004, dt);
          const accZ = (a.pos.z - prevZ) / Math.max(0.004, dt);
          for (const b of a.braids) {
            b.vX += (-78 * b.swayX - 5.4 * b.vX - accX * 0.42 + a.tiltZ * 14) * dt;
            b.vZ += (-78 * b.swayZ - 5.4 * b.vZ - accZ * 0.42 - a.tiltX * 14) * dt;
            b.swayX = clamp(b.swayX + b.vX * dt, -0.34, 0.34);
            b.swayZ = clamp(b.swayZ + b.vZ * dt, -0.34, 0.34);
          }
        }
      }

      // Hard personal-space separation between Borge & Vitorina on the surface (zero collision/overlap!)
      {
        const a0 = avatars[0], a1 = avatars[1];
        const s0 = a0.state === "going_to_seat" || a0.state === "recovering";
        const s1 = a1.state === "going_to_seat" || a1.state === "recovering";
        if (s0 && s1) {
          const dx = a1.pos.x - a0.pos.x;
          const dz = a1.pos.z - a0.pos.z;
          const d = Math.hypot(dx, dz);
          const minSep = 0.68;
          if (d < minSep && d > 0.001) {
            const push = (minSep - d) * 0.5;
            const nx = dx / d;
            const nz = dz / d;
            a0.pos.x -= nx * push;
            a0.pos.z -= nz * push;
            a1.pos.x += nx * push;
            a1.pos.z += nz * push;
          }
        }
      }
    };

    // ==================== MAIN 60FPS STUDIO COMPOSITOR ====================
    let rafId = 0;
    let lastNow = performance.now();
    let paused = document.hidden;

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const frame = (now: number) => {
      rafId = 0;
      if (paused) return;

      const dt = Math.min(0.032, Math.max(0.004, (now - lastNow) * 0.001));
      lastNow = now;

      updatePhysics(dt * 0.5);
      updatePhysics(dt * 0.5);

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Clean Empty Photorealistic 3D Royal-Blue Room + Central Pit
      const { drawX, drawY, drawW, drawH } = getRoomRect();
      ctx.fillStyle = "#224ef4";
      ctx.fillRect(0, 0, vw, vh);
      if (roomImgReady) {
        ctx.drawImage(roomImg, drawX, drawY, drawW, drawH);
      }

      const pit = getPitScreenMetrics();

      // Subtle dashed snap-back ring around pit when dragging the wooden ladder near the hole!
      if (ladder.mode === "grabbed" && Math.hypot(ladder.x, ladder.z) < PIT_RADIUS + 0.55) {
        ctx.save();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.ellipse(pit.cx, pit.cy, pit.rx * 1.06, pit.ry * 1.08, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Floor impact shockwave ripples
      for (const r of ripples) {
        const c = project(r.x, 0.02, r.z);
        ctx.save();
        ctx.strokeStyle = `rgba(255, 255, 255, ${(r.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(c.sx, c.sy, r.radius * c.unit * 0.9, r.radius * c.unit * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const glW = Math.max(1, Math.floor(vw * dpr));
      const glH = Math.max(1, Math.floor(vh * dpr));
      const viewProj = buildIsometricViewProj(vw, vh, pit.cx, pit.cy, pit.unit);
      const glbReady = Boolean(glbRenderer && glbAvatars.borge && glbAvatars.vitorina);

      const pitFours = fours.filter((f) => f.y < -0.15);
      const surfaceFours = fours.filter((f) => f.y >= -0.15);

      // 3. Soft directional floor contact shadows under surface 3D "4"s
      if (glbRenderer) {
        for (const f of surfaceFours) {
          const sh = project(f.x + 0.16, 0.01, f.z + 0.14);
          const rx = pit.unit * clamp(1.12 - f.y * 0.18, 0.65, 1.15);
          const ry = rx * 0.56;
          const alpha = clamp(0.32 - f.y * 0.14, 0.08, 0.32);
          ctx.save();
          const grad = ctx.createRadialGradient(sh.sx, sh.sy, rx * 0.15, sh.sx, sh.sy, rx);
          grad.addColorStop(0, `rgba(6, 18, 78, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, "rgba(6, 18, 78, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(sh.sx, sh.sy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      const pitAvatars = avatars
        .filter((a) => a.state === "climbing" || a.state === "falling_pit")
        .sort((a1, a2) => a1.pos.x + a1.pos.z - (a2.pos.x + a2.pos.z));

      const surfaceAvatars = avatars
        .filter((a) => a.state !== "climbing" && a.state !== "falling_pit")
        .sort((a1, a2) => a1.pos.x + a1.pos.z - (a2.pos.x + a2.pos.z));

      // 4. Pass 1: Pit-Clipped 3D Scene (Wooden Ladder + any "4" dropped in pit + Climbing/Falling Founders)
      if (ladder.mode === "in_pit" || pitAvatars.length > 0 || pitFours.length > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pit.cx - pit.rx, 0);
        ctx.lineTo(pit.cx + pit.rx, 0);
        ctx.lineTo(pit.cx + pit.rx, pit.cy);
        ctx.ellipse(pit.cx, pit.cy, pit.rx, pit.ry, 0, 0, Math.PI, false);
        ctx.closePath();
        ctx.clip();

        if (glbRenderer) {
          glbRenderer.beginPass(glW, glH);
          for (const f of pitFours) {
            glbRenderer.renderRigidMesh(
              glbRenderer.fourMesh,
              viewProj,
              { x: f.x, y: f.y, z: f.z },
              f.tiltX,
              f.rotY,
              f.tiltZ,
              1.0,
              1.0,
            );
          }
          if (ladder.mode === "in_pit") {
            glbRenderer.renderRigidMesh(
              glbRenderer.ladderMesh,
              viewProj,
              { x: ladder.x, y: ladder.y, z: ladder.z },
              ladder.rotX,
              ladder.rotY,
              ladder.rotZ,
              1.0,
              1.0,
            );
          }
          if (glbReady) {
            for (const a of pitAvatars) {
              const model = glbAvatars[a.id];
              if (!model) continue;
              const depthAlpha = clamp(0.55 + (a.pos.y + 2.15) * 0.35, 0.45, 1);
              const { pose, hipsOffsetY } = computePoseAndHips(a, false, false, 0);
              glbRenderer.renderAvatar(
                model,
                viewProj,
                a.pos,
                a.facing,
                a.tiltX,
                a.tiltZ,
                a.squash,
                pose,
                depthAlpha,
                a.id,
                hipsOffsetY,
              );
            }
          }
          ctx.drawImage(glCanvas, 0, 0, vw, vh);
        } else {
          for (const a of pitAvatars) {
            renderSculptedAvatar3D(ctx, a, project, PIT_RADIUS, ladderPosAt);
          }
        }
        ctx.restore();
      }

      // 5. Pass 2: Full Depth-Buffered Surface 3D Scene (Beveled "4"s + Ladder if pulled out + Founders)
      if (glbRenderer) {
        glbRenderer.beginPass(glW, glH);

        for (const f of surfaceFours) {
          glbRenderer.renderRigidMesh(
            glbRenderer.fourMesh,
            viewProj,
            { x: f.x, y: f.y, z: f.z },
            f.tiltX,
            f.rotY,
            f.tiltZ,
            1.0,
            1.0,
          );
        }

        if (ladder.mode !== "in_pit") {
          glbRenderer.renderRigidMesh(
            glbRenderer.ladderMesh,
            viewProj,
            { x: ladder.x, y: ladder.y, z: ladder.z },
            ladder.rotX,
            ladder.rotY,
            ladder.rotZ,
            1.0,
            1.0,
          );
        }

        if (glbReady) {
          for (const a of surfaceAvatars) {
            const model = glbAvatars[a.id];
            if (!model) continue;
            const isSpeaking = director.activeSpeaker === a.id && a.speechTimer > 0.15;
            const isSignaling = isSpeaking && director.activeMode === "signal";
            const isTalking = isSpeaking && director.activeMode === "chat";
            const lookPartnerYaw = a.id === "borge" ? -0.34 : 0.34;
            const { pose, hipsOffsetY } = computePoseAndHips(
              a,
              isSignaling,
              isTalking,
              lookPartnerYaw,
              navState[a.id].moveSpeed,
            );

            glbRenderer.renderAvatar(
              model,
              viewProj,
              a.pos,
              a.facing,
              a.tiltX,
              a.tiltZ,
              a.squash,
              pose,
              1.0,
              a.id,
              hipsOffsetY,
            );
          }
        }
        ctx.drawImage(glCanvas, 0, 0, vw, vh);
      } else {
        for (const a of surfaceAvatars) {
          renderSculptedAvatar3D(ctx, a, project, PIT_RADIUS, ladderPosAt);
        }
      }

      // 6. Floating speech bubbles
      for (const a of avatars) {
        if (a.speech && a.speechTimer > 0) {
          const headY = a.state === "sitting" ? 1.04 : 1.82;
          const headScreen = project(a.pos.x, a.pos.y + headY, a.pos.z);
          const isSig = director.activeSpeaker === a.id && director.activeMode === "signal";
          drawSpeechBubble(ctx, headScreen.sx, headScreen.sy, a.speech, a.speechTimer, vw, isSig);
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <section
      className="cch-404-stage"
      data-theme="dark"
      aria-label="Página 404 interactiva em 3D"
    >
      <canvas ref={canvasRef} className="cch-404-canvas" />

      {isChristmas && (
        <img
          src="/christmas-tree.png"
          alt=""
          aria-hidden="true"
          className="cch-room-tree is-404-tree"
          decoding="async"
        />
      )}

      <div className="cch-404-overlay-top" aria-live="polite">
        <h1 className="cch-404-oops">OOPS!</h1>
        <p className="cch-404-subtitle">
          {"Não encontrámos a página que procura :("}
        </p>
      </div>

      <div className="cch-404-overlay-bottom">
        <Link
          to="/"
          className={`cch-404-home-pill${homeSignalPulse ? " is-signaled" : ""}`}
        >
          VOLTAR AO INÍCIO
        </Link>
        <span className="cch-404-hint">
          Arraste os fundadores, mova os 4s ou retire a escada do buraco
        </span>
      </div>
    </section>
  );
}
