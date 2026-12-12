export type Branch = {
  id: "coacalco" | "maxiplaza" | "agaves";
  shortName: string;
  name: string;
  badge: string;
  rating: string;
  reviewCount: number;
  address: string;
  hours: string[];
  hoursSummary: string[];
  payments: string;
  mapsLink: string;
  whatsappMessage: string;
  mapEmbedUrl: string;
};

export const branches: Branch[] = [
  {
    id: "coacalco",
    shortName: "DentalGi Coacalco",
    name: "DentalGi Coacalco (Plaza Coacalco)",
    badge: "Abierto hasta domingo",
    rating: "4.6",
    reviewCount: 21,
    address:
      "Av. José López Portillo 220, Parque Residencial Coacalco, 55714 San Francisco Coacalco, Méx.",
    hours: [
      "Lunes a viernes: 10:00 – 19:00",
      "Sábado y domingo: 10:00 – 16:00",
    ],
    hoursSummary: [
      "Lun–Vie: 10:00 – 19:00",
      "Sáb y Dom: 10:00 – 16:00 (Única en domingo)",
    ],
    payments: "Tarjetas de crédito, débito y pagos sin contacto (NFC).",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=DentalGi+Coacalco+Av+Jose+Lopez+Portillo+220",
    whatsappMessage:
      "Hola DentalGi, quiero agendar cita en la sucursal Coacalco.",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=DentalGi%20Coacalco%20Av%20Jose%20Lopez%20Portillo%20220%20Coacalco&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: "maxiplaza",
    shortName: "DentalGi Maxiplaza Tultitlán",
    name: "DentalGi Maxiplaza Tultitlán",
    badge: "La más reseñada",
    rating: "4.6",
    reviewCount: 33,
    address:
      "Col. Vía Mexiquense, San Antonio 4 / s/n, Fuentes del Valle, 54910 Tultitlán, Méx.",
    hours: [
      "Lunes a viernes: 10:00 – 19:00",
      "Sábado: 10:00 – 15:00 | Domingo: Cerrado",
    ],
    hoursSummary: [
      "Lun–Vie: 10:00 – 19:00",
      "Sáb: 10:00 – 15:00 | Dom: Cerrado",
    ],
    payments: "Tarjetas de crédito y débito.",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Dental+Gi+Maxiplaza+Tultitlan+Via+Mexiquense",
    whatsappMessage:
      "Hola DentalGi, quiero agendar cita en la sucursal Maxiplaza Tultitlán.",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Dental%20Gi%20Maxiplaza%20Tultitlan%20San%20Antonio%20Fuentes%20del%20Valle&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: "agaves",
    shortName: "DentalGi Los Agaves",
    name: "DentalGi Los Agaves",
    badge: "Horario extendido hasta 20:00",
    rating: "4.5",
    reviewCount: 8,
    address:
      "Av. Tonalá Manzana 005, Boulevard de los Agaves, 54910 Fuentes del Valle, Tultitlán, Méx.",
    hours: [
      "Lunes: 9:00 – 19:00 | Mar, Jue y Vie: 10:00 – 20:00",
      "Miércoles: 15:00 – 20:00 | Sábado: 10:00 – 18:00 | Domingo: Cerrado",
    ],
    hoursSummary: [
      "Lun: 9:00–19:00 | Mar/Jue/Vie: 10:00–20:00",
      "Mié: 15:00–20:00 | Sáb: 10:00–18:00",
    ],
    payments: "Tarjetas de débito.",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Dental+Gi+Agaves+Av+Tonala+Fuentes+del+Valle+Tultitlan",
    whatsappMessage:
      "Hola DentalGi, quiero agendar cita en la sucursal Los Agaves.",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Dental%20Gi%20Agaves%20Av%20Tonala%20Fuentes%20del%20Valle%20Tultitlan&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
];
