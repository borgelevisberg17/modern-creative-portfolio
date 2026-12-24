import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { company } from "@/lib/site-data";
import { DevMugWebGL } from "@/components/webgl/DevMugWebGL";

const SERVICE_CHIPS = [
  "Software & SaaS",
  "Apps & MAUI",
  "Websites & Marca",
  "IA & Automação",
  "Consultoria",
  "Outro",
] as const;

interface ContactSectionProps {
  topic: string;
  onTopicChange: (next: string) => void;
  asHeroHeading?: boolean;
}

export function ContactSection({ topic, onTopicChange, asHeroHeading = false }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sentPulse, setSentPulse] = useState(false);

  const selectedTopic = SERVICE_CHIPS.includes(topic as (typeof SERVICE_CHIPS)[number])
    ? topic
    : SERVICE_CHIPS[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSentPulse(true);
    window.setTimeout(() => setSentPulse(false), 2600);

    const text = [
      "Olá, equipa Cachiluvia Soluções.",
      "",
      "Nome: " + name.trim(),
      email.trim() ? "Email: " + email.trim() : "",
      phone.trim() ? "Telefone: " + phone.trim() : "",
      "Serviço: " + selectedTopic,
      "",
      "Mensagem:",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      company.whatsappHref + "?text=" + encodeURIComponent(text),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      className="cch-contact-split-band is-brand-fullbleed"
      id="contacto"
      data-scroll-band="true"
      data-theme="dark"
      aria-labelledby="contact-split-title"
    >
      <div className="cch-contact-split-shell is-fullbleed" data-thread-reveal="true">
        {/* LEFT COLUMN: Brand Identity + 3D WebGL Dev Mug directly on full-bleed brand cobalt */}
        <div
          className="cch-contact-left-panel is-frameless"
          data-thread-anchor="contact-brand-panel"
        >
          <div className="cch-contact-left-top">
            <div className="cch-contact-brand-col">
              <DevMugWebGL />

              <div className="cch-contact-coord">
                <strong>Cachiluvia Soluções</strong>
                <p>
                  Equipa de engenharia pronta para orientar os primeiros passos do teu projecto.
                </p>
              </div>
            </div>

            <div className="cch-contact-quick-pills">
              <a href={`mailto:${company.email}`} className="cch-contact-dark-pill">
                {company.email}
              </a>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="cch-contact-dark-pill"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="cch-contact-left-bottom">
            {asHeroHeading ? (
              <h1 id="contact-split-title" className="cch-contact-hero-headline">
                <span className="is-strong">Todo projecto</span>
                <span className="is-muted">começa com um plano.</span>
              </h1>
            ) : (
              <h2 id="contact-split-title" className="cch-contact-hero-headline">
                <span className="is-strong">Todo projecto</span>
                <span className="is-muted">começa com um plano.</span>
              </h2>
            )}

            <div className="cch-contact-social-row" aria-label="Redes sociais Cachiluvia">
              <a
                href="https://www.facebook.com/cachiluvia"
                target="_blank"
                rel="noreferrer"
                className="cch-contact-social-btn"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/cachiluvia"
                target="_blank"
                rel="noreferrer"
                className="cch-contact-social-btn"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.linkedin.com/company/cachiluvia"
                target="_blank"
                rel="noreferrer"
                className="cch-contact-social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="cch-contact-social-btn"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Flowchart-Wired Form Directly on Full-Bleed Brand Cobalt */}
        <form className="cch-contact-open-form is-flowchart-form" onSubmit={handleSubmit}>
          <h3 className="cch-contact-form-heading">
            <span className="is-dim">Em que serviços</span>
            <span className="is-bright">podemos apoiar-te?</span>
          </h3>

          <div className="cch-contact-chip-group" data-thread-anchor="contact-form-chips">
            <span className="cch-contact-chip-label">Tenho interesse em</span>
            <div className="cch-contact-chips" role="radiogroup" aria-label="Serviço pretendido">
              {SERVICE_CHIPS.map((item) => {
                const active = selectedTopic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`cch-contact-chip ${active ? "is-active" : ""}`}
                    onClick={() => onTopicChange(item)}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cch-contact-lines is-flowchart-nodes">
            <div className="cch-contact-line-field is-flow-node" data-thread-form-line="true">
              <span className="cch-flow-node-idx" aria-hidden="true">01</span>
              <label htmlFor="cch-name" className="sr-only">
                O teu nome
              </label>
              <input
                id="cch-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="O teu nome"
              />
            </div>

            <div className="cch-contact-line-field is-flow-node" data-thread-form-line="true">
              <span className="cch-flow-node-idx" aria-hidden="true">02</span>
              <label htmlFor="cch-email" className="sr-only">
                Email
              </label>
              <input
                id="cch-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
            </div>

            <div className="cch-contact-line-field is-flow-node" data-thread-form-line="true">
              <span className="cch-flow-node-idx" aria-hidden="true">03</span>
              <label htmlFor="cch-phone" className="sr-only">
                Telefone ou WhatsApp
              </label>
              <input
                id="cch-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Telefone / WhatsApp"
              />
            </div>

            <div className="cch-contact-line-field is-textarea is-flow-node" data-thread-form-line="true">
              <span className="cch-flow-node-idx" aria-hidden="true">04</span>
              <label htmlFor="cch-msg" className="sr-only">
                Mensagem
              </label>
              <textarea
                id="cch-msg"
                required
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mensagem"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            data-thread-anchor="contact-form-submit"
            className={`cch-contact-submit-btn is-brand-cta ${sentPulse ? "is-sent" : ""}`}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            {sentPulse ? (
              <>
                <Check size={16} />
                <span>A abrir no WhatsApp</span>
              </>
            ) : (
              <span>Enviar mensagem</span>
            )}
          </motion.button>
        </form>
      </div>
    </section>
  );
}
