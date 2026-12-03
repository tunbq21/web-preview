import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FeatureEmblem } from '../components/FeatureEmblems';
import { MotionTiltCard } from '../components/MotionTiltCard';
import { PRODUCT_FEATURES } from '../data/project';
import { triggerHaptic } from '../utils/haptics';

interface FeaturesSectionProps {
  hapticsEnabled: boolean;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ hapticsEnabled }) => {
  const [filterMode, setFilterMode] = useState<'all' | 'frontend-demo' | 'requires-backend'>('all');

  const items = PRODUCT_FEATURES.filter((feat) => {
    if (filterMode === 'all') return true;
    return feat.deliveryMode === filterMode;
  });

  return (
    <section
      id="tinh-nang"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60 hubs-section-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.36 }}
            className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl"
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              03. Năng lực hệ thống & Phạm vi kỹ thuật
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Tính năng chính của HUBS và ranh giới giữa bản Demo với Backend thực tế
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Website minh họa trọn vẹn trải nghiệm giao diện người dùng và lưu trữ cục bộ bằng LocalStorage, đồng thời nêu rõ các hạng mục cần máy chủ tập trung khi triển khai toàn trường.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Phân loại phạm vi tính năng"
            className="inline-flex flex-wrap items-center p-1.5 rounded-2xl hubs-glass border self-start lg:self-auto gap-1"
          >
            {(
              [
                { id: 'all', label: 'Tất cả tính năng' },
                { id: 'frontend-demo', label: 'Hoạt động trên Demo' },
                { id: 'requires-backend', label: 'Cần Backend thật' },
              ] as const
            ).map((tab) => {
              const active = filterMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setFilterMode(tab.id);
                  }}
                  className={`relative min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="features-filter-pill"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {items.map((feature, idx) => {
            const isFrontend = feature.deliveryMode === 'frontend-demo';
            return (
              <motion.div
                key={feature.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <MotionTiltCard maxTilt={3.5} className="rounded-2xl">
                  <article className="h-full hubs-glass rounded-2xl border p-6 flex flex-col justify-between gap-4 shadow-sm hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <FeatureEmblem featureId={feature.id} />
                      <div className="space-y-1 min-w-0">
                        <p
                          className="text-xs font-semibold"
                          style={{
                            color: isFrontend ? 'var(--hubs-primary)' : 'var(--hubs-accent)',
                          }}
                        >
                          {isFrontend
                            ? 'Phạm vi: Frontend Demo (LocalStorage)'
                            : 'Phạm vi: Cần Backend tập trung'}
                        </p>
                        <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                          {feature.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {feature.description}
                    </p>

                    <p className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {feature.deliveryNote}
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
