import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contactos — Cachiluvia Soluções" },
      { name: "description", content: "Uma conversa directa com a Cachiluvia Soluções sobre o seu próximo projecto." },
      { property: "og:title", content: "Contactos — Cachiluvia Soluções" },
      { property: "og:description", content: "Conte-nos o que quer construir ou organizar." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: ContactPage,
});

const topics = ["Software & SaaS", "Websites & Marca", "IA & MVPs", "Gestão & Planos"];

function ContactPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const whatsappMessage = encodeURIComponent([
    "Olá, equipa Cachiluvia. Gostaria de marcar uma conversa.",
    "",
    "Nome: " + name.trim(),
    organization.trim() ? "Empresa ou instituição: " + organization.trim() : "",
    "Assunto: " + topic,
    "Desafio: " + message.trim(),
  ].filter(Boolean).join("\n"));
  const whatsappHref = company.whatsappHref + "?text=" + whatsappMessage;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  }

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText("+244 " + company.phone);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="contact-reference-page">
      <section className="contact-reference-section">
        <div className="contact-reference-container contact-reference-grid">
          <div className="contact-reference-copy">
            <h1>Uma conversa de 30 minutos. Sem PowerPoints infinitos.</h1>
            <p className="contact-reference-note">Conte-nos o que quer construir ou organizar. Respondemos com clareza sobre prazo, âmbito e orçamento.</p>
            <div className="contact-reference-direct">
              <span>Linha directa · Angola</span>
              <strong>+244 {company.phone}</strong>
              <button type="button" onClick={copyPhone}>{copied ? <><Check size={14}/> Número copiado</> : "Copiar número para WhatsApp"}</button>
            </div>
          </div>

          <form className="contact-reference-form" onSubmit={handleSubmit}>
            <div className="contact-reference-fields">
              <div className="contact-reference-field">
                <label htmlFor="contact-name">O seu nome *</label>
                <input id="contact-name" name="name" value={name} onChange={event => setName(event.target.value)} placeholder="Como prefere ser chamado" autoComplete="name" required/>
              </div>
              <div className="contact-reference-field">
                <label htmlFor="contact-organization">Empresa ou instituição</label>
                <input id="contact-organization" name="organization" value={organization} onChange={event => setOrganization(event.target.value)} placeholder="Opcional" autoComplete="organization"/>
              </div>
            </div>

            <fieldset className="contact-reference-field contact-reference-topic-field">
              <legend>Sobre o que quer falar?</legend>
              <div className="contact-reference-topics">
                {topics.map(item => <button key={item} type="button" className={topic === item ? "active" : ""} aria-pressed={topic === item} onClick={() => setTopic(item)}>{item}</button>)}
              </div>
            </fieldset>

            <div className="contact-reference-field">
              <label htmlFor="contact-message">Qual é o desafio? *</label>
              <textarea id="contact-message" name="message" value={message} onChange={event => setMessage(event.target.value)} placeholder="Explique em duas ou três linhas o que precisa resolver..." rows={3} required/>
            </div>
            <div className="contact-reference-submit">
              <button className="cta-primary" type="submit">Enviar pedido de conversa <ArrowUpRight size={17}/></button>
              <span><MessageCircle size={14}/> A mensagem será preparada no WhatsApp.</span>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
