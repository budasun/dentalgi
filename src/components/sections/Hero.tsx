import { CalendarDays, MapPin, Phone, Star } from "lucide-react";

import { phoneDisplay, whatsappLink, whatsappNumber } from "@/lib/config";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.489 1.337 5.008L2 22l5.107-1.339a9.978 9.978 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.833 14.236c-.246.693-1.434 1.326-1.99 1.409-.51.076-1.174.108-1.894-.121-.438-.139-1.002-.326-1.721-.637-3.027-1.307-5.004-4.357-5.155-4.558-.151-.201-1.23-1.637-1.23-3.123 0-1.486.779-2.216 1.055-2.518.277-.302.604-.377.805-.377.201 0 .402.002.578.011.186.009.435-.071.681.519.251.604.855 2.088.93 2.239.075.151.126.327.025.528-.101.201-.151.327-.302.503-.151.176-.317.393-.453.528-.151.151-.308.314-.132.616.176.302.782 1.29 1.679 2.09 1.153 1.028 2.125 1.347 2.427 1.498.302.151.478.126.654-.075.176-.201.755-.88.956-1.182.201-.302.402-.251.679-.151.277.101 1.761.83 2.063.981.302.151.503.226.578.352.075.126.075.73-.171 1.423z" />
    </svg>
  );
}

export function Hero() {
  const ctaHref = whatsappLink(
    "Hola DentalGi, quiero agendar una cita de valoración.",
  );

  return (
    <section id="inicio" className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(201,162,39,0.10),_transparent_35%),linear-gradient(to_bottom,_#F4F7FA,_#FFFFFF)]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-surface-alt px-4 py-2 text-xs font-bold text-primary sm:text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            Consultorio de Especialidades Dentales · Coacalco y Tultitlán
          </div>

          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
            ¡Es el momento de{" "}
            <span className="text-accent-hover">sonreír más!</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-foreground sm:text-lg">
            En <strong>DentalGi</strong> te ayudamos a lograr la sonrisa de tus
            sueños. Diagnóstico, prevención y especialidades dentales con
            atención cercana y excelente relación calidad-precio.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-alt px-3.5 py-2.5">
              <Star className="h-5 w-5 shrink-0 fill-accent text-accent" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-foreground">4.6 ★ en Google Maps</p>
                <p className="text-muted-foreground">62 reseñas verificadas</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-alt px-3.5 py-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-foreground">3 Sucursales</p>
                <p className="text-muted-foreground">en Edo. Méx.</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-alt px-3.5 py-2.5">
              <CalendarDays className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-foreground">Atención en domingo</p>
                <p className="text-muted-foreground">Sucursal Coacalco</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-whatsapp-hover hover:shadow-xl"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar por WhatsApp
            </a>
            <a
              href="#promociones"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-white px-7 py-4 text-base font-bold text-primary transition-all hover:bg-surface-alt"
            >
              Ver promociones vigentes
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border-4 border-surface-alt shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85"
              alt="Paciente sonriendo en consulta odontológica profesional en DentalGi"
              className="h-[380px] w-full object-cover sm:h-[460px]"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-4 shadow-xl sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0 sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent-hover">
                  Línea directa de citas
                </p>
                <a
                  href={`tel:+${whatsappNumber}`}
                  className="text-lg font-extrabold text-foreground hover:text-primary"
                >
                  +52 {phoneDisplay}
                </a>
              </div>
            </div>
            <div className="border-t border-border pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 sm:text-right">
              <p className="text-xs font-bold text-primary">Horario habitual</p>
              <p className="text-sm font-medium text-foreground">
                Lun – Vie: 10:00 – 19:00
              </p>
              <p className="text-xs text-muted-foreground">Sáb y Dom (Coacalco)</p>
            </div>
          </div>
        </div>
      </div>
      <div className="h-8 sm:h-10" aria-hidden="true" />
    </section>
  );
}
