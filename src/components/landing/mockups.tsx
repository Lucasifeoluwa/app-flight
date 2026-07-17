'use client';

import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Handshake,
  Inbox,
  Mic,
  Phone,
  Plane,
  Plus,
  Send,
  Sparkles,
  Star,
} from 'lucide-react';
import Image from 'next/image';
import { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { EASE_OUT, fadeUp, staggerChildren } from '@/lib/motion';

/*
 * ============================================================
 *  ARTISTIC DASHBOARD SNIPS
 * ============================================================
 *  Each mockup below is a LIVE miniature of the real dashboard,
 *  rendered with the same design tokens. To swap any of them for
 *  a real screenshot, drop a PNG into:
 *
 *    public/images/snips/hero-chat.png     (~900×620)
 *    public/images/snips/inbox.png         (~800×500)
 *    public/images/snips/trips.png         (~800×500)
 *
 *  …then pass `src='/images/snips/hero-chat.png'` to <BrowserFrame>
 *  where it is used in landing.tsx. The frame renders the image
 *  instead of the live miniature automatically.
 * ============================================================
 */

/** Browser-style frame that wraps a snip (live mockup or image). */
export const BrowserFrame = ({
  children,
  src,
  alt,
  className,
}: {
  children?: ReactNode;
  src?: string;
  alt?: string;
  className?: string;
}) => (
  <div
    className={cn(
      'overflow-hidden rounded-xl border border-border bg-card',
      className,
    )}
  >
    {/* Title bar */}
    <div className='flex h-9 items-center gap-1.5 border-b border-border bg-background px-4'>
      <span className='size-2.5 rounded-full bg-border' />
      <span className='size-2.5 rounded-full bg-border' />
      <span className='size-2.5 rounded-full bg-border' />
      <span className='mx-auto flex h-5 items-center rounded-full bg-muted px-3 text-[10px] text-muted-foreground'>
        app.naijaflight.com
      </span>
      <span className='w-12' />
    </div>
    {src ? (
      <Image
        src={src}
        alt={alt ?? 'NaijaFlight dashboard'}
        width={1200}
        height={760}
        className='w-full'
      />
    ) : (
      children
    )}
  </div>
);

/** Miniature flight card, as seen in the real chat. */
const MiniFlightCard = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    className='rounded-lg border border-border bg-card p-3.5'
  >
    <div className='flex items-center gap-2.5'>
      <span className='flex size-7 items-center justify-center rounded-sm border border-border bg-card text-[9px] font-medium text-muted-foreground'>
        AP
      </span>
      <div>
        <p className='text-[13px] font-semibold text-foreground'>
          Lagos → Abuja
        </p>
        <p className='text-[11px] text-muted-foreground'>
          Air Peace · Non-stop · 1h 20m
        </p>
      </div>
    </div>

    <div className='mt-3 flex items-center gap-2'>
      <span className='text-[12px] font-semibold tabular-nums'>
        08:45 <span className='font-normal text-muted-foreground'>LOS</span>
      </span>
      <span className='relative h-px flex-1 bg-border'>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: delay + 0.3 }}
          style={{ originX: 0 }}
          className='absolute inset-0 bg-foreground/25'
        />
      </span>
      <span className='text-[12px] font-semibold tabular-nums'>
        10:05 <span className='font-normal text-muted-foreground'>ABV</span>
      </span>
    </div>

    <p className='mt-2.5 text-[13px]'>
      <span className='font-semibold tabular-nums'>₦124,500</span>
      <span className='text-muted-foreground'> · Fri, Jul 17 · Economy</span>
    </p>

    <p className='mt-1.5 flex items-center gap-1 text-[11px] text-success'>
      <Sparkles className='size-3' strokeWidth={1.5} />
      ₦8,000 cheaper than yesterday
    </p>

    <div className='mt-2 flex gap-1.5'>
      <span className='rounded-sm bg-success-soft px-1.5 py-0.5 text-[9px] font-medium text-success'>
        Cheapest
      </span>
      <span className='rounded-sm bg-primary-soft px-1.5 py-0.5 text-[9px] font-medium text-primary-soft-foreground'>
        Best Value
      </span>
    </div>

    <div className='mt-3 flex gap-2 border-t border-border pt-2.5'>
      <span className='flex h-7 flex-1 items-center justify-center rounded-sm text-[11px] text-foreground'>
        Not for me
      </span>
      <span className='flex h-7 flex-1 items-center justify-center rounded-sm border border-border text-[11px] font-medium text-foreground'>
        Watch
      </span>
    </div>
  </motion.div>
);

/** SNIP 1 — the conversation. Ask in plain language, get flight cards. */
export const MiniChat = () => (
  <div className='flex h-full flex-col bg-background p-5'>
    <motion.div
      variants={staggerChildren(0.5)}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, margin: '-60px' }}
      className='flex flex-1 flex-col gap-3.5'
    >
      {/* User message */}
      <motion.div variants={fadeUp} className='flex justify-end'>
        <p className='max-w-[80%] rounded-lg bg-secondary px-3.5 py-2 text-[13px] text-secondary-foreground'>
          I need to be in Abuja on Friday morning, under ₦150k
        </p>
      </motion.div>

      {/* AI reply */}
      <motion.p variants={fadeUp} className='text-[13px] text-card-foreground'>
        Found 12 options — this one is worth your money:
      </motion.p>

      <MiniFlightCard delay={1.1} />
    </motion.div>

    {/* Input bar */}
    <div className='mt-4 flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-2'>
      <Plus className='size-3.5 text-muted-foreground' strokeWidth={1.5} />
      <span className='flex-1 text-[12px] text-muted-foreground/60'>
        Ask NaijaFlight anything…
      </span>
      <Mic className='size-3.5 text-muted-foreground' strokeWidth={1.5} />
      <span className='flex size-6 items-center justify-center rounded-full bg-primary'>
        <Phone className='size-3 text-primary-foreground' strokeWidth={1.5} />
      </span>
    </div>
  </div>
);

const MINI_INBOX_ROWS = [
  {
    code: 'BA',
    title: 'Lagos → London from ₦682,500',
    meta: 'British Airways · Dec 14 · 1 stop',
    delta: '₦45,000',
    unread: true,
  },
  {
    code: 'AP',
    title: 'Lagos → Abuja from ₦124,500',
    meta: 'Air Peace · Jul 17 · Non-stop',
    delta: '₦8,000',
    unread: true,
  },
  {
    code: 'EK',
    title: 'Fare expiring: Lagos → Dubai',
    meta: 'Emirates · Sep 9 · Non-stop',
    unread: false,
  },
];

/** SNIP 2 — the proactive inbox. Deals arrive while you sleep. */
export const MiniInbox = () => (
  <div className='bg-background p-5'>
    <div className='mb-2 flex items-center gap-1.5'>
      <Inbox className='size-3.5 text-muted-foreground' strokeWidth={1.5} />
      <span className='text-[12px] font-medium text-foreground'>Inbox</span>
      <span className='flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-medium text-primary-foreground'>
        3
      </span>
    </div>
    <motion.div
      variants={staggerChildren(0.12)}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, margin: '-60px' }}
      className='overflow-hidden rounded-lg border border-border bg-card'
    >
      {MINI_INBOX_ROWS.map((row, index) => (
        <motion.div
          key={row.title}
          variants={fadeUp}
          className={cn(
            'flex items-center gap-2.5 px-3 py-2.5',
            index > 0 && 'border-t border-border',
          )}
        >
          <span
            className={cn(
              'size-1 shrink-0 rounded-full',
              row.unread ? 'bg-primary' : 'bg-transparent',
            )}
          />
          <span className='flex size-6 shrink-0 items-center justify-center rounded-sm border border-border text-[8px] font-medium text-muted-foreground'>
            {row.code}
          </span>
          <div className='min-w-0 flex-1'>
            <p className='truncate text-[12px] font-medium text-foreground'>
              {row.title}
            </p>
            <p className='truncate text-[10px] text-muted-foreground'>
              {row.meta}
              {row.delta && (
                <span className='text-success'>
                  {' '}
                  · <ArrowDown className='inline size-2.5' /> {row.delta}
                </span>
              )}
            </p>
          </div>
          <span className='flex h-6 shrink-0 items-center gap-0.5 rounded-sm border border-border px-2 text-[10px] font-medium text-foreground'>
            Review
            <ArrowRight className='size-2.5' strokeWidth={1.5} />
          </span>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

const MINI_COLUMNS = [
  {
    icon: Star,
    label: 'Watching',
    cards: [
      { route: 'LOS → LHR', price: '₦682,500', delta: true },
      { route: 'LOS → ABV', price: '₦124,500', delta: true },
    ],
  },
  {
    icon: Send,
    label: 'Ready',
    cards: [{ route: 'LOS → DOH', price: '₦754,000', delta: false }],
  },
  {
    icon: Handshake,
    label: 'Booked',
    cards: [{ route: 'ABV → LOS', price: '₦118,000', delta: false }],
  },
];

/** SNIP 3 — the trips pipeline. From watching to flown. */
export const MiniKanban = () => (
  <div className='bg-background p-5'>
    <motion.div
      variants={staggerChildren(0.12)}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, margin: '-60px' }}
      className='flex gap-2.5'
    >
      {MINI_COLUMNS.map((column) => (
        <motion.div
          key={column.label}
          variants={fadeUp}
          className='flex-1 rounded-lg border border-border bg-card p-2'
        >
          <div className='mb-2 flex items-center gap-1 px-1'>
            <column.icon
              className='size-3 text-muted-foreground'
              strokeWidth={1.5}
            />
            <span className='text-[9px] font-medium tracking-[0.04em] text-muted-foreground uppercase'>
              {column.label}
            </span>
          </div>
          <div className='flex flex-col gap-2'>
            {column.cards.map((card) => (
              <div
                key={card.route}
                className='rounded-md border border-border bg-card p-2'
              >
                <p className='flex items-center gap-1 text-[11px] font-semibold tabular-nums text-foreground'>
                  <Plane
                    className='size-2.5 text-muted-foreground'
                    strokeWidth={1.5}
                  />
                  {card.route}
                </p>
                <p className='mt-1 text-[10px] tabular-nums'>
                  <span className='font-semibold'>{card.price}</span>
                  {card.delta && (
                    <span className='text-success'>
                      {' '}
                      <ArrowDown className='inline size-2.5' />
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className='mt-3 flex items-center gap-1 text-[10px] text-muted-foreground'
    >
      <Check className='size-3 text-success' strokeWidth={2} />
      Prices refresh automatically — you get pinged on every drop.
    </motion.p>
  </div>
);
