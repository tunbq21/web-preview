import React from 'react';
import { HubsLogo } from './HubsLogo';
import { NAV_LINKS } from './Navbar';
import { PROJECT_INFO } from '../data/project';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl pb-20 md:pb-10 pt-12 border-t border-slate-200/70 dark:border-slate-800/70 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <HubsLogo />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {PROJECT_INFO.slogan}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              {PROJECT_INFO.fullName} — Dự án môn học {PROJECT_INFO.courseClass}, thực hiện bởi {PROJECT_INFO.teamName} tại {PROJECT_INFO.institution}.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">
              Điều hướng nhanh
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs text-slate-600 dark:text-slate-400">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">
              Thông tin liên hệ
            </h3>
            <p>{PROJECT_INFO.address}</p>
            <p className="font-mono-tabular">{PROJECT_INFO.phonePlaceholder}</p>
            <p className="break-all">{PROJECT_INFO.emailPlaceholder}</p>
            <a
              href={PROJECT_INFO.fanpagePlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block underline hover:text-slate-950 dark:hover:text-white"
            >
              Fanpage dự án (Mẫu)
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © 2026 {PROJECT_INFO.codeName} · {PROJECT_INFO.teamName} · {PROJECT_INFO.courseClass} · ULIS – ĐHQGHN.
          </p>
          <p>Phiên bản trình diễn giao diện & đặt chỗ Demo trên trình duyệt.</p>
        </div>
      </div>
    </footer>
  );
};
