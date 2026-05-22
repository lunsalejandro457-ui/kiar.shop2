import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductCardProps {
  image: string;
  name: string;
  description: string;
  badge?: string;
  index?: number;
}

export function ProductCard({
  image,
  name,
  description,
  badge = 'Próximamente',
  index = 0,
}: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        delay: index * 0.2,
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === cardRef.current) t.kill();
      });
    };
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group bg-white border border-kiar-gray-light rounded-card p-6 transition-all duration-350 hover:border-kiar-silver hover:-translate-y-1 hover:shadow-card will-change-transform"
    >
      <div className="relative overflow-hidden rounded-xl mb-5 h-[280px] flex items-center justify-center bg-kiar-gray-soft/30">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="font-h3 font-semibold text-kiar-black mb-2">{name}</h3>
      <p className="font-body text-kiar-gray-mid mb-4 leading-relaxed">
        {description}
      </p>
      <span className="inline-block px-4 py-1.5 rounded-pill bg-kiar-cherry-muted text-kiar-cherry font-caption font-semibold text-xs tracking-wide">
        {badge}
      </span>
    </div>
  );
}
