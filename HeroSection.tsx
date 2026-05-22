import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PillButton } from '@/components/PillButton';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLParagraphElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const textureRef = useRef<HTMLImageElement>(null);
  const scrollBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      // Show all elements immediately
      [logoRef, taglineRef, ctaRef, contactRef, videoContainerRef, textureRef, scrollBadgeRef].forEach(
        (ref) => {
          if (ref.current) ref.current.style.opacity = '1';
        }
      );
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      logoRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.2 }
    )
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.4'
      )
      .fromTo(
        contactRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.3'
      )
      .fromTo(
        videoContainerRef.current,
        { opacity: 0, x: 40, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 1.2 },
        '-=1.2'
      )
      .fromTo(
        textureRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(
        scrollBadgeRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.3'
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative w-full min-h-screen bg-white overflow-hidden pt-24 md:pt-28"
    >
      <div className="container-kiar pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="flex flex-col items-start order-2 lg:order-1">
            <img
              ref={logoRef}
              src="/assets/logo-kiar.png"
              alt="KIAR™"
              className="w-[80%] md:w-[70%] max-w-[500px] h-auto opacity-0"
            />
            <p
              ref={taglineRef}
              className="font-h3 font-normal text-kiar-gray-mid mt-6 opacity-0"
            >
              Lip Oils &amp; Bálsamos — Belleza Limpia para Todos
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 mt-10 opacity-0">
              <PillButton
                href="#productos"
                onClick={() =>
                  document
                    .querySelector('#productos')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Descubre más
              </PillButton>
              <PillButton variant="outline">Próximamente</PillButton>
            </div>

            <p
              ref={contactRef}
              className="font-caption text-kiar-smoke mt-5 opacity-0"
            >
              ¿Tienes dudas?{' '}
              <a
                href="https://wa.me/573015688987"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-kiar-cherry transition-colors"
              >
                Escríbenos
              </a>
            </p>
          </div>

          {/* Right Column */}
          <div
            ref={videoContainerRef}
            className="relative order-1 lg:order-2 opacity-0"
          >
            <div className="relative rounded-card overflow-hidden shadow-card-hover aspect-[3/4] md:aspect-[3/4] max-h-[500px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                poster="/assets/products-color.png"
              >
                <source src="/assets/hero-product.mp4" type="video/mp4" />
              </video>
            </div>
            {/* Texture Overlay */}
            <img
              ref={textureRef}
              src="/assets/hero-texture.png"
              alt=""
              className="absolute -bottom-10 -left-10 w-32 md:w-48 rounded-card shadow-card opacity-0 hover:scale-102 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Scroll Badge */}
      <div
        ref={scrollBadgeRef}
        className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2 opacity-0"
      >
        <span
          className="font-caption text-kiar-gray-mid writing-mode-vertical animate-bounce-subtle"
          style={{ writingMode: 'vertical-lr' }}
        >
          Scroll
        </span>
        <svg
          width="12"
          height="24"
          viewBox="0 0 12 24"
          fill="none"
          className="text-kiar-gray-mid"
        >
          <path
            d="M6 0v20m0 0l-5-5m5 5l5-5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
}
