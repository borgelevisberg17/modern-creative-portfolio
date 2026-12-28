import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Preços · Cachiluvia Soluções" },
      {
        name: "description",
        content: "Preços de referência e planos dos serviços da Cachiluvia Soluções.",
      },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Preços · Cachiluvia Soluções" },
      {
        property: "og:description",
        content: "Preços de referência e planos dos serviços da Cachiluvia Soluções.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/servicos", hash: "planos" });
  },
});
