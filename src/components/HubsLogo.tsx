import React from 'react';
import { motion } from 'motion/react';

interface HubsLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const HubsLogo: React.FC<HubsLogoProps> = ({
  className = '',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDim = size === 'lg' ? 42 : size === 'sm' ? 28 : 34;

  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.18 }}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="hubsLogoGrad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--hubs-primary)" />
            <stop offset="100%" stopColor="color-mix(in srgb, var(--hubs-primary) 72%, var(--hubs-accent))" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#hubsLogoGrad)" />
        <rect
          x="3"
          y="3"
          width="34"
          height="34"
          rx="9"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
        />

        {/* QR Frame Brackets */}
        <path
          d="M9.5 14.5V10.5C9.5 9.94772 9.94772 9.5 10.5 9.5H14.5"
          stroke="var(--hubs-primary-contrast)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M25.5 9.5H29.5C30.0523 9.5 30.5 9.94772 30.5 10.5V14.5"
          stroke="var(--hubs-primary-contrast)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M30.5 25.5V29.5C30.5 30.0523 30.0523 30.5 29.5 30.5H25.5"
          stroke="var(--hubs-primary-contrast)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Stylized Study Table + Chair */}
        <rect
          x="13"
          y="15"
          width="14"
          height="3.4"
          rx="1.7"
          fill="var(--hubs-primary-contrast)"
        />
        <path
          d="M16 21H24V26.5"
          stroke="var(--hubs-primary-contrast)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="11.5" r="1.4" fill="var(--hubs-accent)" />

        {/* Accent QR Node */}
        <rect
          x="10"
          y="24"
          width="5.5"
          height="5.5"
          rx="1.5"
          fill="var(--hubs-accent)"
        />
      </svg>
      {showWordmark && (
        <span className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
          HUBS
        </span>
      )}
    </motion.span>
  );
};
