import React, { useState } from 'react';
import {
  CalendarCheck,
  Home,
  Menu,
  Moon,
  Palette,
  SlidersHorizontal,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HubsLogo } from './HubsLogo';
import { triggerHaptic } from '../utils/haptics';

interface NavbarProps {
  isDark: boolean;
  hapticsEnabled: boolean;
  onToggleTheme: () => void;
  onOpenAppearance: () => void;
}

export const NAV_LINKS = [
  { href: '#loi-ich', label: 'Lợi ích' },
  { href: '#tinh-nang', label: 'Tính năng' },
  { href: '#hinh-anh-video', label: 'Hình ảnh & Video' },
  { href: '#dat-cho-demo', label: 'Đặt chỗ Demo' },
  { href: '#tham-gia', label: 'Tham gia' },
  { href: '#danh-gia', label: 'Đánh giá' },
  { href: '#ke-hoach', label: 'Kế hoạch' },
  { href: '#doi-ngu', label: 'Đội ngũ' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  hapticsEnabled,
  onToggleTheme,
  onOpenAppearance,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = () => {
    triggerHaptic('light', hapticsEnabled);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-13 md:h-16 border-b border-slate-200/70 dark:border-slate-700/50 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl no-print">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Brand Wordmark only */}
          <a
            href="#top"
            onClick={() => triggerHaptic('light', hapticsEnabled)}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 rounded-lg"
            aria-label="HUBS — Về đầu trang"
          >
            <HubsLogo />
          </a>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden xl:flex items-center gap-4 text-[13px] font-medium text-slate-600 dark:text-slate-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => triggerHaptic('light', hapticsEnabled)}
                className="py-1.5 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 border-b border-transparent hover:border-current"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Compact tablet nav (md..xl) keeps top bar strictly single-line */}
          <nav
            aria-label="Điều hướng rút gọn"
            className="hidden md:flex xl:hidden items-center gap-5 text-[13px] font-medium text-slate-600 dark:text-slate-300"
          >
            <a href="#loi-ich" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0">
              Lợi ích
            </a>
            <a href="#tinh-nang" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0">
              Tính năng
            </a>
            <a href="#dat-cho-demo" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0">
              Đặt chỗ Demo
            </a>
            <a href="#ke-hoach" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0">
              Kế hoạch
            </a>
            <a href="#lien-he" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0">
              Liên hệ
            </a>
          </nav>

          {/* Zone 3: Controls & Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light', hapticsEnabled);
                onToggleTheme();
              }}
              aria-label={isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
              title={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? <Sun className="w-[18px] h-[18px]" aria-hidden="true" /> : <Moon className="w-[18px] h-[18px]" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic('light', hapticsEnabled);
                onOpenAppearance();
              }}
              aria-label="Mở cài đặt giao diện"
              title="Tùy chỉnh giao diện"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Palette className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <a
              href="#dat-cho-demo"
              onClick={() => triggerHaptic('medium', hapticsEnabled)}
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--hubs-primary)',
                color: 'var(--hubs-primary-contrast)',
              }}
            >
              Đặt chỗ ngay
            </a>

            <button
              type="button"
              onClick={() => {
                triggerHaptic('light', hapticsEnabled);
                setDrawerOpen(true);
              }}
              aria-label="Mở danh mục điều hướng"
              className="xl:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 xl:hidden no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Danh mục trang"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between z-10 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                  <HubsLogo />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Đóng danh mục"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
                <nav className="mt-4 flex flex-col gap-1" aria-label="Liên kết nhanh">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={handleNavClick}
                      className="min-h-[44px] px-3 rounded-xl flex items-center text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAppearance();
                  }}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span>Tùy chỉnh giao diện</span>
                </button>
                <a
                  href="#dat-cho-demo"
                  onClick={handleNavClick}
                  className="w-full min-h-[44px] px-4 rounded-xl text-sm font-semibold flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  Đặt chỗ ngay
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bar (keeps total sticky height <= 15% of mobile viewport) */}
      <nav
        aria-label="Thanh điều hướng nhanh trên di động"
        className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe no-print"
      >
        <div className="grid grid-cols-4 h-14 items-center">
          <a
            href="#top"
            onClick={() => triggerHaptic('light', hapticsEnabled)}
            className="min-h-[44px] flex flex-col items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
          >
            <Home className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="text-[10px] font-medium mt-0.5">Tổng quan</span>
          </a>
          <a
            href="#dat-cho-demo"
            onClick={() => triggerHaptic('medium', hapticsEnabled)}
            className="min-h-[44px] flex flex-col items-center justify-center font-semibold"
            style={{ color: 'var(--hubs-primary)' }}
          >
            <CalendarCheck className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="text-[10px] mt-0.5">Đặt chỗ</span>
          </a>
          <a
            href="#tham-gia"
            onClick={() => triggerHaptic('light', hapticsEnabled)}
            className="min-h-[44px] flex flex-col items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
          >
            <Users className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="text-[10px] font-medium mt-0.5">Tham gia</span>
          </a>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light', hapticsEnabled);
              onOpenAppearance();
            }}
            className="min-h-[44px] flex flex-col items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
          >
            <Palette className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="text-[10px] font-medium mt-0.5">Giao diện</span>
          </button>
        </div>
      </nav>
    </>
  );
};
