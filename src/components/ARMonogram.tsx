import React from 'react';

interface ARMonogramProps {
  size?: number;
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}

/**
 * Bespoke luxury interlocked "AR" sculptural monogram crest.
 * Uses refined high-fashion serif geometry, a shared champagne-gold crossbar,
 * diamond crown star spark, and tilted orbital halo.
 */
export const ARMonogram: React.FC<ARMonogramProps> = ({
  size = 38,
  className = '',
  strokeColor = 'currentColor',
  accentColor = '#C9A46C',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle concentric hairline frame */}
    <circle cx="40" cy="40" r="36" stroke={accentColor} strokeWidth="0.9" strokeOpacity="0.6" />
    <ellipse
      cx="40"
      cy="40"
      rx="33"
      ry="13"
      stroke={accentColor}
      strokeWidth="0.7"
      strokeOpacity="0.42"
      transform="rotate(-22 40 40)"
    />

    {/* Sculpted serif feet */}
    <path d="M13 58H21.5" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M35.5 58H43.5" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M58 58H66.5" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />

    {/* Primary A stems (high-fashion thick/thin contrast) */}
    <path d="M17.5 57.5L30.5 21L40 57.5" stroke={strokeColor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M29.5 21L21 57.5" stroke={strokeColor} strokeWidth="0.9" strokeOpacity="0.45" />

    {/* Continuous champagne-gold ribbon bar uniting A and R */}
    <path
      d="M22.5 43.5H49.5"
      stroke={accentColor}
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* Interlocked R bowl & sweeping leg */}
    <path
      d="M39.5 21H52.5C59 21 63 25.1 63 31.2C63 37.3 58.6 41.2 51.8 41.2H39.5"
      stroke={strokeColor}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M49.5 41.2C54.5 46.8 58.2 52.2 62.5 57.5"
      stroke={strokeColor}
      strokeWidth="2.4"
      strokeLinecap="round"
    />

    {/* Crown four-point diamond star above the A apex */}
    <path
      d="M30.5 9.5L32.1 13.9L36.5 15.5L32.1 17.1L30.5 21.5L28.9 17.1L24.5 15.5L28.9 13.9L30.5 9.5Z"
      fill={accentColor}
    />
    {/* Tiny secondary glint */}
    <circle cx="63.5" cy="18.5" r="1.4" fill={accentColor} opacity="0.8" />
  </svg>
);

/**
 * Large architectural AR sculptural artwork used on the opening hero stage,
 * replacing plain text watermarks/titles like "A.R" with pure custom geometry.
 */
export const ARHeroSculpture: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 180"
    fill="none"
    className={className}
    aria-label="AR Haute Joaillerie Monogram"
  >
    <defs>
      <linearGradient id="arPlumGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1E0B38" />
        <stop offset="50%" stopColor="#45207B" />
        <stop offset="100%" stopColor="#1A0832" />
      </linearGradient>
      <linearGradient id="arGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#C9A46C" stopOpacity="0.22" />
        <stop offset="50%" stopColor="#F3DCAD" />
        <stop offset="100%" stopColor="#C9A46C" stopOpacity="0.22" />
      </linearGradient>
      <linearGradient id="arShimmerStroke" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1E0B38" />
        <stop offset="42%" stopColor="#4E258C" />
        <stop offset="50%" stopColor="#E6C994">
          <animate attributeName="offset" values="0.1;0.9;0.1" dur="4.8s" repeatCount="indefinite" />
        </stop>
        <stop offset="58%" stopColor="#4E258C" />
        <stop offset="100%" stopColor="#1A0832" />
      </linearGradient>
      <filter id="arStarGlow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <path
        id="arOrbitPath"
        d="M26 96 A184 44 0 1 0 394 96 A184 44 0 1 0 26 96"
      />
    </defs>

    {/* Sweeping gilded orbital ribbon across the interlocked AR */}
    <g transform="rotate(-8 210 96)">
      <ellipse
        cx="210"
        cy="96"
        rx="184"
        ry="44"
        stroke="url(#arGoldGrad)"
        strokeWidth="1.6"
      />
      {/* Travelling luminous diamond glint riding the orbit */}
      <circle r="3.4" fill="#F6E3BC" filter="url(#arStarGlow)">
        <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
          <mpath href="#arOrbitPath" />
        </animateMotion>
      </circle>
      <circle r="1.8" fill="#FFFFFF">
        <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
          <mpath href="#arOrbitPath" />
        </animateMotion>
      </circle>
    </g>

    <ellipse
      cx="210"
      cy="96"
      rx="168"
      ry="36"
      stroke="#2D1154"
      strokeWidth="0.75"
      strokeOpacity="0.24"
      strokeDasharray="4 6"
      transform="rotate(6 210 96)"
    >
      <animate attributeName="stroke-dashoffset" from="0" to="-40" dur="6s" repeatCount="indefinite" />
    </ellipse>

    {/* Sculptural serif A */}
    <path
      d="M116 146L164 34L202 146"
      stroke="url(#arShimmerStroke)"
      strokeWidth="5.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M104 146H130" stroke="url(#arPlumGrad)" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M190 146H214" stroke="url(#arPlumGrad)" strokeWidth="2.6" strokeLinecap="round" />

    {/* Champagne ribbon crossbar linking A cleanly through R */}
    <path
      d="M133 108H246"
      stroke="url(#arGoldGrad)"
      strokeWidth="3.4"
      strokeLinecap="round"
    />

    {/* Interlocked serif R */}
    <path
      d="M202 34H252C279 34 295 49 295 70C295 92 278 106 249 106H202"
      stroke="url(#arShimmerStroke)"
      strokeWidth="5.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M244 106C264 121 280 134 298 146"
      stroke="url(#arShimmerStroke)"
      strokeWidth="5.6"
      strokeLinecap="round"
    />
    <path d="M286 146H312" stroke="url(#arPlumGrad)" strokeWidth="2.6" strokeLinecap="round" />

    {/* Crown diamond star above apex with pulsing twinkle */}
    <path
      d="M164 10L168 21L179 25L168 29L164 40L160 29L149 25L160 21L164 10Z"
      fill="#C9A46C"
      filter="url(#arStarGlow)"
      className="animate-star-twinkle"
    />
    {/* Accent sparkle on R shoulder */}
    <path
      d="M308 32L310.5 38.5L317 41L310.5 43.5L308 50L305.5 43.5L299 41L305.5 38.5L308 32Z"
      fill="#2D1154"
      opacity="0.75"
      className="animate-star-twinkle"
      style={{ animationDelay: '1.1s' }}
    />
    {/* Delicate champagne glint near left foot */}
    <path
      d="M96 68L98 73L103 75L98 77L96 82L94 77L89 75L94 73L96 68Z"
      fill="#DFC08E"
      opacity="0.9"
      className="animate-star-twinkle"
      style={{ animationDelay: '0.55s' }}
    />
  </svg>
);

export const ARWordmark: React.FC<{
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
}> = ({ className = '', size = 'md', dark = false }) => {
  const monogramSize = size === 'lg' ? 54 : size === 'sm' ? 30 : 36;

  return (
    <span className={`inline-flex items-center gap-1.5 select-none sm:gap-2.5 ${className}`}>
      <ARMonogram
        size={monogramSize}
        strokeColor={dark ? '#FAF8FD' : '#1E0B38'}
        accentColor={dark ? '#EDD7B2' : '#C9A46C'}
        className="shrink-0"
      />
      {size !== 'sm' && (
        <span className="hidden flex-col leading-none sm:flex">
          <span
            className={`font-serif text-[13px] font-semibold uppercase tracking-[0.34em] ${
              dark ? 'text-champagne-gradient' : 'text-plum'
            }`}
          >
            Atelier
          </span>
          <span
            className={`mt-1 text-[7.5px] font-medium uppercase tracking-[0.38em] ${
              dark ? 'text-lavender/75' : 'text-iris'
            }`}
          >
            Haute Joaillerie
          </span>
        </span>
      )}
    </span>
  );
};
