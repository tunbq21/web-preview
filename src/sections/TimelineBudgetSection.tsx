import React from 'react';
import { CalendarRange, Wallet } from 'lucide-react';
import { motion } from 'motion/react';
import { BudgetDonutChart } from '../components/SurveyCharts';
import { BUDGET_ITEMS, PROJECT_INFO, TIMELINE_PHASES } from '../data/project';

function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
}

export const TimelineBudgetSection: React.FC = () => {
  const totalBudget = BUDGET_ITEMS.reduce((sum, item) => sum + item.amountVnd, 0);

  return (
    <section
      id="ke-hoach"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Timeline */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.36 }}
            className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl"
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              08. Lộ trình triển khai & Dự trù ngân sách
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Kế hoạch thực hiện dự án & Phân bổ ngân sách 5.000.000 VNĐ
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TIMELINE_PHASES.map((phase, idx) => (
              <motion.article
                key={phase.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.36, delay: idx * 0.08 }}
                className="hubs-glass p-6 sm:p-7 rounded-2xl border flex flex-col justify-between gap-5 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="text-xs font-bold"
                      style={{
                        color: idx === 0 ? 'var(--hubs-primary)' : 'var(--hubs-accent)',
                      }}
                    >
                      {phase.phaseLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
                      <CalendarRange className="w-3.5 h-3.5" aria-hidden="true" />
                      {phase.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {phase.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {phase.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          backgroundColor:
                            idx === 0 ? 'var(--hubs-primary)' : 'var(--hubs-accent)',
                        }}
                        aria-hidden="true"
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Budget Table & Visual Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38 }}
          className="rounded-2xl border hubs-glass overflow-hidden shadow-md"
        >
          <div className="p-6 border-b border-slate-200/70 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--hubs-primary) 14%, transparent)',
                  color: 'var(--hubs-primary)',
                }}
              >
                <Wallet className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                  Bảng dự trù kinh phí chi tiết (8 hạng mục)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tổng kinh phí dự kiến: {formatVnd(PROJECT_INFO.totalBudgetVnd)}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">Tổng cộng</p>
              <p
                className="text-xl font-extrabold font-mono-tabular"
                style={{ color: 'var(--hubs-primary)' }}
              >
                {formatVnd(totalBudget)}
              </p>
            </div>
          </div>

          <BudgetDonutChart items={BUDGET_ITEMS} total={totalBudget} />

          {/* Mobile Stacked Cards (readable on 390px without horizontal clipping) */}
          <div className="md:hidden divide-y divide-slate-200/60 dark:divide-slate-700/60">
            {BUDGET_ITEMS.map((item) => {
              const pct = (item.amountVnd / totalBudget) * 100;
              return (
                <div key={item.id} className="p-4 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950 dark:text-white">
                      {item.category}
                    </span>
                    <span className="font-mono-tabular text-sm font-bold text-slate-950 dark:text-white shrink-0">
                      {formatVnd(item.amountVnd)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 text-pretty leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 flex-1 rounded-full bg-slate-200/80 dark:bg-slate-800/80 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: 'var(--hubs-primary)',
                        }}
                      />
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {pct.toFixed(0)}%
                    </span>
                  </div>
                </div>
              );
            })}
            <div className="p-4 bg-white/50 dark:bg-slate-950/40 flex items-center justify-between text-sm font-bold">
              <span className="text-slate-950 dark:text-white">Tổng ngân sách dự kiến</span>
              <span className="font-mono-tabular" style={{ color: 'var(--hubs-primary)' }}>
                {formatVnd(totalBudget)}
              </span>
            </div>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/70 dark:border-slate-700/60 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white/40 dark:bg-slate-950/30">
                  <th className="py-3.5 px-6">Hạng mục</th>
                  <th className="py-3.5 px-4">Nội dung chi</th>
                  <th className="py-3.5 px-4 text-right">Tỷ trọng</th>
                  <th className="py-3.5 px-6 text-right">Thành tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50 dark:divide-slate-700/50 text-sm">
                {BUDGET_ITEMS.map((item) => {
                  const pct = (item.amountVnd / totalBudget) * 100;
                  return (
                    <tr key={item.id} className="hover:bg-white/45 dark:hover:bg-slate-800/35 transition-colors">
                      <td className="py-4 px-6 font-semibold text-slate-950 dark:text-white whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="py-4 px-4 text-slate-700 dark:text-slate-200 min-w-[240px]">
                        <p>{item.description}</p>
                        <div className="mt-2 h-1.5 w-full max-w-[220px] rounded-full bg-slate-200/80 dark:bg-slate-800/80 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full origin-left"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: 'var(--hubs-primary)',
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {pct.toFixed(0)}%
                      </td>
                      <td className="py-4 px-6 text-right font-mono-tabular font-semibold text-slate-950 dark:text-white whitespace-nowrap">
                        {formatVnd(item.amountVnd)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200/70 dark:border-slate-700/60 bg-white/50 dark:bg-slate-950/40 font-bold text-sm">
                  <td className="py-4 px-6 text-slate-950 dark:text-white" colSpan={2}>
                    Tổng ngân sách dự kiến
                  </td>
                  <td className="py-4 px-4 text-right font-mono-tabular text-slate-600 dark:text-slate-300">
                    100%
                  </td>
                  <td
                    className="py-4 px-6 text-right font-mono-tabular"
                    style={{ color: 'var(--hubs-primary)' }}
                  >
                    {formatVnd(totalBudget)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
