import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { PROJECT_INFO, SURVEY_STATS } from '../data/project';
import { prefersReducedMotion } from '../utils/haptics';

interface AnimatedNumberProps {
  value: number;
  decimalPlaces?: number;
  prefix?: string;
  suffix: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  decimalPlaces = 0,
  prefix = '',
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 800;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  const formatted =
    decimalPlaces > 0
      ? display.toFixed(decimalPlaces).replace('.', ',')
      : Math.round(display).toString();

  return (
    <span ref={ref} className="font-mono-tabular tabular-nums">
      {prefix ? `${prefix} ` : ''}
      {formatted}
      {suffix}
    </span>
  );
};

export const SurveyProblemsSection: React.FC = () => {
  const primaryProblem = SURVEY_STATS[2];
  const secondaryStats = [SURVEY_STATS[0], SURVEY_STATS[1], SURVEY_STATS[3], SURVEY_STATS[4]];

  return (
    <section
      id="van-de-khao-sat"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60 hubs-section-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Intro + Dominant Stat */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="hubs-glass rounded-2xl border p-6 space-y-3">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                01. Bài toán thực tế từ khảo sát sinh viên ULIS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Tìm một chỗ ngồi phù hợp tại Homies không nên là cuộc đi vòng mất thời gian
              </h2>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                Qua khảo sát thực tế của {PROJECT_INFO.teamName} với{' '}
                <strong className="font-semibold text-slate-950 dark:text-white">
                  115 sinh viên ULIS
                </strong>
                , phần lớn người học thường xuyên ghé Homies nhưng gặp trở ngại lớn khi thiếu thông tin bàn trống theo khu vực.
              </p>
            </div>

            {/* Highlight Stat Block */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.38 }}
              className="hubs-glass p-6 rounded-2xl border shadow-md"
            >
              <div
                className="text-4xl sm:text-5xl font-extrabold tracking-tight"
                style={{ color: 'var(--hubs-accent)' }}
              >
                <AnimatedNumber
                  value={primaryProblem.value}
                  decimalPlaces={primaryProblem.decimalPlaces}
                  suffix={primaryProblem.suffix}
                />
              </div>
              <p className="mt-2 text-base font-semibold text-slate-950 dark:text-white">
                {primaryProblem.label}
              </p>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {primaryProblem.detail}
              </p>
              <div className="mt-4 h-2.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800/80 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full origin-left"
                  style={{ width: '81.7%', backgroundColor: 'var(--hubs-accent)' }}
                />
              </div>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Nguồn: Khảo sát dự án HUBS · n = 115 sinh viên
              </p>
            </motion.div>
          </motion.div>

          {/* Right Asymmetric 2x2 Frosted Glass Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {secondaryStats.map((stat, index) => {
              const isHighlighted = stat.accent === 'primary';
              return (
                <motion.article
                  key={stat.id}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.36, delay: index * 0.06 }}
                  className={`p-6 rounded-2xl border flex flex-col justify-between gap-4 shadow-sm transition-shadow hover:shadow-lg ${
                    isHighlighted
                      ? 'bg-slate-900/85 dark:bg-slate-800/80 backdrop-blur-xl border-slate-700/60 text-white'
                      : 'hubs-glass text-slate-900 dark:text-slate-100'
                  }`}
                >
                  <div className="space-y-2">
                    <div
                      className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                      style={
                        isHighlighted
                          ? { color: '#ffffff' }
                          : { color: 'var(--hubs-primary)' }
                      }
                    >
                      <AnimatedNumber
                        value={stat.value}
                        prefix={stat.prefix}
                        decimalPlaces={stat.decimalPlaces}
                        suffix={stat.suffix}
                      />
                    </div>
                    <h3 className="text-base font-semibold leading-snug">
                      {stat.label}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <p
                      className={`text-sm leading-relaxed ${
                        isHighlighted
                          ? 'text-slate-200'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {stat.detail}
                    </p>
                    <p
                      className={`text-[11px] ${
                        isHighlighted
                          ? 'text-slate-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      Khảo sát sinh viên ULIS (115 phiếu)
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
