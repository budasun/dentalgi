import { MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { promotions } from "@/data/promotions";
import { whatsappLink } from "@/lib/config";

export function Promotions() {
  return (
    <section
      id="promociones"
      className="border-t border-border bg-surface-alt py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
            Catálogo y Ofertas
          </span>
          <h2 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
            Promociones Vigentes
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Aprovecha nuestros paquetes y precios especiales publicados en
            catálogo. Agenda directo por WhatsApp en un clic.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {promotions.map((promo) => (
            <Card
              key={promo.id}
              className={
                promo.featured
                  ? "relative flex flex-col justify-between border-2 border-accent shadow-lg transition-all hover:shadow-xl"
                  : "flex flex-col justify-between shadow-sm transition-all hover:shadow-lg"
              }
            >
              {promo.featured && promo.featuredLabel ? (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#F3DC7A] shadow">
                  {promo.featuredLabel}
                </div>
              ) : null}

              <CardHeader className={promo.featured ? "pt-8" : undefined}>
                <Badge
                  variant={promo.featured ? "accent" : "secondary"}
                  className="mb-3 w-fit"
                >
                  {promo.badge}
                </Badge>
                <CardTitle className="text-xl leading-snug text-foreground">
                  {promo.title}
                </CardTitle>
                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={
                      promo.featured
                        ? "font-heading text-4xl font-extrabold text-accent-hover"
                        : promo.priceNote
                          ? "font-heading text-4xl font-extrabold text-primary"
                          : "font-heading text-2xl font-extrabold text-primary"
                    }
                  >
                    {promo.price}
                  </span>
                  {promo.priceNote ? (
                    <span className="text-sm font-bold text-muted-foreground">
                      {promo.priceNote}
                    </span>
                  ) : null}
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  {promo.description}
                </CardDescription>
              </CardContent>

              <CardFooter>
                <Button
                  asChild
                  variant="whatsapp"
                  className="w-full"
                >
                  <a
                    href={whatsappLink(promo.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {promo.ctaLabel}
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
