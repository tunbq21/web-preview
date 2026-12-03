export type HapticPattern = 'light' | 'medium' | 'success' | 'warning' | 'error';

const PATTERNS: Record<HapticPattern, number | number[]> = {
  light: 10,
  medium: 18,
  success: [12, 40, 22],
  warning: [16, 35, 16],
  error: [28, 35, 28],
};

export function isHapticsSupported(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }
  return typeof navigator.vibrate === 'function';
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function triggerHaptic(pattern: HapticPattern, enabled = true): boolean {
  if (!enabled || !isHapticsSupported() || prefersReducedMotion()) {
    return false;
  }
  try {
    return navigator.vibrate(PATTERNS[pattern]);
  } catch {
    return false;
  }
}
