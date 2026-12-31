import { useState } from 'react';
import { User } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'portrait' | 'backdrop';
}

export function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Portrait',
  variant = 'portrait',
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    if (variant === 'backdrop') {
      return (
        <div
          aria-hidden="true"
          className={`bg-gradient-to-br from-light-secondary via-light-primary/80 to-light-secondary ${className}`}
        />
      );
    }
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-primary-container to-light-surface-container text-light-secondary ${className}`}
      >
        <User className="w-12 h-12 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-semibold tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
