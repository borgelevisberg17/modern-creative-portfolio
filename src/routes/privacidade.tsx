import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { company } from "@/lib/site-data";
import { JsonLd } from "@/components/site/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade · Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Saiba como a Cachiluvia Soluções trata dados de navegação, cookies de medição (Google Analytics) e contactos directos.",
      },
      { property: "og:title", content: "Política de Privacidade · Cachiluvia Soluções" },
      {
        property: "og:description",
        content:
          "Transparência sobre dados de navegação, medição e contactos da Cachiluvia Soluções.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/privacidade" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/privacidade" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main
      className="svc-lusion-page is-light-band"
      data-scroll-band="true"
      data-theme="light"
      style={{ paddingTop: "clamp(112px, 14vh, 148px)", paddingBottom: "clamp(72px, 10vh, 120px)" }}
    >
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Política de Privacidade", path: "/privacidade" },
        ])}
      />

      <div className="lusion-container" style={{ maxWidth: "780px" }}>
        <Link to="/" className="svc-lu-back-link">
          <ArrowLeft size={15} />
          <span>Voltar ao início</span>
        </Link>

        <h1
          style={{
            fontSize: "clamp(2rem, 4.4vw, 3.2rem)",
            fontWeight: 500,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            margin: "20px 0 12px",
            color: "#0b1120",
          }}
        >
          Política de Privacidade
        </h1>
        <p style={{ fontSize: "0.92rem", color: "#52607a", marginBottom: "36px" }}>
          Última actualização: 28 de Dezembro de 2026
        </p>

        <div style={{ display: "grid", gap: "28px", color: "#1e293b", lineHeight: 1.72, fontSize: "1rem" }}>
          <section>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px", color: "#0b1120" }}>
              1. Responsável pelo site
            </h2>
            <p>
              Este website é operado por <strong>{company.name}, Gestão e Serviços, Lda.</strong>, com sede em{" "}
              {company.address}, {company.location}. Para qualquer questão relacionada com privacidade, contacte{" "}
              <a href={`mailto:${company.email}`} style={{ textDecoration: "underline", color: "#1a2ffb" }}>
                {company.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px", color: "#0b1120" }}>
              2. Medição de audiência e cookies
            </h2>
            <p>
              Utilizamos o <strong>Google Tag Manager</strong> e o <strong>Google Analytics 4</strong> para compreender de
              forma agregada como o site é visitado (páginas vistas, tipo de dispositivo, origem geográfica aproximada e
              cliques em botões de contacto como WhatsApp, e-mail, telefone ou Calendly). Não vendemos nem partilhamos
              dados pessoais para publicidade de terceiros.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px", color: "#0b1120" }}>
              3. Contactos directos
            </h2>
            <p>
              Os botões de contacto neste site abrem directamente o seu cliente de e-mail, chamada telefónica, WhatsApp
              ou agendamento no Calendly. O tratamento das mensagens trocadas nesses canais rege-se também pelas
              políticas das respectivas plataformas e destina-se apenas a responder ao seu pedido.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px", color: "#0b1120" }}>
              4. Controlo e direitos do utilizador
            </h2>
            <p>
              Pode bloquear ou eliminar cookies a qualquer momento nas definições do seu navegador. Se pretender
              solicitar esclarecimentos sobre informações associadas à sua interacção connosco, envie um e-mail para{" "}
              <a href={`mailto:${company.email}`} style={{ textDecoration: "underline", color: "#1a2ffb" }}>
                {company.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px", color: "#0b1120" }}>
              5. Alterações a esta política
            </h2>
            <p>
              Esta página pode ser actualizada sempre que adicionarmos novas funcionalidades ou integrações técnicas. A
              data da última actualização consta sempre no topo do documento.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
