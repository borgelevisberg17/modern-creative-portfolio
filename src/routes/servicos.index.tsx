import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Globe, Palette, Cpu, Zap, Cloud, Shield, Network, BarChart3, TrendingUp, DollarSign, GraduationCap, Megaphone, Wrench, ShoppingCart, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { landingServices, services, plans, company } from "@/lib/site-data";

export const Route = createFileRoute("/servicos/")({
  head: () => ({ meta: [
    { title: "Serviços — Cachiluvia Soluções" },
    { name: "description", content: "Tecnologia, suporte, gestão e formação para empresas e instituições em Angola." },
    { property: "og:title", content: "Serviços — Cachiluvia Soluções" },
    { property: "og:description", content: "Conheça as áreas de actuação e os serviços da Cachiluvia." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://cachiluvia.com/servicos" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://cachiluvia.com/servicos" }] }),
  component: Servicos,
});

const serviceIconMap: Record<string, React.ElementType> = {
  software: Code2, saas: Globe, web: Globe, design: Palette, ia: Cpu, vibe: Zap,
  cloud: Cloud, seguranca: Shield, infra: Network, consultoria: BarChart3,
  gestao: TrendingUp, financas: DollarSign, formacao: GraduationCap,
  marketing: Megaphone, assistencia: Wrench, comercio: ShoppingCart,
};
const faqs = [
  { q: "Os preços apresentados são fixos?", a: "São valores de referência. O orçamento final depende do âmbito, da complexidade e das necessidades concretas do serviço." },
  { q: "Posso contratar serviços de áreas diferentes?", a: "Sim. Podemos combinar tecnologia, suporte, gestão e formação numa proposta ajustada à realidade da sua empresa." },
  { q: "Como peço um orçamento?", a: "Escolha o serviço que procura e envie-nos uma mensagem. A equipa fará o levantamento das necessidades antes de apresentar uma proposta." },
];
function FaqItem({q,a}:{q:string;a:string}) {
  const [open,setOpen]=useState(false);
  return <article className="svc-ed-faq-item"><button type="button" className="svc-ed-faq-question" onClick={()=>setOpen(v=>!v)} aria-expanded={open}><span>{q}</span>{open?<ChevronUp/>:<ChevronDown/>}</button>{open&&<p className="svc-ed-faq-answer">{a}</p>}</article>;
}
function Servicos() {
  return <main className="svc-editorial">
    <section className="svc-ed-hero"><div className="svc-ed-wrap svc-ed-hero-grid">
      <div><p className="svc-ed-eyebrow"><span/> SERVIÇOS <i>/</i> CACHILUVIA SOLUÇÕES</p><h1>O trabalho muda.<br/><em>A solução também.</em></h1>
        <p className="svc-ed-lead">Tecnologia, suporte, gestão e formação para resolver problemas concretos — com contexto local, acompanhamento próximo e execução responsável.</p>
        <div className="svc-ed-actions"><a href="#catalogo-servicos" className="svc-ed-button">Explorar serviços <ArrowDownRight size={18}/></a><Link to="/contacto" className="svc-ed-text-link">Falar com a equipa <ArrowUpRight size={17}/></Link></div>
      </div>
      <aside className="svc-ed-hero-index"><span className="svc-ed-index-label">O QUE FAZEMOS</span><strong>{String(services.length).padStart(2,"0")}</strong><p>serviços organizados em quatro frentes de trabalho.</p>
        <div className="svc-ed-index-groups">{landingServices.map((g,i)=><a key={g.title} href={"#area-"+i}><span>0{i+1}</span>{g.title}<ArrowUpRight size={14}/></a>)}</div>
      </aside>
    </div><div className="svc-ed-hero-bottom svc-ed-wrap"><span>DA NECESSIDADE À SOLUÇÃO</span><span>GESTÃO & SERVIÇOS · ANGOLA</span></div></section>
    <section className="svc-ed-catalog" id="catalogo-servicos"><div className="svc-ed-wrap">
      <header className="svc-ed-section-head"><p className="svc-ed-eyebrow"><span/> PORTFÓLIO DE COMPETÊNCIAS</p><h2>Quatro frentes.<br/><em>Um parceiro para executar.</em></h2><p>Explore as áreas de actuação e consulte o âmbito de cada serviço. Os valores publicados são referências em kwanzas; a proposta final é definida após o levantamento.</p></header>
      <div>{landingServices.map((group,i)=>{
        const groupServices=group.ids.map(id=>services.find(s=>s.id===id)).filter((s):s is typeof services[number]=>Boolean(s));
        return <section key={group.title} id={"area-"+i} className="svc-ed-area"><header className="svc-ed-area-head"><span className="svc-ed-area-no">0{i+1}</span><div><p>FRENTE {String(i+1).padStart(2,"0")}</p><h3>{group.title}</h3><span>{group.description}</span></div><strong>{String(groupServices.length).padStart(2,"0")}<small> SERVIÇOS</small></strong></header>
          <div className="svc-ed-service-grid">{groupServices.map(s=>{const Icon=serviceIconMap[s.id]??Code2;return <article key={s.id} className="svc-ed-service">
            <div className="svc-ed-service-top"><span>{s.n} <i>/</i> {s.category}</span><Icon size={21}/></div><h4>{s.title}</h4><p>{s.short}</p>
            <ul>{s.items.slice(0,3).map(item=><li key={item}><Check size={14}/>{item}</li>)}</ul>
            <div className="svc-ed-service-bottom"><div><small>{s.unit?"VALOR DE REFERÊNCIA":"PREÇO"}</small><strong>{s.unit?s.price+" Kz":s.price}</strong>{s.unit&&<span>{s.unit}</span>}</div><Link to="/servicos/$id" params={{id:s.id}} aria-label={"Ver detalhes de "+s.title}><ArrowUpRight size={19}/></Link></div>
            <Link className="svc-ed-detail-link" to="/servicos/$id" params={{id:s.id}}>Ver âmbito e detalhes <ArrowRight size={15}/></Link>
          </article>;})}</div>
        </section>;
      })}</div>
    </div></section>
    <section className="svc-ed-plans"><div className="svc-ed-wrap"><header className="svc-ed-section-head"><p className="svc-ed-eyebrow"><span/> ACOMPANHAMENTO</p><h2>Uma relação que<br/><em>continua depois da entrega.</em></h2><p>Planos para negócios que precisam de apoio recorrente em tecnologia e operação.</p></header>
      <div className="svc-ed-plan-grid">{plans.map((p,i)=><article key={p.name} className={"svc-ed-plan"+(p.highlight?" is-featured":"")}><div className="svc-ed-plan-top"><span>0{i+1} / PLANO</span>{p.highlight&&<b>EM DESTAQUE</b>}</div><h3>{p.name}</h3><p>{p.desc}</p><strong className="svc-ed-plan-price">{/\d/.test(p.price)?p.price+" Kz":p.price}{/\d/.test(p.price)&&<small> / mês</small>}</strong><ul>{p.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul><a href={company.whatsappHref+"?text="+encodeURIComponent("Olá, gostaria de saber mais sobre o plano "+p.name+".")} target="_blank" rel="noreferrer">{p.name==="Enterprise"?"Falar com a equipa":"Conhecer o plano"} <ArrowUpRight size={17}/></a></article>)}</div>
    </div></section>
    <section className="svc-ed-faq"><div className="svc-ed-wrap svc-ed-faq-grid"><header><p className="svc-ed-eyebrow"><span/> ANTES DE COMEÇAR</p><h2>Clareza antes<br/><em>de contratar.</em></h2><p>Algumas respostas para ajudar a decidir. Se a sua questão for específica, falamos consigo.</p><Link to="/contacto">Contactar a Cachiluvia <ArrowUpRight size={16}/></Link></header><div className="svc-ed-faq-list">{faqs.map(f=><FaqItem key={f.q} q={f.q} a={f.a}/>)}</div></div></section>
    <section className="svc-ed-final"><div className="svc-ed-wrap svc-ed-final-grid"><div><p className="svc-ed-eyebrow"><span/> O PRÓXIMO PASSO</p><h2>Tem um desafio<br/><em>para resolver?</em></h2><p>Conte-nos o que precisa de melhorar. Vamos perceber o contexto e indicar o serviço mais adequado.</p></div><aside><span>CONVERSA INICIAL</span><strong>Vamos começar pelo problema.</strong><a href={company.calendlyHref} target="_blank" rel="noreferrer">Marcar uma reunião <ArrowUpRight size={18}/></a><small>Sem compromisso inicial.</small></aside></div></section>
  </main>;
}
