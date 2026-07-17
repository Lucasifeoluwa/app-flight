'use client';

import { motion } from 'motion/react';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import { DUR, EASE_OUT, fadeUp, staggerChildren } from '@/lib/motion';

import {
  BrowserFrame,
  MiniChat,
  MiniInbox,
  MiniKanban,
} from '@/components/landing/mockups';

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const HERO_WORDS = ['Take', 'off', 'with', 'a', 'sentence.'];

const TICKER_FARES = [
  { route: 'LOS → LHR', price: '₦682,500', down: true },
  { route: 'LOS → ABV', price: '₦124,500', down: true },
  { route: 'ABV → KAN', price: '₦98,200', down: false },
  { route: 'LOS → DOH', price: '₦754,000', down: false },
  { route: 'LOS → DXB', price: '₦890,000', down: true },
  { route: 'PHC → LOS', price: '₦96,400', down: false },
  { route: 'LOS → JFK', price: '₦1,240,000', down: true },
  { route: 'ABV → LHR', price: '₦710,300', down: false },
];

const CHAPTERS = [
  {
    number: '01',
    title: 'Ask like you talk',
    body: 'No forms, no filters, no fare-class jargon. Tell NaijaFlight where you need to be — "Abuja on Friday morning, under ₦150k" — and it searches every provider at once, then answers with the options actually worth your time.',
    snip: <MiniChat />,
    snipLabel: 'The conversation',
  },
  {
    number: '02',
    title: 'Deals find you',
    body: 'Watch a route and go live your life. NaijaFlight keeps hunting around the clock — price drops, new matches, expiring fares — and files every find in your inbox with one clear action. You never refresh a search page again.',
    snip: <MiniInbox />,
    snipLabel: 'The proactive inbox',
  },
  {
    number: '03',
    title: 'Every trip, one board',
    body: 'From "just looking" to boarding pass — your flights move across one pipeline. Watching, ready to book, booked, flown. Prices update themselves; you drag cards when you decide, and book with your details carried through.',
    snip: <MiniKanban />,
    snipLabel: 'The trips pipeline',
  },
];

const STATS = [
  { value: '3 min', label: 'from question to booked-ready options' },
  { value: '98%', label: 'pricing accuracy, synced in real time' },
  { value: '24/7', label: 'fare watching on every saved route' },
  { value: '₦45k', label: 'average drop caught per watched route' },
];

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: DUR.entrance, ease: EASE_OUT, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ------------------------------------------------------------------ */
/*  Landing page                                                       */
/* ------------------------------------------------------------------ */

/** Live Lagos clock — ticks in real time, renders after mount to avoid hydration mismatch. */
const LagosClock = () => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Africa/Lagos',
      }).format(new Date());

    setTime(format());
    const interval = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className='mr-2 hidden items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-medium text-foreground tabular-nums lg:flex'>
      <Clock className='size-3.5 text-muted-foreground' strokeWidth={1.75} />
      Lagos {time ?? '--:--:--'} · GMT+1
    </span>
  );
};

const Landing = ({ isAuthed }: { isAuthed: boolean }) => {
  const appHref = isAuthed ? '/dashboard/inbox' : '/sign-in';

  return (
    <main className='bg-background text-foreground'>
      {/* ============ NAV ============ */}
      <header className='fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-sm'>
        <nav className='mx-auto flex h-16 max-w-6xl items-center justify-between px-6'>
          <Link href='/' className='text-[17px] font-semibold'>
            NaijaFlight
          </Link>

          <div className='hidden items-center gap-8 md:flex'>
            {['Product', 'How it works', 'Why NaijaFlight'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className='text-[14px] text-muted-foreground transition-colors duration-150 hover:text-foreground'
              >
                {item}
              </a>
            ))}
          </div>

          <div className='flex items-center gap-2'>
            <LagosClock />
            {!isAuthed && (
              <Link
                href='/sign-in'
                className='rounded-sm px-3 py-2 text-[14px] font-medium transition-colors duration-150 hover:bg-secondary'
              >
                Log in
              </Link>
            )}
            <motion.span whileTap={{ scale: 0.97 }}>
              <Link
                href={appHref}
                className='flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[14px] font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover'
              >
                {isAuthed ? 'Open app' : 'Get started'}
                <ArrowRight className='size-3.5' strokeWidth={2} />
              </Link>
            </motion.span>
          </div>
        </nav>
      </header>

      {/* ============ HERO ============ */}
      <section className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-40 pb-20'>
        {/* Flight path backdrop — flat, on-palette */}
        <svg
          aria-hidden
          className='pointer-events-none absolute inset-0 h-full w-full'
          viewBox='0 0 1440 900'
          fill='none'
          preserveAspectRatio='xMidYMid slice'
        >
          <motion.path
            id='flight-path-1'
            d='M-60 700 C 300 620, 500 380, 720 360 C 960 340, 1140 200, 1520 140'
            stroke='hsl(40 15% 88%)'
            strokeWidth='1.5'
            strokeDasharray='6 10'
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease: EASE_OUT, delay: 0.4 }}
          />
          <motion.path
            id='flight-path-2'
            d='M-60 260 C 360 300, 620 520, 900 540 C 1120 555, 1300 640, 1520 720'
            stroke='hsl(40 15% 90%)'
            strokeWidth='1.5'
            strokeDasharray='6 10'
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease: EASE_OUT, delay: 0.8 }}
          />

          {/* Paper planes riding the flight paths (hidden for reduced motion) */}
          <g className='motion-reduce:hidden'>
            {/*
              Plane glyph geometry: tail→nose axis lies exactly on the x-axis,
              nose at (13,0) — the point that rides the path. With
              rotate='auto' the dart therefore stays parallel to the line,
              tip cutting along it.
            */}
            <g opacity='0.55'>
              <g>
                <path
                  d='M13 0 L-11 -8 L-5 0 L-11 8 Z'
                  fill='hsl(60 20% 98%)'
                  stroke='hsl(0 1% 44%)'
                  strokeWidth='1.4'
                  strokeLinejoin='round'
                />
                <path
                  d='M-5 0 L13 0'
                  stroke='hsl(0 1% 44%)'
                  strokeWidth='1.1'
                />
              </g>
              <animateMotion
                dur='22s'
                begin='2.6s'
                repeatCount='indefinite'
                rotate='auto'
              >
                <mpath href='#flight-path-1' />
              </animateMotion>
            </g>

            <g opacity='0.4'>
              <g transform='scale(0.8)'>
                <path
                  d='M13 0 L-11 -8 L-5 0 L-11 8 Z'
                  fill='hsl(60 20% 98%)'
                  stroke='hsl(0 1% 44%)'
                  strokeWidth='1.4'
                  strokeLinejoin='round'
                />
                <path
                  d='M-5 0 L13 0'
                  stroke='hsl(0 1% 44%)'
                  strokeWidth='1.1'
                />
              </g>
              <animateMotion
                dur='30s'
                begin='9s'
                repeatCount='indefinite'
                rotate='auto'
              >
                <mpath href='#flight-path-2' />
              </animateMotion>
            </g>
          </g>
        </svg>

        <div className='relative mx-auto max-w-4xl text-center'>
          <Reveal>
            <span className='mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[12px] font-semibold tracking-[0.05em] text-foreground uppercase'>
              <span className='size-1.5 rounded-full bg-success' />
              AI-powered travel for Nigeria
            </span>
          </Reveal>

          {/* Word-by-word display type (Copilot-style) */}
          <h1 className='mt-4 text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.04] font-semibold tracking-[-0.02em]'>
            {HERO_WORDS.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  ease: EASE_OUT,
                  delay: 0.15 + index * 0.12,
                }}
                className={cn(
                  'inline-block',
                  index > 0 && 'ml-[0.24em]',
                  word === 'sentence.' && 'text-primary',
                )}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <Reveal delay={0.8}>
            <p className='mx-auto mt-6 max-w-xl text-[17px] leading-7 text-muted-foreground'>
              NaijaFlight searches every provider, compares every fare, and
              tells you which flight is actually worth your money — in one
              conversation.
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
              <motion.span whileTap={{ scale: 0.97 }}>
                <Link
                  href={appHref}
                  className='flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[15px] font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover'
                >
                  Find your flight
                  <ArrowRight className='size-4' strokeWidth={2} />
                </Link>
              </motion.span>
              <a
                href='#product'
                className='rounded-full border border-border bg-card px-6 py-3 text-[15px] font-medium transition-colors duration-150 hover:bg-secondary'
              >
                See how it works
              </a>
            </div>
          </Reveal>

          <Reveal delay={1.15}>
            <p className='mt-6 flex items-center justify-center gap-1.5 text-[12px] text-muted-foreground'>
              <ShieldCheck className='size-3.5' strokeWidth={1.5} />
              NDPR & GDPR compliant · Free to start
            </p>
          </Reveal>
        </div>

        {/* Hero product frame — SNIP SLOT: pass src='/images/snips/hero-chat.png' to use a real screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.2 }}
          className='relative mx-auto mt-16 w-full max-w-2xl'
        >
          <BrowserFrame>
            <MiniChat />
          </BrowserFrame>
        </motion.div>
      </section>

      {/* ============ FARE TICKER (departure board) ============ */}
      <section className='border-y border-border bg-card py-4'>
        <div className='relative overflow-hidden'>
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
            className='flex w-max gap-10 whitespace-nowrap'
          >
            {[...TICKER_FARES, ...TICKER_FARES].map((fare, index) => (
              <span
                key={`${fare.route}-${index}`}
                className='flex items-center gap-2 text-[13px] tabular-nums'
              >
                <span className='font-medium text-foreground'>
                  {fare.route}
                </span>
                <span className='text-muted-foreground'>{fare.price}</span>
                <span
                  className={cn(
                    'text-[11px]',
                    fare.down ? 'text-success' : 'text-muted-foreground',
                  )}
                >
                  {fare.down ? '↓ watching' : '· live'}
                </span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ CHAPTERS ============ */}
      <section id='product' className='mx-auto max-w-6xl px-6 py-28'>
        <Reveal>
          <p className='overline'>The product</p>
          <h2 className='mt-3 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-semibold tracking-[-0.01em]'>
            Thirty minutes of tab-hopping,
            <br />
            <span className='text-muted-foreground'>
              replaced by one conversation.
            </span>
          </h2>
        </Reveal>

        <div className='mt-20 flex flex-col gap-28'>
          {CHAPTERS.map((chapter, index) => (
            <div
              key={chapter.number}
              id={index === 1 ? 'how-it-works' : undefined}
              className={cn(
                'grid items-center gap-10 md:grid-cols-2 md:gap-16',
              )}
            >
              <Reveal
                className={cn(index % 2 === 1 && 'md:order-2')}
                delay={0.1}
              >
                <p className='text-[13px] font-medium tabular-nums text-primary'>
                  {chapter.number}
                </p>
                <h3 className='mt-3 text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold'>
                  {chapter.title}
                </h3>
                <p className='mt-4 max-w-md text-[15px] leading-7 text-muted-foreground'>
                  {chapter.body}
                </p>
              </Reveal>

              {/* SNIP SLOT: swap the live miniature for a real screenshot via BrowserFrame src prop */}
              <Reveal className={cn(index % 2 === 1 && 'md:order-1')}>
                <div className='relative'>
                  <BrowserFrame>{chapter.snip}</BrowserFrame>
                  <p className='caption mt-3 text-center'>
                    {chapter.snipLabel} — live in the app today
                  </p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section
        id='why-naijaflight'
        className='border-y border-border bg-card py-20'
      >
        <motion.div
          variants={staggerChildren(0.1)}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          className='mx-auto grid max-w-6xl grid-cols-2 gap-12 px-6 md:grid-cols-4'
        >
          {STATS.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <p className='text-[clamp(2rem,4vw,3rem)] leading-none font-semibold tracking-[-0.02em] tabular-nums'>
                {stat.value}
              </p>
              <p className='mt-3 max-w-[180px] text-[13px] leading-5 text-muted-foreground'>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className='relative overflow-hidden px-6 py-32 text-center'>
        <Reveal>
          <h2 className='mx-auto max-w-3xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.02em]'>
            Your next trip starts
            <br />
            with a sentence.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className='mx-auto mt-5 max-w-md text-[15px] leading-7 text-muted-foreground'>
            Join thousands of Nigerian travelers who stopped comparing tabs and
            started asking.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <motion.span whileTap={{ scale: 0.97 }} className='inline-block'>
            <Link
              href={appHref}
              className='mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover'
            >
              Get started — it&apos;s free
              <ArrowRight className='size-4' strokeWidth={2} />
            </Link>
          </motion.span>
        </Reveal>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className='border-t border-border'>
        <div className='mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-12 md:flex-row md:items-center'>
          <div>
            <p className='text-[15px] font-semibold'>NaijaFlight</p>
            <p className='caption mt-1'>
              Find flights by simply asking. Lagos, Nigeria.
            </p>
          </div>
          <div className='flex flex-wrap gap-x-8 gap-y-2'>
            {['Product', 'How it works', 'Terms', 'Privacy', 'NDPR'].map(
              (item) => (
                <a
                  key={item}
                  href='#'
                  className='text-[13px] text-muted-foreground transition-colors duration-150 hover:text-foreground'
                >
                  {item}
                </a>
              ),
            )}
          </div>
          <p className='caption'>
            © {new Date().getFullYear()} NaijaFlight. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Landing;
