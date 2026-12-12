export type Promotion = {
  id: string;
  badge: string;
  title: string;
  price: string;
  priceNote?: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
  featuredLabel?: string;
};

export const promotions: Promotion[] = [
  {
    id: "promo-399",
    badge: "Catálogo DentalGi",
    title: "Promoción Especial",
    price: "$399",
    priceNote: "MXN",
    description:
      "Promoción especial de catálogo DentalGi. Pregunta por vigencia, alcance y disponibilidad en tu sucursal más cercana al agendar.",
    ctaLabel: "Apartar por WhatsApp",
    whatsappMessage:
      "Hola DentalGi, me interesa la Promoción Especial de $399 MXN. ¿Podrían darme más detalles y disponibilidad?",
  },
  {
    id: "promo-599",
    badge: "Higiene Profunda",
    title: "Limpieza Dental con Ultrasonido",
    price: "$599",
    priceNote: "MXN",
    description:
      "Elimina sarro y placa bacteriana de manera profunda, segura y sin dolor para mantener tus encías y dientes sanos.",
    ctaLabel: "Apartar por WhatsApp",
    whatsappMessage:
      "Hola DentalGi, quiero agendar la promoción de Limpieza Dental con Ultrasonido de $599 MXN.",
  },
  {
    id: "promo-1499",
    badge: "Paquete Estrella",
    title: "Blanqueamiento + Limpieza Dental",
    price: "$1,499",
    priceNote: "MXN",
    description:
      "Nuestro paquete estrella para devolver el brillo, estética y limpieza total a tu sonrisa en un solo plan.",
    ctaLabel: "Apartar paquete",
    whatsappMessage:
      "Hola DentalGi, me interesa el paquete de Blanqueamiento + Limpieza Dental de $1,499 MXN.",
    featured: true,
    featuredLabel: "★ Más popular",
  },
  {
    id: "promo-brackets",
    badge: "Ortodoncia",
    title: "Tratamientos de Brackets",
    price: "Plan a tu medida",
    description:
      "Inicia tu tratamiento de ortodoncia en DentalGi. Pregunta por nuestra valoración inicial y cómodas mensualidades.",
    ctaLabel: "Cotizar ortodoncia",
    whatsappMessage:
      "Hola DentalGi, quiero información sobre los tratamientos de Brackets y Ortodoncia.",
  },
];
