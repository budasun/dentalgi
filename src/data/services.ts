export type ServiceIconName =
  | "sparkles"
  | "smile"
  | "sun"
  | "shield"
  | "clipboard"
  | "flask";

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconName;
};

export const services: Service[] = [
  {
    id: "limpieza-ultrasonido",
    title: "Limpieza Dental con Ultrasonido",
    description:
      "Remoción profunda de sarro y placa dentobacteriana con tecnología ultrasónica que protege el esmalte y previene enfermedades de las encías.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Limpieza dental con ultrasonido en clínica DentalGi",
    icon: "sparkles",
  },
  {
    id: "ortodoncia-brackets",
    title: "Ortodoncia y Brackets",
    description:
      "Alineación dental y corrección de mordida con seguimiento mensual personalizado para adolescentes y adultos.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Tratamiento de ortodoncia y brackets",
    icon: "smile",
  },
  {
    id: "blanqueamiento-estetica",
    title: "Blanqueamiento y Estética Dental",
    description:
      "Aclara varios tonos tu sonrisa de forma segura bajo supervisión profesional, devolviendo luminosidad y confianza.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Blanqueamiento y estética dental profesional",
    icon: "sun",
  },
  {
    id: "odontologia-preventiva-infantil",
    title: "Odontología Preventiva e Infantil",
    description:
      "Cuidado temprano para los más pequeños y revisiones periódicas para prevenir caries y fomentar hábitos saludables desde la infancia.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Consultorio dental moderno para atención preventiva e infantil",
    icon: "shield",
  },
  {
    id: "diagnostico-odontologia-general",
    title: "Diagnóstico y Odontología General",
    description:
      "Valoración completa, resinas estéticas, atención oportuna de molestias y planes claros explicados paso a paso.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Diagnóstico y odontología general",
    icon: "clipboard",
  },
  {
    id: "especialidades-dentales",
    title: "Especialidades Dentales",
    description:
      "Tratamiento integral de enfermedades bucales con enfoque multidisciplinario. Consulta disponibilidad de tu especialista al agendar.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Especialidades dentales para tratamiento integral",
    icon: "flask",
  },
];
