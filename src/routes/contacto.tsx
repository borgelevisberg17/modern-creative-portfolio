import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight, ArrowUpRight, CalendarDays, Check, Clock3,
  Mail, MapPin, MessageCircle, Phone, Send
} from "lucide-react";
import { company, services } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contactos — Cachiluvia Soluções" },
      { name: "description", content: "Fale com a Cachiluvia Soluções. Contacte a nossa equipa por WhatsApp, telefone ou e-mail, ou envie-nos uma mensagem." },
      { property: "og:title", content: "Contactos — Cachiluvia Soluções" },
      { property: "og:description", content: "Conte-nos o que pretende resolver. Vamos conversar sobre o próximo passo." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: ContactPage,
});

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Contacto pelo site — ${service || "Novo pedido"}`);
    const body = [
      `Nome: ${name}`, `E-mail: ${email}`,
      organization ? `Organização: ${organization}` : "",
      service ? `Área de interesse: ${service}` : "",
      "", "Mensagem:", message,
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-v3-form" onSubmit={handleSubmit}>
      <div className="contact-v3-form-head">
        <div><span className="contact-v3-kicker">02 / ENVIE UMA MENSAGEM</span><h2>Vamos falar do seu projecto.</h2></div>
        <span className="contact-v3-required">* Campos obrigatórios</span>
      </div>
      <div className="contact-v3-fields">
        <label><span>Nome completo <i>*</i></span><input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder="O seu nome" required /></label>
        <label><span>E-mail <i>*</i></span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" placeholder="nome@empresa.com" required /></label>
        <label><span>Empresa ou instituição</span><input value={organization} onChange={e=>setOrganization(e.target.value)} autoComplete="organization" placeholder="Nome da organização (opcional)" /></label>
        <label><span>Área de interesse</span><select value={service} onChange={e=>setService(e.target.value)}><option value="">Seleccione uma área</option>{services.map(item=><option key={item.id} value={item.title}>{item.title}</option>)}</select></label>
        <label className="contact-v3-message"><span>Como podemos ajudar? <i>*</i></span><textarea rows={6} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Descreva a necessidade, o desafio ou a ideia que pretende desenvolver..." required /></label>
      </div>
      <div className="contact-v3-submit-row"><p>Ao continuar, será aberta a aplicação de e-mail do seu dispositivo com os dados preenchidos.</p><button type="submit">Preparar e-mail <Send size={16}/></button></div>
    </form>
  );
}

function ContactPage() {
  return (
    <main className="contact-v3">
      <section className="contact-v3-hero">
        <div className="contact-v3-wrap">
          <div className="contact-v3-hero-top"><span className="contact-v3-kicker">CACHILUVIA SOLUÇÕES <b> / </b> CONTACTOS</span><span className="contact-v3-index">FALE CONNOSCO · 2026</span></div>
          <div className="contact-v3-hero-grid">
            <div className="contact-v3-hero-copy">
              <p className="contact-v3-overline"><i/> O primeiro passo é simples</p>
              <h1>Tem algo para <em>resolver?</em></h1>
              <p className="contact-v3-lead">Conte-nos o que a sua empresa precisa. Quer seja uma solução digital, apoio técnico, consultoria ou formação, começamos por perceber o contexto.</p>
              <div className="contact-v3-hero-actions">
                <a className="contact-v3-btn contact-v3-btn-dark" href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Conversar pelo WhatsApp <ArrowUpRight size={16}/></a>
                <a className="contact-v3-text-link" href="#mensagem">Enviar uma mensagem <ArrowDownRight size={16}/></a>
              </div>
              <div className="contact-v3-hero-foot"><span>01 — 03</span><p>Escolha o canal mais conveniente. A nossa equipa recebe o seu pedido.</p></div>
            </div>
            <div className="contact-v3-contact-board">
              <div className="contact-v3-board-head"><span>CONTACTO DIRECTO</span><span>ANGOLA <i>●</i></span></div>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="contact-v3-primary-channel">
                <span className="contact-v3-channel-icon"><MessageCircle size={22}/></span><span><small>WHATSAPP</small><strong>+244 {company.phone}</strong><em>Iniciar conversa</em></span><ArrowUpRight size={19}/>
              </a>
              <a href={company.phoneHref} className="contact-v3-channel"><Phone size={18}/><span><small>TELEFONE</small><strong>+244 {company.phone}</strong></span><ArrowUpRight size={16}/></a>
              <a href={`mailto:${company.email}`} className="contact-v3-channel"><Mail size={18}/><span><small>E-MAIL</small><strong>{company.email}</strong></span><ArrowUpRight size={16}/></a>
              <div className="contact-v3-board-note"><span>NOTA</span><p>Se já tiver requisitos, referências ou documentos, pode mencioná-los na primeira mensagem.</p></div>
            </div>
          </div>
          <div className="contact-v3-bottomline"><span>TECNOLOGIA · GESTÃO · SERVIÇOS</span><span>CAMACUPA, BIÉ — ANGOLA</span></div>
        </div>
      </section>

      <section className="contact-v3-form-section" id="mensagem">
        <div className="contact-v3-wrap contact-v3-form-layout">
          <aside className="contact-v3-form-aside">
            <span className="contact-v3-kicker">01 / CONTEXTO</span>
            <h2>Uma boa conversa começa por <em>ouvir.</em></h2>
            <p>Não precisa de chegar com tudo definido. Explique-nos a situação e ajudamos a identificar o enquadramento mais adequado.</p>
            <div className="contact-v3-aside-rule"/>
            <div className="contact-v3-aside-detail"><span>ÁREAS DE ACTUAÇÃO</span><p>Tecnologia e software<br/>Gestão e consultoria<br/>Suporte técnico<br/>Formação e capacitação</p></div>
            <a href={company.calendlyHref} target="_blank" rel="noreferrer" className="contact-v3-calendar"><CalendarDays size={17}/><span><small>PREFERE UMA REUNIÃO?</small><strong>Agendar no Calendly</strong></span><ArrowUpRight size={17}/></a>
          </aside>
          <ContactForm/>
        </div>
      </section>

      <section className="contact-v3-location">
        <div className="contact-v3-wrap contact-v3-location-inner">
          <div className="contact-v3-location-mark"><MapPin size={25}/><span>ONDE ESTAMOS</span></div>
          <div className="contact-v3-location-copy"><span className="contact-v3-kicker">03 / PRESENÇA</span><h2>Camacupa, <em>Bié.</em></h2><p>{company.address}</p><div className="contact-v3-hours"><Clock3 size={15}/><span>Horário de atendimento indicado</span><strong>{company.hours}</strong></div></div>
          <a className="contact-v3-map-link" href="https://maps.google.com/?q=Camacupa,+Bie,+Angola" target="_blank" rel="noreferrer">Abrir no Google Maps <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section className="contact-v3-final">
        <div className="contact-v3-wrap"><p className="contact-v3-kicker">CACHILUVIA SOLUÇÕES · GESTÃO & SERVIÇOS</p><h2>Vamos encontrar o <em>próximo passo.</em></h2><a href={company.whatsappHref} target="_blank" rel="noreferrer">Falar com a equipa <ArrowUpRight size={17}/></a></div>
      </section>
    </main>
  );
}
