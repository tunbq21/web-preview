import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Pause, Play, QrCode } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CulturalCornerOrnaments, HeritageWatermark } from '../components/CulturalMotifs';
import { HubsLogo } from '../components/HubsLogo';
import { MotionTiltCard } from '../components/MotionTiltCard';
import { ResilientImage } from '../components/ResilientImage';
import { MEDIA_CONFIG } from '../data/media';
import { PROJECT_INFO } from '../data/project';
import { STUDY_ROOMS } from '../data/rooms';
import type { RoomStats } from '../hooks/useBookingStore';
import type { RoomId } from '../types/hubs';
import { prefersReducedMotion, triggerHaptic } from '../utils/haptics';

interface HeroSectionProps {
  hapticsEnabled: boolean;
  getRoomStats: (roomId: RoomId) => RoomStats;
  onQuickSelectRoom: (roomId: RoomId) => void;
}

const GUIDED_FLOW_STEPS = [
  {
    step: '01',
    title: 'Quét mã QR tại bàn hoặc mở web',
    detail: 'Nhận diện ngay Homies đa năng, Phòng C3 hoặc Phòng B2.',
    badge: '10 giây tìm chỗ',
  },
  {
    step: '02',
    title: 'Xem sơ đồ chỗ trống trực quan',
    detail: 'Lọc nhanh bàn có ổ cắm, gần cửa sổ hoặc bàn nhóm 4–6 người.',
    badge: '3 trạng thái rõ ràng',
  },
  {
    step: '03',
    title: 'Đặt khung giờ tối đa 3 giờ',
    detail: 'Xác thực email @vnu.edu.vn và MSSV để giữ bàn minh bạch.',
    badge: 'Giới hạn 3 giờ/lượt',
  },
  {
    step: '04',
    title: 'Nhận vé QR & check-in trong 15 phút',
    detail: 'Loại bỏ tình trạng ghế trống ảo, sẵn sàng học hết mình.',
    badge: 'Check-in 15 phút',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  hapticsEnabled,
  getRoomStats,
  onQuickSelectRoom,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % GUIDED_FLOW_STEPS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const currentStep = GUIDED_FLOW_STEPS[activeStepIndex];

  return (
    <section
      id="top"
      className="relative pt-8 pb-14 md:pt-14 md:pb-20 border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Frosted Card with Mask Reveal & Guided Flow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden lg:col-span-7 hubs-glass rounded-3xl border p-6 sm:p-9 shadow-xl flex flex-col justify-between space-y-7"
          >
            <CulturalCornerOrnaments subtle />
            <HeritageWatermark className="absolute -right-12 -bottom-12 w-64 h-64" />
            <div className="relative z-10 space-y-5">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                <HubsLogo showWordmark={false} size="lg" />
                <span>{PROJECT_INFO.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>{PROJECT_INFO.teamName}</span>
                <span aria-hidden="true">·</span>
                <span>{PROJECT_INFO.courseClass}</span>
              </motion.div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '35%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.62, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]"
                  style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.55rem)' }}
                >
                  {PROJECT_INFO.slogan}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl"
              >
                {PROJECT_INFO.shortDescription}
              </motion.p>

              {/* Fernhollow-inspired Guided Interactive Step Preview + Progress Meter */}
              <div
                onMouseEnter={() => setAutoPlay(false)}
                className="rounded-2xl border border-slate-200/75 dark:border-slate-700/65 bg-white/55 dark:bg-slate-950/45 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {GUIDED_FLOW_STEPS.map((item, idx) => {
                      const active = idx === activeStepIndex;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => {
                            triggerHaptic('light', hapticsEnabled);
                            setAutoPlay(false);
                            setActiveStepIndex(idx);
                          }}
                          aria-label={`Bước ${item.step}: ${item.title}`}
                          className={`min-h-[32px] px-2.5 rounded-lg font-mono-tabular text-[11px] font-bold transition-colors ${
                            active
                              ? 'shadow-xs'
                              : 'text-slate-500 dark:text-slate-400 hover:bg-white/70 dark:hover:bg-slate-800/70'
                          }`}
                          style={
                            active
                              ? {
                                  backgroundColor: 'var(--hubs-primary)',
                                  color: 'var(--hubs-primary-contrast)',
                                }
                              : undefined
                          }
                        >
                          {item.step}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('light', hapticsEnabled);
                      setAutoPlay((prev) => !prev);
                    }}
                    aria-label={autoPlay ? 'Tạm dừng mô phỏng bước' : 'Chạy tiếp mô phỏng bước'}
                    className="min-h-[32px] px-2.5 rounded-lg text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800/70 inline-flex items-center gap-1"
                  >
                    {autoPlay ? (
                      <>
                        <Pause className="w-3 h-3" aria-hidden="true" />
                        <span>Tự chạy</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" aria-hidden="true" />
                        <span>Phát lại</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="min-h-[46px] flex items-center justify-between gap-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep.step}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-0.5"
                    >
                      <p className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: 'var(--hubs-accent)' }}
                          aria-hidden="true"
                        />
                        <span>{currentStep.title}</span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {currentStep.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Progress meter */}
                <div className="h-1 w-full rounded-full bg-slate-200/80 dark:bg-slate-800/80 overflow-hidden">
                  <motion.div
                    key={`${activeStepIndex}-${autoPlay ? 'run' : 'stop'}`}
                    initial={{ scaleX: autoPlay ? 0 : (activeStepIndex + 1) / GUIDED_FLOW_STEPS.length }}
                    animate={{
                      scaleX: autoPlay ? 1 : (activeStepIndex + 1) / GUIDED_FLOW_STEPS.length,
                    }}
                    transition={{
                      duration: autoPlay ? 3.4 : 0.35,
                      ease: 'linear',
                    }}
                    className="h-full origin-left rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, var(--hubs-primary), var(--hubs-accent))',
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <motion.a
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  href="#dat-cho-demo"
                  onClick={() => triggerHaptic('medium', hapticsEnabled)}
                  className="min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2.5 shadow-md whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  <span>Trải nghiệm đặt chỗ</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#van-de-khao-sat"
                  onClick={() => triggerHaptic('light', hapticsEnabled)}
                  className="min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 border border-slate-300/80 dark:border-slate-700/80 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 hover:bg-white/90 dark:hover:bg-slate-800/90 transition-colors whitespace-nowrap"
                >
                  <span>Khám phá dự án</span>
                </motion.a>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {PROJECT_INFO.institution}
              </p>
            </div>
          </motion.div>

          {/* Right 3D Perspective Tilt Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <MotionTiltCard maxTilt={5} className="flex flex-col">
              <div className="relative rounded-3xl overflow-hidden border border-white/65 dark:border-slate-700/65 shadow-2xl bg-slate-900/20 flex-1 min-h-[360px] lg:min-h-[460px] group">
                <ResilientImage
                  src={MEDIA_CONFIG.heroImageUrl}
                  alt={MEDIA_CONFIG.heroImageAlt}
                  eager
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  fallbackTitle="Không gian tự học Homies ULIS"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-950/20 to-transparent" />

                {/* Animated QR Scanner Sweep Indicator */}
                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, 175, 0], opacity: [0.2, 0.75, 0.2] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 left-6 right-6 h-[1.5px] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, var(--hubs-accent), transparent)',
                  }}
                />

                {/* Bottom Frosted Glass Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/84 dark:bg-slate-900/84 backdrop-blur-xl border border-white/60 dark:border-slate-700/70 p-4 shadow-lg">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70 dark:border-slate-700/70">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-4 h-4" style={{ color: 'var(--hubs-accent)' }} aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        Trạng thái Demo theo khu vực
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      3 phòng học
                    </span>
                  </div>

                  <div className="mt-2.5 divide-y divide-slate-200/60 dark:divide-slate-700/60">
                    {STUDY_ROOMS.map((room) => {
                      const stats = getRoomStats(room.id);
                      return (
                        <motion.button
                          key={room.id}
                          type="button"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.14 }}
                          onClick={() => {
                            triggerHaptic('light', hapticsEnabled);
                            onQuickSelectRoom(room.id);
                          }}
                          className="w-full py-2 flex items-center justify-between gap-3 text-left min-h-[40px]"
                        >
                          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {room.name}
                          </span>
                          <span className="flex items-center gap-2 shrink-0 text-xs font-mono-tabular">
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                              {stats.available}/{stats.total} trống
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </MotionTiltCard>
            <p className="mt-2.5 px-1 text-[11px] text-slate-600 dark:text-slate-300">
              Ảnh thực tế không gian Homies ULIS · Số chỗ hiển thị từ dữ liệu Demo cục bộ.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
