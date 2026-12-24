import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMotionPreference } from "@/components/site/MotionPreference";
import { landingServices, services } from "@/lib/site-data";

const PILLARS = landingServices.map((group, index) => ({
  num: ["01", "02", "03", "04"][index],
  title: group.title,
  body: group.description,
  topic: ["Software & SaaS", "Websites & Marca", "IA & MVPs", "Gestão & Planos"][index],
  action: "Falar sobre " + group.title,
  items: services.filter((service) => group.ids.includes(service.id)),
}));

const TOP_BRANCHES = [
  "M 500 0 C 500 58, 125 32, 125 104",
  "M 500 0 C 500 58, 375 32, 375 104",
  "M 500 0 C 500 58, 625 32, 625 104",
  "M 500 0 C 500 58, 875 32, 875 104",
];

const BOTTOM_BRANCHES = [
  "M 125 0 C 125 50, 500 28, 500 88",
  "M 375 0 C 375 50, 500 28, 500 88",
  "M 625 0 C 625 50, 500 28, 500 88",
  "M 875 0 C 875 50, 500 28, 500 88",
];

interface CapabilitiesSectionProps {
  openIndex: number;
  onToggleIndex: (idx: number) => void;
  onChooseTopic: (topic: string) => void;
}

export function CapabilitiesSection({
  openIndex,
  onToggleIndex,
  onChooseTopic,
}: CapabilitiesSectionProps) {
  const safeIndex = openIndex >= 0 && openIndex < PILLARS.length ? openIndex : 0;
  const activePillar = PILLARS[safeIndex];
  const reduceMotion = useMotionPreference();

  const diagramRef = useRef<HTMLDivElement | null>(null);
  const [flowState, setFlowState] = useState({
    rootLit: Boolean(reduceMotion),
    branches: reduceMotion ? [1, 1, 1, 1] : [0, 0, 0, 0],
    botProgress: reduceMotion ? 1 : 0,
    outputLit: Boolean(reduceMotion),
  });

  useEffect(() => {
    if (reduceMotion || typeof window === "undefined") {
      setFlowState({
        rootLit: true,
        branches: [1, 1, 1, 1],
        botProgress: 1,
        outputLit: true,
      });
      return;
    }

    let rafId = 0;
    let isVisible = false;
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const updateFlow = () => {
      rafId = 0;
      const el = diagramRef.current;
      if (!el || !isVisible) return;

      const rect = el.getBoundingClientRect();
      const docTop = rect.top + window.scrollY;
      const height = Math.max(rect.height, 440);
      const threadY = window.__cchThreadY ?? window.scrollY + window.innerHeight * 0.64;

      const p = clamp01((threadY - (docTop - 10)) / (height * 0.78));

      const rootLit = p >= 0.04;
      const b0 = clamp01((p - 0.08) / 0.34);
      const b1 = clamp01((p - 0.06) / 0.28);
      const b2 = clamp01((p - 0.06) / 0.28);
      const b3 = clamp01((p - 0.08) / 0.34);
      const botProgress = clamp01((p - 0.44) / 0.32);
      const outputLit = botProgress >= 0.96;

      setFlowState((prev) => {
        if (
          prev.rootLit === rootLit &&
          prev.outputLit === outputLit &&
          Math.abs(prev.branches[0] - b0) < 0.012 &&
          Math.abs(prev.branches[1] - b1) < 0.012 &&
          Math.abs(prev.botProgress - botProgress) < 0.012
        ) {
          return prev;
        }
        return {
          rootLit,
          branches: [b0, b1, b2, b3],
          botProgress,
          outputLit,
        };
      });
    };

    const scheduleUpdate = () => {
      if (!isVisible || rafId) return;
      rafId = requestAnimationFrame(updateFlow);
    };

    const el = diagramRef.current;
    const io =
      el && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) scheduleUpdate();
            },
            { rootMargin: "140px 0px" },
          )
        : null;

    if (el && io) {
      io.observe(el);
    } else {
      isVisible = true;
      scheduleUpdate();
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      io?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [reduceMotion]);

  return (
    <section
      className="flow-cap-section is-light-band"
      id="solucoes"
      data-scroll-band="true"
      data-theme="light"
      aria-labelledby="cap-title"
    >
      <div className="lusion-container">
        <div className="flow-cap-head" data-thread-reveal="true">
          <h2 className="flow-cap-title" id="cap-title">
            Quatro áreas ligadas num só fluxo.
          </h2>
        </div>

        <div className="flow-diagram" ref={diagramRef}>
          <div className="flow-root-wrap">
            <div
              className={`flow-root-node ${flowState.rootLit ? "is-energized" : ""}`}
              data-thread-anchor="flow-root"
            >
              <span className="flow-root-dot" aria-hidden="true" />
              <span>Cachiluvia</span>
            </div>
          </div>

          <svg
            className="flow-svg-wires"
            viewBox="0 0 1000 104"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {TOP_BRANCHES.map((d, i) => {
              const isSelected = i === safeIndex;
              const prog = flowState.branches[i];
              return (
                <g key={`top-branch-${i}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(11, 12, 16, 0.1)"
                    strokeWidth="2"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? "#1a2ffb" : "rgba(26, 47, 251, 0.42)"}
                    strokeWidth={isSelected ? "3.4" : "2.2"}
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - prog}
                  />
                </g>
              );
            })}
          </svg>

          <div className="flow-nodes-grid" role="tablist" aria-label="Quatro áreas de actuação">
            {PILLARS.map((pillar, idx) => {
              const isActive = idx === safeIndex;
              const isConnected = flowState.branches[idx] >= 0.98;
              return (
                <button
                  key={pillar.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`flow-pillar-node ${isActive ? "is-active" : ""} ${isConnected ? "is-connected" : ""}`}
                  onMouseEnter={() => onToggleIndex(idx)}
                  onFocus={() => onToggleIndex(idx)}
                  onClick={() => onToggleIndex(idx)}
                >
                  <span className="flow-node-port is-top" aria-hidden="true" />
                  <div className="flow-node-top">
                    <span className="flow-node-num">{pillar.num}</span>
                    <span className="flow-node-count">{pillar.items.length} soluções</span>
                  </div>
                  <strong className="flow-node-title">{pillar.title}</strong>
                  <span className="flow-node-port is-bottom" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <svg
            className="flow-svg-wires is-bottom"
            viewBox="0 0 1000 88"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {BOTTOM_BRANCHES.map((d, i) => {
              const isSelected = i === safeIndex;
              return (
                <g key={`bot-branch-${i}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(11, 12, 16, 0.1)"
                    strokeWidth="2"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? "#1a2ffb" : "rgba(26, 47, 251, 0.34)"}
                    strokeWidth={isSelected ? "3.4" : "2.2"}
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - flowState.botProgress}
                  />
                </g>
              );
            })}
          </svg>

          <div className={`flow-output-stage ${flowState.outputLit ? "is-connected" : ""}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.num}
                className="flow-output-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flow-output-left">
                  <h3>{activePillar.title}</h3>
                  <p>{activePillar.body}</p>
                  <button
                    type="button"
                    className="flow-output-cta"
                    onClick={() => onChooseTopic(activePillar.topic)}
                  >
                    <span>{activePillar.action}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                <ul className="flow-output-list">
                  {activePillar.items.map((service, sIdx) => (
                    <motion.li
                      key={service.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.04 + sIdx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        to="/servicos/$id"
                        params={{ id: service.id }}
                      >
                        <span className="flow-service-idx">0{sIdx + 1}</span>
                        <span className="flow-service-name">{service.title}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            {/* Tucked directly into the bottom center edge of the black card so the blue scroll line emerges cleanly with zero gap! */}
            <div className="flow-exit-anchor is-card-attached" data-thread-anchor="flow-exit" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
