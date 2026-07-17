import { Metadata } from 'next';

import Landing from '@/components/landing/landing';

import { auth } from '@/auth';

export const metadata: Metadata = {
  title: 'NaijaFlight — Find flights by simply asking',
  description:
    'AI-powered travel assistant for Nigeria. Describe your trip in plain language — NaijaFlight searches, compares, and recommends the best flights.',
};

export default async function HomePage() {
  const session = await auth();

  return <Landing isAuthed={!!session} />;
}
