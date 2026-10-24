import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { MapPin, Globe, Clock } from "lucide-react";
import { services } from "@/lib/site-data";
import { PageHero, Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Cachilúvia Soluções" },
      { name: "description", content: "Peça uma proposta personalizada. Resposta em até 48 horas." },
      { property: "og:title", content: "Contacto — Cachilúvia Soluções" },
      { property: "og:description", content: "Fale connosco sobre o seu próximo projecto." },
    ],
  }),
  component: Contacto,
});

const field = "w-full rounded-2xl border bg-input/40 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-cyan";

function Contacto() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success("Pedido recebido! Entraremos em contacto em até 48h.");
    e.currentTarget.reset();
  };
  return (
    <>
      <PageHero eyebrow="Contacto" title="Vamos conversar." outline="Sem compromisso." desc="Conte-nos o desafio. Respondemos com uma proposta clara, faseada e adaptada ao seu orçamento." />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_1.5fr]">
        <Reveal className="space-y-4">
          {[[MapPin, "Localização", "Luanda, Angola"], [Clock, "Resposta", "Até 48 horas úteis"], [Globe, "Portfólio profissional", "borgelevisberg.vercel.app"]].map(([I, t, d]) => {
            const Icon = I as typeof MapPin;
            return (
              <div key={t as string} className="flex gap-4 rounded-3xl border bg-card p-6">
                <Icon className="h-6 w-6 shrink-0 text-cyan" strokeWidth={1.5} />
                <div><p className="text-xs text-muted-foreground">{t as string}</p><p className="mt-1 font-medium">{d as string}</p></div>
              </div>
            );
          })}
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="grid gap-4 rounded-3xl border bg-card p-6 sm:grid-cols-2 sm:p-8">
            <input required maxLength={100} name="name" placeholder="Nome" className={field} />
            <input required maxLength={100} name="company" placeholder="Empresa" className={field} />
            <input required type="email" maxLength={255} name="email" placeholder="E-mail" className={field} />
            <input maxLength={30} name="phone" placeholder="Telefone" className={field} />
            <select name="service" className={`${field} sm:col-span-2`} defaultValue="">
              <option value="" disabled>Serviço de interesse</option>
              {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
            </select>
            <textarea required maxLength={2000} name="message" rows={5} placeholder="Descreva o seu projecto" className={`${field} sm:col-span-2`} />
            <button className="rounded-full bg-brand px-6 py-3 text-sm font-semibold shadow-glow transition hover:scale-[1.02] sm:col-span-2">
              {sent ? "Enviar outro pedido" : "Enviar pedido de proposta"}
            </button>
          </form>
        </Reveal>
      </section>
    </>
  );
}
