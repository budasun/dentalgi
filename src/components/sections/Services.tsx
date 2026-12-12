import type { ComponentType } from "react";
import {
  ClipboardList,
  FlaskConical,
  ShieldCheck,
  Smile,
  Sparkles,
  Sun,
} from "lucide-react";

import { services, type ServiceIconName } from "@/data/services";

const icons: Record<ServiceIconName, ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  smile: Smile,
  sun: Sun,
  shield: ShieldCheck,
  clipboard: ClipboardList,
  flask: FlaskConical,
};

export function Services() {
  return (
    <section id="servicios" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
            Atención Integral
          </span>
          <h2 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
            Servicios y Especialidades Dentales
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Cuidamos tu salud bucal con equipo moderno, materiales de calidad y
            un enfoque preventivo y correctivo para toda la familia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-alt transition-shadow hover:shadow-md"
              >
                <div className="h-44 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
