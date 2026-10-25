import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/contacto")({
  head: () => ({ meta: [
    { title: "Contacto — Cachilúvia Soluções" },
    { name: "description", content: "Contacto da Cachilúvia Soluções em Angola." },
    { property: "og:title", content: "Contacto — Cachilúvia Soluções" },
    { property: "og:description", content: "Conheça os serviços e contacte a Cachilúvia Soluções." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  beforeLoad: () => { throw redirect({ to: "/", hash: "contacto" }); },
});
