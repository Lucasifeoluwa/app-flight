import { Search } from 'lucide-react';
import { Metadata } from 'next';

import PanelHeader from '@/components/dashboard/panel-header';
import TripsBoard from '@/components/dashboard/trips-board';

export const metadata: Metadata = {
  title: 'Trips',
};

/**
 * Trips kanban (README §7.4): Watching → Ready to book → Booked → Completed.
 * Static columns for now; drag-and-drop comes with real data.
 */
export default function TripsPage() {
  return (
    <>
      <PanelHeader
        title='Trips'
        hint='Your flight pipeline, from watching to flown'
        actions={
          <label className='flex h-9 w-56 items-center gap-2 rounded-sm border border-border bg-card px-3 transition-colors duration-150 focus-within:border-primary/40'>
            <Search
              className='size-4 shrink-0 text-muted-foreground'
              strokeWidth={1.5}
            />
            <input
              placeholder='Search trips'
              className='h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:ring-0'
            />
          </label>
        }
      />

      <div className='flex-1 overflow-x-auto p-6'>
        <TripsBoard />
      </div>
    </>
  );
}
