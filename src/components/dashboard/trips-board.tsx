'use client';

import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Check,
  Handshake,
  Send,
  Star,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { fadeUp, popIn, staggerChildren } from '@/lib/motion';

import AirlineMark from '@/components/dashboard/airline-mark';

import { formatNaira, MOCK_TRIPS, TripStatus } from '@/constant/mock-data';

const COLUMNS: { status: TripStatus; label: string; icon: typeof Star }[] = [
  { status: 'watching', label: 'Watching', icon: Star },
  { status: 'ready', label: 'Ready to book', icon: Send },
  { status: 'booked', label: 'Booked', icon: Handshake },
  { status: 'completed', label: 'Completed', icon: Check },
];

/**
 * Trips kanban (README §7.4) — columns sweep in left to right,
 * cards cascade inside their column, cards lift softly on hover.
 */
const TripsBoard = () => {
  return (
    <motion.div
      variants={staggerChildren(0.08)}
      initial='hidden'
      animate='visible'
      className='flex h-full min-w-max gap-4'
    >
      {COLUMNS.map((column) => {
        const trips = MOCK_TRIPS.filter(
          (trip) => trip.status === column.status,
        );

        return (
          <motion.section
            key={column.status}
            variants={fadeUp}
            className='flex h-full w-[280px] shrink-0 flex-col rounded-lg border border-border bg-card'
          >
            {/* Column header */}
            <div className='flex items-center gap-2 px-4 py-3'>
              <column.icon
                className='size-4 text-muted-foreground'
                strokeWidth={1.5}
              />
              <span className='overline text-foreground'>{column.label}</span>
              <motion.span
                variants={popIn}
                className='flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-xs text-muted-foreground tabular-nums'
              >
                {trips.length}
              </motion.span>
            </div>

            {/* Cards */}
            <motion.div
              variants={staggerChildren(0.06, 0.1)}
              className='flex flex-1 flex-col gap-3 overflow-y-auto px-3 pb-3'
            >
              {trips.length === 0 ? (
                <motion.div
                  variants={fadeUp}
                  className='flex flex-1 items-center justify-center rounded-lg border border-dashed border-border'
                >
                  <p className='small'>Drop flights here</p>
                </motion.div>
              ) : (
                trips.map((trip) => (
                  <motion.article
                    key={trip.id}
                    variants={fadeUp}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.15 }}
                    className='cursor-pointer rounded-lg border border-border bg-card p-4 transition-colors duration-150 hover:border-foreground/20'
                  >
                    <div className='flex items-start gap-2.5'>
                      <AirlineMark
                        code={trip.airlineCode}
                        className='size-7 text-[10px]'
                      />
                      <div className='min-w-0'>
                        <p className='text-[15px] font-semibold text-foreground tabular-nums'>
                          {trip.fromCode} → {trip.toCode}
                        </p>
                        <p className='small truncate'>
                          {trip.airline} · {trip.date}
                        </p>
                      </div>
                    </div>

                    <p className='mt-3 flex items-center gap-1.5'>
                      <span className='price-sm'>
                        {formatNaira(trip.price)}
                      </span>
                      {trip.delta && (
                        <span
                          className={cn(
                            'inline-flex items-center gap-0.5 text-[13px]',
                            trip.delta.direction === 'down'
                              ? 'text-success'
                              : 'text-destructive',
                          )}
                        >
                          {trip.delta.direction === 'down' ? (
                            <ArrowDown className='size-3' />
                          ) : (
                            <ArrowUp className='size-3' />
                          )}
                          {trip.delta.text}
                        </span>
                      )}
                    </p>

                    <p className='caption mt-2 flex items-center gap-1'>
                      <Calendar className='size-3' strokeWidth={1.5} />
                      Updated {trip.updated}
                    </p>
                  </motion.article>
                ))
              )}
            </motion.div>
          </motion.section>
        );
      })}
    </motion.div>
  );
};

export default TripsBoard;
