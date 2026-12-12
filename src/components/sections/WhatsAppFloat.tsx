import { whatsappLink } from "@/lib/config";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.489 1.337 5.008L2 22l5.107-1.339a9.978 9.978 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.833 14.236c-.246.693-1.434 1.326-1.99 1.409-.51.076-1.174.108-1.894-.121-.438-.139-1.002-.326-1.721-.637-3.027-1.307-5.004-4.357-5.155-4.558-.151-.201-1.23-1.637-1.23-3.123 0-1.486.779-2.216 1.055-2.518.277-.302.604-.377.805-.377.201 0 .402.002.578.011.186.009.435-.071.681.519.251.604.855 2.088.93 2.239.075.151.126.327.025.528-.101.201-.151.327-.302.503-.151.176-.317.393-.453.528-.151.151-.308.314-.132.616.176.302.782 1.29 1.679 2.09 1.153 1.028 2.125 1.347 2.427 1.498.302.151.478.126.654-.075.176-.201.755-.88.956-1.182.201-.302.402-.251.679-.151.277.101 1.761.83 2.063.981.302.151.503.226.578.352.075.126.075.73-.171 1.423z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hola DentalGi, me gustaría agendar una cita.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con DentalGi"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-2xl transition-transform hover:scale-105 hover:bg-whatsapp-hover sm:h-16 sm:w-16"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-30" aria-hidden="true" />
      <WhatsAppIcon className="relative h-8 w-8" />
    </a>
  );
}
