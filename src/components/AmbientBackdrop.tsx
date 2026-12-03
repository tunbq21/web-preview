import React, { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { MEDIA_CONFIG } from '../data/media';
import { prefersReducedMotion } from '../utils/haptics';

const FLOATING_MOTES = [
  { id: 'm1', left: '10%', top: '18%', size: 6, dur: 11, delay: 0, tone: 'primary' },
  { id: 'm2', left: '22%', top: '68%', size: 4, dur: 14, delay: 1.2, tone: 'accent' },
  { id: 'm3', left: '34%', top: '32%', size: 5, dur: 12, delay: 0.6, tone: 'light' },
  { id: 'm4', left: '48%', top: '78%', size: 7, dur: 15, delay: 2.1, tone: 'primary' },
  { id: 'm5', left: '58%', top: '22%', size: 4, dur: 10, delay: 1.7, tone: 'accent' },
  { id: 'm6', left: '68%', top: '54%', size: 6, dur: 13, delay: 0.9, tone: 'light' },
  { id: 'm7', left: '78%', top: '16%', size: 5, dur: 16, delay: 2.6, tone: 'primary' },
  { id: 'm8', left: '88%', top: '64%', size: 6, dur: 12, delay: 0.4, tone: 'accent' },
  { id: 'm9', left: '15%', top: '46%', size: 4, dur: 15, delay: 3.1, tone: 'light' },
  { id: 'm10', left: '82%', top: '38%', size: 5, dur: 11, delay: 1.5, tone: 'primary' },
];

export const AmbientBackdrop: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.16]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 70, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 70, damping: 24 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -14;
      pointerX.set(nx);
      pointerY.set(ny);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [pointerX, pointerY]);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left pointer-events-none no-print"
        style={{
          scaleX: smoothProgress,
          background: 'linear-gradient(90deg, var(--hubs-primary), var(--hubs-accent))',
        }}
      />

      {/* Fixed Image Background + Mouse/Scroll 3D Parallax + Luminous Motes */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none no-print"
      >
        <motion.div
          style={{
            y: bgY,
            scale: bgScale,
            x: smoothPointerX,
            translateY: smoothPointerY,
          }}
          className="absolute -inset-4 w-[calc(100%+2rem)] h-[118%]"
        >
          <img
            src={MEDIA_CONFIG.heroImageUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85 dark:opacity-55 filter blur-[2px] saturate-110"
          />
        </motion.div>

        {/* Adaptive light/dark translucent scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-100/76 via-slate-50/70 to-slate-100/84 dark:from-slate-950/84 dark:via-slate-950/76 dark:to-slate-950/88" />

        {/* Subtle animated ambient color washes */}
        <motion.div
          animate={{
            x: [0, 32, -14, 0],
            y: [0, -22, 18, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full opacity-20 dark:opacity-25 blur-3xl"
          style={{ backgroundColor: 'var(--hubs-primary)' }}
        />
        <motion.div
          animate={{
            x: [0, -28, 20, 0],
            y: [0, 26, -16, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[42%] -right-24 w-[440px] h-[440px] rounded-full opacity-15 dark:opacity-20 blur-3xl"
          style={{ backgroundColor: 'var(--hubs-accent)' }}
        />

        {/* Fernhollow-style floating luminous motes */}
        {FLOATING_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            animate={{
              y: [0, -28, 8, 0],
              x: [0, 12, -10, 0],
              opacity: [0.18, 0.72, 0.28, 0.18],
              scale: [0.9, 1.25, 0.95, 0.9],
            }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full blur-[0.5px]"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              backgroundColor:
                mote.tone === 'primary'
                  ? 'var(--hubs-primary)'
                  : mote.tone === 'accent'
                  ? 'var(--hubs-accent)'
                  : '#ffffff',
            }}
          />
        ))}
      </div>
    </>
  );
};
