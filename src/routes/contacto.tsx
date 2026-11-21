import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { company, services } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Entre em contacto com a Cachiluvia Soluções. Estamos disponíveis por WhatsApp, telefone e e-mail, a partir de Camacupa, Bié.",
      },
      { property: "og:title", content: "Contacto — Cachiluvia Soluções" },
      {
        property: "og:description",
        content: "Conte-nos o que precisa. Vamos encontrar consigo o próximo passo.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: Contacto,
});

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Contacto pelo site — ${service || "Novo pedido"}`,
    );
    const body = [
      `Nome: ${name}`,
      `E-mail: ${email}`,
      organization ? `Organização: ${organization}` : "",
      service ? `Área de interesse: ${service}` : "",
      "",
      "Mensagem:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-page-form" onSubmit={handleSubmit}>
      <div className="contact-page-form-heading">
        <span className="contact-page-overline">FORMULÁRIO DE CONTACTO</span>
        <h2>Conte-nos o que tem em mente.</h2>
        <p>
          Partilhe alguns detalhes. A sua aplicação de e-mail será aberta com a
          mensagem preparada para envio.
        </p>
      </div>

      <div className="contact-page-fields">
        <label className="contact-page-field">
          <span>Nome completo <i>*</i></span>
          <input
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Como se chama?"
            required
          />
        </label>
        <label className="contact-page-field">
          <span>E-mail <i>*</i></span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nome@empresa.com"
            required
          />
        </label>
        <label className="contact-page-field">
          <span>Empresa ou instituição</span>
          <input
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
            placeholder="Nome da organização"
          />
        </label>
        <label className="contact-page-field">
          <span>Em que podemos ajudar?</span>
          <select value={service} onChange={(event) => setService(event.target.value)}>
            <option value="">Seleccione uma área</option>
            {services.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <label className="contact-page-field contact-page-field-message">
          <span>A sua mensagem <i>*</i></span>
          <textarea
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Descreva brevemente o desafio, projecto ou serviço que procura."
            required
          />
        </label>
      </div>

      <div className="contact-page-form-footer">
        <p>Os campos assinalados com * são obrigatórios.</p>
        <button type="submit">
          Preparar mensagem <ArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

function Contacto() {
  return (
    <main className="contact-page">
      <section className="contact-page-hero">
        <div className="contact-page-hero-inner">
          <div className="contact-page-intro">
            <span className="contact-page-overline">CONTACTO · CACHILUVIA SOLUÇÕES</span>
            <h1>
              Boas soluções
              <br />
              começam com
              <br />
              <em>uma conversa.</em>
            </h1>
            <p>
              Tem um projecto, uma necessidade ou uma operação que pode
              funcionar melhor? Queremos perceber o contexto antes de propor
              qualquer solução.
            </p>
            <a className="contact-page-calendar" href={company.calendlyHref} target="_blank" rel="noreferrer">
              <CalendarDays aria-hidden="true" />
              Agendar uma reunião
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <aside className="contact-page-direct">
            <div className="contact-page-direct-top">
              <span>CONTACTO DIRECTO</span>
              <span className="contact-page-status"><i /> Disponíveis para conversar</span>
            </div>
            <a className="contact-page-whatsapp" href={company.whatsappHref} target="_blank" rel="noreferrer">
              <span className="contact-page-channel-icon"><MessageCircle aria-hidden="true" /></span>
              <span>
                <small>WhatsApp</small>
                <strong>Fale connosco directamente</strong>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="contact-page-channel" href={company.phoneHref}>
              <Phone aria-hidden="true" />
              <span><small>Telefone</small><strong>+244 {company.phone}</strong></span>
            </a>
            <a className="contact-page-channel" href={`mailto:${company.email}`}>
              <Mail aria-hidden="true" />
              <span><small>E-mail</small><strong>{company.email}</strong></span>
            </a>
            <div className="contact-page-direct-foot">
              <MapPin aria-hidden="true" />
              <span><small>Base de operações</small><strong>{company.location}</strong></span>
            </div>
          </aside>
        </div>
      </section>

      <section className="contact-page-main" id="formulario">
        <div className="contact-page-main-inner">
          <div className="contact-page-side-note">
            <span className="contact-page-overline">FALE COM A NOSSA EQUIPA</span>
            <h2>O próximo passo pode começar aqui.</h2>
            <p>
              Seja para desenvolver uma solução digital, melhorar processos,
              obter suporte técnico ou conversar sobre formação, estamos
              disponíveis para ouvir.
            </p>
            <div className="contact-page-note-rule" />
            <p className="contact-page-response-note">
              Não sabe exactamente de que serviço precisa? Não há problema.
              Explique-nos a situação e ajudamos a enquadrar o pedido.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="contact-page-location">
        <div className="contact-page-location-inner">
          <span className="contact-page-overline">A NOSSA PRESENÇA</span>
          <div>
            <h2>Camacupa, Bié.</h2>
            <p>Angola · A partir daqui, trabalhamos com empresas e instituições.</p>
          </div>
          <a href="https://maps.google.com/?q=Camacupa,+Bie,+Angola" target="_blank" rel="noreferrer">
            Ver localização <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
