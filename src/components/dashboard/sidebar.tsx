'use client';

import { motion } from 'motion/react';
import {
  BookOpen,
  FileText,
  Inbox,
  LogOut,
  Plane,
  UserRound,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { DUR, EASE_OUT, fadeUp, popIn, staggerChildren } from '@/lib/motion';

import { signOutAction } from '@/actions/auth/auth-actions.server';

const NAV_ITEMS = [
  { label: 'Inbox', href: '/dashboard/inbox', icon: Inbox, badge: 4 },
  { label: 'Trips', href: '/dashboard/trips', icon: Plane },
  { label: 'Profile', href: '#', icon: UserRound, soon: true },
  { label: 'Documents', href: '#', icon: FileText, soon: true },
  { label: 'Guides', href: '#', icon: BookOpen, soon: true },
];

const RECENT_SEARCHES = [
  'LOS → ABV · Jul 17',
  'LOS → LHR · Dec 14',
  'LOS → DOH · Aug 2',
];

type SidebarProps = {
  userName: string;
  userEmail: string;
};

const Sidebar = ({ userName, userEmail }: SidebarProps) => {
  const pathname = usePathname();

  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <aside className='flex w-[260px] shrink-0 flex-col border-r border-border bg-background'>
      {/* Header */}
      <div className='flex h-14 items-center px-4'>
        <motion.span
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.entrance, ease: EASE_OUT }}
          className='text-[17px] font-semibold text-foreground'
        >
          NaijaFlight
        </motion.span>
      </div>

      {/* Primary nav */}
      <motion.nav
        variants={staggerChildren(0.04)}
        initial='hidden'
        animate='visible'
        className='flex flex-col gap-0.5 px-3 pt-2'
      >
        {NAV_ITEMS.map((item) => {
          const isActive = item.href !== '#' && pathname.startsWith(item.href);

          return (
            <motion.div key={item.label} variants={fadeUp}>
              <Link
                href={item.href}
                aria-disabled={item.soon}
                className={cn(
                  'relative flex h-9 items-center gap-2 rounded-sm px-3 text-[15px] transition-colors duration-150',
                  isActive
                    ? 'font-medium text-foreground'
                    : 'text-foreground hover:bg-secondary/60',
                  item.soon && 'pointer-events-none opacity-50',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId='sidebar-active'
                    transition={{ duration: DUR.standard, ease: EASE_OUT }}
                    className='absolute inset-0 rounded-sm bg-secondary'
                  />
                )}
                <item.icon
                  className={cn(
                    'relative z-10 size-[18px]',
                    isActive ? 'text-foreground' : 'text-muted-foreground',
                  )}
                  strokeWidth={1.5}
                />
                <span className='relative z-10 flex-1'>{item.label}</span>
                {item.badge ? (
                  <motion.span
                    variants={popIn}
                    className='relative z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground'
                  >
                    {item.badge}
                  </motion.span>
                ) : null}
                {item.soon ? (
                  <span className='caption relative z-10'>Soon</span>
                ) : null}
              </Link>
            </motion.div>
          );
        })}
      </motion.nav>

      <div className='mx-3 my-3 h-px bg-border' />

      {/* Recent searches */}
      <motion.div
        variants={staggerChildren(0.04, 0.2)}
        initial='hidden'
        animate='visible'
        className='px-3'
      >
        <p className='overline px-3 pb-2'>Recent searches</p>
        <div className='flex flex-col gap-0.5'>
          {RECENT_SEARCHES.map((search) => (
            <motion.button
              key={search}
              variants={fadeUp}
              type='button'
              className='group flex h-8 items-center gap-2 rounded-sm px-3 text-left text-[13px] text-muted-foreground transition-colors duration-150 hover:bg-secondary/60 hover:text-foreground'
            >
              <Plane
                className='size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                strokeWidth={1.5}
              />
              <span className='truncate tnum'>{search}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Account footer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.entrance, ease: EASE_OUT, delay: 0.3 }}
        className='mt-auto border-t border-border p-3'
      >
        <div className='flex items-center gap-2.5 rounded-sm px-2 py-1.5'>
          <span className='relative flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium text-secondary-foreground'>
            {initials}
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: DUR.standard, ease: EASE_OUT, delay: 0.6 }}
              className='absolute -right-0.5 -bottom-0.5 size-2 rounded-full border border-card bg-success'
            />
          </span>
          <span className='min-w-0 flex-1'>
            <span className='block truncate text-[13px] font-medium text-foreground'>
              {userName}
            </span>
            <span className='block truncate text-xs text-muted-foreground'>
              {userEmail}
            </span>
          </span>
          <motion.button
            whileTap={{ scale: 0.92 }}
            type='button'
            onClick={() => signOutAction()}
            title='Log out'
            aria-label='Log out'
            className='flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground'
          >
            <LogOut className='size-4' strokeWidth={1.5} />
          </motion.button>
        </div>
      </motion.div>
    </aside>
  );
};

export default Sidebar;
