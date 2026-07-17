'use server';
import { AuthError } from 'next-auth';

import { signIn, signOut } from '@/auth';

export async function signInAction(data: {
  email: string;
  password: string;
  name?: string;
}) {
  try {
    const res = await signIn('login', { redirect: false, ...data });

    return res;
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === 'CredentialsSignin') {
        return {
          error: 'That email and password combination did not work.',
        };
      }

      return {
        error: 'Could not sign you in. Please try again.',
      };
    }

    return {
      error: 'Something went wrong',
    };
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: '/sign-in', redirect: true });
}
