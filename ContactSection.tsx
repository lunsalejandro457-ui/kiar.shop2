import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '@/components/SectionLabel';
import { Mail, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header
      if (headerRef.current) {
        const els = headerRef.current.children;
        gsap.fromTo(
          els,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Grid items
      if (gridRef.current) {
        const items = gridRef.current.children;
        gsap.fromTo(
          items,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Text
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            delay: 0.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="w-full bg-kiar-gray-soft section-spacing"
    >
      <div className="container-kiar">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 md:mb-16">
          <SectionLabel text="CONTACTO" className="mb-4" />
          <h2 className="font-h1 font-semibold text-kiar-black">Hablemos</h2>
        </div>

        {/* Contact Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-2xl mx-auto"
        >
          {/* Email */}
          <div className="flex flex-col items-center text-center">
            <Mail size={24} className="text-kiar-gray-mid mb-3" />
            <span className="font-caption uppercase tracking-[0.1em] text-kiar-smoke mb-2">
              Escríbenos
            </span>
            <a
              href="mailto:hola@kiar.shop"
              className="font-h2 font-bold text-kiar-black text-2xl md:text-[32px] hover:text-kiar-cherry transition-colors duration-300"
            >
              hola@kiar.shop
            </a>
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col items-center text-center">
            <MessageCircle size={24} className="text-kiar-gray-mid mb-3" />
            <span className="font-caption uppercase tracking-[0.1em] text-kiar-smoke mb-2">
              WhatsApp
            </span>
            <a
              href="https://wa.me/573015688987"
              target="_blank"
              rel="noopener noreferrer"
              className="font-h2 font-bold text-kiar-black text-2xl md:text-[32px] hover:text-kiar-whatsapp transition-colors duration-300"
            >
              301 568 8987
            </a>
          </div>
        </div>

        {/* Temp text */}
        <p
          ref={textRef}
          className="font-body text-kiar-gray-mid text-center max-w-md mx-auto mt-8"
        >
          Estamos preparando algo increíble. Mientras tanto, escríbenos y con
          gusto resolvemos tus dudas.
        </p>
      </div>
    </section>
  );
}
