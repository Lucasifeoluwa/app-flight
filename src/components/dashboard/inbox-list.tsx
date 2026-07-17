'use client';

import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';

import { cn } from '@/lib/utils';
import { fadeUp, popIn, staggerChildren } from '@/lib/motion';

import AirlineMark from '@/components/dashboard/airline-mark';

import { MOCK_INBOX } from '@/constant/mock-data';

/**
 * Inbox feed (README §7.3) — date groups cascade in, rows stagger,
 * the CTA arrow leans forward on hover.
 */
const InboxList = () => {
  return (
    <motion.div
      variants={staggerChildren(0.08)}
      initial='hidden'
      animate='visible'
      className='flex flex-col gap-6'
    >
      {MOCK_INBOX.map((group) => (
        <motion.section key={group.date} variants={fadeUp}>
          <p className='pb-2 text-[13px]'>
            <span className='font-medium text-foreground'>{group.date}</span>{' '}
            <span className='text-muted-foreground'>
              · {group.items.length} items
            </span>
          </p>

          <div className='overflow-hidden rounded-lg border border-border bg-card'>
            <motion.div variants={staggerChildren(0.05)}>
              {group.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className={cn(
                    'group flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-secondary/50',
                    index > 0 && 'border-t border-border',
                  )}
                >
                  {item.unread ? (
                    <motion.span
                      variants={popIn}
                      className='size-1.5 shrink-0 rounded-full bg-primary'
                      aria-label='Unread'
                    />
                  ) : (
                    <span className='size-1.5 shrink-0' />
                  )}

                  <AirlineMark code={item.airlineCode} />

                  <div className='min-w-0 flex-1'>
                    <p className='truncate text-[15px] font-medium text-foreground'>
                      {item.title}
                    </p>
                    <p className='small truncate'>
                      {item.meta}
                      {item.delta && (
                        <>
                          {' · '}
                          <span
                            className={cn(
                              'inline-flex items-center gap-0.5',
                              item.delta.direction === 'down'
                                ? 'text-success'
                                : 'text-destructive',
                            )}
                          >
                            {item.delta.direction === 'down' ? (
                              <ArrowDown className='inline size-3' />
                            ) : (
                              <ArrowUp className='inline size-3' />
                            )}
                            {item.delta.text}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    type='button'
                    className='flex h-8 shrink-0 items-center gap-1 rounded-sm border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary'
                  >
                    Review deal
                    <ArrowRight
                      className='size-3.5 transition-transform duration-200 group-hover:translate-x-0.5'
                      strokeWidth={1.5}
                    />
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      ))}
    </motion.div>
  );
};

export default InboxList;
