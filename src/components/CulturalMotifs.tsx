import React from 'react';

/**
 * Họa tiết viền kỷ hà & hoa sen / đồng tiền cổ truyền thống Việt Nam.
 * Sử dụng currentColor và CSS variables (--hubs-primary, --hubs-accent)
 * để tự động hòa hợp với Light/Dark mode và bảng màu Appearance.
 */
export const CulturalDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden py-1 select-none pointer-events-none ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4">
        {/* Left repeating key-fret border */}
        <svg
          className="h-4 flex-1 opacity-30 dark:opacity-35"
          style={{ color: 'var(--hubs-primary)' }}
          preserveAspectRatio="none"
          viewBox="0 0 400 16"
          fill="none"
        >
          <defs>
            <pattern id="hubs-keyfret-l" width="32" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M0 8h6V3h10v10H11V6h-2v8h12V3h6v5h5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="square"
              />
            </pattern>
          </defs>
          <rect width="400" height="16" fill="url(#hubs-keyfret-l)" />
        </svg>

        {/* Central Lotus & Heritage Coin Medallion */}
        <svg
          className="h-7 w-16 shrink-0"
          viewBox="0 0 64 28"
          fill="none"
        >
          <circle
            cx="32"
            cy="14"
            r="11.5"
            stroke="var(--hubs-primary)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect
            x="28.5"
            y="10.5"
            width="7"
            height="7"
            rx="1"
            stroke="var(--hubs-accent)"
            strokeOpacity="0.85"
            strokeWidth="1.3"
          />
          {/* Lotus petals */}
          <path
            d="M32 5.5c1.8 2.2 2.4 4.2 0 6.5-2.4-2.3-1.8-4.3 0-6.5Z"
            fill="var(--hubs-accent)"
            fillOpacity="0.7"
          />
          <path
            d="M20.5 14c2.4-1.6 4.4-1.4 6.2.5-1.8 1.9-3.8 2.1-6.2-.5Z"
            fill="var(--hubs-primary)"
            fillOpacity="0.55"
          />
          <path
            d="M43.5 14c-2.4-1.6-4.4-1.4-6.2.5 1.8 1.9 3.8 2.1 6.2-.5Z"
            fill="var(--hubs-primary)"
            fillOpacity="0.55"
          />
          <circle cx="11" cy="14" r="1.75" fill="var(--hubs-accent)" fillOpacity="0.6" />
          <circle cx="53" cy="14" r="1.75" fill="var(--hubs-accent)" fillOpacity="0.6" />
        </svg>

        {/* Right repeating key-fret border */}
        <svg
          className="h-4 flex-1 opacity-30 dark:opacity-35"
          style={{ color: 'var(--hubs-primary)' }}
          preserveAspectRatio="none"
          viewBox="0 0 400 16"
          fill="none"
        >
          <defs>
            <pattern id="hubs-keyfret-r" width="32" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M0 8h6V3h10v10H11V6h-2v8h12V3h6v5h5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="square"
              />
            </pattern>
          </defs>
          <rect width="400" height="16" fill="url(#hubs-keyfret-r)" />
        </svg>
      </div>
    </div>
  );
};

/**
 * 4 góc viền hoa văn kỷ hà tinh tế cho thẻ nổi bật (Hero Card, Vé QR, Thẻ liên hệ).
 */
export const CulturalCornerOrnaments: React.FC<{ subtle?: boolean }> = ({ subtle = false }) => {
  const opacityClass = subtle ? 'opacity-25 dark:opacity-30' : 'opacity-45 dark:opacity-50';

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${opacityClass}`}>
      {/* Top Left */}
      <svg
        className="absolute top-2.5 left-2.5 h-6 w-6"
        style={{ color: 'var(--hubs-primary)' }}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M2 14V2h12M2 8h6V2M6 12V6h6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>

      {/* Top Right */}
      <svg
        className="absolute top-2.5 right-2.5 h-6 w-6"
        style={{ color: 'var(--hubs-primary)' }}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M22 14V2H10M22 8h-6V2M18 12V6h-6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>

      {/* Bottom Left */}
      <svg
        className="absolute bottom-2.5 left-2.5 h-6 w-6"
        style={{ color: 'var(--hubs-accent)' }}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M2 10v12h12M2 16h6v6M6 12v6h6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>

      {/* Bottom Right */}
      <svg
        className="absolute bottom-2.5 right-2.5 h-6 w-6"
        style={{ color: 'var(--hubs-accent)' }}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M22 10v12H10M22 16h-6v6M18 12v6h-6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
};

/**
 * Dải hoa văn Trống đồng / Hoa sen mờ làm điểm nhấn văn hóa Việt Nam ở nền thẻ Hero.
 */
export const HeritageWatermark: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none select-none opacity-[0.045] dark:opacity-[0.065] ${className}`}
      style={{ color: 'var(--hubs-primary)' }}
    >
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="18" stroke="var(--hubs-accent)" strokeWidth="1.5" />
      {/* 12 sun rays inspired by Dong Son drum */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 24;
        const y1 = 100 + Math.sin(angle) * 24;
        const x2 = 100 + Math.cos(angle) * 66;
        const y2 = 100 + Math.sin(angle) * 66;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
};
