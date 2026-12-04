import React from 'react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS, TEAM_METADATA } from '../data/team';

export const TeamSection: React.FC = () => {
  return (
    <section
      id="doi-ngu"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60 hubs-section-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              09. Đội ngũ thực hiện · {TEAM_METADATA.groupName}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Thành viên dự án HUBS ({TEAM_METADATA.className})
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {TEAM_METADATA.note}
            </p>
          </div>
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {TEAM_METADATA.university}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.map((member, idx) => {
            const toneColor =
              member.accentTone === 'accent' ? 'var(--hubs-accent)' : 'var(--hubs-primary)';

            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
                className="hubs-glass p-5 rounded-2xl border flex flex-col justify-between gap-4 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    {/* Custom geometric avatar crest */}
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-800/80"
                      aria-hidden="true"
                    >
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <circle cx="14" cy="10" r="4.5" stroke={toneColor} strokeWidth="2" fill={toneColor} fillOpacity="0.14" />
                        <path d="M6.5 23C7.5 18.8 10.4 17 14 17C17.6 17 20.5 18.8 21.5 23" stroke={toneColor} strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
                      #{member.slotNumber}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">
                      {member.fullName}
                    </h3>
                    <p className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      MSSV: {member.studentId}
                    </p>
                    <p
                      className="text-xs font-semibold mt-1"
                      style={{ color: toneColor }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
                  {member.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
