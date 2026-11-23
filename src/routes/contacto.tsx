import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, CalendarDays, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contactos — Cachiluvia Soluções" },
      { name: "description", content: "Fale com a Cachiluvia Soluções sobre tecnologia, gestão, suporte técnico ou formação." },
      { property: "og:title", content: "Contactos — Cachiluvia Soluções" },
      { property: "og:description", content: "Conte-nos o que precisa. Vamos encontrar o melhor ponto de partida." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: ContactPage,
});

const topics = [
  "Tecnologia e soluções digitais",
  "Website e presença digital",
  "Gestão e consultoria",
  "Suporte técnico e equipamentos",
  "Formação",
  "Outro assunto",
];

function ContactPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [details, setDetails] = useState("");

  const whatsappMessage = encodeURIComponent([
    "Olá, equipa Cachiluvia. Gostaria de falar sobre um pedido.",
    "",
    "Área: " + topic,
    name.trim() ? "Nome: " + name.trim() : "",
    organization.trim() ? "Empresa/instituição: " + organization.trim() : "",
    details.trim() ? "O que preciso: " + details.trim() : "",
  ].filter(Boolean).join("\n"));
  const whatsappHref = company.whatsappHref + "?text=" + whatsappMessage;

  return (
    <main className="contact-page-v5">
      <section className="c5-hero">
        <div className="c5-container">
          <div className="c5-overline"><span>CACHILUVIA SOLUÇÕES</span><span>CONTACTOS <i>—</i> ANGOLA</span></div>
          <div className="c5-hero-grid">
            <div className="c5-hero-copy">
              <p className="c5-kicker">VAMOS CONVERSAR</p>
              <h1>O próximo passo<br/>começa com <em>uma conversa.</em></h1>
              <p className="c5-lead">Tem uma ideia, um desafio ou uma necessidade concreta? Conte-nos. Vamos perceber o contexto e indicar consigo o melhor caminho.</p>
              <a className="c5-main-link" href="#pedido">Falar sobre o meu projecto <ArrowDownRight size={19}/></a>
            </div>
            <aside className="c5-contact-panel">
              <span className="c5-panel-label">CONTACTO DIRECTO</span>
              <a className="c5-primary-contact" href={company.whatsappHref} target="_blank" rel="noreferrer">
                <span className="c5-contact-icon"><MessageCircle size={22}/></span>
                <span><small>WHATSAPP</small><strong>+244 {company.phone}</strong><em>Fale directamente com a equipa</em></span>
                <ArrowUpRight size={19}/>
              </a>
              <a className="c5-contact-row" href={company.phoneHref}><Phone size={18}/><span><small>TELEFONE</small><strong>+244 {company.phone}</strong></span><ArrowUpRight size={16}/></a>
              <a className="c5-contact-row" href={`mailto:${company.email}`}><Mail size={18}/><span><small>E-MAIL</small><strong>{company.email}</strong></span><ArrowUpRight size={16}/></a>
              <p className="c5-panel-note">Se ainda não tem tudo definido, não há problema. A primeira conversa também serve para organizar as ideias.</p>
            </aside>
          </div>
          <div className="c5-hero-foot"><span>TECNOLOGIA · GESTÃO · SERVIÇOS</span><span>CAMACUPA, BIÉ <MapPin size={14}/></span></div>
        </div>
      </section>

      <section className="c5-request" id="pedido">
        <div className="c5-container c5-request-grid">
          <div className="c5-request-intro">
            <p className="c5-kicker">01 / O SEU PEDIDO</p>
            <h2>Conte-nos<br/>o que tem<br/><em>em mente.</em></h2>
            <p>Seleccione o assunto e partilhe apenas os detalhes essenciais. Vamos preparar uma mensagem para iniciar a conversa no WhatsApp.</p>
            <a className="c5-meeting-link" href={company.calendlyHref} target="_blank" rel="noreferrer"><CalendarDays size={19}/><span><small>PREFERE UMA REUNIÃO?</small><strong>Agendar uma conversa</strong></span><ArrowUpRight size={17}/></a>
          </div>
          <div className="c5-form-panel">
            <div className="c5-form-heading"><span>FORMULÁRIO DE CONTACTO</span><span>RESPOSTA DIRECTA</span></div>
            <fieldset className="c5-topics">
              <legend>Qual é o assunto?</legend>
              <div>{topics.map((item, index) => <button key={item} type="button" className={topic === item ? "is-active" : ""} onClick={() => setTopic(item)}><span>0{index + 1}</span>{item}{topic === item && <i/>}</button>)}</div>
            </fieldset>
            <div className="c5-fields">
              <label>Nome<input value={name} onChange={e => setName(e.target.value)} placeholder="Como devemos chamar-lhe?" autoComplete="name"/></label>
              <label>Empresa ou instituição <small>OPCIONAL</small><input value={organization} onChange={e => setOrganization(e.target.value)} placeholder="Nome da organização" autoComplete="organization"/></label>
              <label className="c5-field-wide">Como podemos ajudar? <small>OPCIONAL</small><textarea rows={4} value={details} onChange={e => setDetails(e.target.value)} placeholder="Descreva brevemente a sua necessidade, ideia ou desafio."/></label>
            </div>
            <div className="c5-form-bottom"><p>O envio abre o WhatsApp com a mensagem preenchida. Poderá rever tudo antes de enviar.</p><a href={whatsappHref} target="_blank" rel="noreferrer">Continuar no WhatsApp <Send size={17}/></a></div>
          </div>
        </div>
      </section>

      <section className="c5-location">
        <div className="c5-container c5-location-grid">
          <div className="c5-location-heading"><p className="c5-kicker">02 / A NOSSA PRESENÇA</p><h2>Estamos em<br/><em>Camacupa.</em></h2></div>
          <div className="c5-location-detail"><span><MapPin size={17}/> BIÉ, ANGOLA</span><h3>{company.address}</h3><p>{company.location}</p><a href="https://maps.google.com/?q=Rua+Nacional+250,+Camacupa,+Bie,+Angola" target="_blank" rel="noreferrer">Consultar localização <ArrowUpRight size={17}/></a></div>
          <div className="c5-hours"><span>HORÁRIO DE ATENDIMENTO</span><strong>{company.hours}</strong><p>Para outros horários, entre em contacto e procuraremos uma alternativa.</p></div>
        </div>
      </section>

      <section className="c5-final">
        <div className="c5-container"><p className="c5-kicker">O PRIMEIRO PASSO É SIMPLES</p><div><h2>Estamos prontos<br/>para ouvir.</h2><a href={company.whatsappHref} target="_blank" rel="noreferrer">Iniciar conversa <ArrowUpRight size={18}/></a></div></div>
      </section>
    </main>
  );
}
