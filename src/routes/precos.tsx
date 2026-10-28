import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/precos")({
  head: () => ({ meta: [
    { title: "Preços — Cachilúvia Soluções" },
    { name: "description", content: "Preços de referência dos serviços da Cachilúvia Soluções." },
    { property: "og:title", content: "Preços — Cachilúvia Soluções" },
    { property: "og:description", content: "Preços de referência dos serviços da Cachilúvia Soluções." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  beforeLoad: () => { throw redirect({ to: "/servicos" }); },
});
