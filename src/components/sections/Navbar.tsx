"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { whatsappLink } from "@/lib/config";
import { Logo } from "@/components/sections/Logo";

const navItems = [
  { href: "#inicio", label: "Inicio" },
  { href: "#promociones", label: "Promociones" },
  { href: "#servicios", label: "Servicios" },
  { href: "#sucursales", label: "Sucursales y Mapas" },
  { href: "#contacto", label: "Contacto" },
] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.489 1.337 5.008L2 22l5.107-1.339a9.978 9.978 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.833 14.236c-.246.693-1.434 1.326-1.99 1.409-.51.076-1.174.108-1.894-.121-.438-.139-1.002-.326-1.721-.637-3.027-1.307-5.004-4.357-5.155-4.558-.151-.201-1.23-1.637-1.23-3.123 0-1.486.779-2.216 1.055-2.518.277-.302.604-.377.805-.377.201 0 .402.002.578.011.186.009.435-.071.681.519.251.604.855 2.088.93 2.239.075.151.126.327.025.528-.101.201-.151.327-.302.503-.151.176-.317.393-.453.528-.151.151-.308.314-.132.616.176.302.782 1.29 1.679 2.09 1.153 1.028 2.125 1.347 2.427 1.498.302.151.478.126.654-.075.176-.201.755-.88.956-1.182.201-.302.402-.251.679-.151.277.101 1.761.83 2.063.981.302.151.503.226.578.352.075.126.075.73-.171 1.423z" />
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  const ctaHref = whatsappLink(
    "Hola DentalGi, me gustaría agendar una cita.",
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center" aria-label="DentalGi inicio">
          <Logo className="h-12 w-auto" />
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Navegación principal"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-foreground transition-colors hover:text-accent-hover"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-whatsapp-hover hover:shadow-lg sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-border p-2 text-primary hover:bg-surface-alt lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-border bg-white lg:hidden"
        >
          <nav
            className="space-y-1 px-4 py-4 sm:px-6"
            aria-label="Navegación móvil"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-xl px-4 py-3 text-base font-semibold text-foreground hover:bg-surface-alt"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3 text-base font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar cita por WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
