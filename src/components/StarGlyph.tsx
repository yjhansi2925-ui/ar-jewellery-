import React from 'react';

interface StarGlyphProps {
  className?: string;
  size?: number;
}

export const StarGlyph: React.FC<StarGlyphProps> = ({ className = '', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 1.5C12.35 7.4 16.6 11.65 22.5 12C16.6 12.35 12.35 16.6 12 22.5C11.65 16.6 7.4 12.35 1.5 12C7.4 11.65 11.65 7.4 12 1.5Z"
      fill="currentColor"
    />
  </svg>
);

export const DiamondOutline: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 24,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8.5 3.5H27.5L33 11L18 28.5L3 11L8.5 3.5Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    <path d="M3 11H33" stroke="currentColor" strokeWidth="1.1" />
    <path
      d="M18 3.5L13.5 11L18 28.5L22.5 11L18 3.5Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path d="M8.5 3.5L13.5 11M27.5 3.5L22.5 11" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);
