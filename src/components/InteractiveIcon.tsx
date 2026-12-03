import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { MouseEvent, ReactNode, useRef } from 'react';

/**
 * Provides smooth compositor-only magnetic cursor tracking (x, y, rotate)
 * for any icon or icon badge driven by hovering its host card or button.
 */
export function useMagneticIcon(strength = 6, maxRotate = 8) {
  const hostRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);
  const rawScale = useMotionValue(1);

  const springConfig = { stiffness: 360, damping: 20, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const rotate = useSpring(rawRotate, springConfig);
  const scale = useSpring(rawScale, springConfig);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = (hostRef.current ?? e.currentTarget).getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    rawX.set(relX * strength);
    rawY.set(relY * strength);
    rawRotate.set(relX * maxRotate);
    rawScale.set(1.12);
  };

  const onMouseEnter = () => {
    if (prefersReduced) return;
    rawScale.set(1.12);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotate.set(0);
    rawScale.set(1);
  };

  return {
    hostRef,
    iconStyle: prefersReduced ? undefined : { x, y, rotate, scale },
    handlers: {
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
    },
  };
}

interface MagneticIconProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  hoverScale?: number;
  hoverRotate?: number;
}

/**
 * Self-contained interactive icon wrapper that tracks the cursor magnetically
 * and springs smoothly on hover and tap.
 */
export function MagneticIcon({
  children,
  className = 'inline-flex items-center justify-center',
  strength = 4,
  hoverScale = 1.18,
  hoverRotate = -8,
}: MagneticIconProps) {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const springConfig = { stiffness: 400, damping: 18, mass: 0.45 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const rotate = useSpring(rawRotate, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLSpanElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(relX * strength);
    rawY.set(relY * strength);
    rawRotate.set(hoverRotate + relX * 6);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotate.set(0);
  };

  return (
    <motion.span
      style={prefersReduced ? undefined : { x, y, rotate }}
      whileHover={prefersReduced ? undefined : { scale: hoverScale }}
      whileTap={prefersReduced ? undefined : { scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.span>
  );
}
