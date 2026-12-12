"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { branches } from "@/data/branches";
import { whatsappLink } from "@/lib/config";

const serviceOptions = [
  "Blanqueamiento + Limpieza Dental ($1,499 MXN)",
  "Limpieza Dental con Ultrasonido ($599 MXN)",
  "Promoción Especial ($399 MXN)",
  "Tratamiento de Brackets / Ortodoncia",
  "Odontología Preventiva e Infantil",
  "Valoración / Odontología General",
] as const;

type FormState = {
  name: string;
  branch: string;
  service: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  branch: branches[0].name,
  service: serviceOptions[0],
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const name = form.name.trim();
    const message = form.message.trim();

    if (!name) {
      setFeedback({
        type: "error",
        text: "Por favor escribe tu nombre para preparar tu mensaje de WhatsApp.",
      });
      return;
    }

    const lines = [
      "Hola DentalGi, me gustaría agendar una cita.",
      `• Nombre: ${name}`,
      `• Sucursal: ${form.branch}`,
      `• Servicio de interés: ${form.service}`,
      `• Mensaje: ${message || "Por definir"}`,
    ];

    const url = whatsappLink(lines.join("\n"));

    setFeedback({
      type: "success",
      text: "¡Listo! Abriendo WhatsApp con los datos de tu solicitud...",
    });

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="agenda" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-primary p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-[#F3DC7A]">
              Reserva Rápida
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Agenda tu cita en segundos
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Completa estos datos y se abrirá WhatsApp con tu solicitud lista
              para confirmar horario con nuestro equipo.
            </p>
          </div>

          {feedback ? (
            <div
              role="status"
              className={
                feedback.type === "error"
                  ? "mb-5 rounded-xl border border-red-300 bg-red-100 p-4 text-sm font-semibold text-red-900"
                  : "mb-5 rounded-xl border border-green-300 bg-green-100 p-4 text-sm font-semibold text-green-900"
              }
            >
              {feedback.text}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2" noValidate>
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-white">
                Nombre completo *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Ej. Ana Laura Pérez"
                className="w-full rounded-xl bg-white px-4 py-3.5 font-medium text-foreground placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label htmlFor="branch" className="mb-1.5 block text-sm font-semibold text-white">
                Sucursal preferida *
              </label>
              <select
                id="branch"
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className="w-full rounded-xl bg-white px-4 py-3.5 font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.name}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-white">
                Servicio de interés *
              </label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full rounded-xl bg-white px-4 py-3.5 font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-white">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Cuéntanos tu caso o escribe el día y horario que prefieres."
                className="w-full rounded-xl bg-white px-4 py-3.5 font-medium text-foreground placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:bg-whatsapp-hover hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
                Enviar solicitud por WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
