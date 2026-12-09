export const servicePages = [
  {
    slug: "desarrollo-software",
    label: "Desarrollo",
    href: "/servicios/desarrollo-software",
    name: "Desarrollo de software a medida",
  },
  {
    slug: "integraciones-digitales",
    label: "Integraciones",
    href: "/servicios/integraciones-digitales",
    name: "Integraciones y automatización",
  },
  {
    slug: "servicios-cloud",
    label: "Cloud",
    href: "/servicios/servicios-cloud",
    name: "Servicios cloud",
  },
  {
    slug: "diseno-experiencias",
    label: "Diseño",
    href: "/servicios/diseno-experiencias",
    name: "Diseño de experiencias",
  },
  {
    slug: "consultoria-tecnologica",
    label: "Consultoría tecnológica",
    href: "/servicios/consultoria-tecnologica",
    name: "Consultoría tecnológica e implementación acompañada",
  },
] as const;

export type ServiceSlug = (typeof servicePages)[number]["slug"];

export function serviceBySlug(slug: string | undefined) {
  if (!slug) return undefined;
  return servicePages.find((service) => service.slug === slug);
}
