import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

const PLANE_VERTEX = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2(a_position.x * 0.5 + 0.5, 1.0 - (a_position.y * 0.5 + 0.5));
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Interactive liquid ripple + chromatic RGB split + scroll-velocity warp on case-study media
const PLANE_FRAGMENT = `
  precision mediump float;

  varying vec2 v_uv;
  uniform sampler2D u_texture;
  uniform vec2 u_resolution;
  uniform vec2 u_imageSize;
  uniform vec2 u_mouse;
  uniform float u_hover;
  uniform float u_time;
  uniform float u_scrollVel;

  vec2 coverUv(vec2 uv, vec2 res, vec2 img) {
    float resAspect = res.x / max(res.y, 1.0);
    float imgAspect = img.x / max(img.y, 1.0);
    vec2 scale = vec2(1.0);
    if (resAspect > imgAspect) {
      scale.y = imgAspect / resAspect;
    } else {
      scale.x = resAspect / imgAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uv = coverUv(v_uv, u_resolution, u_imageSize);

    // Subtle zoom on hover
    float zoom = 1.0 - u_hover * 0.045;
    uv = (uv - 0.5) * zoom + 0.5;

    // Liquid wave ripple radiating from pointer
    vec2 delta = v_uv - u_mouse;
    float dist = length(delta);
    float wave = sin(dist * 24.0 - u_time * 4.5) * exp(-dist * 3.8);
    float scrollBend = clamp(u_scrollVel * 0.00055, -0.025, 0.025) * sin(v_uv.x * 3.14159);

    vec2 offset = normalize(delta + 0.0001) * wave * u_hover * 0.018;
    offset.y += scrollBend;

    // Chromatic RGB split proportional to hover & velocity
    float chroma = u_hover * 0.0045 + abs(scrollBend) * 0.35;
    vec2 uvR = clamp(uv + offset + vec2(chroma, 0.0), 0.001, 0.999);
    vec2 uvG = clamp(uv + offset, 0.001, 0.999);
    vec2 uvB = clamp(uv + offset - vec2(chroma, 0.0), 0.001, 0.999);

    float r = texture2D(u_texture, uvR).r;
    float g = texture2D(u_texture, uvG).g;
    float b = texture2D(u_texture, uvB).b;

    vec3 col = vec3(r, g, b);

    // Subtle dark editorial sheen + Klein Blue rim highlight on hover
    float rim = exp(-dist * 3.2) * u_hover;
    col += vec3(0.11, 0.24, 0.96) * rim * 0.14;
    col *= mix(0.92, 1.04, u_hover);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compilePlaneShader(gl: WebGLRenderingContext, type: number, source: string) {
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

interface WebGLMediaPlaneProps {
  src: string;
  alt: string;
  className?: string;
}

export function WebGLMediaPlane({ src, alt, className = "" }: WebGLMediaPlaneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) {
      setGlReady(false);
      return;
    }

    // Keep native <img> on coarse touch devices for zero GPU overhead
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setGlReady(false);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compilePlaneShader(gl, gl.VERTEX_SHADER, PLANE_VERTEX);
    const fs = compilePlaneShader(gl, gl.FRAGMENT_SHADER, PLANE_FRAGMENT);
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

    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uImageSize = gl.getUniformLocation(program, "u_imageSize");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uHover = gl.getUniformLocation(program, "u_hover");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uScrollVel = gl.getUniformLocation(program, "u_scrollVel");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let textureLoaded = false;
    let isVisible = true;
    let imgWidth = 1200;
    let imgHeight = 900;
    let targetHover = 0;
    let currentHover = 0;
    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      if (textureLoaded && isVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (disposed) return;
      imgWidth = img.naturalWidth || 1200;
      imgHeight = img.naturalHeight || 900;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureLoaded = true;
      resize();
      setGlReady(true);
      if (!rafId) rafId = requestAnimationFrame(render);
    };
    img.src = src;

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && textureLoaded && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { rootMargin: "120px" },
    );
    io.observe(container);

    const wake = () => {
      if (!disposed && textureLoaded && isVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onEnter = () => {
      targetHover = 1;
      wake();
    };
    const onLeave = () => {
      targetHover = 0;
      wake();
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetMouse.y = (e.clientY - rect.top) / Math.max(rect.height, 1);
      wake();
    };
    const onScroll = () => {
      if (isVisible) wake();
    };

    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointerleave", onLeave);
    container.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = (now: number) => {
      rafId = 0;
      if (disposed || !textureLoaded || !isVisible) return;

      currentHover += (targetHover - currentHover) * 0.14;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.16;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.16;

      const scrollVel = window.__cchScrollVelocity ?? 0;

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uImageSize, imgWidth, imgHeight);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      gl.uniform1f(uHover, currentHover);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform1f(uScrollVel, scrollVel);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      const isSettled =
        targetHover === 0 &&
        currentHover < 0.004 &&
        Math.abs(scrollVel) < 0.15;
      if (!isSettled) {
        rafId = requestAnimationFrame(render);
      } else if (currentHover !== 0) {
        currentHover = 0;
      }
    };

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointerleave", onLeave);
      container.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [src, prefersReducedMotion]);

  return (
    <div ref={containerRef} className={`cch-webgl-media-wrap ${glReady ? "is-gl-ready" : ""} ${className}`}>
      <img src={src} alt={alt} className="cch-webgl-media-img" loading="lazy" />
      <canvas ref={canvasRef} className="cch-webgl-media-canvas" aria-hidden="true" />
    </div>
  );
}
