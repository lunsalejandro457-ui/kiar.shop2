import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '@/components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { num: '01', label: 'Lip Oils' },
  { num: '02', label: 'Bálsamos' },
  { num: '03', label: 'Tonalidades' },
];

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<HTMLDivElement[]>([]);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section label, title, body
      const textEls = elementsRef.current.filter(Boolean);
      textEls.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.15,
          }
        );
      });

      // Images
      if (imagesRef.current) {
        const imgs = imagesRef.current.querySelectorAll('.story-img');
        gsap.fromTo(
          imgs,
          { opacity: 0, y: 60, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: imagesRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addRef = (el: HTMLDivElement | null, index: number) => {
    if (el) elementsRef.current[index] = el;
  };

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      className="w-full bg-white section-spacing"
    >
      <div className="container-kiar">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div ref={(el) => addRef(el, 0)}>
            <SectionLabel text="NOSOTROS" className="mb-4" />
          </div>
          <h2
            ref={(el) => addRef(el, 1)}
            className="font-h1 font-semibold text-kiar-black opacity-0"
          >
            Belleza que no elige lados
          </h2>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-16">
          {/* Text Column */}
          <div className="flex flex-col justify-center">
            <div ref={(el) => addRef(el, 2)} className="opacity-0">
              <p className="font-body-lg text-kiar-charcoal leading-relaxed max-w-[480px]">
                KIAR&trade; nace en Colombia con una convicción simple: el
                cuidado personal no tiene género. Creamos lip oils y bálsamos
                que celebran la diversidad de pieles, identidades y expresiones.
                Nuestros productos son formulados para quienes entienden que
                brillar es un acto de rebeldía suave.
              </p>
            </div>

            {/* Stats */}
            <div
              ref={(el) => addRef(el, 3)}
              className="flex items-center gap-8 md:gap-12 mt-12 opacity-0"
            >
              {stats.map((stat) => (
                <div key={stat.num} className="flex flex-col">
                  <span className="font-display text-[clamp(48px,8vw,120px)] font-semibold text-kiar-gray-light leading-none">
                    {stat.num}
                  </span>
                  <span className="font-caption uppercase tracking-[0.1em] text-kiar-smoke mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Images Column */}
          <div ref={imagesRef} className="grid grid-cols-2 gap-4">
            <div className="story-img row-span-2 rounded-card overflow-hidden shadow-card">
              <img
                src="/assets/model-male.png"
                alt="Modelo masculino con piel luminosa"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="story-img rounded-card overflow-hidden shadow-card h-[220px]">
              <img
                src="/assets/model-female.png"
                alt="Modelo femenina con piel radiante"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="story-img rounded-card overflow-hidden shadow-card h-[160px]">
              <img
                src="/assets/hero-texture.png"
                alt="Textura glossy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
