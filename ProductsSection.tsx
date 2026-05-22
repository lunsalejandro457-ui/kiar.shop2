import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '@/components/SectionLabel';
import { ProductCard } from '@/components/ProductCard';
import { PillButton } from '@/components/PillButton';
import { MessageCircle, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    image: '/assets/products-color.png',
    name: 'Lip Oil Nourish + Shine',
    description:
      'Aceite labial hidratante con acabado glossy natural. Nutre en profundidad con ingredientes limpios.',
  },
  {
    image: '/assets/products-bw.png',
    name: 'Lip Balm Hydrate + Protect',
    description:
      'Bálsamo labial ultra hidratante. Protege contra el resecamiento con fórmula de barrera natural.',
  },
  {
    image: '/assets/products-color.png',
    name: 'Lip Tint Stain + Care',
    description:
      'Tinte labial con cuidado integrado. Color cereza suave que dura mientras nutre.',
  },
];

export function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const ctaBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header
      if (headerRef.current) {
        const headerEls = headerRef.current.children;
        gsap.fromTo(
          headerEls,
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

      // Hero image
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heroImgRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // CTA block
      if (ctaBlockRef.current) {
        gsap.fromTo(
          ctaBlockRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaBlockRef.current,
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
      id="productos"
      className="w-full bg-white section-spacing"
    >
      <div className="container-kiar">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-10 md:mb-12">
          <SectionLabel text="PRODUCTOS" className="mb-4" />
          <h2 className="font-h1 font-semibold text-kiar-black mb-4">
            Tu brillo, tu ritual
          </h2>
          <p className="font-body text-kiar-gray-mid">
            Fórmulas limpias diseñadas para nutrir, proteger y realizar
          </p>
        </div>

        {/* Hero Product Image */}
        <div ref={heroImgRef} className="mb-12 md:mb-16 rounded-card overflow-hidden">
          <img
            src="/assets/products-color.png"
            alt="KIAR™ Lip Oil, Lip Balm y Lip Tint"
            className="w-full max-h-[500px] object-cover"
          />
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 md:mb-16">
          {products.map((product, index) => (
            <ProductCard
              key={product.name}
              image={product.image}
              name={product.name}
              description={product.description}
              index={index}
            />
          ))}
        </div>

        {/* CTA Block */}
        <div
          ref={ctaBlockRef}
          className="bg-kiar-gray-soft rounded-card p-8 md:p-12 text-center"
        >
          <h3 className="font-h2 font-bold text-kiar-black mb-3">
            ¡Hablemos de tu brillo natural!
          </h3>
          <p className="font-body text-kiar-gray-mid mb-8 max-w-md mx-auto">
            ¿Quieres ser el primero en conocer nuestro lanzamiento? Escríbenos y
            te avisamos.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PillButton
              href="https://wa.me/573015688987"
              external
              icon={<MessageCircle size={18} />}
            >
              Escríbenos por WhatsApp
            </PillButton>
            <PillButton
              href="mailto:hola@kiar.shop"
              variant="outline"
              icon={<Mail size={18} />}
            >
              hola@kiar.shop
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
