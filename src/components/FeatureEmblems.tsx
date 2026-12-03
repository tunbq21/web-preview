import React from 'react';
import { motion } from 'motion/react';

export const FeatureEmblem: React.FC<{ featureId: string }> = ({ featureId }) => {
  switch (featureId) {
    case 'qr-identify':
      return (
        <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 shadow-xs">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="10" height="10" rx="2.5" stroke="var(--hubs-primary)" strokeWidth="2.2" />
            <rect x="7.2" y="7.2" width="3.6" height="3.6" rx="0.8" fill="var(--hubs-primary)" />
            <rect x="18" y="4" width="10" height="10" rx="2.5" stroke="var(--hubs-primary)" strokeWidth="2.2" />
            <rect x="21.2" y="7.2" width="3.6" height="3.6" rx="0.8" fill="var(--hubs-accent)" />
            <rect x="4" y="18" width="10" height="10" rx="2.5" stroke="var(--hubs-primary)" strokeWidth="2.2" />
            <rect x="7.2" y="21.2" width="3.6" height="3.6" rx="0.8" fill="var(--hubs-primary)" />
            <path d="M18 18H22V22H18V18ZM24 20H28V24H24V20ZM19 25H27V28H19V25Z" fill="var(--hubs-primary)" />
          </svg>
          <motion.div
            aria-hidden="true"
            animate={{ y: [-16, 16, -16] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-1.5 h-[2px] rounded-full opacity-85"
            style={{ backgroundColor: 'var(--hubs-accent)' }}
          />
        </div>
      );

    case 'seat-status-demo':
      return (
        <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 shadow-xs">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="4" y="6" width="10" height="8" rx="2.5" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="1.8" />
            <rect x="18" y="6" width="10" height="8" rx="2.5" fill="#f59e0b" fillOpacity="0.22" stroke="#f59e0b" strokeWidth="1.8" />
            <rect x="4" y="18" width="10" height="8" rx="2.5" fill="#ef4444" fillOpacity="0.22" stroke="#ef4444" strokeWidth="1.8" />
            <motion.rect
              x="18"
              y="18"
              width="10"
              height="8"
              rx="2.5"
              fill="var(--hubs-primary)"
              fillOpacity="0.24"
              stroke="var(--hubs-primary)"
              strokeWidth="1.8"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>
      );

    case 'room-selection':
      return (
        <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 shadow-xs">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 10L16 4L27 10V24L16 28L5 24V10Z" stroke="var(--hubs-primary)" strokeWidth="2" strokeLinejoin="round" fill="var(--hubs-primary)" fillOpacity="0.1" />
            <path d="M16 4V28M5 10L16 15L27 10" stroke="var(--hubs-primary)" strokeWidth="1.8" strokeLinejoin="round" />
            <motion.circle
              cx="22"
              cy="19"
              r="3"
              fill="var(--hubs-accent)"
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>
      );

    case 'seat-booking':
      return (
        <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 shadow-xs">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="11" stroke="var(--hubs-primary)" strokeWidth="2.2" fill="var(--hubs-primary)" fillOpacity="0.1" />
            <path d="M16 9V16L20.5 19" stroke="var(--hubs-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 4.5L13 2.5M22 4.5L19 2.5" stroke="var(--hubs-primary)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'qr-ticket':
      return (
        <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 shadow-xs">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path
              d="M5 9C5 7.34315 6.34315 6 8 6H24C25.6569 6 27 7.34315 27 9V13C25.3431 13 24 14.3431 24 16C24 17.6569 25.3431 19 27 19V23C27 24.6569 25.6569 26 24 26H8C6.34315 26 5 24.6569 5 23V19C6.65685 19 8 17.6569 8 16C8 14.3431 6.65685 13 5 13V9Z"
              fill="var(--hubs-primary)"
              fillOpacity="0.12"
              stroke="var(--hubs-primary)"
              strokeWidth="2"
            />
            <path d="M12 11V21" stroke="var(--hubs-primary)" strokeWidth="1.8" strokeDasharray="2 2" />
            <rect x="16" y="12" width="5" height="5" rx="1" fill="var(--hubs-accent)" />
            <path d="M16 19.5H21.5" stroke="var(--hubs-primary)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 shadow-xs">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <motion.rect
              x="5"
              y="16"
              width="5"
              height="10"
              rx="1.5"
              fill="var(--hubs-primary)"
              animate={{ scaleY: [0.85, 1.1, 0.85] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ transformOrigin: '7.5px 26px' }}
            />
            <motion.rect
              x="13.5"
              y="10"
              width="5"
              height="16"
              rx="1.5"
              fill="var(--hubs-accent)"
              animate={{ scaleY: [1, 0.8, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              style={{ transformOrigin: '16px 26px' }}
            />
            <motion.rect
              x="22"
              y="6"
              width="5"
              height="20"
              rx="1.5"
              fill="var(--hubs-primary)"
              animate={{ scaleY: [0.9, 1.08, 0.9] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              style={{ transformOrigin: '24.5px 26px' }}
            />
          </svg>
        </div>
      );
  }
};

export const BenefitEmblem: React.FC<{ number: string }> = ({ number }) => {
  switch (number) {
    case '01':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke="var(--hubs-primary)" strokeWidth="2" fill="var(--hubs-primary)" fillOpacity="0.12" />
          <path d="M14 8.5V14L18 16.5" stroke="var(--hubs-accent)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case '02':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M14 3.5L23 7.5V13.5C23 19.2 19.2 23.8 14 25.5C8.8 23.8 5 19.2 5 13.5V7.5L14 3.5Z" stroke="var(--hubs-primary)" strokeWidth="2" fill="var(--hubs-primary)" fillOpacity="0.12" />
          <path d="M10 14L12.8 16.8L18.5 11" stroke="var(--hubs-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case '03':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="5" y="7" width="18" height="14" rx="3.5" stroke="var(--hubs-primary)" strokeWidth="2" fill="var(--hubs-primary)" fillOpacity="0.12" />
          <path d="M14 10.5L11.5 14.5H15L13 18.5" stroke="var(--hubs-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case '04':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4.5" y="6" width="19" height="17" rx="3" stroke="var(--hubs-primary)" strokeWidth="2" fill="var(--hubs-primary)" fillOpacity="0.12" />
          <path d="M4.5 11.5H23.5M9.5 4V7.5M18.5 4V7.5" stroke="var(--hubs-primary)" strokeWidth="2" strokeLinecap="round" />
          <rect x="9" y="15" width="4" height="4" rx="1" fill="var(--hubs-accent)" />
        </svg>
      );
    case '05':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" stroke="var(--hubs-primary)" strokeWidth="2" fill="var(--hubs-primary)" fillOpacity="0.12" />
          <ellipse cx="14" cy="14" rx="4.5" ry="10" stroke="var(--hubs-primary)" strokeWidth="1.6" />
          <path d="M4.5 14H23.5" stroke="var(--hubs-accent)" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="8" height="18" rx="2" stroke="var(--hubs-primary)" strokeWidth="2" fill="var(--hubs-primary)" fillOpacity="0.12" />
          <rect x="15" y="10" width="8" height="13" rx="2" stroke="var(--hubs-accent)" strokeWidth="2" fill="var(--hubs-accent)" fillOpacity="0.14" />
        </svg>
      );
  }
};
