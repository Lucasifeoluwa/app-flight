'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Mic, Phone, Plus } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

import { DUR, EASE_OUT, fadeUp, staggerChildren } from '@/lib/motion';

import FlightCard from '@/components/dashboard/flight-card';

import { MOCK_FLIGHTS } from '@/constant/mock-data';

const QUICK_CHIPS = [
  'Find flights',
  'Update preferences',
  'Track prices',
  'Visa help',
  'Baggage rules',
];

type Message = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  withFlights?: boolean;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: 'assistant',
    text: 'Welcome back. I checked your watched routes overnight — the Lagos → Abuja fare for Friday dropped ₦8,000. Here are the two options worth your time:',
    withFlights: true,
  },
  {
    id: 2,
    role: 'assistant',
    text: 'Shall we lock in the Air Peace option, or do you want me to keep watching for a better fare?',
  },
];

/** Three quiet dots — the assistant is thinking. */
const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, transition: { duration: DUR.micro } }}
    transition={{ duration: DUR.standard, ease: EASE_OUT }}
    className='flex items-center gap-1.5 py-1'
    aria-label='NaijaFlight is typing'
  >
    {[0, 1, 2].map((dot) => (
      <motion.span
        key={dot}
        className='size-1.5 rounded-full bg-muted-foreground/60'
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{
          duration: 1.1,
          repeat: Infinity,
          delay: dot * 0.18,
          ease: 'easeInOut',
        }}
      />
    ))}
  </motion.div>
);

/**
 * The chat spine (README §6.2). Always mounted; mock conversation for now —
 * swap the canned reply for the real AI endpoint when it is ready.
 */
const ChatPanel = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const idRef = useRef(INITIAL_MESSAGES.length);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = () => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    });
  };

  useEffect(scrollToEnd, [messages, thinking]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    idRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: idRef.current, role: 'user', text: trimmed },
    ]);
    setInput('');
    setThinking(true);

    // TODO: replace canned reply with real AI call
    setTimeout(() => {
      idRef.current += 1;
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: idRef.current,
          role: 'assistant',
          text: 'I am on it — searching providers for live fares now. I will drop the best options in your Inbox in a moment.',
        },
      ]);
    }, 1400);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };

  return (
    <section className='flex min-w-0 flex-1 flex-col'>
      {/* Messages */}
      <div
        ref={scrollRef}
        aria-live='polite'
        className='flex-1 overflow-y-auto px-6 py-6'
      >
        <div className='mx-auto flex max-w-2xl flex-col gap-5'>
          <AnimatePresence initial={false}>
            {messages.map((message) =>
              message.role === 'assistant' ? (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DUR.entrance, ease: EASE_OUT }}
                  className='flex flex-col gap-4'
                >
                  <p className='p text-card-foreground'>{message.text}</p>
                  {message.withFlights && (
                    <motion.div
                      variants={staggerChildren(0.09, 0.15)}
                      initial='hidden'
                      animate='visible'
                      className='flex flex-col gap-3'
                    >
                      {MOCK_FLIGHTS.map((flight) => (
                        <motion.div key={flight.id} variants={fadeUp}>
                          <FlightCard flight={flight} />
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: DUR.standard, ease: EASE_OUT }}
                  className='flex justify-end'
                >
                  <p className='p max-w-[85%] rounded-lg bg-secondary px-4 py-2.5 text-secondary-foreground'>
                    {message.text}
                  </p>
                </motion.div>
              ),
            )}
            {thinking && <TypingIndicator key='typing' />}
          </AnimatePresence>
        </div>
      </div>

      {/* Quick chips + input */}
      <div className='shrink-0 px-6 pb-5'>
        <div className='mx-auto flex max-w-2xl flex-col gap-3'>
          <motion.div
            variants={staggerChildren(0.045, 0.3)}
            initial='hidden'
            animate='visible'
            className='flex flex-wrap gap-2'
          >
            {QUICK_CHIPS.map((chip) => (
              <motion.button
                key={chip}
                variants={fadeUp}
                whileTap={{ scale: 0.96 }}
                type='button'
                onClick={() => send(chip)}
                className='rounded-full border border-foreground/10 bg-card px-3 py-1.5 text-[13px] text-foreground transition-colors duration-150 hover:bg-secondary'
              >
                {chip}
              </motion.button>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.entrance, ease: EASE_OUT, delay: 0.15 }}
            onSubmit={onSubmit}
            className='flex h-[52px] items-center gap-1 rounded-xl border border-border bg-card pr-2 pl-2 transition-colors duration-150 focus-within:border-primary/40'
          >
            <button
              type='button'
              aria-label='Attach'
              className='flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-secondary'
            >
              <Plus className='size-[18px]' strokeWidth={1.5} />
            </button>

            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder='Ask NaijaFlight anything…'
              className='h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-[15px] text-foreground shadow-none outline-none placeholder:text-muted-foreground/60 focus:ring-0'
            />

            <button
              type='button'
              aria-label='Voice input'
              className='flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-secondary'
            >
              <Mic className='size-[18px]' strokeWidth={1.5} />
            </button>
            <motion.button
              whileTap={{ scale: 0.94 }}
              type='submit'
              aria-label='Call NaijaFlight'
              className='flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-150 hover:bg-primary-hover'
            >
              <Phone className='size-4' strokeWidth={1.5} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ChatPanel;
