import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Productos', href: '#productos' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/92 backdrop-blur-xl border-b border-kiar-gray-light shadow-xs'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <nav className="container-kiar flex items-center justify-between h-16 md:h-16">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex-shrink-0"
          >
            <img
              src="/assets/logo-kiar.png"
              alt="KIAR™"
              className="h-7 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-nav font-medium text-kiar-charcoal hover:text-kiar-black relative group transition-colors"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-kiar-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          {/* Right side: Social + Contact */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://instagram.com/somoskiar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://facebook.com/somoskiar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contacto');
              }}
              className="ml-2 px-6 py-2.5 rounded-pill border border-kiar-gray-light font-nav font-medium text-kiar-charcoal hover:bg-kiar-black hover:text-white hover:border-kiar-black transition-all duration-300"
            >
              Contáctanos
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-kiar-black p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-white transition-all duration-400 lg:hidden',
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-16">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="font-display font-medium text-h1 text-kiar-black hover:text-kiar-cherry transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-6 mt-4">
            <a
              href="https://instagram.com/somoskiar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://facebook.com/somoskiar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kiar-gray-mid hover:text-kiar-black transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
          </div>
          <a
            href="https://wa.me/573015688987"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-8 py-3 rounded-pill bg-kiar-black text-white font-nav font-semibold text-sm hover:bg-kiar-charcoal transition-colors"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </>
  );
}
