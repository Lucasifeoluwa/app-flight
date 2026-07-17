'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { PropsWithChildren } from 'react';

import { DUR, EASE_OUT } from '@/lib/motion';

/**
 * Cross-fades the context panel when navigation changes (README §9.4).
 * The chat spine never re-renders — only this panel moves.
 */
const PanelTransition = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();

  return (
    <AnimatePresence mode='popLayout' initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: DUR.standard, ease: EASE_OUT }}
        className='flex min-h-0 flex-1 flex-col'
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PanelTransition;
