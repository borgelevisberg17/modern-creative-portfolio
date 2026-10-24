import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { services, images } from "@/lib/site-data";
import { PageHero, Reveal } from "@/components/site/Reveal";
import { CtaButton } from "@/components/site/Layout";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços — Cachilúvia Soluções" },
      { name: "description", content: "16 áreas de serviço: software, SaaS, IA, cloud, cibersegurança, consultoria, finanças, formação e mais." },
      { property: "og:title", content: "Serviços — Cachilúvia Soluções" },
      { property: "og:description", content: "Soluções tecnológicas e empresariais com preços transparentes." },
    ],
  }),
  component: Servicos,
});

const cats = ["Todos", "Tecnologia", "Gestão", "Pessoas & Marca"] as const;

function Servicos() {
  const [cat, setCat] = useState<(typeof cats)[number]>("Todos");
  const [open, setOpen] = useState<string | null>("software");
  const list = services.filter((s) => cat === "Todos" || s.category === cat);

  return (
    <>
      <PageHero eyebrow="Serviços" title="Tudo o que precisa." outline="Num só parceiro." desc="Da criação de software à organização financeira — serviços modulares que se combinam à medida da sua empresa." />
      <section className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`relative rounded-full px-5 py-2 text-sm transition ${cat === c ? "text-primary-foreground" : "border text-muted-foreground hover:text-foreground"}`}>
              {cat === c && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 divide-y border-y">
          {list.map((s) => {
            const isOpen = open === s.id;
            return (
              <div key={s.id} id={s.id}>
                <button onClick={() => setOpen(isOpen ? null : s.id)} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-6 text-left sm:gap-8">
                  <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-lg transition group-hover:text-cyan sm:text-2xl">{s.title}</span>
                    <span className="mt-1 hidden text-sm text-muted-foreground sm:block">{s.short}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="hidden text-right sm:block">
                      <span className="block text-xs text-muted-foreground">{s.unit ? "desde" : ""}</span>
                      <span className="font-display text-lg">{s.unit ? `US$ ${s.price}` : s.price}</span>
                    </span>
                    <Plus className={`h-5 w-5 shrink-0 transition ${isOpen ? "rotate-45 text-cyan" : ""}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                      <div className="grid gap-6 pb-8 sm:grid-cols-[1fr_auto] sm:pl-14">
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {s.items.map((it) => (
                            <li key={it} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{it}</li>
                          ))}
                        </ul>
                        <div className="rounded-2xl border bg-card p-5 sm:w-60">
                          <p className="text-xs text-muted-foreground">Investimento {s.unit && "desde"}</p>
                          <p className="mt-1 font-display text-2xl text-gradient">{s.unit ? `US$ ${s.price}` : s.price}</p>
                          <p className="text-xs text-muted-foreground">{s.unit}</p>
                          <div className="mt-4"><CtaButton>Pedir proposta</CtaButton></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl gap-5 px-5 md:grid-cols-2">
        {[
          { img: images.training, t: "Formação profissional", d: "Programação, redes, IA, segurança e ferramentas digitais — adaptadas ao nível da sua equipa." },
          { img: images.infra, t: "Infra-estrutura & suporte", d: "Redes, equipamentos, manutenção preventiva e helpdesk com SLA." },
        ].map((c, i) => (
          <Reveal key={c.t} delay={i * 0.1} className="group relative overflow-hidden rounded-3xl border">
            <img src={c.img} alt={c.t} loading="lazy" width={1440} height={1024} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            <div className="absolute bottom-0 p-7">
              <h3 className="text-2xl font-semibold">{c.t}</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">{c.d}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <p className="mx-auto mt-10 max-w-6xl px-5 text-xs text-muted-foreground">Actos contabilísticos e fiscais reservados são realizados por profissionais legalmente habilitados. Testes de segurança apenas mediante autorização e âmbito acordado.</p>
    </>
  );
}
