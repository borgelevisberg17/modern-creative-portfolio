import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contactos · Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Uma conversa directa com a Cachiluvia Soluções sobre o seu próximo projecto.",
      },
      { property: "og:title", content: "Contactos · Cachiluvia Soluções" },
      {
        property: "og:description",
        content: "Conte-nos o que quer construir ou organizar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/contacto" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [topic, setTopic] = useState("Software & SaaS");

  return (
    <div className="svc-lusion-page contacto-pure-page">
      {/* Global Full-Bleed Blue-to-White Brand Contact Section (Footer renders right below via __root.tsx) */}
      <ContactSection topic={topic} onTopicChange={setTopic} asHeroHeading />
    </div>
  );
}
