export const projectTypes = [
  { id: "landing", label: "Landing page", base: 650 },
  { id: "web", label: "Website institucional", base: 1800 },
  { id: "mvp", label: "MVP com IA (Vibe Coding)", base: 2500 },
  { id: "system", label: "Sistema de gestão", base: 8500 },
  { id: "mobile", label: "App mobile", base: 12000 },
  { id: "saas", label: "Plataforma SaaS", base: 18000 },
] as const;

export const addons = [
  { id: "ia", label: "Assistente / automação com IA", price: 2500 },
  { id: "pay", label: "Pagamentos online", price: 1200 },
  { id: "design", label: "Design system & identidade", price: 1800 },
  { id: "sec", label: "Auditoria de segurança", price: 1500 },
  { id: "train", label: "Formação da equipa", price: 900 },
] as const;

export const sizes = [
  { id: "micro", label: "Micro / Startup", mult: 1 },
  { id: "pme", label: "PME", mult: 1.25 },
  { id: "corp", label: "Grande empresa / Instituição", mult: 1.6 },
] as const;

/** Estimated project cost in USD, rounded to the nearest 50. */
export function estimate(typeId: string, sizeId: string, addonIds: string[], supportMonths = 0) {
  const t = projectTypes.find((p) => p.id === typeId);
  const s = sizes.find((x) => x.id === sizeId);
  if (!t || !s) return 0;
  const extras = addons.filter((a) => addonIds.includes(a.id)).reduce((n, a) => n + a.price, 0);
  const total = (t.base + extras) * s.mult + supportMonths * 290;
  return Math.round(total / 50) * 50;
}
