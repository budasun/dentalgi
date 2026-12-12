export const brandName = "DentalGi" as const;

export const tagline = "Consultorio de Especialidades Dentales" as const;

export const domain = "[PENDIENTE]" as const;

export const whatsappNumber = "525625873932" as const;

export const phoneDisplay = "56 2587 3932" as const;

export const contactEmail = "gibran.23@hotmail.com" as const;

export const social = {
  instagram: "https://www.instagram.com/dentalgii",
  facebook: "https://www.facebook.com/DentalGi",
} as const;

export type SocialLinks = typeof social;

export function whatsappLink(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  brandName,
  tagline,
  domain,
  whatsappNumber,
  phoneDisplay,
  contactEmail,
  social,
} as const;

export type SiteConfig = typeof siteConfig;
