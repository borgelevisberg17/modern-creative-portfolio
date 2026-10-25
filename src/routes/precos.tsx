import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/precos")({
  head: () => ({ meta: [
    { title: "Proposta personalizada — Cachilúvia Soluções" },
    { name: "description", content: "Proposta personalizada da Cachilúvia Soluções em Angola." },
    { property: "og:title", content: "Proposta personalizada — Cachilúvia Soluções" },
    { property: "og:description", content: "Conheça os serviços e contacte a Cachilúvia Soluções." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  beforeLoad: () => { throw redirect({ to: "/", hash: "contacto" }); },
});
