import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Soluções digitais — Cachilúvia Soluções" },
    { name: "description", content: "Soluções digitais da Cachilúvia Soluções em Angola." },
    { property: "og:title", content: "Soluções digitais — Cachilúvia Soluções" },
    { property: "og:description", content: "Conheça os serviços e contacte a Cachilúvia Soluções." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  beforeLoad: () => { throw redirect({ to: "/", hash: "solucoes" }); },
});
