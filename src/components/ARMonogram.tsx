import React from 'react';

interface ARMonogramProps {
  size?: number;
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}

/**
 * Bespoke luxury "AR" monogram crest — an architectural serif A interlocked
 * seamlessly with a sweeping calligraphic R inside a delicate diamond halo.
 */
export const ARMonogram: React.FC<ARMonogramProps> = ({
  size = 36,
  className = '',
  strokeColor = 'currentColor',
  accentColor = '#C9A46C',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle outer diamond-cut ring */}
    <circle cx="32" cy="32" r="29" stroke={accentColor} strokeWidth="0.9" strokeOpacity="0.65" />
    <ellipse
      cx="32"
      cy="32"
      rx="26"
      ry="11"
      stroke={accentColor}
      strokeWidth="0.65"
      strokeOpacity="0.45"
      transform="rotate(-24 32 32)"
    />

    {/* Sculptural A */}
    <path
      d="M14.5 47L25.5 16L36.5 47"
      stroke={strokeColor}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Shared crossbar flowing smoothly into R */}
    <path
      d="M19 35.5H39.5"
      stroke={accentColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Architectural R interlocked on the right stem */}
    <path
      d="M31.5 16H42C47.5 16 51 19.6 51 24.5C51 29.5 47.4 33.2 41.8 33.2H31.5"
      stroke={strokeColor}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M39.5 33.2L50.5 47"
      stroke={strokeColor}
      strokeWidth="2.1"
      strokeLinecap="round"
    />

    {/* Crown diamond spark above the A apex */}
    <path
      d="M25.5 7.5L26.9 11.1L30.5 12.5L26.9 13.9L25.5 17.5L24.1 13.9L20.5 12.5L24.1 11.1L25.5 7.5Z"
      fill={accentColor}
    />
  </svg>
);

export const ARWordmark: React.FC<{
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
}> = ({ className = '', size = 'md', dark = false }) => {
  const monogramSize = size === 'lg' ? 54 : size === 'sm' ? 28 : 34;
  const textSize =
    size === 'lg'
      ? 'text-4xl sm:text-5xl tracking-[0.22em]'
      : size === 'sm'
      ? 'text-lg tracking-[0.2em]'
      : 'text-xl tracking-[0.24em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <ARMonogram
        size={monogramSize}
        strokeColor={dark ? '#FAF8FD' : '#1E0B38'}
        accentColor={dark ? '#EDD7B2' : '#C9A46C'}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium ${textSize} ${
            dark ? 'text-champagne-gradient' : 'text-plum'
          }`}
        >
          AR
        </span>
        {size !== 'sm' && (
          <span
            className={`mt-0.5 text-[7px] font-semibold uppercase tracking-[0.34em] ${
              dark ? 'text-lavender/80' : 'text-iris'
            }`}
          >
            Maison Joaillerie
          </span>
        )}
      </span>
    </span>
  );
};
