'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'motion/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { DUR, EASE_OUT } from '@/lib/motion';

import GenInput from '@/components/gen-input/gen-input';
import { Button } from '@/components/ui/button';

import { signInAction } from '@/actions/auth/auth-actions.server';

const loginSchema = z.object({
  email: z.email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

const signUpSchema = loginSchema.extend({
  name: z
    .string()
    .min(2, 'Please enter your full name')
    .max(100, 'Name is too long'),
});

type LoginValues = z.infer<typeof loginSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;

type Mode = 'login' | 'signup';

const swapVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.standard, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: DUR.micro, ease: EASE_OUT },
  },
};

const SignInCard = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>('login');
  const [showEmailForm, setShowEmailForm] = useState(false);

  const redirectUrl = searchParams.get('redirect_url') || '/dashboard/inbox';

  const isSignUp = mode === 'signup';

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(isSignUp ? signUpSchema : (loginSchema as never)),
    defaultValues: { name: '', email: '', password: '' },
    mode: 'onTouched',
  });

  const switchMode = (next: Mode) => {
    setMode(next);
    setShowEmailForm(true);
    reset();
  };

  const onSubmit = async (data: LoginValues | SignUpValues) => {
    const res = await signInAction(data);

    if (res && typeof res === 'object' && 'error' in res && res.error) {
      toast.error(res.error);
      return;
    }

    router.push(redirectUrl);
    router.refresh();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.entrance, ease: EASE_OUT }}
      className='w-full max-w-[400px] rounded-lg border border-border bg-card p-6'
    >
      <AnimatePresence mode='wait' initial={false}>
        <motion.h1
          key={isSignUp ? 'signup-title' : 'login-title'}
          variants={swapVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          className='display mb-6'
        >
          {isSignUp ? 'Create your account' : 'Log in'}
        </motion.h1>
      </AnimatePresence>

      <AnimatePresence mode='wait' initial={false}>
        {!showEmailForm ? (
          <motion.div
            key='choice'
            variants={swapVariants}
            initial='initial'
            animate='animate'
            exit='exit'
            className='flex flex-col gap-3'
          >
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                variant='outline'
                size='lg'
                className='w-full rounded-sm'
                onClick={() =>
                  toast('Google sign-in is coming soon. Use email for now.')
                }
              >
                Continue with Google
              </Button>
            </motion.div>

            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                variant='outline'
                size='lg'
                className='w-full rounded-sm'
                onClick={() => setShowEmailForm(true)}
              >
                Log in with email
              </Button>
            </motion.div>

            <div className='my-2 flex items-center gap-3'>
              <span className='h-px flex-1 bg-border' />
              <span className='caption'>or</span>
              <span className='h-px flex-1 bg-border' />
            </div>

            <p className='p text-center text-card-foreground'>
              New here?{' '}
              <button
                type='button'
                className='font-medium text-primary hover:underline'
                onClick={() => switchMode('signup')}
              >
                Create an account
              </button>
            </p>
          </motion.div>
        ) : (
          <motion.form
            key={mode}
            variants={swapVariants}
            initial='initial'
            animate='animate'
            exit='exit'
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-4'
          >
            <AnimatePresence initial={false}>
              {isSignUp && (
                <motion.div
                  key='name-field'
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: DUR.standard, ease: EASE_OUT }}
                  className='overflow-hidden'
                >
                  <GenInput
                    control={control}
                    name='name'
                    label='Full name'
                    placeholder='Tolu Adeyemi'
                    size_variant='sm'
                    className='h-10 rounded-sm px-3.5'
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <GenInput
              control={control}
              name='email'
              type='email'
              label='Email'
              placeholder='you@example.com'
              size_variant='sm'
              className='h-10 rounded-sm px-3.5'
            />

            <GenInput
              control={control}
              name='password'
              type='password'
              label='Password'
              placeholder={
                isSignUp ? 'At least 8 characters' : 'Enter your password'
              }
              size_variant='sm'
              className='h-10 rounded-sm px-3.5'
            />

            <motion.div whileTap={{ scale: 0.98 }} className='mt-1'>
              <Button
                type='submit'
                size='lg'
                className='w-full rounded-sm'
                disabled={isSubmitting}
              >
                <AnimatePresence mode='wait' initial={false}>
                  <motion.span
                    key={isSubmitting ? 'busy' : `idle-${mode}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: DUR.micro, ease: EASE_OUT }}
                  >
                    {isSubmitting
                      ? isSignUp
                        ? 'Creating account…'
                        : 'Logging in…'
                      : isSignUp
                        ? 'Create account'
                        : 'Log in'}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </motion.div>

            <p className='p text-center text-card-foreground'>
              {isSignUp ? (
                <>
                  Already have an account?{' '}
                  <button
                    type='button'
                    className='font-medium text-primary hover:underline'
                    onClick={() => switchMode('login')}
                  >
                    Log in
                  </button>
                </>
              ) : (
                <>
                  New here?{' '}
                  <button
                    type='button'
                    className='font-medium text-primary hover:underline'
                    onClick={() => switchMode('signup')}
                  >
                    Create an account
                  </button>
                </>
              )}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default SignInCard;
