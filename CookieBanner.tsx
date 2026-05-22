import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCookieConsent } from '@/hooks/useCookieConsent';

export function CookieBanner() {
  const { showBanner, accept, dismiss } = useCookieConsent();

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-45 bg-white border-t border-kiar-gray-light px-4 md:px-6 py-5 animate-cookie-in shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="max-w-container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-caption text-kiar-charcoal text-center sm:text-left flex-1">
          Utilizamos cookies para mejorar tu experiencia. Al continuar
          navegando, aceptas nuestra{' '}
          <Link
            to="/cookies"
            className="underline text-kiar-cherry hover:text-kiar-black transition-colors"
          >
            Política de Cookies
          </Link>
          .
        </p>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={accept}
            className="px-5 py-2 rounded-pill bg-kiar-black text-white font-caption font-semibold text-xs hover:bg-kiar-charcoal transition-colors"
          >
            Aceptar
          </button>
          <button
            onClick={dismiss}
            className="p-2 text-kiar-gray-mid hover:text-kiar-black transition-colors"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
