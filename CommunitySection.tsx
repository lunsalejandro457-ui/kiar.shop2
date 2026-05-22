import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '@/components/SectionLabel';
import { PillButton } from '@/components/PillButton';
import { Instagram, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const mosaicImages = [
  { src: '/assets/campaign-group.png', alt: 'Campaña KIAR™', className: 'row-span-2' },
  { src: '/assets/model-female.png', alt: 'Comunidad KIAR™', className: '' },
  { src: '/assets/products-bw.png', alt: 'Productos KIAR™', className: '' },
  { src: '/assets/hero-texture.png', alt: 'Textura glossy', className: '' },
  { src: '/assets/products-color.png', alt: 'Lip oils KIAR™', className: '' },
  { src: '/assets/model-nonbinary.png', alt: 'Inclusión KIAR™', className: 'col-span-2' },
];

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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

      // Mosaic cells
      if (mosaicRef.current) {
        const cells = mosaicRef.current.querySelectorAll('.mosaic-cell');
        gsap.fromTo(
          cells,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mosaicRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // CTA block
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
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
      id="comunidad"
      className="w-full bg-white section-spacing"
    >
      <div className="container-kiar">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-10 md:mb-12">
          <SectionLabel text="COMUNIDAD" className="mb-4" />
          <h2 className="font-h1 font-semibold text-kiar-black mb-4">
            Únete al movimiento
          </h2>
          <p className="font-h3 font-normal text-kiar-gray-mid">
            @somoskiar — Belleza real, personas reales
          </p>
        </div>

        {/* Mosaic Grid */}
        <div
          ref={mosaicRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 md:mb-12"
        >
          {mosaicImages.map((img, index) => (
            <div
              key={index}
              className={`mosaic-cell rounded-card overflow-hidden ${img.className} ${
                index === 0 ? 'aspect-[3/4]' : index === 5 ? 'aspect-[2/1]' : 'aspect-square'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-400"
              />
            </div>
          ))}
        </div>

        {/* Social CTA */}
        <div ref={ctaRef} className="text-center">
          <h3 className="font-h2 font-bold text-kiar-black mb-6">
            Síguenos y sé parte
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PillButton
              href="https://instagram.com/somoskiar"
              external
              variant="outline"
              icon={<Instagram size={18} />}
              className="text-base px-8"
            >
              Síguenos en Instagram
            </PillButton>
            <PillButton
              href="https://facebook.com/somoskiar"
              external
              variant="outline"
              icon={<Facebook size={18} />}
              className="text-base px-8"
            >
              Únete en Facebook
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
