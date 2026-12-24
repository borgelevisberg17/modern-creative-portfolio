import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CeoCredentialFrontBody } from "@/components/webgl/CeoLanyardPass3D";
import { useMotionPreference } from "@/components/site/MotionPreference";

const MANIFESTO_WORDS = [
  { text: "Entendemos" },
  { text: "o" },
  { text: "contexto," },
  { text: "definimos", highlight: true },
  { text: "o" },
  { text: "caminho" },
  { text: "e" },
  { text: "construímos" },
  { text: "soluções", highlight: true },
  { text: "digitais" },
  { text: "com" },
  { text: "impacto.", highlight: true },
];

const PRINCIPLES = [
  {
    index: "01",
    label: "Imersão no terreno",
    summary: "Lemos a operação real antes de desenhar qualquer ecrã.",
    detail:
      "Mapeamos onde a equipa perde tempo, onde os dados se perdem e o que a direcção precisa de ver todos os dias.",
  },
  {
    index: "02",
    label: "Engenharia & forma",
    summary: "Software fiável por dentro e simples de usar no dia-a-dia.",
    detail:
      "Desenvolvemos sistemas internos, automações com IA e sites prontos para funcionar sem falhas, no telemóvel ou no escritório.",
  },
  {
    index: "03",
    label: "Permanência",
    summary: "Entregamos para viver no dia-a-dia, não para ficar numa apresentação.",
    detail:
      "Acompanhamos a equipa após o lançamento, ajustamos o produto ao uso real e evoluímos o sistema ao ritmo do crescimento da organização.",
  },
] as const;

function EditorialWord({
  word,
  highlight,
  progress,
  start,
  end,
}: {
  word: string;
  highlight: boolean;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [14, 0]);
  return (
    <motion.span
      style={{ opacity, y, display: "inline-block", marginRight: "0.24em" }}
      data-thread-contrast="light"
      className={highlight ? "ed-work-word is-accent" : "ed-work-word"}
    >
      {word}
    </motion.span>
  );
}

export function HowWeWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useMotionPreference();
  const [activeIdx, setActiveIdx] = useState(0);

  const tiltSpring = { stiffness: 220, damping: 24, mass: 0.5 };
  const rawRx = useMotionValue(4);
  const rawRy = useMotionValue(-6);
  const rawGlareX = useMotionValue(34);
  const rawGlareY = useMotionValue(22);
  const rx = useSpring(rawRx, tiltSpring);
  const ry = useSpring(rawRy, tiltSpring);
  const glareX = useSpring(rawGlareX, tiltSpring);
  const glareY = useSpring(rawGlareY, tiltSpring);
  const passTransform = useMotionTemplate`perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.04) 40%, transparent 68%)`;

  const { scrollYProgress: headProgress } = useScroll({
    target: headRef,
    offset: ["start 0.92", "start 0.30"],
  });

  const handlePassMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
    rawRx.set((0.5 - ny) * 20);
    rawRy.set((nx - 0.5) * 24);
    rawGlareX.set(nx * 100);
    rawGlareY.set(ny * 100);
  };

  const handlePassLeave = () => {
    rawRx.set(4);
    rawRy.set(-6);
    rawGlareX.set(34);
    rawGlareY.set(22);
  };

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      data-scroll-band="true"
      data-theme="light"
      className="ed-work-section is-light-surface"
      aria-labelledby="editorial-truth-title"
    >
      <div className="lusion-container is-thread-interleaved">
        <div ref={headRef} className="ed-work-centered-head" data-thread-reveal="true">
          <h2 className="ed-work-manifesto is-centered is-wide" id="editorial-truth-title">
            {MANIFESTO_WORDS.map((item, index) => {
              if (reduceMotion) {
                return (
                  <span
                    key={index}
                    className={item.highlight ? "ed-work-word is-accent" : "ed-work-word"}
                  >
                    {item.text}{" "}
                  </span>
                );
              }
              const start = (index / MANIFESTO_WORDS.length) * 0.72;
              const end = Math.min(1, start + 0.24);
              return (
                <EditorialWord
                  key={index}
                  word={item.text}
                  highlight={Boolean(item.highlight)}
                  progress={headProgress}
                  start={start}
                  end={end}
                />
              );
            })}
          </h2>
        </div>

        <div className="ed-work-grid">
          <div
            className="ed-work-list"
            role="tablist"
            aria-label="Como trabalhamos"
            data-thread-reveal="true"
          >
            {PRINCIPLES.map((item, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <div
                  key={item.index}
                  className={`ed-work-row ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOpen}
                    className="ed-work-row-btn"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="ed-work-row-num">{item.index}</span>
                    <span className="ed-work-row-label">{item.label}</span>
                    <span className="ed-work-row-summary">{item.summary}</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="ed-work-row-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{item.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* UNIFIED SWISS-EDITORIAL CEO LANYARD PASS (Synced with /sobre + 2-layer ring for Home scroll line) */}
          <div
            className="cch-lanyard-stage is-thread-interleaved"
            data-thread-reveal="true"
            onPointerMove={handlePassMove}
            onPointerLeave={handlePassLeave}
          >
            <figure className="cch-wilson-lanyard-rig">
              {/* 1. TOP METAL RING ANCHOR — Back half (z:2) behind blue scroll line (z:3), Front half (z:8) in front */}
              <div
                className="cch-wilson-ring-anchor"
                data-thread-anchor="ceo-pass-hook"
                aria-hidden="true"
              >
                <svg className="cch-wilson-ring-svg is-back" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M 8 20 A 12 12 0 0 1 32 20"
                    stroke="#9ca3af"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
                <svg className="cch-wilson-ring-svg is-front" viewBox="0 0 40 40" fill="none">
                  <defs>
                    <linearGradient id="cchRingFront" x1="8" y1="20" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#e5e7eb" />
                      <stop offset="50%" stopColor="#9ca3af" />
                      <stop offset="100%" stopColor="#f3f4f6" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 8 20 A 12 12 0 0 0 32 20"
                    stroke="url(#cchRingFront)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* 2. HANGING PENDULUM ASSEMBLY — Identical Ribbed Black Lanyard + Chrome D-Ring & Lobster-Claw + Swiss ID Card */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -44, scaleY: 0.48, rotate: 8 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scaleY: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.015 }}
                className={`cch-wilson-pendulum ${reduceMotion ? "" : "is-lanyard-swing"}`}
              >
                {/* Authentic Matte Black Woven Ribbed Strap + Chrome D-Ring & Lobster-Claw Hardware */}
                <svg
                  className="cch-home-lanyard-svg"
                  viewBox="0 0 140 162"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="cchHomeWeave" width="6" height="4" patternUnits="userSpaceOnUse">
                      <rect width="6" height="4" fill="#18191e" />
                      <rect y="0" width="6" height="1.6" fill="#272930" />
                      <rect y="2" width="6" height="1" fill="#101116" />
                    </pattern>
                    <linearGradient id="cchHomeSilver" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="30%" stopColor="#cfd6e2" />
                      <stop offset="58%" stopColor="#6c7484" />
                      <stop offset="85%" stopColor="#e9eef6" />
                      <stop offset="100%" stopColor="#8b94a5" />
                    </linearGradient>
                    <linearGradient id="cchHomeSilverV" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#778091" />
                      <stop offset="35%" stopColor="#f8fafd" />
                      <stop offset="68%" stopColor="#9aa3b4" />
                      <stop offset="100%" stopColor="#586070" />
                    </linearGradient>
                  </defs>

                  {/* Ribbed Black Nylon Strap */}
                  <rect x="51" y="0" width="38" height="72" rx="3" fill="url(#cchHomeWeave)" />
                  {/* Stitched Folded Cuff */}
                  <rect x="49" y="60" width="42" height="22" rx="3" fill="url(#cchHomeWeave)" stroke="#0c0d11" strokeWidth="1" />
                  <line x1="52" y1="67" x2="88" y2="67" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="3 2" />
                  <line x1="52" y1="76" x2="88" y2="76" stroke="rgba(0,0,0,0.55)" strokeWidth="1.2" />

                  {/* Brushed Chrome Triangular D-Ring */}
                  <path
                    d="M 49 82 L 91 82 C 101 82 101 96 91 103 L 76 113 C 72 115 68 115 64 113 L 49 103 C 39 96 39 82 49 82 Z"
                    fill="none"
                    stroke="url(#cchHomeSilver)"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                  />

                  {/* Swivel Collar & Barrel */}
                  <rect x="62" y="111" width="16" height="6" rx="2.5" fill="url(#cchHomeSilverV)" />
                  <rect x="64.5" y="117" width="11" height="10" rx="2" fill="url(#cchHomeSilverV)" />
                  <circle cx="70" cy="122" r="2.1" fill="#2c323e" />

                  {/* Lobster-Claw Clasp entering the round punched hole */}
                  <path
                    d="M 66 127 L 60 144 C 57 154 64 162 71 162 C 79 162 83 154 81 144 L 75 127 Z"
                    fill="url(#cchHomeSilver)"
                    stroke="#5a6272"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M 63 136 L 57 139 L 59 143 L 64 141"
                    fill="url(#cchHomeSilverV)"
                    stroke="#4c5464"
                    strokeWidth="0.8"
                  />
                  <ellipse cx="70.5" cy="148" rx="4.2" ry="6.8" fill="#eef1f8" opacity="0.85" />
                  <path
                    d="M 75 142 C 80 146 80 156 71 162 C 64 162 61 156 64 150"
                    fill="none"
                    stroke="url(#cchHomeSilver)"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Unified Swiss-Editorial Executive Credential Card (z:7 — ALWAYS in front of Home's z:3 blue scroll line!) */}
                <motion.div
                  className="cch-exec-pass is-wilson-card cch-id-card is-home-credential"
                  style={
                    reduceMotion
                      ? undefined
                      : {
                          transform: passTransform,
                        }
                  }
                >
                  <motion.div
                    className="cch-pass-glare"
                    aria-hidden="true"
                    style={{
                      background: glareBg,
                    }}
                  />
                  <CeoCredentialFrontBody holeBg="#eef1f8" />
                </motion.div>
              </motion.div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
