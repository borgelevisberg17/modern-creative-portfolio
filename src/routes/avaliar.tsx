import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Heart, MessageSquareQuote, ShieldCheck, Sparkles, Star } from "lucide-react";

export const Route = createFileRoute("/avaliar")({
  head: () => ({
    meta: [
      { title: "Partilhe a sua experiência — Cachiluvia Soluções" },
      { name: "description", content: "A sua opinião ajuda-nos a evoluir. Avalie os nossos serviços e partilhe a sua experiência com a Cachiluvia Soluções." },
      { property: "og:title", content: "A sua experiência importa — Cachiluvia Soluções" },
      { property: "og:description", content: "Conte-nos como foi trabalhar connosco." },
    ],
  }),
  component: ReviewPage,
});

const examples = [
  { quote: "A equipa compreendeu exactamente o que precisávamos e transformou a ideia numa solução prática. Comunicação excelente do início ao fim.", name: "Cliente de tecnologia", role: "Desenvolvimento de software", initials: "CT", tone: "blue" },
  { quote: "Profissionalismo, atenção aos detalhes e acompanhamento próximo. Sentimos que tínhamos um parceiro comprometido com os nossos resultados.", name: "Parceiro empresarial", role: "Consultoria e gestão", initials: "PE", tone: "violet" },
  { quote: "Uma experiência muito positiva. O processo foi simples, transparente e o resultado superou as nossas expectativas.", name: "Cliente de serviços", role: "Soluções digitais", initials: "CS", tone: "teal" },
];

function ReviewPage() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [role, setRole] = useState("");
  const [testimonial, setTestimonial] = useState("");
  const [permission, setPermission] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const previewName = name.trim() || "O seu nome";
  const previewText = testimonial.trim() || "A sua experiência vai aparecer aqui. Conte-nos o que mais valorizou no nosso trabalho…";
  const mailBody = useMemo(() => [
    "NOVA AVALIAÇÃO — CACHILUVIA SOLUÇÕES",
    "", "Nome: " + name, "Email: " + email, "Função/Empresa: " + role,
    "Serviço: " + service, "Classificação: " + rating + "/5",
    "Autorização para publicação: " + (permission ? "Sim" : "Não"),
    "", "Testemunho:", testimonial,
  ].join("\n"), [name, email, role, service, rating, permission, testimonial]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Avaliação de serviço — " + (name.trim() || "Cliente"));
    window.location.href = "mailto:suporte@cachiluvia.com?subject=" + subject + "&body=" + encodeURIComponent(mailBody);
    setSubmitted(true);
  }

  return (
    <div className="review-page">
      <section className="review-hero">
        <div className="review-hero-image" aria-hidden="true" />
        <div className="review-hero-shade" aria-hidden="true" />
        <div className="review-hero-content">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <span className="review-eyebrow"><Heart size={14} /> A sua opinião faz a diferença</span>
            <h1>A sua experiência<br /><span>merece ser ouvida.</span></h1>
            <p>Cada projecto deixa uma história. Partilhe a sua e ajude outras pessoas a descobrir o que podemos construir juntos.</p>
            <a className="review-scroll-link" href="#deixar-avaliacao">Partilhar a minha experiência <ArrowRight size={17} /></a>
          </motion.div>
          <div className="review-hero-note">
            <div className="review-note-stars"><Star /><Star /><Star /><Star /><Star /></div>
            <strong>Uma opinião sincera vale muito.</strong>
            <span>Leva apenas alguns minutos.</span>
          </div>
        </div>
      </section>

      <section className="review-main" id="deixar-avaliacao">
        <div className="review-intro">
          <span className="review-kicker">FEEDBACK QUE NOS FAZ CRESCER</span>
          <h2>Conte-nos como foi <span>a sua experiência.</span></h2>
          <p>Queremos saber o que correu bem, o que podemos melhorar e como o nosso trabalho contribuiu para os seus objectivos.</p>
          <div className="review-trust-list">
            <div><ShieldCheck size={18} /><span>Os seus dados são tratados com cuidado.</span></div>
            <div><MessageSquareQuote size={18} /><span>Partilhe apenas o que se sentir confortável.</span></div>
            <div><Sparkles size={18} /><span>O seu feedback ajuda-nos a melhorar.</span></div>
          </div>
        </div>

        <div className="review-layout">
          <motion.form className="review-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55 }}>
            <div className="review-form-heading"><span>01 / A SUA AVALIAÇÃO</span><h3>Como avalia o nosso trabalho?</h3><p>Escolha a classificação que melhor representa a sua experiência.</p></div>
            <div className="review-rating" role="radiogroup" aria-label="Classificação de 1 a 5 estrelas" onMouseLeave={() => setHoverRating(0)}>
              {[1,2,3,4,5].map((value) => <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={value + (value === 1 ? " estrela" : " estrelas")} className={value <= (hoverRating || rating) ? "is-active" : ""} onMouseEnter={() => setHoverRating(value)} onFocus={() => setHoverRating(value)} onBlur={() => setHoverRating(0)} onClick={() => setRating(value)}><Star size={29} fill="currentColor" /></button>)}
              <span>{["","Não correspondeu","Abaixo do esperado","Foi satisfatório","Muito bom","Excelente!"][hoverRating || rating]}</span>
            </div>

            <div className="review-form-heading review-form-subheading"><span>02 / SOBRE SI</span><h3>Quem está a partilhar?</h3></div>
            <div className="review-fields">
              <label>Nome completo <input required value={name} onChange={e => setName(e.target.value)} placeholder="Como devemos identificar?" autoComplete="name" /></label>
              <label>Email <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seuemail@exemplo.com" autoComplete="email" /></label>
              <label>Empresa ou função <span className="review-optional">Opcional</span><input value={role} onChange={e => setRole(e.target.value)} placeholder="Ex.: Gestor na Empresa X" /></label>
              <label>Que serviço utilizou? <select required value={service} onChange={e => setService(e.target.value)}><option value="" disabled>Seleccione o serviço</option><option>Desenvolvimento de software</option><option>Websites e soluções digitais</option><option>Inteligência artificial e automação</option><option>Consultoria e gestão</option><option>Formação e capacitação</option><option>Assistência técnica</option><option>Outro serviço</option></select></label>
            </div>

            <div className="review-form-heading review-form-subheading"><span>03 / A SUA HISTÓRIA</span><h3>O que gostaria de nos contar?</h3><p>O que mais gostou? Que resultado alcançou? A sua perspectiva pode inspirar alguém.</p></div>
            <label className="review-message-label">O seu testemunho<textarea required minLength={20} maxLength={800} value={testimonial} onChange={e => setTestimonial(e.target.value)} placeholder="A minha experiência com a Cachiluvia foi…" rows={5} /><span className="review-char-count">{testimonial.length}/800 caracteres · mínimo 20</span></label>
            <label className="review-consent"><input type="checkbox" checked={permission} onChange={e => setPermission(e.target.checked)} /><span>Autorizo a Cachiluvia Soluções a publicar este testemunho, juntamente com o meu nome e função, nos seus canais de comunicação. <strong>Esta autorização é opcional.</strong></span></label>
            <button className="review-submit" type="submit">Enviar a minha avaliação <ArrowRight size={18} /></button>
            {submitted && <p className="review-submit-hint"><CheckCircle2 size={17} /> O seu aplicativo de email deverá abrir com a avaliação pronta para enviar. Confirme o envio por lá.</p>}
            <p className="review-privacy">Ao enviar, os seus dados serão utilizados para receber e tratar a sua avaliação. Não publicaremos o seu testemunho sem a sua autorização.</p>
          </motion.form>

          <aside className="review-aside">
            <div className="review-preview-card">
              <div className="review-preview-top"><span><span className="review-live-dot" /> PRÉ-VISUALIZAÇÃO</span><MessageSquareQuote size={20} /></div>
              <div className="review-preview-stars">{[1,2,3,4,5].map(n => <Star key={n} size={16} fill={n <= rating ? "currentColor" : "none"} />)}</div>
              <blockquote>“{previewText}”</blockquote>
              <div className="review-preview-author"><div className="review-avatar">{previewName.slice(0,1).toUpperCase()}</div><div><strong>{previewName}</strong><span>{role.trim() || "Cliente Cachiluvia"}{service ? " · " + service : ""}</span></div></div>
              <div className="review-preview-caption">Assim poderá aparecer o seu testemunho, caso autorize a sua publicação.</div>
            </div>
            <div className="review-inspiration">
              <div className="review-inspiration-heading"><span>HISTÓRIAS QUE INSPIRAM</span><Sparkles size={17} /></div>
              <h3>Experiências reais começam com uma boa parceria.</h3>
              {examples.map((item, index) => <motion.article key={item.initials} className="review-example" initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .1, duration: .4 }}><div className="review-example-stars">★★★★★</div><p>“{item.quote}”</p><div className="review-example-author"><span className={"review-example-avatar " + item.tone}>{item.initials}</span><div><strong>{item.name}</strong><small>{item.role}</small></div></div></motion.article>)}
              <p className="review-example-disclaimer">Exemplos ilustrativos de formato, não são avaliações verificadas de clientes.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="review-bottom-cta"><div><span>OBRIGADO POR FAZER PARTE DESTA JORNADA</span><h2>O próximo passo começa com <em>a sua opinião.</em></h2><p>Continuamos a construir soluções melhores, com pessoas como si.</p></div><a href="mailto:suporte@cachiluvia.com">Fale connosco <ArrowRight size={17} /></a></section>
    </div>
  );
}
