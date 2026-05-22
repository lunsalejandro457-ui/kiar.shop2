import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface PillButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline';
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  type?: 'button' | 'submit';
  external?: boolean;
}

export function PillButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  icon,
  type = 'button',
  external = false,
}: PillButtonProps) {
  const baseClasses = cn(
    'inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-pill font-nav font-semibold text-sm transition-all duration-250 ease-out',
    variant === 'primary' &&
      'bg-kiar-black text-white hover:bg-kiar-charcoal hover:-translate-y-px hover:shadow-button active:translate-y-0 active:shadow-none',
    variant === 'outline' &&
      'bg-transparent text-kiar-charcoal border border-kiar-gray-light hover:border-kiar-black hover:text-kiar-black',
    className
  );

  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  if (href) {
    return (
      <a href={href} className={baseClasses} {...externalProps}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {icon}
      {children}
    </button>
  );
}
