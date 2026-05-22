interface SectionLabelProps {
  text: string;
  className?: string;
}

export function SectionLabel({ text, className = '' }: SectionLabelProps) {
  return (
    <p
      className={`font-caption uppercase tracking-[0.15em] text-kiar-smoke ${className}`}
    >
      {text}
    </p>
  );
}
