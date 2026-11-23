import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contactos — Cachiluvia Soluções" },
      { name: "description", content: "Entre em contacto com a Cachiluvia Soluções sobre tecnologia, gestão, suporte e formação." },
      { property: "og:title", content: "Contactos — Cachiluvia Soluções" },
      { property: "og:description", content: "Fale com a nossa equipa e encontre o melhor ponto de partida para o seu desafio." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: ContactPage,
});

const topics = ["Tecnologia e soluções digitais", "Website e presença digital", "Gestão e consultoria", "Suporte técnico e equipamentos", "Formação", "Outro assunto"];

function ContactPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [details, setDetails] = useState("");
  const whatsappMessage = encodeURIComponent([
    "Olá, equipa Cachiluvia. Gostaria de iniciar uma conversa.",
    "",
    "Assunto: " + topic,
    name.trim() ? "Nome: " + name.trim() : "",
    organization.trim() ? "Organização: " + organization.trim() : "",
    details.trim() ? "Mensagem: " + details.trim() : "",
  ].filter(Boolean).join("\n"));
  const whatsappHref = company.whatsappHref + "?text=" + whatsappMessage;

  return (
    <main className="contact-page-v6">
      <section className="c6-intro"><div className="c6-wrap">
        <div className="c6-eyebrow"><span>CONTACTOS</span><span>CAMACUPA, BIÉ — ANGOLA</span></div>
        <div className="c6-intro-grid">
          <div className="c6-heading"><p className="c6-kicker">VAMOS CONVERSAR</p><h1>Estamos disponíveis<br/>para <em>ouvir.</em></h1><p>Quer esclarecer uma dúvida, apresentar um projecto ou perceber como podemos ajudar a sua organização? Entre em contacto com a nossa equipa.</p></div>
          <div className="c6-direct"><p className="c6-direct-label">FALE DIRECTAMENTE CONNOSCO</p>
            <a className="c6-direct-item c6-whatsapp" href={company.whatsappHref} target="_blank" rel="noreferrer"><span className="c6-direct-icon"><MessageCircle size={19}/></span><span><small>WHATSAPP</small><strong>+244 {company.phone}</strong></span><ArrowUpRight size={17}/></a>
            <a className="c6-direct-item" href={company.phoneHref}><span className="c6-direct-icon"><Phone size={18}/></span><span><small>TELEFONE</small><strong>+244 {company.phone}</strong></span><ArrowUpRight size={17}/></a>
            <a className="c6-direct-item" href={`mailto:${company.email}`}><span className="c6-direct-icon"><Mail size={18}/></span><span><small>E-MAIL</small><strong>{company.email}</strong></span><ArrowUpRight size={17}/></a>
          </div>
        </div>
      </div></section>
      <section className="c6-contact-area" id="pedido"><div className="c6-wrap">
        <div className="c6-section-heading"><div><p className="c6-kicker">UM PONTO DE PARTIDA</p><h2>Como podemos <em>ajudar?</em></h2></div><p>Partilhe o essencial. A nossa equipa dará seguimento à sua mensagem.</p></div>
        <div className="c6-form-layout">
          <div className="c6-form-aside"><span>01 <i>—</i> O ASSUNTO</span><h3>Sobre o que<br/>gostaria de falar?</h3><p>Escolha a área mais próxima do que procura. Se ainda não souber, pode seleccionar “Outro assunto”.</p><div className="c6-assurance"><span>RESPOSTA DIRECTA</span><p>A mensagem será preparada no WhatsApp. Poderá rever e enviar quando estiver pronto.</p></div></div>
          <div className="c6-form">
            <label className="c6-label">Área de interesse<select value={topic} onChange={e => setTopic(e.target.value)}>{topics.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
            <div className="c6-form-row"><label className="c6-label">Nome<input value={name} onChange={e => setName(e.target.value)} placeholder="O seu nome" autoComplete="name"/></label><label className="c6-label">Empresa ou instituição <span>OPCIONAL</span><input value={organization} onChange={e => setOrganization(e.target.value)} placeholder="Nome da organização" autoComplete="organization"/></label></div>
            <label className="c6-label">Mensagem <span>OPCIONAL</span><textarea rows={4} value={details} onChange={e => setDetails(e.target.value)} placeholder="Conte-nos brevemente o que precisa..."/></label>
            <div className="c6-submit-row"><p>Ao continuar, o WhatsApp será aberto com os dados preenchidos.</p><a href={whatsappHref} target="_blank" rel="noreferrer">Enviar mensagem <Send size={16}/></a></div>
          </div>
        </div>
      </div></section>
      <section className="c6-presence"><div className="c6-wrap c6-presence-inner">
        <div className="c6-presence-title"><p className="c6-kicker">A NOSSA LOCALIZAÇÃO</p><h2>De Camacupa<br/>para <em>Angola.</em></h2></div>
        <div className="c6-address"><span><MapPin size={16}/> BIÉ, ANGOLA</span><strong>{company.address}</strong><p>{company.location}</p><a href="https://maps.google.com/?q=Rua+Nacional+250,+Camacupa,+Bie,+Angola" target="_blank" rel="noreferrer">Ver no mapa <ArrowUpRight size={15}/></a></div>
        <div className="c6-hours"><span>HORÁRIO DE ATENDIMENTO</span><strong>{company.hours}</strong><p>Contacte-nos para confirmar disponibilidade fora deste horário.</p></div>
      </div></section>
    </main>
  );
}
