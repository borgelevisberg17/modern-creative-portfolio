import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Clock, Send, ChevronDown } from "lucide-react";
import { company, services } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({ meta: [
    { title: "Contacto — Cachiluvia Soluções" },
    { name: "description", content: "Fale com a Cachiluvia Soluções por WhatsApp, telefone ou e-mail. Camacupa, Bié, Angola." },
    { property: "og:title", content: "Contacto — Cachiluvia Soluções" },
    { property: "og:description", content: "Conte-nos o que a sua empresa precisa. Respondemos por WhatsApp, telefone ou e-mail." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://cachiluvia.com/contacto" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }] }),
  component: Contacto,
});

const contacts = [
  { Icon: MessageCircle, label: "WhatsApp", value: `+244 ${company.phone}`, href: company.whatsappHref, highlight: true },
  { Icon: Phone, label: "Telefone", value: `+244 ${company.phone}`, href: company.phoneHref, highlight: false },
  { Icon: Mail, label: "E-mail", value: company.email, href: `mailto:${company.email}`, highlight: false },
  { Icon: Clock, label: "Horário", value: company.hours, href: undefined, highlight: false },
];

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Contacto pelo Site: ${service ? service : "Pedido de Contacto"} — ${name || "Cliente"}`
    );
    const bodyLines = [
      `Nome: ${name}`,
      email ? `E-mail: ${email}` : "",
      companyName ? `Empresa: ${companyName}` : "",
      service ? `Serviço pretendido: ${service}` : "",
      "",
      "Mensagem:",
      message || "(Sem mensagem adicional)",
    ]
      .filter((line) => line !== undefined)
      .join("\n");

    const mailtoUrl = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoUrl;
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="contact-form-row">
        <div className="contact-form-field">
          <label htmlFor="cf-name" className="contact-form-label">Nome *</label>
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="contact-form-input"
            placeholder="O seu nome"
          />
        </div>
        <div className="contact-form-field">
          <label htmlFor="cf-email" className="contact-form-label">E-mail</label>
          <input
            id="cf-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="contact-form-input"
            placeholder="email@empresa.com"
          />
        </div>
      </div>
      <div className="contact-form-row">
        <div className="contact-form-field">
          <label htmlFor="cf-company" className="contact-form-label">Empresa</label>
          <input
            id="cf-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="contact-form-input"
            placeholder="Nome da sua empresa"
          />
        </div>
        <div className="contact-form-field">
          <label htmlFor="cf-service" className="contact-form-label">Serviço pretendido</label>
          <select
            id="cf-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="contact-form-input contact-form-select"
          >
            <option value="">Seleccione um serviço</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="contact-form-field">
        <label htmlFor="cf-message" className="contact-form-label">Mensagem</label>
        <textarea
          id="cf-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="contact-form-input contact-form-textarea"
          placeholder="Descreva brevemente o que precisa..."
        />
      </div>
      <button type="submit" className="contact-form-submit">
        <Mail className="h-4 w-4" aria-hidden="true" />
        Enviar por E-mail
      </button>
      <p className="contact-form-note">
        Ao submeter, o seu cliente de e-mail será aberto com os dados preenchidos para {company.email}.
      </p>
    </form>
  );
}

function Contacto() {
  return <>
    <section className="contact-intro-hero" aria-labelledby="contacto-title">
      <div className="contact-intro-inner">
        <div className="contact-intro-copy">
          <p className="contact-intro-kicker">Contacto · Atendimento</p>
          <h1 id="contacto-title">Há um desafio?<br/><em>Vamos falar.</em></h1>
          <p>Explique-nos o que pretende resolver. A conversa inicial ajuda-nos a compreender o contexto e a identificar o próximo passo.</p>
          <div className="contact-intro-actions">
            <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="contact-intro-primary"><MessageCircle aria-hidden="true"/> WhatsApp</a>
            <a href={company.calendlyHref} target="_blank" rel="noreferrer" className="contact-intro-secondary">Agendar conversa <span>↗</span></a>
          </div>
        </div>
        <aside className="contact-intro-aside">
          <span className="contact-aside-label">Fale connosco</span>
          <a href={company.phoneHref}><Phone aria-hidden="true"/><span><small>Telefone</small><strong>+244 {company.phone}</strong></span></a>
          <a href={`mailto:${company.email}`}><Mail aria-hidden="true"/><span><small>E-mail</small><strong>{company.email}</strong></span></a>
          <div><MapPin aria-hidden="true"/><span><small>Presença</small><strong>{company.location}</strong></span></div>
          <div className="contact-aside-hours"><Clock aria-hidden="true"/><span>{company.hours}</span></div>
        </aside>
      </div>
      <div className="contact-intro-bottom"><span>CONVERSA</span><i/><span>CONTEXTO</span><i/><span>PRÓXIMO PASSO</span></div>
    </section>

    <section id="canais-contacto" className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {contacts.map(({ Icon, label, value, href, highlight }) => {
          const inner = (
            <>
              <div className={`contact-icon-wrap ${highlight ? "contact-icon-wrap-highlight" : ""}`} aria-hidden="true">
                <Icon />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
              <p className="mt-1 font-bold text-foreground break-all">{value}</p>
            </>
          );
          return href ? (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={`contact-card ${highlight ? "contact-card-highlight" : ""}`}
            >
              {inner}
            </a>
          ) : (
            <div key={label} className="contact-card">{inner}</div>
          );
        })}
      </div>
    </section>

    {/* ─── Formulário + WhatsApp ─── */}
    <section className="border-y bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="contact-split">
          {/* Formulário */}
          <div className="contact-split-form">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Envie-nos a sua mensagem</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Prefere uma forma estruturada? Preencha o formulário e o seu cliente de e-mail será aberto com a mensagem pronta.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          {/* WhatsApp directo */}
          <div className="contact-split-whatsapp">
            <div className="contact-cta-section contact-cta-compact">
              <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "rgb(255 255 255 / 70%)" }}>
                Resposta directa
              </p>
              <h2 className="contact-cta-title mt-3">
                Prefere falar directamente?
              </h2>
              <p className="mt-4 text-base" style={{ color: "rgb(255 255 255 / 75%)" }}>
                A nossa equipa responde por WhatsApp em horário laboral.
              </p>
              <p className="mt-2 text-sm font-semibold" style={{ color: "rgb(255 255 255 / 60%)" }}>
                {company.hours}
              </p>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-button-large mt-6"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
                  <path d="M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.896a9.825 9.825 0 0 1 2.893 6.995c-.002 5.45-4.437 9.887-9.889 9.887m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89a11.83 11.83 0 0 0 1.58 5.945L.05 24l6.304-1.654a11.882 11.882 0 0 0 5.69 1.449h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.417Z" />
                </svg>
                Enviar mensagem por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ─── Localização + Mapa ─── */}
    <section className="mx-auto max-w-6xl px-5 py-16">
      <p className="eyebrow-decorated">Onde estamos</p>
      <h2 className="mt-5 text-2xl font-bold leading-tight">Escritório em Camacupa, Bié.</h2>
      <div className="mt-8 contact-location-grid">
        <div className="contact-location-info">
          <div className="contact-location-address">
            <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-foreground">Cachiluvia Soluções — Gestão &amp; Negócios, Lda.</p>
              <p className="mt-1 text-muted-foreground">{company.address}</p>
              <p className="text-muted-foreground">{company.location}</p>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Camacupa,+Bie,+Angola"
            target="_blank"
            rel="noreferrer"
            className="contact-maps-link"
          >
            Ver no Google Maps →
          </a>
        </div>
        <div className="contact-map-embed">
          <iframe
            title="Localização Cachiluvia Soluções — Camacupa, Bié"
            src="https://maps.google.com/maps?q=Camacupa,Bie,Angola&output=embed&z=13"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: "12px" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  </>;
}
