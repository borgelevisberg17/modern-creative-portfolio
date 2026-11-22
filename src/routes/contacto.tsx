import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown, ArrowUpRight, CalendarDays, Mail, MapPin,
  MessageCircle, Phone, Send, Sparkles
} from "lucide-react";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contactos — Cachiluvia Soluções" },
      { name: "description", content: "Entre em contacto com a Cachiluvia Soluções para falar sobre tecnologia, gestão, suporte técnico ou formação." },
      { property: "og:title", content: "Contactos — Cachiluvia Soluções" },
      { property: "og:description", content: "Diga-nos o que precisa. A conversa começa aqui." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: ContactPage,
});

const topics = [
  "Software e soluções digitais",
  "Website ou presença digital",
  "Gestão e consultoria",
  "Suporte técnico e equipamentos",
  "Formação",
  "Ainda estou a explorar",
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
  const whatsappHref = company.whatsappHref + (company.whatsappHref.includes("?") ? "&" : "?") + "text=" + whatsappMessage;

  return (
    <main className="contact-v4">
      <section className="contact-v4-hero">
        <div className="contact-v4-wrap">
          <div className="contact-v4-topline">
            <span> CACHILUVIA SOLUÇÕES <i>/</i> CONTACTOS</span>
            <span>CAMACUPA · ANGOLA</span>
          </div>
          <div className="contact-v4-hero-grid">
            <div className="contact-v4-copy">
              <p className="contact-v4-eyebrow"><span/> VAMOS COMEÇAR PELO QUE PRECISA</p>
              <h1>O que podemos<br/><em>resolver juntos?</em></h1>
              <p className="contact-v4-intro">Conte-nos o desafio. Pode ser uma ideia por desenvolver, um processo que precisa de organização ou um problema técnico que não pode esperar.</p>
              <a className="contact-v4-primary" href="#pedido">Começar uma conversa <ArrowDown size={17}/></a>
              <div className="contact-v4-proofline"><span>TECNOLOGIA</span><b>·</b><span>GESTÃO</span><b>·</b><span>SERVIÇOS</span></div>
            </div>
            <div className="contact-v4-side">
              <div className="contact-v4-side-head"><span>CONTACTO DIRECTO</span><span className="contact-v4-live"><i/> DISPONÍVEL</span></div>
              <a className="contact-v4-whatsapp" href={company.whatsappHref} target="_blank" rel="noreferrer">
                <span className="contact-v4-wa-icon"><MessageCircle size={23}/></span>
                <span><small>WHATSAPP</small><strong>+244 {company.phone}</strong><em>Resposta directa da equipa</em></span>
                <ArrowUpRight size={20}/>
              </a>
              <a className="contact-v4-detail" href={company.phoneHref}><Phone size={18}/><span><small>TELEFONE</small><strong>+244 {company.phone}</strong></span><ArrowUpRight size={16}/></a>
              <a className="contact-v4-detail" href={`mailto:${company.email}`}><Mail size={18}/><span><small>E-MAIL</small><strong>{company.email}</strong></span><ArrowUpRight size={16}/></a>
              <div className="contact-v4-side-foot">Não sabe exactamente por onde começar? Não há problema. Ajudamos a enquadrar a necessidade.</div>
            </div>
          </div>
          <div className="contact-v4-bottom"><span>01 — FALE CONNOSCO</span><span>SEM FORMALIDADES DESNECESSÁRIAS <Sparkles size={13}/></span></div>
        </div>
      </section>

      <section className="contact-v4-request" id="pedido">
        <div className="contact-v4-wrap contact-v4-request-grid">
          <div className="contact-v4-request-copy">
            <span className="contact-v4-section-tag">02 / O SEU PEDIDO</span>
            <h2>Comece com<br/>uma ideia.</h2>
            <p>Escolha o assunto e deixe-nos algum contexto. O resumo será enviado directamente para o nosso WhatsApp, já organizado para facilitar a primeira conversa.</p>
            <a href={company.calendlyHref} target="_blank" rel="noreferrer" className="contact-v4-calendar"><CalendarDays size={18}/><span><small>PREFERE FALAR NUMA REUNIÃO?</small><strong>Agendar uma conversa</strong></span><ArrowUpRight size={17}/></a>
          </div>
          <div className="contact-v4-builder">
            <div className="contact-v4-builder-head"><span>FORMULÁRIO RÁPIDO</span><span>LEVA MENOS DE 1 MINUTO</span></div>
            <fieldset className="contact-v4-topics">
              <legend>Sobre o que pretende falar?</legend>
              <div>{topics.map((item, index) => <button type="button" key={item} className={topic === item ? "is-selected" : ""} onClick={() => setTopic(item)}><span>0{index + 1}</span>{item}{topic === item && <i/>}</button>)}</div>
            </fieldset>
            <div className="contact-v4-inputs">
              <label>O seu nome<input value={name} onChange={e => setName(e.target.value)} placeholder="Como devemos chamar-lhe?" autoComplete="name"/></label>
              <label>Empresa ou instituição <small>OPCIONAL</small><input value={organization} onChange={e => setOrganization(e.target.value)} placeholder="Nome da organização" autoComplete="organization"/></label>
              <label className="contact-v4-wide">Conte-nos um pouco mais <small>OPCIONAL</small><textarea rows={4} value={details} onChange={e => setDetails(e.target.value)} placeholder="Qual é a necessidade, o objectivo ou o problema que pretende resolver?"/></label>
            </div>
            <div className="contact-v4-send">
              <p>Ao continuar, será aberta uma conversa no WhatsApp com estas informações preenchidas.</p>
              <a href={whatsappHref} target="_blank" rel="noreferrer">Enviar pedido pelo WhatsApp <Send size={17}/></a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-v4-presence">
        <div className="contact-v4-wrap contact-v4-presence-grid">
          <div className="contact-v4-pin"><MapPin size={23}/><span>ONDE NOS ENCONTRAR</span></div>
          <div className="contact-v4-address"><span>CAMACUPA · PROVÍNCIA DO BIÉ</span><h2>Estamos por<br/><em>perto.</em></h2><p>{company.address}<br/>Angola</p></div>
          <div className="contact-v4-hours"><span>HORÁRIO DE ATENDIMENTO</span><strong>{company.hours}</strong><a href="https://maps.google.com/?q=Rua+Nacional+250,+Camacupa,+Bie,+Angola" target="_blank" rel="noreferrer">Ver localização no mapa <ArrowUpRight size={17}/></a></div>
        </div>
      </section>

      <section className="contact-v4-end">
        <div className="contact-v4-wrap"><span>UMA CONVERSA PODE SER O INÍCIO.</span><h2>Estamos prontos<br/>para ouvir.</h2><a href={company.whatsappHref} target="_blank" rel="noreferrer">Falar com a Cachiluvia <ArrowUpRight size={18}/></a></div>
      </section>
    </main>
  );
}
