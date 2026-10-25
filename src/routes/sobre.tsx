import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: [
    { title: "A empresa — Cachilúvia Soluções" },
    { name: "description", content: "A empresa da Cachilúvia Soluções em Angola." },
    { property: "og:title", content: "A empresa — Cachilúvia Soluções" },
    { property: "og:description", content: "Conheça os serviços e contacte a Cachilúvia Soluções." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  beforeLoad: () => { throw redirect({ to: "/", hash: "sobre" }); },
});
