import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

// True GLSL Signed-Distance-Field (SDF) Raymarched 3D Studio Ceramic Developer Mug
// Zero polygonal artifacts: smooth-blended porcelain handle, studio softbox reflections,
// realistic AO, glowing espresso crema, animated volumetric steam & live Cachiluvia CS print.

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;

  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uRot;      // (yaw, pitch)
  uniform sampler2D uLogo;

  // Smooth minimum for seamless molded ceramic handle-to-body fillets
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdCappedCylinder(vec3 p, float r, float h) {
    vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h);
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
  }

  float sdTorusArc(vec3 p, float R, float r) {
    // Handle ring in XY plane centered at (0.68, 0.02, 0.0)
    vec3 q = p - vec3(0.68, 0.02, 0.0);
    // Keep only the right-hand arc (x >= -0.08)
    float dRing = length(vec2(length(q.xy) - R, q.z)) - r;
    float clip = -q.x - 0.05;
    return max(dRing, clip);
  }

  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  vec3 toMugSpace(vec3 p) {
    // Center slightly left so the +X handle balances the frame optically
    p.x += 0.22;
    p.y -= sin(uTime * 1.7) * 0.045;
    p.yz *= rot2(uRot.y);
    p.xz *= rot2(uRot.x);
    return p;
  }

  // Returns vec2(distance, materialId):
  // 1.0 = outer ceramic body, 2.0 = espresso liquid, 3.0 = handle/rim ceramic
  vec2 mapScene(vec3 wp) {
    vec3 p = toMugSpace(wp);

    // Subtle tapered studio dev mug silhouette (slightly narrower at base)
    float taper = 0.64 + 0.045 * smoothstep(-0.76, 0.76, p.y);
    float outer = sdCappedCylinder(p, taper, 0.74) - 0.055;

    // Hollow inner cavity carved out from the top
    float inner = sdCappedCylinder(p - vec3(0.0, 0.16, 0.0), taper - 0.09, 0.72) - 0.03;
    float body = max(outer, -inner);

    // Ergonomic molded ceramic C-handle smoothly fused into the body
    float handle = sdTorusArc(p, 0.42, 0.082);
    float ceramic = smin(body, handle, 0.085);

    // Hot espresso liquid surface inside the cup with live concentric thermal ripples
    float rDist = length(p.xz);
    float ripple = sin(rDist * 22.0 - uTime * 3.4) * 0.0045;
    float coffee = sdCappedCylinder(p - vec3(0.0, 0.56 + ripple, 0.0), taper - 0.085, 0.025);

    if (coffee < ceramic) {
      return vec2(coffee, 2.0);
    }
    return vec2(ceramic, 1.0);
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0022, -0.0022);
    return normalize(
      e.xyy * mapScene(p + e.xyy).x +
      e.yyx * mapScene(p + e.yyx).x +
      e.yxy * mapScene(p + e.yxy).x +
      e.xxx * mapScene(p + e.xxx).x
    );
  }

  float calcAO(vec3 pos, vec3 nor) {
    float occ = 0.0;
    float sca = 1.0;
    for (int i = 0; i < 4; i++) {
      float h = 0.03 + 0.11 * float(i);
      float d = mapScene(pos + h * nor).x;
      occ += (h - d) * sca;
      sca *= 0.75;
    }
    return clamp(1.0 - 2.2 * occ, 0.25, 1.0);
  }

  // Procedural studio softbox HDRI reflection for authentic glossy ceramic glaze
  vec3 studioEnv(vec3 R) {
    float softbox1 = smoothstep(0.62, 0.94, dot(R, normalize(vec3(-0.55, 0.72, 0.45))));
    float softbox2 = smoothstep(0.72, 0.96, dot(R, normalize(vec3(0.78, 0.25, 0.55))));
    float horizon = smoothstep(-0.2, 0.35, R.y);
    vec3 env = mix(vec3(0.05, 0.07, 0.14), vec3(0.14, 0.22, 0.46), horizon);
    env += vec3(1.0, 1.0, 1.0) * softbox1 * 1.15;
    env += vec3(0.18, 0.74, 1.0) * softbox2 * 0.75;
    return env;
  }

  // Soft rising volumetric steam wisps above the mug opening
  float steamGlow(vec2 uv) {
    float s = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float phase = fract(uTime * 0.24 + fi * 0.333);
      float y = mix(0.68, 0.98, phase);
      float x = 0.46 + (fi - 1.0) * 0.08 + sin(phase * 7.0 + uTime * 1.6 + fi * 2.1) * 0.035;
      vec2 d = (uv - vec2(x, y)) * vec2(1.0, 0.45);
      float fade = sin(phase * 3.14159);
      s += exp(-dot(d, d) * 190.0) * fade * 0.34;
    }
    return s;
  }

  void main() {
    vec2 p2 = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

    // Camera positioned to frame the 3D mug heroically & large
    vec3 ro = vec3(0.0, 1.22, 4.35);
    vec3 ta = vec3(0.0, -0.06, 0.0);
    vec3 ww = normalize(ta - ro);
    vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
    vec3 vv = cross(uu, ww);
    vec3 rd = normalize(p2.x * uu + p2.y * vv + 1.55 * ww);

    float t = 0.0;
    float matId = -1.0;
    float minD = 999.0;

    for (int i = 0; i < 48; i++) {
      vec3 pos = ro + rd * t;
      vec2 h = mapScene(pos);
      minD = min(minD, h.x);
      if (h.x < 0.0018) {
        matId = h.y;
        break;
      }
      if (t > 6.5) break;
      t += h.x * 0.96;
    }

    vec3 outCol = vec3(0.0);
    float outAlpha = 0.0;

    if (matId > 0.5) {
      vec3 wp = ro + rd * t;
      vec3 N = calcNormal(wp);
      vec3 V = -rd;
      vec3 R = reflect(-V, N);
      float ao = calcAO(wp, N);

      vec3 L1 = normalize(vec3(-1.3, 2.0, 2.2));
      vec3 L2 = normalize(vec3(2.0, 0.5, 1.3));
      float diff1 = max(dot(N, L1), 0.0);
      float diff2 = max(dot(N, L2), 0.0);
      float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 64.0);
      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

      vec3 lp = toMugSpace(wp);

      if (matId < 1.5) {
        // Matte Obsidian Black Studio Porcelain — bold, high-contrast against CS Blue & White!
        vec3 baseCol = vec3(0.055, 0.068, 0.105);
        float gloss = 0.38;

        // Subtle machined CS Blue accent ring near the base foot
        float footBand = smoothstep(0.035, 0.005, abs(lp.y + 0.62));
        baseCol = mix(baseCol, vec3(0.10, 0.24, 0.98), footBand * 0.72);

        // Crisp cylindrical UV projection of the real Cachiluvia CS monogram on the front outer wall
        float radial = length(lp.xz);
        if (radial > 0.58 && lp.z > 0.0 && lp.y > -0.58 && lp.y < 0.60) {
          float ang = atan(lp.x, lp.z); // 0 = dead front
          float u = ang / 1.48 + 0.5;
          float v = (0.56 - lp.y) / 1.12;
          if (u > 0.02 && u < 0.98 && v > 0.02 && v < 0.98) {
            vec4 logo = texture2D(uLogo, vec2(u, v));
            if (logo.a > 0.04) {
              baseCol = mix(baseCol, logo.rgb, logo.a);
              gloss = mix(gloss, 0.65, logo.a);
            }
          }
        }

        // Glazed studio lighting + HDRI reflection + crisp cyan Fresnel rim
        vec3 env = studioEnv(R);
        outCol = baseCol * (0.34 + 0.78 * diff1 + 0.25 * diff2) * ao;
        outCol += env * (0.14 + fresnel * 0.58) * gloss * ao;
        outCol += vec3(1.0) * spec1 * 0.62 * ao;
        outCol += vec3(0.0, 0.72, 0.96) * fresnel * 0.32;
      } else {
        // Hot Dark Espresso with Rich Golden Crema
        float cr = length(lp.xz) / 0.56;
        vec3 roast = vec3(0.12, 0.05, 0.02);
        vec3 crema = vec3(0.72, 0.44, 0.18);
        vec3 baseCol = mix(roast, crema, smoothstep(0.35, 0.96, cr));
        outCol = baseCol * (0.45 + 0.75 * diff1) * ao + vec3(1.0, 0.95, 0.88) * spec1 * 0.75;
      }

      // Soft anti-aliased silhouette edge
      outAlpha = 1.0;
    } else {
      // Soft studio contact shadow underneath the floating mug
      vec2 shP = (vUv - vec2(0.47, 0.11)) * vec2(1.0, 3.6);
      float shadow = exp(-dot(shP, shP) * 28.0) * 0.36;
      outCol = vec3(0.02, 0.04, 0.12);
      outAlpha = shadow;
    }

    // Layer rising translucent volumetric steam over the mug
    float steam = steamGlow(vUv);
    if (steam > 0.005) {
      outCol = mix(outCol, vec3(0.95, 0.98, 1.0), clamp(steam, 0.0, 0.55));
      outAlpha = clamp(outAlpha + steam * 0.65, 0.0, 1.0);
    }

    // Subtle tone-mapping & gamma polish
    outCol = pow(clamp(outCol, 0.0, 1.0), vec3(0.95));
    gl_FragColor = vec4(outCol, outAlpha);
  }
`;

function createLogoPrintCanvas(logoImg: HTMLImageElement | null): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  ctx.clearRect(0, 0, 512, 512);

  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    // Draw the CS circuit monogram from the left portion of /cachiluvia-logo.png
    // and brighten it cleanly so the white/cyan circuits shine vividly on obsidian ceramic!
    const srcW = logoImg.naturalWidth;
    const srcH = logoImg.naturalHeight;
    const cropW = Math.min(srcW, Math.round(srcH * 1.18));
    const drawW = 310;
    const drawH = Math.round((srcH / cropW) * drawW);

    const tmp = document.createElement("canvas");
    tmp.width = drawW;
    tmp.height = drawH;
    const tctx = tmp.getContext("2d");
    if (tctx) {
      tctx.drawImage(logoImg, 0, 0, cropW, srcH, 0, 0, drawW, drawH);
      const imgData = tctx.getImageData(0, 0, drawW, drawH);
      const d = imgData.data;
      // Lift dark navy strokes into crisp luminous CS Blue/Cyan/White for dark matte ceramic
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3];
        if (a < 20) continue;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        // If pixel is darker navy (the 'C' side), turn it crisp white/ice-blue; if cyan ('S' side), make it vibrant CS Cyan
        if (g > 110 && b > 150) {
          d[i] = 56;
          d[i + 1] = 205;
          d[i + 2] = 255;
        } else {
          d[i] = Math.min(255, r + 215);
          d[i + 1] = Math.min(255, g + 220);
          d[i + 2] = 255;
        }
      }
      tctx.putImageData(imgData, 0, 0);
      ctx.drawImage(tmp, (512 - drawW) * 0.5, 64);
    }
  } else {
    // Crisp luminous fallback CS circuit emblem
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(218, 210, 72, Math.PI * 0.25, Math.PI * 1.75);
    ctx.stroke();
    ctx.strokeStyle = "#38cdff";
    ctx.beginPath();
    ctx.arc(294, 210, 72, -Math.PI * 0.75, Math.PI * 0.75);
    ctx.stroke();
  }

  // Crisp studio wordmark beneath the monogram
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  ctx.font = '700 34px "DM Sans", "Inter", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("CACHILUVIA", 256, 412);

  return c;
}

export function DevMugWebGL() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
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
    gl.useProgram(prog);

    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    const uploadLogo = (img: HTMLImageElement | null) => {
      const logoCanvas = createLogoPrintCanvas(img);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, logoCanvas);
    };

    uploadLogo(null);
    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.onload = () => uploadLogo(logoImg);
    logoImg.src = "/cachiluvia-logo.png";

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uRot = gl.getUniformLocation(prog, "uRot");
    const uLogo = gl.getUniformLocation(prog, "uLogo");
    gl.uniform1i(uLogo, 0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(180, Math.round(rect.width * dpr));
      const h = Math.max(180, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    let isVisible = true;
    let isDragging = false;
    let lastX = 0;
    let userYaw = 0;
    let targetHoverX = 0;
    let targetHoverY = 0;
    let smoothHoverX = 0;
    let smoothHoverY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      targetHoverX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 0.72;
      targetHoverY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 0.36;
      if (isDragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        userYaw += dx * 0.015;
      }
    };
    const onPointerLeave = () => {
      targetHoverX = 0;
      targetHoverY = 0;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    let rafId = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      const t = (now - t0) * 0.001;
      smoothHoverX += (targetHoverX - smoothHoverX) * 0.09;
      smoothHoverY += (targetHoverY - smoothHoverY) * 0.09;

      const yaw = (prefersReducedMotion ? -0.22 : -0.22 + Math.sin(t * 0.85) * 0.34) + userYaw + smoothHoverX;
      const pitch = 0.14 + smoothHoverY;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uRot, yaw, pitch);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(draw);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" },
    );
    obs.observe(canvas);
    rafId = requestAnimationFrame(draw);

    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buf);
      gl.deleteTexture(tex);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="cch-mug-webgl-stage" aria-label="Chícara de café 3D Cachiluvia em WebGL">
      <canvas ref={canvasRef} className="cch-mug-webgl-canvas" />
    </div>
  );
}
