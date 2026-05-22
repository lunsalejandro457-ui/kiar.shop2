import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MessageCircle } from 'lucide-react';

const legalLinks = [
  { label: 'Política de Privacidad', to: '/privacidad' },
  { label: 'Tratamiento de Datos', to: '/datos-personales' },
  { label: 'Términos y Condiciones', to: '/terminos' },
  { label: 'Envíos y Devoluciones', to: '/envios' },
];

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-kiar-gray-light">
      <div className="container-kiar">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-center justify-between py-12 md:py-16 gap-6">
          <img
            src="/assets/logo-kiar.png"
            alt="KIAR™"
            className="h-6 w-auto"
          />
          <div className="flex flex-col items-center md:items-end gap-1">
            <img
              src="/assets/logo-sic.png"
              alt="Superintendencia de Industria y Comercio de Colombia"
              className="h-12 w-auto object-contain"
            />
            <span className="font-caption text-kiar-smoke text-center md:text-right max-w-[200px]">
              Superintendencia de Industria y Comercio de Colombia
            </span>
          </div>
        </div>

        {/* Middle Row */}
        <div className="flex flex-col md:flex-row items-center justify-between py-8 border-t border-kiar-gray-light gap-6">
          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-caption text-kiar-smoke hover:text-kiar-black transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="font-caption font-semibold text-kiar-black mr-2">
              @somoskiar
            </span>
            <a
              href="https://instagram.com/somoskiar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com/somoskiar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="mailto:hola@kiar.shop"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://wa.me/573015688987"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="py-8 text-center border-t border-kiar-gray-light">
          <p className="font-caption text-kiar-smoke">
            &copy; {new Date().getFullYear()} KIAR&trade; Beauty &amp; Lifestyle.
            Todos los derechos reservados. Colombia.
          </p>
        </div>
      </div>
    </footer>
  );
}
