import React, { useState } from 'react';
import { motion } from 'motion/react';

interface DonutSlice {
  label: string;
  pct: number;
  color: string;
}

const NEED_WEB_SLICES: DonutSlice[] = [
  { label: 'Cần thiết', pct: 49.6, color: '#2563eb' },
  { label: 'Rất cần thiết', pct: 17.4, color: '#f97316' },
  { label: 'Bình thường', pct: 24.3, color: '#10b981' },
  { label: 'Không cần / Khác', pct: 8.7, color: '#94a3b8' },
];

const DIFFICULTY_BARS = [
  { label: 'Từng không tìm được chỗ phù hợp', pct: 81.7, color: '#f97316' },
  { label: 'Homies đông, khó tìm chỗ giờ cao điểm', pct: 67.8, color: '#2563eb' },
  { label: 'Đánh giá mức độ bất tiện cao (4–5/5)', pct: 55.7, color: '#0ea5e9' },
  { label: 'Khó tìm chỗ đúng nhu cầu (ổ điện/nhóm)', pct: 46.1, color: '#10b981' },
  { label: 'Không biết khu vực nào còn trống', pct: 36.5, color: '#8b5cf6' },
];

export const SurveyCharts: React.FC = () => {
  const [hoveredSlice, setHoveredSlice] = useState<number | null>(null);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let cumulativePct = 0;

  return (
    <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Donut Chart - Web App Support */}
      <div className="lg:col-span-5 hubs-glass rounded-2xl border p-6 shadow-sm flex flex-col justify-between gap-5">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Biểu đồ 01 · Khảo sát nhu cầu (n = 115 SV)
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
            Mức độ cần thiết của Website đặt chỗ HUBS
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-40 h-40 shrink-0">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
              {NEED_WEB_SLICES.map((slice, idx) => {
                const strokeLength = (slice.pct / 100) * circumference;
                const dashOffset = -(cumulativePct / 100) * circumference;
                cumulativePct += slice.pct;
                const active = hoveredSlice === idx;
                return (
                  <circle
                    key={slice.label}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke={slice.color}
                    strokeWidth={active ? 20 : 16}
                    strokeDasharray={`${strokeLength} ${circumference}`}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHoveredSlice(idx)}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-2xl font-extrabold font-mono-tabular text-slate-950 dark:text-white">
                {hoveredSlice !== null
                  ? `${NEED_WEB_SLICES[hoveredSlice].pct.toString().replace('.', ',')}%`
                  : '67%'}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 max-w-[84px] leading-tight">
                {hoveredSlice !== null ? NEED_WEB_SLICES[hoveredSlice].label : 'Ủng hộ web'}
              </span>
            </div>
          </div>

          <ul className="flex-1 w-full space-y-2.5 text-xs">
            {NEED_WEB_SLICES.map((slice, idx) => (
              <li
                key={slice.label}
                onMouseEnter={() => setHoveredSlice(idx)}
                onMouseLeave={() => setHoveredSlice(null)}
                className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-white/60 dark:hover:bg-slate-800/60 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: slice.color }}
                  />
                  {slice.label}
                </span>
                <span className="font-mono-tabular font-bold text-slate-950 dark:text-white">
                  {slice.pct.toString().replace('.', ',')}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Horizontal Bar Chart - Student Pain Points */}
      <div className="lg:col-span-7 hubs-glass rounded-2xl border p-6 shadow-sm space-y-5">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Biểu đồ 02 · Tỷ lệ sinh viên gặp trở ngại tại Homies
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
            Những khó khăn phổ biến khi tự tìm chỗ ngồi
          </h3>
        </div>

        <div className="space-y-3.5">
          {DIFFICULTY_BARS.map((bar, idx) => (
            <div key={bar.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">{bar.label}</span>
                <span className="font-mono-tabular font-bold text-slate-950 dark:text-white shrink-0">
                  {bar.pct.toString().replace('.', ',')}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800/80 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full origin-left"
                  style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const BudgetDonutChart: React.FC<{
  items: { id: string; category: string; amountVnd: number }[];
  total: number;
}> = ({ items, total }) => {
  const colors = [
    '#2563eb',
    '#0ea5e9',
    '#f97316',
    '#10b981',
    '#8b5cf6',
    '#f59e0b',
    '#ec4899',
    '#64748b',
  ];
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let offsetPct = 0;

  return (
    <div className="p-6 border-b border-slate-200/70 dark:border-slate-700/60 bg-blue-50/40 dark:bg-slate-900/40 flex flex-col md:flex-row items-center gap-6">
      <div className="relative w-36 h-36 shrink-0">
        <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90">
          {items.map((item, idx) => {
            const pct = (item.amountVnd / total) * 100;
            const len = (pct / 100) * circumference;
            const dashOffset = -(offsetPct / 100) * circumference;
            offsetPct += pct;
            return (
              <circle
                key={item.id}
                cx="66"
                cy="66"
                r={radius}
                fill="transparent"
                stroke={colors[idx % colors.length]}
                strokeWidth="15"
                strokeDasharray={`${len} ${circumference}`}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-sm font-extrabold font-mono-tabular text-slate-950 dark:text-white">
            5,0 Tr
          </span>
          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
            VNĐ
          </span>
        </div>
      </div>

      <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        {items.map((item, idx) => {
          const pct = Math.round((item.amountVnd / total) * 100);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-950/60 px-3 py-2"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: colors[idx % colors.length] }}
                />
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {item.category}
                </span>
              </div>
              <p className="mt-1 font-mono-tabular font-bold text-slate-950 dark:text-white">
                {pct}% · {(item.amountVnd / 1000).toLocaleString('vi-VN')}k
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
