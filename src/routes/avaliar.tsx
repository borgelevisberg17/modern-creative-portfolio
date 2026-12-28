import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Heart, Send, Star } from "lucide-react";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/avaliar")({
  head: () => ({ meta: [
    { title: "A sua opinião importa — Cachiluvia Soluções" },
    { name: "description", content: "Avalie a sua experiência com a Cachiluvia Soluções." },
    { name: "robots", content: "noindex, follow" },
  ] }),
  component: ReviewPage,
});

const samples = [
  { text: "A equipa ouviu as nossas necessidades e entregou uma solução que fez a diferença.", name: "Cliente de tecnologia", service: "Soluções digitais", initials: "CT", stars: 5 },
  { text: "Acompanhamento próximo, comunicação clara e muito profissionalismo.", name: "Parceiro empresarial", service: "Consultoria", initials: "PE", stars: 5 },
  { text: "O processo foi simples e o resultado correspondeu ao que procurávamos.", name: "Cliente de serviços", service: "Gestão e serviços", initials: "CS", stars: 4 },
  { text: "Uma equipa disponível para encontrar soluções e melhorar continuamente.", name: "Cliente de formação", service: "Academia", initials: "CF", stars: 5 },
  { text: "Gostei da atenção aos detalhes e da forma como a equipa acompanhou o projecto.", name: "Cliente independente", service: "Desenvolvimento", initials: "CI", stars: 4 },
  { text: "Uma experiência positiva, com espaço para crescer e fazer ainda melhor.", name: "Parceiro local", service: "Assistência técnica", initials: "PL", stars: 4 },
];
const ratingCopy = {
  1: { title: "Obrigado pela sua honestidade.", message: "Lamentamos que a experiência não tenha correspondido às suas expectativas. O seu feedback é importante para percebermos o que falhou e corrigirmos o que estiver ao nosso alcance.", action: "Vamos ouvir, aprender e melhorar." },
  2: { title: "Obrigado por nos alertar.", message: "Percebemos que ainda há pontos importantes a melhorar. Agradecemos por nos dar a oportunidade de compreender melhor a sua experiência.", action: "O seu comentário ajuda-nos a dar o próximo passo." },
  3: { title: "Obrigado por nos ajudar a evoluir.", message: "Ficamos felizes por alguns aspectos terem correspondido, e queremos trabalhar naquilo que poderia ter sido melhor.", action: "Vamos transformar este feedback em melhorias." },
  4: { title: "É muito bom saber disso!", message: "Agradecemos por confiar na nossa equipa e por partilhar uma experiência positiva. Vamos continuar a elevar a qualidade do nosso trabalho.", action: "Obrigado por fazer parte do nosso percurso." },
  5: { title: "Que alegria receber a sua avaliação!", message: "Saber que superámos as suas expectativas é uma enorme motivação para toda a equipa. Obrigado por confiar na Cachiluvia e por partilhar a sua experiência.", action: "A sua confiança inspira-nos a ir ainda mais longe." },
} as const;

function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [comment, setComment] = useState("");
  const [allowPublish, setAllowPublish] = useState(false);
  const [done, setDone] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const mailBody = useMemo(() => [
    "NOVA AVALIAÇÃO — CACHILUVIA SOLUÇÕES", "", "Nome: " + name,
    "Email: " + email, "Serviço: " + service, "Classificação: " + rating + "/5",
    "Autorização para publicação: " + (allowPublish ? "Sim" : "Não"),
    "", "Testemunho:", comment,
  ].join("\n"), [name, email, service, rating, allowPublish, comment]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Avaliação (" + rating + "/5) — " + name);
    window.location.href = "mailto:" + company.email + "?subject=" + subject + "&body=" + encodeURIComponent(mailBody);
    setDone(true);
  }

  const columns = [samples, [...samples].reverse()];
  const selected = rating ? ratingCopy[rating as keyof typeof ratingCopy] : ratingCopy[5];

  return (
    <main className="review-experience">
      <header className="review-topbar">
        <Link to="/" className="review-back"><ArrowLeft size={16} /> <span>Voltar ao site</span></Link>
        <span className="review-brand-mark">CACHILUVIA <i>·</i> A SUA VOZ IMPORTA</span>
      </header>



      <section className="review-stage">
        <div className="review-left-panel">
        <motion.div className="review-pitch" initial={{ opacity:0, y:18 }} animate={{ opacity:1,y:0 }} transition={{duration:.6}}>
          <span className="review-overline"><Heart size={14}/> UMA EXPERIÊNCIA QUE MERECE SER PARTILHADA</span>
          <h1>O que construímos juntos <em>merece a sua opinião.</em></h1>
          <p>A sua experiência pode inspirar o próximo projecto — e ajudar-nos a ser ainda melhores. Conte-nos, com sinceridade, como foi trabalhar connosco.</p>
          <div className="review-pitch-foot"><span className="review-pitch-stars">★★★★★</span><span>A sua opinião faz a diferença.</span></div>
          <p className="review-sample-note">Os cartões em movimento são exemplos visuais, não avaliações reais de clientes.</p>
        </motion.div>
      <div className="review-marquees" aria-hidden="true">
        {columns.map((items, column) => <div className={"review-marquee-column " + (column === 1 ? "reverse" : "")} key={column}>
          <div className="review-marquee-track">
            {[0,1,2,3].map(copy => <div className="review-marquee-set" key={copy}>{items.map((item,index) => <article className="review-floating-card" key={item.initials + index}>
              <div className="review-floating-stars">{Array.from({length:5},(_,i)=><span key={i}>{i < item.stars ? "★" : "☆"}</span>)}</div>
              <p>“{item.text}”</p>
              <div className="review-floating-person"><span>{item.initials}</span><div><strong>{item.name}</strong><small>{item.service}</small></div></div>
            </article>)}</div>)}
          </div>
        </div>)}
      </div>
        </div>

        <AnimatePresence mode="wait">
          {!done ? <motion.form key="form" className="review-glass-form" onSubmit={submit} initial={{opacity:0, y:24, scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-12,scale:.98}} transition={{duration:.35}}>
            <div className="review-form-top"><div><span>PARTILHE A SUA EXPERIÊNCIA</span><h2>Avalie o nosso trabalho</h2></div><div className="review-step">01 <i>/</i> 01</div></div>
            <fieldset className="review-star-field"><legend>Como classificaria a sua experiência?</legend><div className="review-star-picker">
              {[1,2,3,4,5].map(n=><button key={n} type="button" aria-label={n+" estrelas"} aria-pressed={rating===n} className={n<=rating?"selected":""} onClick={()=>setRating(n)}><Star size={27} fill={n<=rating?"currentColor":"none"}/></button>)}
              <span>{rating ? ["","Muito insatisfeito","Insatisfeito","Razoável","Satisfeito","Excelente"][rating] : "Seleccione as estrelas"}</span>
            </div></fieldset>
            <div className="review-input-grid">
              <label>O seu nome<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Nome e apelido" autoComplete="name"/></label>
              <label>O seu email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@exemplo.com" autoComplete="email"/></label>
              <label className="review-service-field">Que serviço utilizou?<select required value={service} onChange={e=>setService(e.target.value)}><option value="" disabled>Escolha o serviço</option><option>Desenvolvimento de software</option><option>Websites e soluções digitais</option><option>Inteligência artificial e automação</option><option>Consultoria e gestão</option><option>Formação e capacitação</option><option>Assistência técnica</option><option>Outro serviço</option></select></label>
            </div>
            <label className="review-comment-field">Conte-nos um pouco da sua experiência<textarea required minLength={12} maxLength={600} rows={3} value={comment} onChange={e=>setComment(e.target.value)} placeholder="O que mais valorizou? O que poderíamos ter feito melhor?"/></label>
            <div className="review-form-bottom"><label className="review-publish-consent"><input type="checkbox" checked={allowPublish} onChange={e=>setAllowPublish(e.target.checked)}/><span>Autorizo a publicação deste testemunho no site com o meu nome.</span></label><span className="review-counter">{comment.length}/600</span></div>
            <button className="review-send" type="submit" disabled={!rating}>Enviar avaliação <Send size={16}/></button>
            <p className="review-form-privacy">Ao enviar, o seu aplicativo de email será aberto com a avaliação pronta. Ela só chega depois de confirmar o envio; o site não a guarda nem a publica automaticamente.</p>
          </motion.form> : <motion.div key="thanks" className="review-thanks-card" initial={{opacity:0, y:22, scale:.94}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.55}}>
            <motion.div className="review-success-icon" initial={{scale:0,rotate:-25}} animate={{scale:1,rotate:0}} transition={{type:"spring",stiffness:180,damping:12,delay:.15}}><Check size={34}/></motion.div>
            <span className="review-overline">OBRIGADO POR PARTILHAR A SUA OPINIÃO</span>
            <div className="review-thanks-stars">{[1,2,3,4,5].map(n=><Star key={n} size={22} fill={n<=rating?"currentColor":"none"}/>)}</div>
            <h2>{selected.title}</h2><p>{selected.message}</p><strong>{selected.action}</strong>
            <div className="review-thanks-rule"/>
            <small>{name ? "Obrigado, "+name+"." : "Obrigado por dedicar o seu tempo à Cachiluvia."} A avaliação foi preparada no seu aplicativo de email. Reveja os dados e confirme o envio para concluir.</small>
            <Link to="/" className="review-thanks-back">Voltar ao site <ArrowRight size={16}/></Link>
          </motion.div>}
        </AnimatePresence>
      </section>
      <footer className="review-bottomline"><span>© {new Date().getFullYear()} Cachiluvia Soluções</span><span>Feito com atenção. Melhorado com a sua opinião.</span><button type="button" onClick={()=>setShowExamples(v=>!v)}>{showExamples?"Ocultar exemplos":"Ver exemplos"}</button></footer>
      {showExamples && <div className="review-examples-popover"><strong>Avaliações ilustrativas</strong><p>Os testemunhos animados no fundo são exemplos visuais, não avaliações reais de clientes.</p></div>}
    </main>
  );
}
