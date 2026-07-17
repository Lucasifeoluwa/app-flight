import { redirect } from 'next/navigation';
import * as React from 'react';

import DashboardShell from '@/components/dashboard/dashboard-shell';
import Sidebar from '@/components/dashboard/sidebar';

import { auth } from '@/auth';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect('/sign-in');
  }

  const userName = session.user?.name || 'Traveler';
  const userEmail = session.user?.email || '';

  return (
    <DashboardShell
      sidebar={<Sidebar userName={userName} userEmail={userEmail} />}
    >
      {children}
    </DashboardShell>
  );
}
