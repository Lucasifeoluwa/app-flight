import type { Transition, Variants } from 'motion/react';

/**
 * NaijaFlight motion system.
 * One easing family, three durations, gentle staggers. Motion communicates
 * hierarchy and causality — it never decorates. No bounces, no overshoot.
 */

/** Signature ease — fast start, long calm settle. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  /** Color/opacity micro-feedback */
  micro: 0.15,
  /** Standard state changes (expand, swap) */
  standard: 0.25,
  /** Entrance choreography */
  entrance: 0.45,
} as const;

export const enterTransition: Transition = {
  duration: DUR.entrance,
  ease: EASE_OUT,
};

/** Fade + gentle rise. The default way anything enters the stage. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: enterTransition,
  },
};

/** Container that reveals children one after another. */
export const staggerChildren = (stagger = 0.055, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Subtle scale-in for badges, dots, and small accents. */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DUR.standard, ease: EASE_OUT },
  },
};

/** Micro press feedback for buttons and chips. */
export const pressable = {
  whileTap: { scale: 0.97 },
  transition: { duration: DUR.micro, ease: EASE_OUT },
} as const;
