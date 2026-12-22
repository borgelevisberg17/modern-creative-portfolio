import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { processSteps } from "@/lib/site-data";
import { ProcessSolarHero } from "@/components/webgl/ProcessSolarHero";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Processos de Trabalho · Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Conheça as seis etapas de trabalho da Cachiluvia: levantamento, planeamento, proposta, execução, entrega e acompanhamento.",
      },
      { property: "og:title", content: "Processos de Trabalho · Cachiluvia Soluções" },
      {
        property: "og:description",
        content: "Como organizamos e conduzimos os projectos, da primeira conversa à entrega.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/processo" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/processo" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  const [contactTopic, setContactTopic] = useState("Software & SaaS");

  return (
    <div className="svc-lusion-page has-scroll-thread" data-process-thread="true">
      {/* 1. SOLAR SYSTEM HERO: Bright White Cachiluvia CS Core + 6 Orbiting Connected Steps */}
      <ProcessSolarHero steps={processSteps} />

      {/* 2. DARK FRAMELESS PROCESS STRIPS WITH DEDICATED SPINE HOOK EYELETS FOR THE SCROLL THREAD */}
      <section
        id="percurso"
        className="proc-lu-ribbons"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="proc-lu-ribbons-head">
            <h2>Como conduzimos um projecto.</h2>
            <p>
              Cada fase engata na linha contínua através de um ponto próprio, conduzindo o projecto sem surpresas no prazo nem no orçamento.
            </p>
          </div>

          <div className="proc-ribbon-track">
            {processSteps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.id}
                  id={`etapa-${step.id}`}
                  className={`proc-ribbon-row ${isLeft ? "is-left" : "is-right"}`}
                >
                  <Link
                    to="/processo/$id"
                    params={{ id: step.id }}
                    className={`proc-ribbon-card is-silk-ribbon ${isLeft ? "is-left-tail" : "is-right-tail"}`}
                  >
                    {/* Dedicated Physical Thread Hook / Eyelet outside text & thumbnail */}
                    <span
                      className={`proc-step-hook ${isLeft ? "is-right-hook" : "is-left-hook"}`}
                      data-thread-hook="true"
                      aria-hidden="true"
                    >
                      <span className="proc-step-hook-arm" />
                      <span className="proc-step-hook-ring">
                        <span className="proc-step-hook-core" />
                      </span>
                    </span>

                    <div className="proc-ribbon-thumb">
                      <img
                        src={step.image}
                        alt={step.title}
                        loading={i < 2 ? "eager" : "lazy"}
                      />
                      <span className="proc-ribbon-num">{step.n}</span>
                    </div>

                    <div className="proc-ribbon-body">
                      <div className="proc-ribbon-meta">
                        <span className="proc-ribbon-badge">{step.badge}</span>
                        <span className="proc-ribbon-dur">{step.duration}</span>
                      </div>
                      <h3>{step.title}</h3>
                      <p className="proc-ribbon-summary">{step.summary}</p>
                      <span className="proc-ribbon-link">
                        Explorar etapa <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LIGHT COLLABORATION BAND (Thread flows smoothly through into #contacto) */}
      <section
        className="port-lu-approach"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <div className="port-lu-approach-grid">
            <h2>O projecto é acompanhado consigo.</h2>
            <div className="port-lu-approach-copy">
              <p>
                Partilhamos o progresso, mostramos o trabalho em curso e pedimos validação nos momentos certos. Se surgir uma mudança ao que foi combinado, alinhamos o impacto no prazo e no investimento antes de a integrar.
              </p>
              <div className="port-lu-approach-links">
                <Link to="/servicos" className="svc-lu-ghost-link" style={{ color: "#08090e" }}>
                  Ver serviços <ArrowUpRight size={15} />
                </Link>
                <Link to="/portfolio" className="svc-lu-ghost-link" style={{ color: "#08090e" }}>
                  Explorar portfólio <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GLOBAL FULL-BLEED BRAND CONTACT */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </div>
  );
}
