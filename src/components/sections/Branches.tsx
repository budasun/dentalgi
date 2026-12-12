"use client";

import { Clock, CreditCard, MapPin, Navigation } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { branches } from "@/data/branches";
import { whatsappLink } from "@/lib/config";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.489 1.337 5.008L2 22l5.107-1.339a9.978 9.978 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.833 14.236c-.246.693-1.434 1.326-1.99 1.409-.51.076-1.174.108-1.894-.121-.438-.139-1.002-.326-1.721-.637-3.027-1.307-5.004-4.357-5.155-4.558-.151-.201-1.23-1.637-1.23-3.123 0-1.486.779-2.216 1.055-2.518.277-.302.604-.377.805-.377.201 0 .402.002.578.011.186.009.435-.071.681.519.251.604.855 2.088.93 2.239.075.151.126.327.025.528-.101.201-.151.327-.302.503-.151.176-.317.393-.453.528-.151.151-.308.314-.132.616.176.302.782 1.29 1.679 2.09 1.153 1.028 2.125 1.347 2.427 1.498.302.151.478.126.654-.075.176-.201.755-.88.956-1.182.201-.302.402-.251.679-.151.277.101 1.761.83 2.063.981.302.151.503.226.578.352.075.126.075.73-.171 1.423z" />
    </svg>
  );
}

export function Branches() {
  return (
    <section
      id="sucursales"
      className="border-t border-border bg-surface-alt py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
            Ubicaciones Verificadas
          </span>
          <h2 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
            Nuestras Sucursales y Mapas
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Elige la clínica más cercana a ti en Coacalco o Tultitlán.
            Selecciona una pestaña para explorar su mapa interactivo y horarios
            detallados.
          </p>
        </div>

        <Tabs defaultValue={branches[0].id} className="w-full">
          <div className="mb-8 flex justify-center">
            <TabsList className="flex h-auto flex-wrap justify-center gap-2 bg-transparent p-0">
              {branches.map((branch) => (
                <TabsTrigger
                  key={branch.id}
                  value={branch.id}
                  className="rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-primary data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  {branch.shortName}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {branches.map((branch) => (
            <TabsContent key={branch.id} value={branch.id} className="mt-0">
              <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-extrabold text-primary">
                          {branch.badge}
                        </span>
                        <span className="text-sm font-bold text-foreground">
                          {branch.rating} ★ ({branch.reviewCount} reseñas)
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl font-extrabold text-primary">
                        {branch.name}
                      </h3>

                      <div className="mt-5 space-y-4 text-sm text-foreground">
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                          <div>
                            <p className="font-bold text-foreground">Dirección exacta</p>
                            <p className="text-muted-foreground">{branch.address}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                          <div>
                            <p className="font-bold text-foreground">Horarios de atención</p>
                            <div className="space-y-1 text-muted-foreground">
                              {branch.hours.map((line) => (
                                <p key={line}>{line}</p>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                          <div>
                            <p className="font-bold text-foreground">Métodos de pago</p>
                            <p className="text-muted-foreground">{branch.payments}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={branch.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary/90"
                      >
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                        Cómo llegar en Google Maps
                      </a>
                      <a
                        href={whatsappLink(branch.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-whatsapp-hover"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="min-h-[340px] bg-surface-alt lg:col-span-7 lg:min-h-[460px]">
                    <iframe
                      title={`Mapa de ubicación de ${branch.name}`}
                      src={branch.mapEmbedUrl}
                      className="h-full min-h-[340px] w-full border-0 lg:min-h-[460px]"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <h4 className="font-heading font-extrabold text-primary">
                  {branch.shortName}
                </h4>
                <span className="rounded-full border border-border bg-surface-alt px-2.5 py-1 text-xs font-bold text-foreground">
                  {branch.rating} ★ ({branch.reviewCount})
                </span>
              </div>
              <p className="mb-3 text-xs text-muted-foreground">{branch.address}</p>
              <div className="space-y-1 text-xs text-muted-foreground">
                {branch.hoursSummary.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Pagos:</span>{" "}
                {branch.payments}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
