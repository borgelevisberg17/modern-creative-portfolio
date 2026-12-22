import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/site/MotionPreference";

declare global {
  interface Window {
    __cchThreadY?: number;
    __cchFooterOverscroll?: number;
    __cchFooterHover?: boolean;
  }
}

interface SectionBand {
  top: number;
  bottom: number;
  theme: "dark" | "light";
  id: string;
  isParticleZone: boolean;
}

interface CachedContrastItem {
  el: HTMLElement;
  docLeft: number;
  docRight: number;
  docTop: number;
  docBottom: number;
  isOn: boolean;
}

interface CachedRect {
  left: number;
  top: number;
  width: number;
  height: number;
  bottom: number;
  right: number;
}

function sampleCatmullRom(
  waypoints: Array<[number, number]>,
  samplesPerSegment = 24,
): Array<[number, number]> {
  if (waypoints.length < 2) return waypoints;
  const pts: Array<[number, number]> = [];
  const padded: Array<[number, number]> = [
    waypoints[0],
    ...waypoints,
    waypoints[waypoints.length - 1],
  ];

  const getT = (t: number, p0: [number, number], p1: [number, number]) => {
    const dist = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    return t + Math.pow(Math.max(dist, 0.001), 0.5);
  };

  for (let i = 0; i < padded.length - 3; i++) {
    const p0 = padded[i];
    const p1 = padded[i + 1];
    const p2 = padded[i + 2];
    const p3 = padded[i + 3];

    const t0 = 0;
    const t1 = getT(t0, p0, p1);
    const t2 = getT(t1, p1, p2);
    const t3 = getT(t2, p2, p3);

    for (let s = 0; s < samplesPerSegment; s++) {
      const t = t1 + ((t2 - t1) * s) / samplesPerSegment;

      const a1x = ((t1 - t) / (t1 - t0)) * p0[0] + ((t - t0) / (t1 - t0)) * p1[0];
      const a1y = ((t1 - t) / (t1 - t0)) * p0[1] + ((t - t0) / (t1 - t0)) * p1[1];
      const a2x = ((t2 - t) / (t2 - t1)) * p1[0] + ((t - t1) / (t2 - t1)) * p2[0];
      const a2y = ((t2 - t) / (t2 - t1)) * p1[1] + ((t - t1) / (t2 - t1)) * p2[1];
      const a3x = ((t3 - t) / (t3 - t2)) * p2[0] + ((t - t2) / (t3 - t2)) * p3[0];
      const a3y = ((t3 - t) / (t3 - t2)) * p2[1] + ((t - t2) / (t3 - t2)) * p3[1];

      const b1x = ((t2 - t) / (t2 - t0)) * a1x + ((t - t0) / (t2 - t0)) * a2x;
      const b1y = ((t2 - t) / (t2 - t0)) * a1y + ((t - t0) / (t2 - t0)) * a2y;
      const b2x = ((t3 - t) / (t3 - t1)) * a2x + ((t - t1) / (t3 - t1)) * a3x;
      const b2y = ((t3 - t) / (t3 - t1)) * a2y + ((t - t1) / (t3 - t1)) * a3y;

      const cx = ((t2 - t) / (t2 - t1)) * b1x + ((t - t1) / (t2 - t1)) * b2x;
      const cy = ((t2 - t) / (t2 - t1)) * b1y + ((t - t1) / (t2 - t1)) * b2y;
      pts.push([cx, cy]);
    }
  }
  pts.push(waypoints[waypoints.length - 1]);
  return pts;
}

function hash01(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

export function ScrollThreadStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 900px)").matches : false,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 900px)");
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Mobile native Scroll Reveal engine (ZERO scroll-thread line on mobile; clean IntersectionObserver across all pages!)
  useEffect(() => {
    if (typeof window === "undefined" || !isMobileViewport) return;

    const MOBILE_REVEAL_SELECTOR = [
      '[data-thread-reveal="true"]',
      ".thread-tape-row",
      ".ed-work-row",
      ".vortex-reduced-item",
      ".flow-node-card",
      ".flow-output-card",
      ".lusion-featured-card",
      ".proc-ribbon-card",
      ".cch-contact-line-field",
      ".port-lu-chapter",
      ".svc-lu-faq-item",
      ".editorial-footer-inner",
    ].join(", ");

    const revealEl = (el: HTMLElement) => {
      el.classList.add("is-thread-revealed", "is-mobile-revealed");
    };

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      document.querySelectorAll<HTMLElement>(MOBILE_REVEAL_SELECTOR).forEach(revealEl);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealEl(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -28px 0px" },
    );

    const observeAll = () => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll<HTMLElement>(MOBILE_REVEAL_SELECTOR).forEach((el) => {
        if (el.classList.contains("is-mobile-revealed")) return;
        el.classList.add("cch-mobile-reveal");
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          revealEl(el);
        } else {
          observer.observe(el);
        }
      });
    };

    observeAll();
    const rafId = requestAnimationFrame(observeAll);
    const mainRoot = document.getElementById("main-content") ?? document.body;
    const mo = new MutationObserver(() => observeAll());
    mo.observe(mainRoot, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      mo.disconnect();
      observer.disconnect();
    };
  }, [isMobileViewport, prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === "undefined" || isMobileViewport) return;

    if (prefersReducedMotion) {
      document.querySelectorAll<HTMLElement>("[data-thread-reveal]").forEach((el) => {
        el.classList.add("is-thread-revealed");
      });
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.0 : 1.5);
    let docHeight = Math.max(document.documentElement.scrollHeight, vh * 4);

    let bands: SectionBand[] = [];
    let seg1HeroToVortex: Array<[number, number]> = [];
    let seg2VortexToFlow: Array<[number, number]> = [];
    let seg3FlowToProjects: Array<[number, number]> = [];
    let seg4ProjectsToFooter: Array<[number, number]> = [];
    let seg4aToContact: Array<[number, number]> = [];
    let seg4bFromContact: Array<[number, number]> = [];
    let contactBrandRect: CachedRect | null = null;
    let contactFormLines: CachedRect[] = [];
    let contactSubmitRect: CachedRect | null = null;
    let contactExitY = 0;
    let pageMode: "home" | "services" | "process" | "about" | "generic" = "home";
    let procSegContinuous: Array<[number, number]> = [];
    let svcChartLines: CachedRect[] = [];
    let svcChartExitY = 0;
    let svcCarouselTopY = 0;
    let svcCarouselBotY = 0;
    let svcFeaturedPlanRect: CachedRect | null = null;
    let svcSegTopToChart: Array<[number, number]> = [];
    let svcSegHeroToCarousel: Array<[number, number]> = [];
    let svcSegCarouselToPlan: Array<[number, number]> = [];
    let svcSegPlanToContact: Array<[number, number]> = [];
    let genSegTopToContact: Array<[number, number]> = [];
    let genSegTopToProjects: Array<[number, number]> = [];
    let genSegProjectsToContact: Array<[number, number]> = [];
    let genHasProjects = false;
    interface SweepingArc {
      pts: Array<[number, number]>;
      bandTop: number;
      bandBottom: number;
      colorStart: string;
      colorEnd: string;
      widthScale: number;
      isHero: boolean;
      fromLeft: boolean;
    }
    interface ParticleZoneSpec {
      top: number;
      bottom: number;
      theme: "dark" | "light";
      entrySpline: Array<[number, number]>;
      exitSpline: Array<[number, number]>;
    }
    let internalArcs: SweepingArc[] = [];
    let internalParticleZones: ParticleZoneSpec[] = [];
    let unifiedContactEntry: Array<[number, number]> = [];
    let procHookPts: Array<[number, number]> = [];

    let revealItems: Array<{ el: HTMLElement; docTop: number; revealed: boolean }> = [];
    let contrastItems: CachedContrastItem[] = [];
    let lineStartY = vh;
    let vortexTopY = 0;
    let vortexBotY = 0;
    let flowExitY = 0;
    let breakTopY = 0;
    let reformTopY = 0;
    let footerTopY = 0;
    let footerArrowX = vw * 0.5;
    let footerArrowY = 0;
    let forceRedraw = true;

    const getAnchorPos = (name: string): [number, number] | null => {
      const el = document.querySelector<HTMLElement>(`[data-thread-anchor="${name}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      let offsetY = 0;
      const revealParent = el.closest<HTMLElement>("[data-thread-reveal='true']");
      if (revealParent && !revealParent.classList.contains("is-thread-revealed")) {
        offsetY = -38;
      }
      return [r.left + r.width * 0.5, r.top + r.height * 0.5 + window.scrollY + offsetY];
    };

    const getRibbonAnchors = (): Array<[number, number]> => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-thread-ribbon='true']"));
      return els.map((el) => {
        const r = el.getBoundingClientRect();
        let offsetY = 0;
        const revealParent = el.closest<HTMLElement>("[data-thread-reveal='true']");
        if (revealParent && !revealParent.classList.contains("is-thread-revealed")) {
          offsetY = -38;
        }
        return [r.left + r.width * 0.5, r.top + r.height * 0.5 + window.scrollY + offsetY];
      });
    };

    const getProcessHookAnchors = (): Array<[number, number]> => {
      const hookEls = Array.from(document.querySelectorAll<HTMLElement>("[data-thread-hook='true']"));
      const els = hookEls.length > 0
        ? hookEls
        : Array.from(document.querySelectorAll<HTMLElement>("[data-thread-ribbon='true']"));
      return els.map((el) => {
        const ring = el.querySelector<HTMLElement>(".proc-step-hook-ring") || el;
        const r = ring.getBoundingClientRect();
        return [r.left + r.width * 0.5, r.top + r.height * 0.5 + window.scrollY];
      });
    };

    const buildGeometry = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.0 : 1.5);
      docHeight = Math.max(document.documentElement.scrollHeight, vh * 4);

      const nextW = Math.floor(vw * dpr);
      const nextH = Math.floor(vh * dpr);
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
      }

      const scrollY = window.scrollY;
      const sectionEls = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-band]"));
      bands = sectionEls.map((el) => {
        const rect = el.getBoundingClientRect();
        const id = el.id || "";
        const isParticleZone =
          id === "projetos" ||
          id === "galeria" ||
          id === "galeria-projectos" ||
          id === "servicos-carousel" ||
          el.classList.contains("lusion-featured-section") ||
          el.classList.contains("port-lu-gallery") ||
          el.classList.contains("svc-cf-section");
        return {
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
          theme: el.dataset["theme"] === "light" ? "light" : "dark",
          id,
          isParticleZone,
        };
      });

      contrastItems = Array.from(document.querySelectorAll<HTMLElement>("[data-thread-contrast]")).map(
        (el) => {
          const r = el.getBoundingClientRect();
          return {
            el,
            docLeft: r.left,
            docRight: r.right,
            docTop: r.top + scrollY,
            docBottom: r.bottom + scrollY,
            isOn: el.classList.contains("is-on-thread"),
          };
        },
      );

      revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-thread-reveal]")).map(
        (el) => {
          const isRevealed = el.classList.contains("is-thread-revealed");
          const rawTop = el.getBoundingClientRect().top + scrollY;
          return {
            el,
            docTop: isRevealed ? rawTop : rawTop - 38,
            revealed: isRevealed,
          };
        },
      );

      const heroBand = bands.find((b) => b.id === "hero-stage");
      const vortexBand = bands.find((b) => b.id === "problema");
      const capBand = bands.find((b) => b.id === "solucoes");
      const stackBand = bands.find((b) => b.id === "stacks");
      const projectsBand = bands.find((b) => b.id === "projetos");
      const footerBand = bands.find((b) => b.id === "site-footer");
      const footerPortal = document.querySelector<HTMLElement>("[data-thread-anchor='footer-arrow']");

      const cx = vw * 0.5;
      const amp = Math.min(vw * 0.26, 330);

      lineStartY = heroBand ? heroBand.bottom + 8 : vh + 8;
      // Dissolve strictly INSIDE the top 10..115px of each zone (NEVER above the zone!)
      vortexTopY = vortexBand ? vortexBand.top + 115 : lineStartY + 1500;
      vortexBotY = vortexBand ? vortexBand.bottom - 95 : vortexTopY + 2400;
      breakTopY = projectsBand ? projectsBand.top + 115 : docHeight * 0.72;
      reformTopY = projectsBand ? projectsBand.bottom - 95 : docHeight * 0.84;

      if (footerPortal) {
        const fr = footerPortal.getBoundingClientRect();
        footerArrowX = fr.left + fr.width * 0.5;
        footerArrowY = fr.top + fr.height * 0.5 + scrollY;
      } else {
        footerArrowX = cx;
        footerArrowY = docHeight - 180;
      }

      // Solid line crosses into <footer> intact, then dissolves strictly INSIDE the top 5..110px of <footer>!
      footerTopY = footerBand ? footerBand.top + 110 : Math.max(reformTopY + 160, footerArrowY - 380);

      const ribbonPts = getRibbonAnchors();
      const passHook = getAnchorPos("ceo-pass-hook");
      const flowRoot = getAnchorPos("flow-root");
      const flowExit = getAnchorPos("flow-exit");

      // === SEGMENT 1: Hero bottom -> Ribbons -> CEO Mosquetão -> Vortex Entry ===
      const w1: Array<[number, number]> = [[cx, lineStartY]];
      for (let i = 0; i < ribbonPts.length; i++) {
        const [rx, ry] = ribbonPts[i];
        if (ry > lineStartY + 40 && ry < vortexTopY - 220) {
          w1.push([rx, ry]);
        }
      }

      if (passHook && passHook[1] < vortexTopY - 80) {
        w1.push([Math.max(40, passHook[0] - Math.min(vw * 0.18, 175)), passHook[1] - 88]);
        w1.push([passHook[0] - 32, passHook[1] - 4]);
        w1.push([passHook[0], passHook[1]]);
        w1.push([passHook[0] + 32, passHook[1] + 4]);
        w1.push([Math.min(vw - 32, passHook[0] + 225), passHook[1] + 115]);
        if (passHook[1] + 410 < vortexTopY - 60) {
          w1.push([Math.min(vw - 32, passHook[0] + 215), passHook[1] + 410]);
        }
      }

      w1.push([cx, vortexTopY - 90]);
      w1.push([cx, vortexTopY]);
      w1.sort((a, b) => a[1] - b[1]);
      seg1HeroToVortex = sampleCatmullRom(w1, 24);

      // === SEGMENT 2: Vortex Bottom -> Capacidades Root Hub ===
      const targetFlowRootX = flowRoot ? flowRoot[0] : cx;
      const targetFlowRootY = flowRoot ? flowRoot[1] - 16 : (capBand ? capBand.top + 160 : vortexBotY + 180);
      const s2Span = Math.max(60, targetFlowRootY - vortexBotY);
      const w2: Array<[number, number]> = [
        [cx, vortexBotY],
        [cx - amp * 0.16, vortexBotY + s2Span * 0.45],
        [targetFlowRootX, targetFlowRootY],
      ];
      seg2VortexToFlow = sampleCatmullRom(w2, 22);

      // === SEGMENT 3: Capacidades Bottom Exit -> #stacks -> Dissolves AT #projetos Top ===
      const startFlowExitX = flowExit ? flowExit[0] : cx;
      const startFlowExitY = flowExit ? flowExit[1] - 6 : (capBand ? capBand.bottom - 24 : targetFlowRootY + 620);
      flowExitY = startFlowExitY;

      const stackTopY = stackBand ? stackBand.top + 60 : startFlowExitY + 120;
      const stackMidY = stackBand ? stackBand.top + (stackBand.bottom - stackBand.top) * 0.5 : (startFlowExitY + breakTopY) * 0.5;
      const stackLowY = stackBand ? stackBand.bottom - 90 : breakTopY - 120;

      const w3: Array<[number, number]> = [[startFlowExitX, startFlowExitY]];
      if (stackTopY > startFlowExitY + 30 && stackTopY < breakTopY - 120) {
        w3.push([cx + amp * 0.24, stackTopY]);
      }
      if (stackMidY > startFlowExitY + 80 && stackMidY < breakTopY - 80) {
        w3.push([cx - amp * 0.34, stackMidY]);
      }
      if (stackLowY > stackMidY + 60 && stackLowY < breakTopY - 40) {
        w3.push([cx + amp * 0.22, stackLowY]);
      }
      w3.push([cx, breakTopY]);
      w3.sort((a, b) => a[1] - b[1]);
      seg3FlowToProjects = sampleCatmullRom(w3, 24);

      // Measure #contacto branding panel & form input underlines for architectural line tracing
      const brandEl = document.querySelector<HTMLElement>("[data-thread-anchor='contact-brand-panel']");
      if (brandEl) {
        const br = brandEl.getBoundingClientRect();
        let offY = 0;
        const revP = brandEl.closest<HTMLElement>("[data-thread-reveal='true']");
        if (revP && !revP.classList.contains("is-thread-revealed")) offY = -38;
        contactBrandRect = {
          left: br.left,
          top: br.top + scrollY + offY,
          width: br.width,
          height: br.height,
          right: br.right,
          bottom: br.bottom + scrollY + offY,
        };
      } else {
        contactBrandRect = null;
      }

      contactFormLines = Array.from(
        document.querySelectorAll<HTMLElement>("[data-thread-form-line='true']"),
      ).map((el) => {
        const r = el.getBoundingClientRect();
        let offY = 0;
        const revP = el.closest<HTMLElement>("[data-thread-reveal='true']");
        if (revP && !revP.classList.contains("is-thread-revealed")) offY = -38;
        return {
          left: r.left,
          top: r.top + scrollY + offY,
          width: r.width,
          height: r.height,
          right: r.right,
          bottom: r.bottom + scrollY + offY,
        };
      });

      const submitEl = document.querySelector<HTMLElement>("[data-thread-anchor='contact-form-submit']");
      if (submitEl) {
        const sr = submitEl.getBoundingClientRect();
        let offY = 0;
        const revP = submitEl.closest<HTMLElement>("[data-thread-reveal='true']");
        if (revP && !revP.classList.contains("is-thread-revealed")) offY = -38;
        contactSubmitRect = {
          left: sr.left,
          top: sr.top + scrollY + offY,
          width: sr.width,
          height: sr.height,
          right: sr.right,
          bottom: sr.bottom + scrollY + offY,
        };
      } else {
        contactSubmitRect = null;
      }

      // === SEGMENT 4: Contact Branding Panel Entry (Home) + Universal Exit -> Footer Top ===
      const postEndY = Math.max(reformTopY + 120, footerTopY);
      if (contactFormLines.length > 0) {
        const firstF = contactFormLines[0];
        const lastF = contactFormLines[contactFormLines.length - 1];
        const busX = Math.max(18, firstF.left - 18);
        const busStartY = firstF.top - 22;
        const busEndY = contactSubmitRect ? contactSubmitRect.bottom + 8 : lastF.bottom + 24;
        contactExitY = busEndY;

        const contactBand = bands.find((b) => b.id === "contacto");
        const contactEntryTopY = contactBand
          ? Math.max(contactBand.top - 16, busStartY - Math.min(180, vh * 0.22))
          : Math.max(0, busStartY - Math.min(180, vh * 0.22));

        // ONE canonical #contacto entry curve shared identically across EVERY page!
        unifiedContactEntry = sampleCatmullRom(
          [
            [cx, contactEntryTopY],
            [(cx + busX) * 0.5, (contactEntryTopY + busStartY) * 0.5],
            [busX, busStartY],
          ],
          18,
        );

        if (contactEntryTopY > reformTopY + 14) {
          const inSpan = Math.max(40, contactEntryTopY - reformTopY);
          seg4aToContact = sampleCatmullRom(
            [
              [cx, reformTopY],
              [cx - Math.min(vw * 0.08, 72), reformTopY + inSpan * 0.5],
              [cx, contactEntryTopY],
            ],
            18,
          );
        } else {
          seg4aToContact = [];
        }

        const outEndY = Math.max(busEndY + 60, footerTopY);
        const outSpan = outEndY - busEndY;
        seg4bFromContact = sampleCatmullRom(
          [
            [busX, busEndY],
            [(busX + cx) * 0.5, busEndY + outSpan * 0.55],
            [cx, outEndY],
          ],
          20,
        );
        seg4ProjectsToFooter = [];
      } else {
        unifiedContactEntry = [];
        seg4aToContact = [];
        seg4bFromContact = [];
        contactExitY = reformTopY;
        const postSpan = postEndY - reformTopY;
        const w4: Array<[number, number]> = [
          [cx, reformTopY],
          [cx - amp * 0.32, reformTopY + postSpan * 0.35],
          [cx + amp * 0.28, reformTopY + postSpan * 0.70],
          [cx, postEndY],
        ];
        seg4ProjectsToFooter = sampleCatmullRom(w4, 24);
      }
      // Detect page mode automatically from DOM anchors
      const svcChartEl = document.querySelector<HTMLElement>("[data-thread-anchor='svc-hero-chart']");
      const procThreadEl = document.querySelector<HTMLElement>("[data-process-thread='true']");
      const aboutRoomEl = document.querySelector<HTMLElement>("[data-about-room='true']");
      internalArcs = [];
      internalParticleZones = [];
      procSegContinuous = [];
      procHookPts = [];

      if (heroBand && vortexBand) {
        pageMode = "home";
      } else if (aboutRoomEl) {
        pageMode = "about";
        const roomBand = bands.find((b) => b.id === "sobre-sala-3d");
        // Keep the 3D Blue Room 100% pure: line ONLY emerges right as scroll enters #contacto!
        lineStartY = roomBand ? roomBand.bottom - 120 : docHeight * 0.7;
      } else if (procThreadEl) {
        pageMode = "process";
        const procHeroBand = bands.find((b) => b.id === "processo-hero");
        const contactBand = bands.find((b) => b.id === "contacto");
        lineStartY = procHeroBand ? procHeroBand.bottom - 12 : Math.min(vh * 0.78, 580);
        const procEndY = unifiedContactEntry.length > 0
          ? unifiedContactEntry[0][1]
          : contactBand
            ? contactBand.top - 16
            : footerTopY;

        // Weave a continuous sculptural thread cleanly through each step's EXTERNAL hook eyelet (zero text overlap!)
        procHookPts = getProcessHookAnchors().filter(
          ([, hy]) => hy > lineStartY + 24 && hy < procEndY - 24,
        );
        const pw: Array<[number, number]> = [[cx, lineStartY], ...procHookPts, [cx, procEndY]];
        pw.sort((a, b) => a[1] - b[1]);
        procSegContinuous = sampleCatmullRom(pw, 26);
      } else {
        pageMode = svcChartEl ? "services" : "generic";
        lineStartY = 0;

        // Collect Services chart lines & featured plan when on /servicos
        if (svcChartEl) {
          svcChartLines = Array.from(
            document.querySelectorAll<HTMLElement>("[data-thread-chart-line='true']"),
          ).map((el) => {
            const r = el.getBoundingClientRect();
            return {
              left: r.left,
              top: r.top + scrollY,
              width: r.width,
              height: r.height,
              right: r.right,
              bottom: r.bottom + scrollY,
            };
          });
          const planEl = document.querySelector<HTMLElement>("[data-thread-anchor='svc-featured-plan']");
          if (planEl) {
            const pr = planEl.getBoundingClientRect();
            svcFeaturedPlanRect = {
              left: pr.left,
              top: pr.top + scrollY,
              width: pr.width,
              height: pr.height,
              right: pr.right,
              bottom: pr.bottom + scrollY,
            };
          } else {
            svcFeaturedPlanRect = null;
          }
        } else {
          svcChartLines = [];
          svcFeaturedPlanRect = null;
        }

        // Full edge-to-edge Lusion sweeping curves across internal sections (strictly behind z:8 content, over section bgs!)
        // Alternates sides cleanly: Section 0 (Hero) Left -> Right, Section 1 Right -> Left, Section 2 Left -> Right...
        const internalContentBands = bands.filter(
          (b) => b.id !== "contacto" && b.id !== "site-footer" && b.bottom - b.top > 180,
        );
        const edgePad = Math.max(96, vw * 0.08);
        internalContentBands.forEach((band, idx) => {
          const h = Math.max(360, band.bottom - band.top);
          const fromLeft = idx % 2 === 0;
          const isHero = idx === 0;
          const isDark = band.theme === "dark";

          // Project showcases & liquid service carousels use the unified Dissolve-on-Entry -> Particle Stream -> Reform-on-Exit system!
          if (!isHero && band.isParticleZone) {
            const entryX = fromLeft ? vw * 0.34 : vw * 0.66;
            const exitX = fromLeft ? vw * 0.66 : vw * 0.34;
            internalParticleZones.push({
              top: band.top,
              bottom: band.bottom,
              theme: band.theme,
              entrySpline: sampleCatmullRom(
                [
                  [entryX, band.top - 12],
                  [(entryX + cx) * 0.5, band.top + 48],
                  [cx, band.top + 110],
                ],
                14,
              ),
              exitSpline: sampleCatmullRom(
                [
                  [cx, band.bottom - 95],
                  [(cx + exitX) * 0.5, band.bottom - 35],
                  [exitX, band.bottom + 22],
                ],
                14,
              ),
            });
            return;
          }

          let waypoints: Array<[number, number]>;
          if (isHero) {
            // Hero: enters from upper-left off-screen corner, sweeps wide through lower-center bg, exits off-screen right
            waypoints = [
              [-edgePad, band.top + h * 0.14],
              [vw * 0.16, band.top + h * 0.34],
              [vw * 0.38, band.top + h * 0.72],
              [vw * 0.68, band.top + h * 0.84],
              [vw * 0.92, band.top + h * 0.62],
              [vw + edgePad, band.top + h * 0.44],
            ];
          } else if (fromLeft) {
            // Left -> Right grand sweeping S-arc all the way across the section bg
            waypoints = [
              [-edgePad, band.top + h * 0.22],
              [vw * 0.22, band.top + h * 0.14],
              [vw * 0.50, band.top + h * 0.54],
              [vw * 0.78, band.top + h * 0.84],
              [vw + edgePad, band.top + h * 0.68],
            ];
          } else {
            // Right -> Left opposite-side grand sweeping arc all the way across the section bg
            waypoints = [
              [vw + edgePad, band.top + h * 0.18],
              [vw * 0.76, band.top + h * 0.32],
              [vw * 0.48, band.top + h * 0.20],
              [vw * 0.24, band.top + h * 0.68],
              [-edgePad, band.top + h * 0.82],
            ];
          }

          internalArcs.push({
            pts: sampleCatmullRom(waypoints, 28),
            bandTop: band.top,
            bandBottom: band.bottom,
            colorStart: isDark ? "#00b4e8" : "#1a2ffb",
            colorEnd: isDark ? "#1a2ffb" : "#3a5aff",
            widthScale: isHero ? 1.05 : 0.96,
            isHero,
            fromLeft,
          });
        });

        // Unified #contacto entry is already computed above identically for every page.
      }

      forceRedraw = true;
    };

    const getThemeAtY = (docY: number): "dark" | "light" => {
      for (let i = 0; i < bands.length; i++) {
        if (docY >= bands[i].top && docY <= bands[i].bottom) {
          return bands[i].theme;
        }
      }
      return "dark";
    };

    const drawSplineWithDissipation = (
      pts: Array<[number, number]>,
      scrollY: number,
      revealDocY: number,
      baseWidth: number,
      elapsed: number,
      opts: { reformHead?: boolean; dissolveTail?: boolean } = {},
    ): boolean => {
      if (pts.length < 2) return false;
      const startY = pts[0][1];
      const endY = pts[pts.length - 1][1];
      const dissolveZone = 105;
      const reformZone = 105;
      let drewParticles = false;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        if (y0 > revealDocY) break;

        let ex = x1;
        let ey = y1;
        if (y1 > revealDocY) {
          const t = Math.max(0, Math.min(1, (revealDocY - y0) / Math.max(0.001, y1 - y0)));
          ex = x0 + (x1 - x0) * t;
          ey = y0 + (y1 - y0) * t;
        }

        const sy0 = y0 - scrollY;
        const sy1 = ey - scrollY;
        if ((sy0 < -60 && sy1 < -60) || (sy0 > vh + 60 && sy1 > vh + 60)) continue;

        const midY = (y0 + ey) * 0.5;
        const theme = getThemeAtY(midY);
        const strokeColor = theme === "dark" ? "#f5f5f7" : "#1a2ffb";

        let widthFactor = 1;
        let shredAmount = 0;

        if (opts.reformHead && midY - startY < reformZone) {
          const u = Math.max(0, Math.min(1, (midY - startY) / reformZone));
          widthFactor = Math.min(widthFactor, u * u);
          shredAmount = Math.max(shredAmount, 1 - u);
        }
        if (opts.dissolveTail && endY - midY < dissolveZone) {
          const u = Math.max(0, Math.min(1, (endY - midY) / dissolveZone));
          widthFactor = Math.min(widthFactor, u * u);
          shredAmount = Math.max(shredAmount, 1 - u);
        }

        if (widthFactor > 0.04) {
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = Math.max(1.2, baseWidth * widthFactor);
          ctx.beginPath();
          ctx.moveTo(x0, sy0);
          ctx.lineTo(ex, sy1);
          ctx.stroke();
        }

        if (shredAmount > 0.06) {
          drewParticles = true;
          const dx = ex - x0;
          const dy = ey - y0;
          const segLen = Math.hypot(dx, dy) || 1;
          const tx = dx / segLen;
          const ty = dy / segLen;
          const nx = -ty;
          const ny = tx;

          const pCount = Math.ceil(3 + shredAmount * 6);
          for (let k = 0; k < pCount; k++) {
            const seed = i * 31 + k * 17;
            const r1 = hash01(seed) * 2 - 1;
            const r2 = hash01(seed + 5);
            const r3 = hash01(seed + 11);

            const lateralSpread = r1 * (baseWidth * 0.45 + shredAmount * shredAmount * 72);
            const forwardBurst = shredAmount * shredAmount * (24 + r2 * 96);
            const driftX = Math.sin(elapsed * 2.1 + seed) * 6 * shredAmount;
            const driftY = Math.cos(elapsed * 1.7 + seed) * 5 * shredAmount;

            const px = ex + nx * lateralSpread + tx * forwardBurst + driftX;
            const py = sy1 + ny * lateralSpread + ty * forwardBurst + driftY;
            const radius = Math.max(1.1, (1 - shredAmount * 0.55) * (2.2 + r3 * 3.0));

            ctx.fillStyle = strokeColor;
            ctx.globalAlpha = Math.max(0.12, (1 - shredAmount * 0.62) * (0.55 + r3 * 0.45));
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      return drewParticles;
    };

    // LIVING SCROLL-FOLLOWING PARTICLE STREAM:
    // Particles actively travel along the scroll frontier across dissipation zones (#projetos & <footer>)
    // and then converge tightly back together to reform the solid line (or feed the downward footer arrow!)
    const drawParticleBridge = (
      startX: number,
      startY: number,
      endX: number,
      endY: number,
      scrollY: number,
      revealDocY: number,
      elapsed: number,
      opts: {
        count: number;
        swayAmp: number;
        spreadWidth: number;
        primaryColor: string;
        accentColor: string;
        convergeAtEnd: boolean;
      },
    ): boolean => {
      if (revealDocY < startY) return false;
      const spanY = Math.max(60, endY - startY);
      const frontierU = Math.max(0, Math.min(1, (revealDocY - startY) / spanY));
      if (frontierU <= 0.005) return false;

      // Skip if the entire bridge is off-screen
      if (endY - scrollY < -80 || startY - scrollY > vh + 80) return false;

      let drewAny = false;
      const count = opts.count;

      for (let i = 0; i < count; i++) {
        const seed = i * 29.3 + 7.1;
        const baseU = (i + hash01(seed) * 0.7) / count;
        if (baseU > frontierU) continue;

        // Envelope: tight at start (0), blooms organically in the middle, funnels tightly back at end (1)!
        const bell = Math.sin(baseU * Math.PI);
        const endFunnel = opts.convergeAtEnd ? Math.pow(Math.max(0, 1 - baseU), 0.72) : 1;
        const startExpand = Math.min(1, baseU * 5.2);
        const envelope = bell * startExpand * (opts.convergeAtEnd ? Math.min(1, endFunnel * 2.2) : 1);

        // Organic S-curve path connecting start -> end
        const spineX =
          startX +
          (endX - startX) * baseU +
          Math.sin(baseU * Math.PI * 2.0) * opts.swayAmp * bell;
        const spineY = startY + spanY * baseU;

        const rLat = (hash01(seed + 3.7) * 2 - 1) * opts.spreadWidth;
        const rLon = (hash01(seed + 9.1) * 2 - 1) * 22;
        const swimX = Math.sin(elapsed * 1.9 + seed) * (10 + 14 * envelope);
        const swimY = Math.cos(elapsed * 1.5 + seed * 0.8) * (7 + 8 * envelope);

        // Subtle forward surge right at the active scroll frontier
        const distFromHead = Math.max(0, frontierU - baseU);
        const headGlow = Math.exp(-distFromHead * 14);

        const px = spineX + rLat * (0.14 + envelope * 0.92) + swimX * (0.3 + envelope * 0.7);
        const pyDoc = spineY + rLon * envelope + swimY * (0.25 + envelope * 0.75);
        const py = pyDoc - scrollY;

        if (py < -40 || py > vh + 40) continue;
        drewAny = true;

        const rSize = (1.6 + hash01(seed + 13.3) * 2.6) * (0.85 + headGlow * 0.65);
        const alpha = Math.min(0.95, (0.38 + envelope * 0.36 + headGlow * 0.38));

        ctx.fillStyle = i % 3 === 0 ? opts.accentColor : opts.primaryColor;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, rSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return drewAny;
    };

    buildGeometry();

    let resizeTimer = 0;
    const scheduleRebuild = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildGeometry, 140);
    };

    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleRebuild) : null;
    resizeObs?.observe(document.body);

    const mutObs =
      typeof MutationObserver !== "undefined" ? new MutationObserver(scheduleRebuild) : null;
    const mainEl = document.querySelector("main") || document.body;
    mutObs?.observe(mainEl, { childList: true, subtree: true });

    const settleTimer1 = window.setTimeout(buildGeometry, 450);
    const settleTimer2 = window.setTimeout(buildGeometry, 1400);
    window.addEventListener("resize", scheduleRebuild, { passive: true });

    let rafId = 0;
    const startTime = performance.now();
    let lastNow = startTime;
    let smoothRevealY = lineStartY - 16;
    let smoothScrollY = window.scrollY;
    let lastDrawnScrollY = -999;
    let lastDrawnRevealY = -999;
    let particlesVisibleLastFrame = false;

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const elapsed = (now - startTime) * 0.001;
      const scrollY = window.scrollY;

      const isPureContactPage = bands.length > 0 && bands[0].id === "contacto";
      const targetRevealY =
        pageMode === "home" || pageMode === "process"
          ? scrollY < 24
            ? lineStartY - 16
            : Math.max(lineStartY, scrollY + vh * 0.64)
          : isPureContactPage
            ? Math.max(lineStartY + 260, scrollY + vh * 0.72)
            : scrollY < 10
              ? lineStartY - 8
              : Math.max(lineStartY, scrollY + vh * 0.64);
      const damp = 1 - Math.exp(-14 * dt);
      const diff = targetRevealY - smoothRevealY;
      if (Math.abs(diff) < 0.25) {
        smoothRevealY = targetRevealY;
      } else {
        smoothRevealY += diff * damp;
      }
      const sDiff = scrollY - smoothScrollY;
      if (Math.abs(sDiff) < 0.25) {
        smoothScrollY = scrollY;
      } else {
        smoothScrollY += sDiff * damp;
      }
      window.__cchThreadY = smoothRevealY;

      const moved =
        forceRedraw ||
        Math.abs(scrollY - lastDrawnScrollY) > 0.15 ||
        Math.abs(smoothScrollY - scrollY) > 0.25 ||
        Math.abs(smoothRevealY - lastDrawnRevealY) > 0.15;

      if (!moved && !particlesVisibleLastFrame) {
        rafId = requestAnimationFrame(render);
        return;
      }

      forceRedraw = false;
      lastDrawnScrollY = scrollY;
      lastDrawnRevealY = smoothRevealY;

      if (moved) {
        for (let i = 0; i < revealItems.length; i++) {
          const item = revealItems[i];
          if (!item.revealed && smoothRevealY >= item.docTop + 24) {
            item.revealed = true;
            item.el.classList.add("is-thread-revealed");
          }
        }

        if (contrastItems.length > 0) {
          const activeSegs = [seg1HeroToVortex, seg2VortexToFlow, seg3FlowToProjects, seg4ProjectsToFooter];
          for (let ci = 0; ci < contrastItems.length; ci++) {
            const item = contrastItems[ci];
            const rTop = item.docTop - scrollY;
            const rBottom = item.docBottom - scrollY;
            let hit = false;

            if (rBottom >= -20 && rTop <= vh + 20) {
              const padX = 18;
              const padY = 12;
              for (let s = 0; s < activeSegs.length && !hit; s++) {
                const pts = activeSegs[s];
                for (let k = 0; k < pts.length; k += 2) {
                  const [px, pyDoc] = pts[k];
                  if (pyDoc > smoothRevealY) break;
                  const py = pyDoc - scrollY;
                  if (
                    px >= item.docLeft - padX &&
                    px <= item.docRight + padX &&
                    py >= rTop - padY &&
                    py <= rBottom + padY
                  ) {
                    hit = true;
                    break;
                  }
                }
              }
            }

            if (hit !== item.isOn) {
              item.isOn = hit;
              item.el.classList.toggle("is-on-thread", hit);
            }
          }
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, vw, vh);

      // Reusable architectural rounded-rect perimeter tracer (for Middle Plan & Contact Brand Panel)
      const drawRoundedBorderTrace = (
        br: CachedRect,
        radius: number,
        progress: number,
        topColor: string,
        midColor: string,
        botColor: string,
      ) => {
        const bTop = br.top - scrollY;
        const bBot = br.bottom - scrollY;
        if (progress <= 0.005 || bBot < -40 || bTop > vh + 40) return;

        const rad = radius;
        const xL = br.left;
        const xR = br.right;
        const xM = br.left + br.width * 0.5;
        const yT = bTop;
        const yB = bBot;

        const strokeHalf = (side: -1 | 1) => {
          const pts: Array<[number, number]> = [];
          const stepsArc = 10;
          const cornerX = side < 0 ? xL + rad : xR - rad;
          const edgeX = side < 0 ? xL : xR;
          pts.push([xM, yT]);
          pts.push([cornerX, yT]);
          for (let s = 1; s <= stepsArc; s++) {
            const a =
              side < 0
                ? -Math.PI * 0.5 - (s / stepsArc) * Math.PI * 0.5
                : -Math.PI * 0.5 + (s / stepsArc) * Math.PI * 0.5;
            pts.push([cornerX + Math.cos(a) * rad, yT + rad + Math.sin(a) * rad]);
          }
          pts.push([edgeX, yB - rad]);
          for (let s = 1; s <= stepsArc; s++) {
            const a =
              side < 0
                ? Math.PI - (s / stepsArc) * Math.PI * 0.5
                : 0 + (s / stepsArc) * Math.PI * 0.5;
            pts.push([cornerX + Math.cos(a) * rad, yB - rad + Math.sin(a) * rad]);
          }
          pts.push([xM, yB]);

          let totalLen = 0;
          const segLens: number[] = [];
          for (let i = 1; i < pts.length; i++) {
            const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
            segLens.push(l);
            totalLen += l;
          }
          const targetLen = totalLen * progress;
          let acc = 0;
          let tipX = pts[0][0];
          let tipY = pts[0][1];

          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) {
            const sl = segLens[i - 1];
            if (acc + sl <= targetLen) {
              ctx.lineTo(pts[i][0], pts[i][1]);
              tipX = pts[i][0];
              tipY = pts[i][1];
              acc += sl;
            } else {
              const rem = Math.max(0, targetLen - acc) / Math.max(0.001, sl);
              tipX = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * rem;
              tipY = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * rem;
              ctx.lineTo(tipX, tipY);
              break;
            }
          }
          ctx.stroke();

          if (progress < 0.99) {
            ctx.save();
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = midColor;
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(tipX, tipY, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        };

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "rgba(26, 47, 251, 0.18)";
        ctx.lineWidth = 4.2;
        strokeHalf(-1);
        strokeHalf(1);

        const grad = ctx.createLinearGradient(0, yT, 0, yB);
        grad.addColorStop(0, topColor);
        grad.addColorStop(0.45, midColor);
        grad.addColorStop(1, botColor);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.6;
        strokeHalf(-1);
        strokeHalf(1);
        ctx.restore();
      };

      let anyParticles = false;
      if (smoothRevealY > lineStartY) {
        const lineW = vw < 768 ? 14 : 20;
        const cx = vw * 0.5;

        if (pageMode === "about") {
          // === SOBRE NÓS 3D BLUE ROOM: stays 100% pure until scroll reaches #contacto ===
        } else if (pageMode === "process") {
          // === PROCESSO PAGE: CONTINUOUS THREAD ENGAGING EACH STEP'S EXTERNAL HOOK EYELET ===
          if (procSegContinuous.length > 1) {
            if (drawSplineWithDissipation(procSegContinuous, scrollY, smoothRevealY, lineW * 0.72, elapsed)) {
              anyParticles = true;
            }
          }
          // Subtle luminous ring clasp highlight when the scroll thread engages each step hook
          for (let hi = 0; hi < procHookPts.length; hi++) {
            const [hx, hy] = procHookPts[hi];
            if (smoothRevealY < hy - 12) continue;
            const sy = hy - scrollY;
            if (sy < -40 || sy > vh + 40) continue;
            ctx.save();
            ctx.strokeStyle = "rgba(124, 226, 255, 0.9)";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(hx, sy, 14, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        } else if (pageMode === "services" || pageMode === "generic") {
          // === INTERNAL PAGES (/portfolio, /servicos, detail pages): 1:1 SCROLL-SYNCED SWEEPING ARCS ===
          const drawSweepingArc = (arc: SweepingArc) => {
            const bandH = Math.max(220, arc.bandBottom - arc.bandTop);
            if (arc.bandBottom - scrollY < -180 || arc.bandTop - scrollY > vh + 180) return;
            if (smoothScrollY < 6) return;

            // Every band (including Hero) uses the EXACT SAME 1:1 smoothRevealY frontier
            const startY = arc.isHero ? arc.bandTop + Math.min(vh * 0.56, bandH * 0.45) : arc.bandTop;
            const endY = arc.bandBottom;
            const rawProg = (smoothRevealY - startY) / Math.max(180, endY - startY);

            const prog = Math.max(0, Math.min(1, rawProg));
            if (prog <= 0.003) return;

            const pts = arc.pts;
            const totalSegs = pts.length - 1;
            const exactIdx = totalSegs * prog;
            const maxIdx = Math.min(totalSegs, Math.floor(exactIdx));
            const frac = exactIdx - maxIdx;

            ctx.save();
            const grad = ctx.createLinearGradient(
              arc.fromLeft ? 0 : vw,
              arc.bandTop - scrollY,
              arc.fromLeft ? vw : 0,
              arc.bandBottom - scrollY,
            );
            grad.addColorStop(0, arc.colorStart);
            grad.addColorStop(1, arc.colorEnd);
            ctx.strokeStyle = grad;
            ctx.lineWidth = Math.max(16, Math.min(34, vw * 0.024)) * arc.widthScale;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1] - scrollY);
            for (let i = 1; i <= maxIdx; i++) {
              ctx.lineTo(pts[i][0], pts[i][1] - scrollY);
            }
            if (maxIdx < totalSegs && frac > 0.001) {
              const p0 = pts[maxIdx];
              const p1 = pts[maxIdx + 1];
              ctx.lineTo(
                p0[0] + (p1[0] - p0[0]) * frac,
                p0[1] + (p1[1] - p0[1]) * frac - scrollY,
              );
            }
            ctx.stroke();
            ctx.restore();
          };

          for (let ai = 0; ai < internalArcs.length; ai++) {
            drawSweepingArc(internalArcs[ai]);
          }

          // Site-wide Particle Zones on internal pages (Portfólio, Related Projects, Services Coverflow):
          // Dissolve strictly INSIDE top -> Particle Stream across zone -> Reform strictly AT exit!
          for (let pi = 0; pi < internalParticleZones.length; pi++) {
            const pz = internalParticleZones[pi];
            if (pz.bottom - scrollY < -140 || pz.top - scrollY > vh + 140) continue;

            if (smoothRevealY >= pz.top - 12) {
              if (
                drawSplineWithDissipation(pz.entrySpline, scrollY, smoothRevealY, lineW, elapsed, {
                  dissolveTail: true,
                })
              ) {
                anyParticles = true;
              }
            }

            if (smoothRevealY >= pz.top + 55) {
              if (
                drawParticleBridge(
                  cx,
                  pz.top + 55,
                  cx,
                  pz.bottom - 45,
                  scrollY,
                  smoothRevealY,
                  elapsed,
                  {
                    count: 86,
                    swayAmp: Math.min(vw * 0.2, 220),
                    spreadWidth: 62,
                    primaryColor: pz.theme === "dark" ? "#00b4e8" : "#1a2ffb",
                    accentColor: pz.theme === "dark" ? "#ffffff" : "#6b84ff",
                    convergeAtEnd: true,
                  },
                )
              ) {
                anyParticles = true;
              }
            }

            if (smoothRevealY >= pz.bottom - 95) {
              if (
                drawSplineWithDissipation(pz.exitSpline, scrollY, smoothRevealY, lineW, elapsed, {
                  reformHead: true,
                })
              ) {
                anyParticles = true;
              }
            }
          }

          // On /servicos: subtle chart reference lines + middle featured plan border trace
          if (pageMode === "services") {
            for (let ci = 0; ci < svcChartLines.length; ci++) {
              const cl = svcChartLines[ci];
              const cy = cl.top - scrollY;
              if (cy < -30 || cy > vh + 30) continue;
              const lp = Math.max(0, Math.min(1, (smoothRevealY - (cl.top - 280 + ci * 20)) / 200));
              if (lp > 0.01) {
                const xEnd = cl.left + cl.width * lp;
                ctx.save();
                ctx.strokeStyle =
                  ci === svcChartLines.length - 1
                    ? "rgba(10, 11, 16, 0.26)"
                    : "rgba(10, 11, 16, 0.11)";
                ctx.lineWidth = ci === svcChartLines.length - 1 ? 1.4 : 1.0;
                ctx.beginPath();
                ctx.moveTo(cl.left, cy);
                ctx.lineTo(xEnd, cy);
                ctx.stroke();
                ctx.restore();
              }
            }


          }


        } else {
          // === HOME MODE ===
          // Seg 1: Below Hero -> Ribbons -> CEO Mosquetão -> Dissolves Into Vortex
        if (
          drawSplineWithDissipation(seg1HeroToVortex, scrollY, smoothRevealY, lineW, elapsed, {
            dissolveTail: true,
          })
        ) {
          anyParticles = true;
        }

        // Seg 2: Reforms From Vortex Exit -> Capacidades Root Hub
        if (smoothRevealY > vortexBotY - 140) {
          if (
            drawSplineWithDissipation(seg2VortexToFlow, scrollY, smoothRevealY, lineW, elapsed, {
              reformHead: true,
            })
          ) {
            anyParticles = true;
          }
        }

        // Seg 3: Capacidades Exit -> #stacks -> Dissolves AT #projetos Top
        if (smoothRevealY > flowExitY - 40) {
          if (
            drawSplineWithDissipation(seg3FlowToProjects, scrollY, smoothRevealY, lineW, elapsed, {
              dissolveTail: true,
            })
          ) {
            anyParticles = true;
          }
        }

        // Living Scroll-Following Particle Stream strictly INSIDE #projetos (dissolves inside top -> reforms at exit!)
        if (smoothRevealY > breakTopY - 55) {
          if (
            drawParticleBridge(
              cx,
              breakTopY - 55,
              cx,
              reformTopY + 55,
              scrollY,
              smoothRevealY,
              elapsed,
              {
                count: 96,
                swayAmp: Math.min(vw * 0.22, 240),
                spreadWidth: 68,
                primaryColor: "#1a2ffb",
                accentColor: "#6b84ff",
                convergeAtEnd: true,
              },
            )
          ) {
            anyParticles = true;
          }
        }

          // Seg 4a (Home only): Reforms AT #projetos Bottom -> enters #contacto Branding Panel
          if (contactBrandRect && seg4aToContact.length > 1 && smoothRevealY > reformTopY - 80) {
            if (
              drawSplineWithDissipation(seg4aToContact, scrollY, smoothRevealY, lineW, elapsed, {
                reformHead: true,
              })
            ) {
              anyParticles = true;
            }
          }
        }

        // === SHARED ACROSS ALL PAGES: IDENTICAL #contacto ENTRY + FORM FLOWCHART + FOOTER EXIT ===
        if (contactFormLines.length > 0) {
          // 0. Unified #contacto Entry Curve (identical thickness, trajectory & timing on EVERY page!)
          if (unifiedContactEntry.length > 1 && smoothRevealY >= unifiedContactEntry[0][1] - 24) {
            const uPts = unifiedContactEntry;
            const uStartY = uPts[0][1];
            const uEndY = uPts[uPts.length - 1][1];
            const uProg = Math.max(0, Math.min(1, (smoothRevealY - uStartY) / Math.max(60, uEndY - uStartY)));
            if (uProg > 0.01) {
              const totalS = uPts.length - 1;
              const exactI = totalS * uProg;
              const maxI = Math.min(totalS, Math.floor(exactI));
              const fracI = exactI - maxI;
              ctx.save();
              ctx.lineCap = "round";
              ctx.lineJoin = "round";
              const uGrad = ctx.createLinearGradient(0, uStartY - scrollY, 0, uEndY - scrollY);
              uGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
              uGrad.addColorStop(0.55, "#7ce2ff");
              uGrad.addColorStop(1, "#1a2ffb");
              ctx.strokeStyle = uGrad;
              ctx.lineWidth = 3.2;
              ctx.beginPath();
              ctx.moveTo(uPts[0][0], uPts[0][1] - scrollY);
              for (let ui = 1; ui <= maxI; ui++) {
                ctx.lineTo(uPts[ui][0], uPts[ui][1] - scrollY);
              }
              if (maxI < totalS && fracI > 0.001) {
                const p0 = uPts[maxI];
                const p1 = uPts[maxI + 1];
                ctx.lineTo(
                  p0[0] + (p1[0] - p0[0]) * fracI,
                  p0[1] + (p1[1] - p0[1]) * fracI - scrollY,
                );
              }
              ctx.stroke();
              ctx.restore();
            }
          }
          const firstF = contactFormLines[0];
          const lastF = contactFormLines[contactFormLines.length - 1];
          const busX = Math.max(18, firstF.left - 18);
          const busTopDoc = firstF.top - 22;
          const submitMidDoc = contactSubmitRect
            ? contactSubmitRect.top + contactSubmitRect.height * 0.5
            : lastF.bottom + 26;
          const busBotDoc = submitMidDoc;

          // 1. Vertical Flowchart Bus Spine connecting Field 01 -> 02 -> 03 -> 04 -> Submit CTA
          const busSpan = Math.max(40, busBotDoc - busTopDoc);
          const busProg = Math.max(0, Math.min(1, (smoothRevealY - (busTopDoc - 110)) / (busSpan + 110)));
          if (busProg > 0.005) {
            const y0 = busTopDoc - scrollY;
            const yEnd = busTopDoc + busSpan * busProg - scrollY;
            if (yEnd > -40 && y0 < vh + 40) {
              ctx.save();
              ctx.lineCap = "round";
              ctx.lineJoin = "round";
              const busGrad = ctx.createLinearGradient(0, y0, 0, busBotDoc - scrollY);
              busGrad.addColorStop(0, "#ffffff");
              busGrad.addColorStop(0.35, "#1a2ffb");
              busGrad.addColorStop(1, "#00b4e8");
              ctx.strokeStyle = busGrad;
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(busX, y0);
              ctx.lineTo(busX, yEnd);
              ctx.stroke();

              // Entry node dot at top of flowchart bus
              ctx.fillStyle = "#ffffff";
              ctx.beginPath();
              ctx.arc(busX, y0, 3.6, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // 2. Orthogonal Flowchart Elbows + Node Dots + Underline Trace for each Form Field (01..04)
          for (let fi = 0; fi < contactFormLines.length; fi++) {
            const fl = contactFormLines[fi];
            const fy = fl.bottom - scrollY;
            const fMidY = fl.top + fl.height * 0.5 - scrollY;
            if (fy < -30 || fMidY > vh + 30) continue;

            const lineProgress = Math.max(0, Math.min(1, (smoothRevealY - (fl.top - 95)) / 145));
            if (lineProgress > 0.01) {
              const elbowR = 8;
              const xStart = fl.left;
              const xEnd = fl.left + fl.width * lineProgress;

              ctx.save();
              ctx.lineCap = "round";
              ctx.lineJoin = "round";

              // Orthogonal rounded elbow from vertical bus -> field bottom baseline
              ctx.strokeStyle = lineProgress > 0.92 ? "rgba(26, 47, 251, 0.55)" : "#1a2ffb";
              ctx.lineWidth = lineProgress > 0.92 ? 1.8 : 2.3;
              ctx.beginPath();
              ctx.moveTo(busX, fy - elbowR);
              ctx.quadraticCurveTo(busX, fy, busX + elbowR, fy);
              ctx.lineTo(xEnd, fy);
              ctx.stroke();

              // Flowchart junction node dot on the bus at this field
              ctx.fillStyle = "#1a2ffb";
              ctx.strokeStyle = "#ffffff";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(busX, fy - elbowR * 0.4, 4.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              // Right-hand terminal dot once field line finishes tracing
              if (lineProgress > 0.96) {
                ctx.fillStyle = "#1a2ffb";
                ctx.beginPath();
                ctx.arc(xEnd, fy, 2.5, 0, Math.PI * 2);
                ctx.fill();
              } else {
                ctx.fillStyle = "#ffffff";
                ctx.shadowColor = "#7ce2ff";
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(xEnd, fy, 3.0, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();
            }
          }

          // 3. Final Orthogonal Flowchart Elbow wiring Field 04 -> Submit CTA Button!
          if (contactSubmitRect) {
            const subY = contactSubmitRect.top + contactSubmitRect.height * 0.5 - scrollY;
            const subProg = Math.max(0, Math.min(1, (smoothRevealY - (contactSubmitRect.top - 95)) / 120));
            if (subProg > 0.02 && subY > -30 && subY < vh + 30) {
              const targetX = contactSubmitRect.left - 4;
              const curX = busX + (targetX - busX) * subProg;
              ctx.save();
              ctx.lineCap = "round";
              ctx.strokeStyle = "#1a2ffb";
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(busX, subY - 8);
              ctx.quadraticCurveTo(busX, subY, Math.min(curX, busX + 8), subY);
              ctx.lineTo(curX, subY);
              ctx.stroke();

              ctx.fillStyle = "#1a2ffb";
              ctx.beginPath();
              ctx.arc(curX, subY, 3.8, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // 4. Exit from bottom of #contacto -> dissolves into White Footer particle stream
          if (smoothRevealY > contactExitY - 24 && seg4bFromContact.length > 1) {
            if (
              drawSplineWithDissipation(seg4bFromContact, scrollY, smoothRevealY, Math.max(6, lineW * 0.45), elapsed, {
                dissolveTail: true,
              })
            ) {
              anyParticles = true;
            }
          }
        } else if (smoothRevealY > reformTopY - 80) {
          if (
            drawSplineWithDissipation(seg4ProjectsToFooter, scrollY, smoothRevealY, lineW, elapsed, {
              reformHead: true,
              dissolveTail: true,
            })
          ) {
            anyParticles = true;
          }
        }

        // Living Scroll-Following Particle Stream strictly INSIDE <footer> -> Feeds Downward Particle Arrow!
        if (smoothRevealY > footerTopY - 55) {
          const footerFrontierY = Math.max(smoothRevealY, scrollY + vh * 0.88);
          if (
            drawParticleBridge(
              cx,
              footerTopY - 55,
              footerArrowX,
              footerArrowY,
              scrollY,
              footerFrontierY,
              elapsed,
              {
                count: 88,
                swayAmp: Math.min(vw * 0.14, 150),
                spreadWidth: 58,
                primaryColor: "#1a2ffb",
                accentColor: "#08090e",
                convergeAtEnd: true,
              },
            )
          ) {
            anyParticles = true;
          }
        }
      }

      particlesVisibleLastFrame = anyParticles;
      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeObs?.disconnect();
      mutObs?.disconnect();
      window.clearTimeout(settleTimer1);
      window.clearTimeout(settleTimer2);
      window.removeEventListener("resize", scheduleRebuild);
    };
  }, [prefersReducedMotion, isMobileViewport]);

  if (prefersReducedMotion || isMobileViewport) return null;

  return (
    <canvas
      ref={canvasRef}
      className="cch-scroll-thread-canvas"
      aria-hidden="true"
    />
  );
}
