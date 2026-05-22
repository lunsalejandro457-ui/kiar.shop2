import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/573015688987"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 md:w-14 md:h-14 bg-kiar-black rounded-full flex items-center justify-center text-white shadow-wa hover:scale-108 hover:shadow-wa-hover hover:bg-kiar-charcoal transition-all duration-300 animate-wa-pulse"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}
