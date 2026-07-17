'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import ChatPanel from '@/components/dashboard/chat-panel';
import PanelTransition from '@/components/motion/panel-transition';

const MIN_CHAT_WIDTH = 320;
const MIN_MAIN_WIDTH = 480;
const KEY_STEP = 24;

type DashboardShellProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

const DashboardShell = ({ sidebar, children }: DashboardShellProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const [chatWidth, setChatWidth] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const clampChatWidth = (value: number) => {
    const container = containerRef.current;
    if (!container) return value;
    const sidebarWidth = container.firstElementChild?.clientWidth ?? 0;
    const max = container.clientWidth - sidebarWidth - MIN_MAIN_WIDTH;
    return Math.max(MIN_CHAT_WIDTH, Math.min(value, max));
  };

  useEffect(() => {
    if (!dragging) return;

    const onMove = (event: PointerEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const sidebarWidth = container.firstElementChild?.clientWidth ?? 0;
      setChatWidth(clampChatWidth(event.clientX - rect.left - sidebarWidth));
    };

    const stop = () => setDragging(false);

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, [dragging]);

  useEffect(() => {
    const onResize = () => {
      if (chatWidth == null) return;
      setChatWidth((prev) => (prev == null ? prev : clampChatWidth(prev)));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [chatWidth]);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (chatWidth == null && chatRef.current) {
      setChatWidth(chatRef.current.getBoundingClientRect().width);
    }
    setDragging(true);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const base = chatWidth ?? chatRef.current?.getBoundingClientRect().width ?? 0;
    const delta = event.key === 'ArrowRight' ? KEY_STEP : -KEY_STEP;
    setChatWidth(clampChatWidth(base + delta));
  };

  const chatSized = chatWidth != null;

  return (
    <div
      ref={containerRef}
      className={cn(
        'flex h-screen overflow-hidden bg-background',
        dragging && 'cursor-col-resize select-none',
      )}
    >
      {sidebar}

      <div
        ref={chatRef}
        style={chatSized ? { width: chatWidth ?? undefined } : undefined}
        className={cn(
          'flex h-full min-w-0',
          chatSized ? 'shrink-0 grow-0' : 'flex-1',
        )}
      >
        <ChatPanel />
      </div>

      <div
        role='separator'
        aria-orientation='vertical'
        aria-label='Resize panels'
        aria-valuemin={MIN_CHAT_WIDTH}
        aria-valuenow={chatWidth ?? undefined}
        tabIndex={0}
        onPointerDown={startDrag}
        onKeyDown={onKeyDown}
        className='group relative w-px shrink-0 cursor-col-resize bg-border transition-colors hover:bg-primary/40 focus-visible:bg-primary/60 focus-visible:outline-none'
      >
        <span
          aria-hidden
          className='absolute inset-y-0 -left-1.5 w-3'
        />
      </div>

      <main
        style={{ minWidth: MIN_MAIN_WIDTH }}
        className={cn(
          'flex min-w-0 flex-col overflow-hidden',
          chatSized ? 'flex-1' : 'flex-[1.4]',
        )}
      >
        <PanelTransition>{children}</PanelTransition>
      </main>
    </div>
  );
};

export default DashboardShell;
