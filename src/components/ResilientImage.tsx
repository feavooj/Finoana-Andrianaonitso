import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'AGROW B2B',
  fallbackIcon = 'eco',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-secondary-container/70 via-light-surface-container-low to-light-surface-variant/80 text-light-on-secondary-container ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-light-primary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-label-md text-light-on-surface-variant px-4 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface AgrowLogoProps {
  src: string;
  className?: string;
}

export const AgrowLogo: React.FC<AgrowLogoProps> = ({ src, className = 'h-8 w-auto object-contain' }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span className="inline-flex items-center gap-2 font-display text-title-lg font-bold tracking-tight text-light-on-surface whitespace-nowrap shrink-0">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
          </svg>
        </span>
        <span>AGROW</span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="AGROW"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
