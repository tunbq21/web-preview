import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BenefitEmblem } from '../components/FeatureEmblems';
import { MotionTiltCard } from '../components/MotionTiltCard';
import { HUBS_BENEFITS } from '../data/project';
import { triggerHaptic } from '../utils/haptics';

interface BenefitsSectionProps {
  hapticsEnabled: boolean;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ hapticsEnabled }) => {
  const [audienceFilter, setAudienceFilter] = useState<'all' | 'Sinh viên' | 'Quản lý không gian'>('all');

  const visibleBenefits = HUBS_BENEFITS.filter((item) => {
    if (audienceFilter === 'all') return true;
    return item.audience === audienceFilter || item.audience === 'Cả hai';
  });

  return (
    <section
      id="loi-ich"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.36 }}
            className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl"
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              02. Giá trị mang lại cho người học & nhà trường
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Sáu lợi ích cốt lõi của hệ thống HUBS
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Thiết kế hướng tới sự cân bằng giữa tốc độ tìm chỗ của sinh viên và khả năng điều phối không gian tự học minh bạch cho nhà trường.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Lọc lợi ích theo đối tượng"
            className="inline-flex items-center p-1.5 rounded-2xl hubs-glass border self-start md:self-auto gap-1"
          >
            {(
              [
                { id: 'all', label: 'Tất cả (6)' },
                { id: 'Sinh viên', label: 'Sinh viên' },
                { id: 'Quản lý không gian', label: 'Quản lý' },
              ] as const
            ).map((tab) => {
              const active = audienceFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setAudienceFilter(tab.id);
                  }}
                  className={`relative min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="benefits-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-slate-950 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Translucent Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
          {visibleBenefits.map((item, idx) => {
            const spanClass =
              visibleBenefits.length === 6 && (idx === 0 || idx === 5)
                ? 'md:col-span-3'
                : visibleBenefits.length === 6
                ? 'md:col-span-3 lg:col-span-2'
                : 'md:col-span-3';

            return (
              <motion.div
                key={item.number}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className={`${spanClass} h-full`}
              >
                <MotionTiltCard maxTilt={3.5} className="rounded-2xl">
                  <article className="h-full hubs-glass p-6 rounded-2xl border flex flex-col justify-between gap-5 shadow-sm hover:shadow-lg transition-shadow">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-mono-tabular font-semibold text-slate-600 dark:text-slate-300">
                          {item.number} · {item.audience}
                        </span>
                        <span className="w-11 h-11 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center shrink-0 shadow-xs">
                          <BenefitEmblem number={item.number} />
                        </span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <p className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-xs font-medium text-slate-600 dark:text-slate-300">
                      Hiệu quả: {item.impact}
                    </p>
                  </article>
                </MotionTiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
