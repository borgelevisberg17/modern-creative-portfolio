import { company, type Project, type Service } from "@/lib/site-data";

export const SITE_URL = "https://cachiluvia.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

export function parseAoaPrice(raw: string): number | undefined {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return undefined;
  const num = Number(digits);
  return Number.isFinite(num) && num > 0 ? num : undefined;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    alternateName: ["Cachiluvia", "Cachiluvia Soluções, Gestão e Serviços, Lda.", "Cachiluvia Solucoes"],
    legalName: "Cachiluvia Soluções, Gestão e Serviços, Lda.",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/cachiluvia-logo.png`,
    image: DEFAULT_OG_IMAGE,
    description: company.description,
    email: company.email,
    telephone: "+244936370703",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: "Camacupa",
      addressRegion: "Bié",
      addressCountry: "AO",
    },
    areaServed: {
      "@type": "Country",
      name: "Angola",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:30",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+244936370703",
        email: company.email,
        availableLanguage: ["pt"],
        areaServed: "AO",
      },
    ],
    sameAs: [
      company.instagramHref,
      company.facebookHref,
      company.whatsappHref,
      company.calendlyHref,
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: company.name,
    alternateName: ["Cachiluvia", "Cachiluvia Solucoes"],
    inLanguage: "pt-AO",
    description: "Software, inteligência artificial, cloud, consultoria e gestão empresarial em Angola.",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildServiceSchema(service: Service) {
  const numericPrice = parseAoaPrice(service.price);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.short,
    serviceType: service.category,
    url: `${SITE_URL}/servicos/${service.id}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "Angola",
    },
    ...(numericPrice
      ? {
          offers: {
            "@type": "Offer",
            price: numericPrice,
            priceCurrency: "AOA",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/servicos/${service.id}`,
          },
        }
      : {}),
  };
}

export function buildProjectSchema(project: Project) {
  const isProduct = project.client === "Produto Cachiluvia";
  return {
    "@context": "https://schema.org",
    "@type": isProduct ? "SoftwareApplication" : "CreativeWork",
    name: project.name,
    description: project.desc,
    url: `${SITE_URL}/portfolio/${project.slug}`,
    image: project.img ? `${SITE_URL}${project.img}` : DEFAULT_OG_IMAGE,
    ...(isProduct ? { applicationCategory: "BusinessApplication", operatingSystem: "Web" } : {}),
    dateCreated: project.year,
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
    ...(project.liveUrl ? { sameAs: [project.liveUrl] } : {}),
  };
}

export function buildFaqSchema(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
