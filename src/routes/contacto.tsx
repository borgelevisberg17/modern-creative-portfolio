import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/Sections";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contacto")({
  head: () => ({ meta: [
    { title: "Contacto — Cachilúvia Soluções" },
    { name: "description", content: "Fale com a Cachilúvia Soluções por WhatsApp, telefone ou e-mail. Luanda, Angola." },
    { property: "og:title", content: "Contacto — Cachilúvia Soluções" },
    { property: "og:description", content: "Conte-nos o que a sua empresa precisa. Respondemos por WhatsApp, telefone ou e-mail." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Contacto,
});

function Contacto() {
  return <>
    <PageHeader eyebrow="Contacto" title="Vamos conversar?" desc="Conte-nos o que a sua empresa precisa. Encontramos consigo a solução mais adequada." />
    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
      {[{ Icon: MessageCircle, l: "WhatsApp", v: `+244 ${company.phone}`, href: company.whatsappHref },
        { Icon: Phone, l: "Telefone", v: `+244 ${company.phone}`, href: company.phoneHref },
        { Icon: Mail, l: "E-mail", v: company.email, href: `mailto:${company.email}` },
        { Icon: MapPin, l: "Localização", v: company.location }].map(({ Icon, l, v, href }) => {
        const body = <><Icon className="h-6 w-6 text-primary" /><p className="mt-4 text-xs text-muted-foreground">{l}</p><p className="mt-1 break-all font-semibold">{v}</p></>;
        return href ? <a key={l} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-xl border p-6 transition-colors hover:border-primary">{body}</a> : <div key={l} className="rounded-xl border p-6">{body}</div>;
      })}
    </section>
    <section className="mx-auto max-w-6xl px-5 pb-20"><Button asChild size="lg"><a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle />Enviar mensagem por WhatsApp</a></Button></section>
  </>;
}
