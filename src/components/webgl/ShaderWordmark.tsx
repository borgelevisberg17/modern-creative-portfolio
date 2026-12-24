import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMotionPreference } from "@/components/site/MotionPreference";

const WORDMARK_VERTEX = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// High-contrast obsidian + CS Royal Cobalt liquid shader masked strictly inside the CACHILUVIA glyphs
// Tuned specifically for crisp legibility on the pure white architectural footer
const WORDMARK_FRAGMENT = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_active;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.4, 2.9);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float t = u_time * (0.4 + u_active * 0.25);

    vec2 p = (uv - 0.5) * vec2(3.6, 1.15);
    vec2 m = (u_mouse - 0.5) * vec2(3.6, 1.15);
    float mouseDist = length(p - m);
    vec2 ripple = normalize(p - m + 0.0001) * exp(-mouseDist * 1.9) * sin(mouseDist * 10.0 - t * 4.0) * 0.2;

    vec2 q = vec2(
      fbm(p + ripple + vec2(t * 0.36, -t * 0.24)),
      fbm(p - ripple + vec2(-t * 0.32, t * 0.4) + vec2(3.7, 1.8))
    );

    float h = fbm(p * 1.45 + 1.8 * q);
    float eps = 0.02;
    float hx = fbm((p + vec2(eps, 0.0)) * 1.45 + 1.8 * q) - h;
    float hy = fbm((p + vec2(0.0, eps)) * 1.45 + 1.8 * q) - h;

    vec3 n = normalize(vec3(-hx * 15.0, -hy * 15.0, 1.0));
    vec3 v = vec3(0.0, 0.0, 1.0);
    vec3 r = reflect(-v, n);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.2);

    float envStrip1 = smoothstep(0.24, 0.92, dot(r, normalize(vec3(0.62, 0.76, 0.55))));
    float envHorizon = exp(-abs(r.y) * 3.4);

    // Deep obsidian ink base with CS Royal Cobalt & Cerulean Cyan specular sheen for crisp white-bg contrast
    vec3 cInk    = vec3(0.03, 0.04, 0.08);
    vec3 cCobalt = vec3(0.10, 0.19, 0.98);
    vec3 cCyan   = vec3(0.00, 0.70, 0.91);

    vec3 col = cInk;
    col += cCobalt * envHorizon * (0.68 + u_active * 0.38);
    col += cCyan * envStrip1 * 0.55;
    col += mix(cCobalt, cCyan, 0.5) * fresnel * 0.82;

    vec3 lMouse = normalize(vec3((u_mouse.x - 0.5) * 2.2, (u_mouse.y - 0.5) * 1.4, 0.8));
    float spec = pow(max(dot(reflect(-lMouse, n), v), 0.0), 24.0);
    col += vec3(0.75, 0.88, 1.0) * spec * 0.65;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const LETTERS = [
  {
    char: "c",
    title: "C · Essência",
    meanings: [
      "Conhecimento do mercado",
      "Colaboração perfeita",
      "Carinho que o seu negócio precisa",
    ],
  },
  {
    char: "a",
    title: "A · Execução",
    meanings: [
      "Arquitectura escalável",
      "Agilidade sem comprometer rigor",
      "Acompanhamento próximo em Angola",
    ],
  },
  {
    char: "c",
    title: "C · Engenharia",
    meanings: [
      "Código limpo e sustentável",
      "Clareza em cada decisão técnica",
      "Compromisso real com prazos",
    ],
  },
  {
    char: "h",
    title: "H · Equilíbrio",
    meanings: [
      "Horizonte tecnológico claro",
      "Harmonia entre design e engenharia",
      "Humanidade no atendimento",
    ],
  },
  {
    char: "i",
    title: "I · Inteligência",
    meanings: [
      "Inteligência Artificial aplicada",
      "Inovação com impacto prático",
      "Infraestrutura pronta para crescer",
    ],
  },
  {
    char: "l",
    title: "L · Presença",
    meanings: [
      "Liderança digital no sector",
      "Leveza em cada interacção",
      "Longevidade dos sistemas entregues",
    ],
  },
  {
    char: "u",
    title: "U · Coesão",
    meanings: [
      "União entre negócio e software",
      "Usabilidade intuitiva para equipas",
      "Utilidade imediata na operação",
    ],
  },
  {
    char: "v",
    title: "V · Ambição",
    meanings: [
      "Visão estratégica de produto",
      "Velocidade com controlo técnico",
      "Valor mensurável desde o dia um",
    ],
  },
  {
    char: "i",
    title: "I · Marca",
    meanings: [
      "Identidade digital memorável",
      "Integração fluida entre canais",
      "Independência operacional da equipa",
    ],
  },
  {
    char: "a",
    title: "A · Futuro",
    meanings: [
      "Ambição global feita em Angola",
      "Automação que liberta a equipa",
      "Alta performance em qualquer ecrã",
    ],
  },
  {
    char: ".",
    title: "Ponto Final",
    meanings: [
      "Entrega completa, sem rodeios",
      "Rigor de estúdio internacional",
      "Cachiluvia Soluções, Lda.",
    ],
  },
] as const;

function compileWordShader(gl: WebGLRenderingContext, type: number, src: string) {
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

export function ShaderWordmark() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stage = stageRef.current;
    const displayCanvas = displayCanvasRef.current;
    if (!stage || !displayCanvas) return;

    const ctx = displayCanvas.getContext("2d");
    if (!ctx) return;

    const glCanvas = document.createElement("canvas");
    const gl =
      glCanvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" }) ||
      (glCanvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    let glLost = false;
    let glHasDrawn = false;
    const onGlLost = (e: Event) => {
      e.preventDefault();
      glLost = true;
    };
    const onGlRestored = () => {
      glLost = false;
    };
    glCanvas.addEventListener("webglcontextlost", onGlLost);
    glCanvas.addEventListener("webglcontextrestored", onGlRestored);

    let prog: WebGLProgram | null = null;
    let buf: WebGLBuffer | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uActive: WebGLUniformLocation | null = null;

    if (gl && !prefersReducedMotion) {
      const vs = compileWordShader(gl, gl.VERTEX_SHADER, WORDMARK_VERTEX);
      const fs = compileWordShader(gl, gl.FRAGMENT_SHADER, WORDMARK_FRAGMENT);
      if (vs && fs) {
        prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.useProgram(prog);
            buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW,
            );
            const loc = gl.getAttribLocation(prog, "a_position");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            uTime = gl.getUniformLocation(prog, "u_time");
            uMouse = gl.getUniformLocation(prog, "u_mouse");
            uActive = gl.getUniformLocation(prog, "u_active");
          } else {
            prog = null;
          }
        }
      }
    }

    let cssW = 800;
    let cssH = 220;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const anim = LETTERS.map(() => ({
      x: 0,
      scale: 1,
      opacity: 1,
    }));

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      cssW = Math.max(300, rect.width);
      cssH = Math.max(160, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.floor(cssW * dpr);
      const h = Math.floor(cssH * dpr);
      if (displayCanvas.width !== w || displayCanvas.height !== h) {
        displayCanvas.width = w;
        displayCanvas.height = h;
      }
      if (glCanvas.width !== w || glCanvas.height !== h) {
        glCanvas.width = w;
        glCanvas.height = h;
        gl?.viewport(0, 0, w, h);
      }
    };
    resize();

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId) rafId = requestAnimationFrame(render);
      },
      { rootMargin: "120px" },
    );
    io.observe(stage);

    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    let smoothActive = 0;
    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      const sel = activeIndexRef.current;
      const targetActive = sel !== null ? 1 : 0;
      smoothActive += (targetActive - smoothActive) * 0.1;

      if (gl && prog && !glLost && !gl.isContextLost()) {
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
        gl.uniform1f(uActive, smoothActive);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        glHasDrawn = true;
      } else {
        glHasDrawn = false;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const fontSize = Math.min(cssW * 0.135, cssH * 0.62, 168);
      ctx.font = `700 ${fontSize}px "Fraunces", Georgia, serif`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      const widths = LETTERS.map((l) => Math.max(fontSize * 0.28, ctx.measureText(l.char).width));
      const totalWidth = widths.reduce((sum, w) => sum + w, 0);
      let cursorX = (cssW - totalWidth) * 0.5;
      const baseCenters = widths.map((w) => {
        const cx = cursorX + w * 0.5;
        cursorX += w;
        return cx;
      });

      const spotlightX = Math.max(fontSize * 0.58, cssW * 0.1);
      const centerY = cssH * 0.5;

      for (let i = 0; i < LETTERS.length; i++) {
        const isSel = sel === i;
        const hasSel = sel !== null;
        const targetX = hasSel ? spotlightX : baseCenters[i];
        const targetScale = hasSel ? (isSel ? 1.22 : 0.45) : 1.0;
        const targetOpacity = hasSel ? (isSel ? 1.0 : 0.0) : 1.0;

        if (anim[i].x === 0) anim[i].x = baseCenters[i];

        const speed = prefersReducedMotion ? 1 : isSel ? 0.14 : 0.16;
        anim[i].x += (targetX - anim[i].x) * speed;
        anim[i].scale += (targetScale - anim[i].scale) * speed;
        anim[i].opacity += (targetOpacity - anim[i].opacity) * (isSel ? 0.2 : 0.22);
      }

      const order = LETTERS.map((_, i) => i).sort((a, b) => (a === sel ? 1 : b === sel ? -1 : 0));

      ctx.globalCompositeOperation = "source-over";
      for (const i of order) {
        if (anim[i].opacity < 0.015) continue;
        ctx.save();
        ctx.globalAlpha = anim[i].opacity;
        ctx.translate(anim[i].x, centerY);
        ctx.scale(anim[i].scale, anim[i].scale);
        ctx.fillStyle = "#08090e";
        ctx.fillText(LETTERS[i].char, 0, 0);
        ctx.restore();
      }

      if (gl && prog && glHasDrawn && !glLost && !gl.isContextLost()) {
        ctx.globalCompositeOperation = "source-in";
        ctx.drawImage(glCanvas, 0, 0, cssW, cssH);
        ctx.globalCompositeOperation = "source-over";
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      glCanvas.removeEventListener("webglcontextlost", onGlLost);
      glCanvas.removeEventListener("webglcontextrestored", onGlRestored);
      if (gl) {
        if (buf) gl.deleteBuffer(buf);
        if (prog) gl.deleteProgram(prog);
      }
    };
  }, [prefersReducedMotion]);

  const activeItem = activeIndex !== null ? LETTERS[activeIndex] : null;

  return (
    <div
      ref={stageRef}
      className={`cch-shader-wordmark is-white-surface ${activeIndex !== null ? "has-active" : ""}`}
      onPointerMove={(e) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseRef.current.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
        mouseRef.current.y = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      }}
      onPointerLeave={() => setActiveIndex(null)}
    >
      <canvas ref={displayCanvasRef} className="cch-wordmark-display-canvas" aria-hidden="true" />

      <div className="cch-wordmark-hitrow" role="group" aria-label="Cachiluvia · passe sobre cada letra">
        {LETTERS.map((item, idx) => (
          <button
            key={`${item.char}-${idx}`}
            type="button"
            className="cch-wordmark-hitbtn"
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
            aria-label={`${item.char.toUpperCase()} · ${item.meanings[0]}`}
            data-cursor-label={item.char.toUpperCase()}
          >
            {item.char}
          </button>
        ))}
      </div>

      {/* Architectural Flowchart Connections branching from the active initial to its 3 meanings */}
      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeIndex}
            className="cch-wordmark-meanings is-flowchart-tree"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* SVG Flowchart Trunk + 3 Orthogonal Rounded-Elbow Branches */}
            <svg
              className="cch-wm-flow-svg"
              viewBox="0 0 112 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Main trunk from active letter hub -> central splitter */}
              <motion.path
                d="M 4 100 L 48 100"
                fill="none"
                stroke="#1a2ffb"
                strokeWidth="2"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Branch 01 (Top) */}
              <motion.path
                d="M 48 100 L 48 44 Q 48 34 58 34 L 106 34"
                fill="none"
                stroke="#1a2ffb"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.36, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Branch 02 (Middle) */}
              <motion.path
                d="M 48 100 L 106 100"
                fill="none"
                stroke="#00b4e8"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Branch 03 (Bottom) */}
              <motion.path
                d="M 48 100 L 48 156 Q 48 166 58 166 L 106 166"
                fill="none"
                stroke="#1a2ffb"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.36, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Circuit Junction & Terminal Nodes */}
              <circle cx="4" cy="100" r="4" fill="#1a2ffb" />
              <circle cx="48" cy="100" r="4.5" fill="#ffffff" stroke="#1a2ffb" strokeWidth="2.2" />
              <circle cx="106" cy="34" r="3.5" fill="#1a2ffb" />
              <circle cx="106" cy="100" r="3.5" fill="#00b4e8" />
              <circle cx="106" cy="166" r="3.5" fill="#1a2ffb" />
            </svg>

            <div className="cch-wm-flow-content">
              <span className="cch-wordmark-kicker">{activeItem.title}</span>
              <ul className="cch-wm-flow-list">
                {activeItem.meanings.map((line, i) => (
                  <motion.li
                    key={line}
                    className="cch-wm-flow-node"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: 0.12 + i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="cch-meaning-idx">0{i + 1}</span>
                    <span>{line}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!activeItem && (
        <p className="cch-wordmark-hint">Passe o rato sobre cada letra para revelar o fluxograma do nosso ADN</p>
      )}
    </div>
  );
}
