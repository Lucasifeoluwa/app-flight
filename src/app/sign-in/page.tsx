import { Metadata } from 'next';
import { Suspense } from 'react';

import SignInCard from '@/app/sign-in/sign-in-card';

export const metadata: Metadata = {
  title: 'Log in',
};

export default function SignInPage() {
  return (
    <main className='flex min-h-screen flex-col bg-background'>
      {/* Top bar */}
      <header className='flex h-14 items-center justify-between px-6'>
        <span className='text-[17px] font-semibold text-foreground'>
          NaijaFlight
        </span>
      </header>

      {/* Centered card */}
      <div className='flex flex-1 flex-col items-center justify-center px-4 pb-16'>
        <Suspense>
          <SignInCard />
        </Suspense>

        <p className='caption mt-8'>
          Trusted by travelers across Nigeria and beyond.
        </p>
      </div>

      {/* Footer */}
      <footer className='flex h-12 items-center justify-center gap-4'>
        <span className='caption'>Terms</span>
        <span className='caption'>Privacy</span>
        <span className='caption'>NDPR compliance</span>
      </footer>
    </main>
  );
}
