import { Facebook, Instagram, Mail, Phone } from "lucide-react";

import { Logo } from "@/components/sections/Logo";
import { brandName, contactEmail, phoneDisplay, social, whatsappLink, whatsappNumber } from "@/lib/config";

const quickLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#promociones", label: "Promociones Vigentes" },
  { href: "#servicios", label: "Servicios y Especialidades" },
  { href: "#sucursales", label: "Sucursales y Mapas" },
  { href: "#agenda", label: "Agendar Cita" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <section id="contacto" className="border-t border-border bg-surface-alt py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Canales Oficiales
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-primary">
              Contacto y Redes Sociales
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Síguenos para conocer promociones del mes, consejos de cuidado
              bucal y casos reales.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-foreground">Teléfono / WhatsApp</h3>
              <p className="mt-1 text-sm font-bold text-primary">+52 {phoneDisplay}</p>
              <div className="mt-3 flex justify-center gap-3 text-xs font-bold">
                <a href={`tel:+${whatsappNumber}`} className="text-primary underline hover:text-accent-hover">
                  Llamar
                </a>
                <span className="text-gray-400">|</span>
                <a
                  href={whatsappLink("Hola DentalGi, me gustaría agendar una cita.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-whatsapp-hover underline"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-foreground">Correo Electrónico</h3>
              <p className="mt-1 break-all text-sm font-medium text-muted-foreground">
                {contactEmail}
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-3 inline-block text-xs font-bold text-primary underline hover:text-accent-hover"
              >
                Enviar correo
              </a>
            </div>

            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-border bg-white p-6 text-center shadow-sm transition-colors hover:border-primary"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Facebook className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-foreground">Facebook Oficial</h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">/DentalGi</p>
              <p className="mt-2 text-xs font-semibold text-accent-hover">Más de 2,000 seguidores</p>
            </a>

            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-border bg-white p-6 text-center shadow-sm transition-colors hover:border-primary"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                <Instagram className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-foreground">Instagram Oficial</h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">@dentalgii</p>
              <p className="mt-2 text-xs font-semibold text-accent-hover">Más de 925 seguidores</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-white pb-8 pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-border pb-8 md:grid-cols-3">
            <div>
              <Logo className="mb-3 h-11 w-auto" variant="footer" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Consultorio de Especialidades Dentales en Coacalco y Tultitlán,
                Estado de México. Cuidamos tu sonrisa con calidad, calidez y
                precios accesibles.
              </p>
            </div>

            <div>
              <h4 className="mb-3 font-heading font-bold text-primary">Sucursales</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Plaza Coacalco (Av. José López Portillo 220)</li>
                <li>• Maxiplaza Tultitlán (Col. Vía Mexiquense)</li>
                <li>• Los Agaves (Av. Tonalá, Fuentes del Valle)</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-heading font-bold text-primary">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm font-medium text-muted-foreground">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-accent-hover">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>
              © {year} {brandName}. Todos los derechos reservados.
            </p>
            <p>
              Línea de citas:{" "}
              <a href={`tel:+${whatsappNumber}`} className="font-bold text-primary">
                +52 {phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
