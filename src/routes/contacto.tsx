import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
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

const contacts = [
  { Icon: MessageCircle, label: "WhatsApp", value: `+244 ${company.phone}`, href: company.whatsappHref, highlight: true },
  { Icon: Phone, label: "Telefone", value: `+244 ${company.phone}`, href: company.phoneHref, highlight: false },
  { Icon: Mail, label: "E-mail", value: company.email, href: `mailto:${company.email}`, highlight: false },
  { Icon: MapPin, label: "Localização", value: company.location, href: undefined, highlight: false },
];

function Contacto() {
  return <>
    <PageHeader eyebrow="Contacto" title="Vamos conversar?" desc="Conte-nos o que a sua empresa precisa. Encontramos consigo a solução mais adequada." />

    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {contacts.map(({ Icon, label, value, href, highlight }) => {
          const inner = (
            <>
              <div className={`contact-icon-wrap ${highlight ? "contact-icon-wrap-highlight" : ""}`} aria-hidden="true">
                <Icon />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
              <p className="mt-1 font-bold text-foreground break-all">{value}</p>
            </>
          );
          return href ? (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={`contact-card ${highlight ? "contact-card-highlight" : ""}`}
            >
              {inner}
            </a>
          ) : (
            <div key={label} className="contact-card">{inner}</div>
          );
        })}
      </div>
    </section>

    {/* CTA WhatsApp com peso visual */}
    <section className="px-5 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="contact-cta-section">
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "rgb(255 255 255 / 70%)" }}>
            Resposta rápida garantida
          </p>
          <h2 className="contact-cta-title mt-3">
            Prefere falar directamente?
          </h2>
          <p className="mt-4 max-w-md mx-auto text-base" style={{ color: "rgb(255 255 255 / 75%)" }}>
            A nossa equipa responde por WhatsApp em horário laboral. Sem formulários, sem esperas.
          </p>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-button-large"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
              <path d="M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.896a9.825 9.825 0 0 1 2.893 6.995c-.002 5.45-4.437 9.887-9.889 9.887m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89a11.83 11.83 0 0 0 1.58 5.945L.05 24l6.304-1.654a11.882 11.882 0 0 0 5.69 1.449h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.417Z" />
            </svg>
            Enviar mensagem por WhatsApp
          </a>
        </div>
      </div>
    </section>
  </>;
}
