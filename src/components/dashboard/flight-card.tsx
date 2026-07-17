'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { cn } from '@/lib/utils';
import { DUR, EASE_OUT } from '@/lib/motion';

import AirlineMark from '@/components/dashboard/airline-mark';
import { Button } from '@/components/ui/button';

import { Flight, FlightBadge, formatNaira } from '@/constant/mock-data';

const BADGE_STYLES: Record<FlightBadge, string> = {
  Cheapest: 'bg-success-soft text-success',
  Fastest: 'bg-secondary text-foreground',
  'Best Value': 'bg-primary-soft text-primary-soft-foreground',
};

type FlightCardProps = {
  flight: Flight;
};

/**
 * The flagship component (README §8.4). Inline in chat and in panels.
 * White card, hairline border, no shadow, two-action footer.
 * Details expand with animated height; dismissal collapses the card away.
 */
const FlightCard = ({ flight }: FlightCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [watching, setWatching] = useState(false);

  return (
    <AnimatePresence initial={false}>
      {!dismissed && (
        <motion.article
          exit={{
            opacity: 0,
            height: 0,
            marginBottom: 0,
            transition: { duration: 0.3, ease: EASE_OUT },
          }}
          className='w-full overflow-hidden rounded-lg border border-border bg-card p-4 transition-colors duration-150 hover:border-foreground/15'
        >
          {/* Header */}
          <div className='flex items-start gap-3'>
            <AirlineMark code={flight.airlineCode} />
            <div className='min-w-0'>
              <h3 className='h3 truncate'>
                {flight.fromCity} → {flight.toCity}
              </h3>
              <p className='small truncate'>
                {flight.airline} ·{' '}
                {flight.stops === 0
                  ? 'Non-stop'
                  : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}${
                      flight.stopNote ? ` (${flight.stopNote})` : ''
                    }`}{' '}
                · {flight.duration}
              </p>
            </div>
          </div>

          {/* Route line */}
          <div className='mt-4 flex items-center gap-3'>
            <span className='text-[15px] font-semibold tabular-nums text-foreground'>
              {flight.departTime}{' '}
              <span className='font-normal text-muted-foreground'>
                {flight.fromCode}
              </span>
            </span>
            <span className='relative h-px flex-1 overflow-visible bg-border'>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.2 }}
                style={{ originX: 0 }}
                className='absolute inset-0 bg-foreground/25'
              />
              {flight.stops > 0 && (
                <span className='absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted-foreground' />
              )}
            </span>
            <span className='text-[15px] font-semibold tabular-nums text-foreground'>
              {flight.arriveTime}{' '}
              <span className='font-normal text-muted-foreground'>
                {flight.toCode}
              </span>
            </span>
          </div>

          {/* Price row */}
          <p className='mt-3 flex items-center gap-1.5 text-[15px]'>
            <span className='price-sm'>{formatNaira(flight.price)}</span>
            <span className='text-muted-foreground'>
              · {flight.date} · {flight.cabin}
            </span>
          </p>

          {/* Insight */}
          {flight.insight && (
            <p
              className={cn(
                'mt-2 flex items-center gap-1.5 text-[13px]',
                flight.insightTone === 'positive'
                  ? 'text-success'
                  : 'text-muted-foreground',
              )}
            >
              <Sparkles className='size-3.5' strokeWidth={1.5} />
              {flight.insight}
            </p>
          )}

          {/* Badges */}
          {flight.badges.length > 0 && (
            <div className='mt-2 flex gap-1.5'>
              {flight.badges.map((badge) => (
                <span
                  key={badge}
                  className={cn(
                    'rounded-sm px-2 py-0.5 text-[11px] font-medium',
                    BADGE_STYLES[badge],
                  )}
                >
                  {badge}
                </span>
              ))}
            </div>
          )}

          {/* Show details */}
          <button
            type='button'
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className='mt-3 flex w-full items-center justify-between border-t border-border pt-3 text-[15px] text-foreground transition-colors duration-150 hover:text-muted-foreground'
          >
            Show details
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: DUR.standard, ease: EASE_OUT }}
              className='flex'
            >
              <ChevronDown className='size-4' strokeWidth={1.5} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key='details'
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: DUR.standard, ease: EASE_OUT }}
                className='overflow-hidden'
              >
                <dl className='mt-3 flex flex-col gap-2 border-t border-border pt-3'>
                  {[
                    ['Base fare', formatNaira(Math.round(flight.price * 0.82))],
                    [
                      'Taxes & fees',
                      formatNaira(Math.round(flight.price * 0.18)),
                    ],
                    ['Cabin bag', 'Included'],
                    ['Checked bag', '1 × 23kg included'],
                    ['Changes', 'Fee applies'],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className='flex items-center justify-between'
                    >
                      <dt className='small'>{label}</dt>
                      <dd className='text-[13px] tabular-nums text-foreground'>
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className='mt-3 flex gap-2 border-t border-border pt-3'>
            <motion.div whileTap={{ scale: 0.97 }} className='flex-1'>
              <Button
                variant='ghost'
                className='w-full rounded-sm'
                onClick={() => {
                  setDismissed(true);
                  toast('Noted — I will stop suggesting this option.');
                }}
              >
                Not for me
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }} className='flex-1'>
              <Button
                variant='outline'
                className={cn(
                  'w-full rounded-sm transition-colors duration-150',
                  watching && 'border-success/40 text-success',
                )}
                onClick={() => {
                  setWatching((prev) => !prev);
                  toast.success(
                    watching
                      ? 'Removed from Watching.'
                      : `${flight.fromCity} → ${flight.toCity} saved to Watching.`,
                  );
                }}
              >
                <AnimatePresence mode='wait' initial={false}>
                  <motion.span
                    key={watching ? 'watching' : 'watch'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: DUR.micro, ease: EASE_OUT }}
                    className='flex items-center gap-1.5'
                  >
                    {watching && (
                      <Check className='size-3.5' strokeWidth={2} />
                    )}
                    {watching ? 'Watching' : 'Watch'}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </motion.div>
          </div>
        </motion.article>
      )}
    </AnimatePresence>
  );
};

export default FlightCard;
