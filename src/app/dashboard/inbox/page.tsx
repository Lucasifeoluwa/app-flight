import { Metadata } from 'next';

import InboxList from '@/components/dashboard/inbox-list';
import PanelHeader from '@/components/dashboard/panel-header';

export const metadata: Metadata = {
  title: 'Inbox',
};

/**
 * Inbox (README §7.3): the proactive feed. AI-pushed deals and updates,
 * grouped by date, one clear CTA per row.
 */
export default function InboxPage() {
  return (
    <>
      <PanelHeader
        title='Inbox'
        hint='Deals and updates NaijaFlight found for you'
      />

      <div className='flex-1 overflow-y-auto p-6'>
        <InboxList />
      </div>
    </>
  );
}
