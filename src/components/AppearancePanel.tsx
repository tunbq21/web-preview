import React, { useEffect } from 'react';
import { Monitor, Moon, RotateCcw, Smartphone, Sun, X, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACCENT_PRESETS } from '../data/appearance';
import type { AppearancePreferences, ThemeMode } from '../types/hubs';
import { isHapticsSupported, triggerHaptic } from '../utils/haptics';

interface AppearancePanelProps {
  open: boolean;
  onClose: () => void;
  preferences: AppearancePreferences;
  onSelectMode: (mode: ThemeMode) => void;
  onSelectPreset: (presetId: string) => void;
  onChangeCustomColors: (primary: string, accent: string) => void;
  onToggleHaptics: (enabled: boolean) => void;
  onReset: () => void;
}

export const AppearancePanel: React.FC<AppearancePanelProps> = ({
  open,
  onClose,
  preferences,
  onSelectMode,
  onSelectPreset,
  onChangeCustomColors,
  onToggleHaptics,
  onReset,
}) => {
  const hapticsSupported = isHapticsSupported();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const modes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: 'Sáng', icon: <Sun className="w-4 h-4" aria-hidden="true" /> },
    { id: 'dark', label: 'Tối', icon: <Moon className="w-4 h-4" aria-hidden="true" /> },
    { id: 'system', label: 'Hệ thống', icon: <Monitor className="w-4 h-4" aria-hidden="true" /> },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appearance-panel-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full md:w-[420px] max-h-[88vh] md:max-h-full overflow-y-auto bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-t-3xl md:rounded-none md:border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
          >
            {/* Mobile grab handle */}
            <div className="md:hidden pt-3 pb-1 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-10">
              <div>
                <h2 id="appearance-panel-title" className="text-lg font-bold tracking-tight">
                  Tùy chỉnh giao diện
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lưu tự động vào trình duyệt cho các lần truy cập sau
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng tùy chỉnh giao diện"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-7 flex-1">
              {/* Theme Mode */}
              <section aria-labelledby="theme-mode-heading">
                <h3 id="theme-mode-heading" className="text-sm font-semibold mb-3">
                  Chế độ hiển thị
                </h3>
                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                  {modes.map((item) => {
                    const active = preferences.mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          triggerHaptic('light', preferences.hapticsEnabled);
                          onSelectMode(item.id);
                        }}
                        className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Accent Presets */}
              <section aria-labelledby="preset-colors-heading">
                <h3 id="preset-colors-heading" className="text-sm font-semibold mb-3">
                  Bảng màu chủ đạo
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {ACCENT_PRESETS.map((preset) => {
                    const active = preferences.presetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          triggerHaptic('light', preferences.hapticsEnabled);
                          onSelectPreset(preset.id);
                        }}
                        className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                          active
                            ? 'border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800/70'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="flex items-center -space-x-1 shrink-0">
                            <span
                              className="w-4 h-4 rounded-full border border-white dark:border-slate-900"
                              style={{ backgroundColor: preset.primary }}
                            />
                            <span
                              className="w-4 h-4 rounded-full border border-white dark:border-slate-900"
                              style={{ backgroundColor: preset.accent }}
                            />
                          </span>
                          <span className="text-xs font-semibold truncate">{preset.name}</span>
                        </div>
                        {active && (
                          <Check className="w-4 h-4 shrink-0 text-slate-900 dark:text-white" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Custom Color Pickers */}
              <section aria-labelledby="custom-colors-heading">
                <div className="flex items-center justify-between mb-3">
                  <h3 id="custom-colors-heading" className="text-sm font-semibold">
                    Tùy chọn màu riêng
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Xem trước trực tiếp</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Màu chính (Primary)
                    </span>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={preferences.primaryColor}
                        onChange={(e) =>
                          onChangeCustomColors(e.target.value, preferences.accentColor)
                        }
                        className="w-9 h-9 rounded-lg border-0 bg-transparent cursor-pointer p-0"
                        aria-label="Chọn màu chính"
                      />
                      <span className="font-mono-tabular text-xs uppercase text-slate-700 dark:text-slate-300">
                        {preferences.primaryColor}
                      </span>
                    </div>
                  </label>

                  <label className="flex flex-col gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Màu nhấn (Accent)
                    </span>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={preferences.accentColor}
                        onChange={(e) =>
                          onChangeCustomColors(preferences.primaryColor, e.target.value)
                        }
                        className="w-9 h-9 rounded-lg border-0 bg-transparent cursor-pointer p-0"
                        aria-label="Chọn màu nhấn"
                      />
                      <span className="font-mono-tabular text-xs uppercase text-slate-700 dark:text-slate-300">
                        {preferences.accentColor}
                      </span>
                    </div>
                  </label>
                </div>
              </section>

              {/* Live Preview Box */}
              <section aria-labelledby="live-preview-heading">
                <h3 id="live-preview-heading" className="text-sm font-semibold mb-3">
                  Mẫu hiển thị nhanh
                </h3>
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Homies đa năng · Ghế H-W01</span>
                    <span className="font-mono-tabular">09:00 – 11:30</span>
                  </div>
                  <p className="text-sm font-semibold">
                    Chạm QR – Giữ chỗ thật, học hết mình
                  </p>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--hubs-primary)',
                        color: 'var(--hubs-primary-contrast)',
                      }}
                    >
                      Nút chính
                    </span>
                    <span
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--hubs-accent)',
                        color: 'var(--hubs-accent-contrast)',
                      }}
                    >
                      Điểm nhấn
                    </span>
                  </div>
                </div>
              </section>

              {/* Haptic Feedback Toggle */}
              <section aria-labelledby="haptics-heading">
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                      <h3 id="haptics-heading" className="text-sm font-semibold">
                        Phản hồi rung (Haptics)
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {hapticsSupported
                        ? 'Thiết bị hỗ trợ Web Vibration API khi chạm chọn ghế hoặc xác nhận vé.'
                        : 'Trình duyệt/thiết bị hiện tại không hỗ trợ rung; các thao tác vẫn hoạt động bình thường.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.hapticsEnabled}
                    aria-label="Bật hoặc tắt phản hồi rung"
                    onClick={() => {
                      const next = !preferences.hapticsEnabled;
                      onToggleHaptics(next);
                      if (next) triggerHaptic('medium', true);
                    }}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                      preferences.hapticsEnabled ? '' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                    style={
                      preferences.hapticsEnabled
                        ? { backgroundColor: 'var(--hubs-primary)' }
                        : undefined
                    }
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                        preferences.hapticsEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </section>
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-white dark:bg-slate-900 sticky bottom-0 pb-safe">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light', preferences.hapticsEnabled);
                  onReset();
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Khôi phục mặc định</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2 rounded-xl text-xs font-semibold transition-opacity hover:opacity-95"
                style={{
                  backgroundColor: 'var(--hubs-primary)',
                  color: 'var(--hubs-primary-contrast)',
                }}
              >
                Áp dụng
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
