'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Eye, EyeOff } from 'lucide-react';
import * as React from 'react';
import {
  type Control,
  type FieldPath,
  type FieldValues,
  useController,
} from 'react-hook-form';

import { cn } from '@/lib/utils';

import InputError from '@/components/gen-input/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const inputVariants = cva(
  cn(
    'flex w-full border',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'focus-visible:outline-none focus-visible:ring focus-visible:ring-ring',
    'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
  ),
  {
    variants: {
      variant: {
        primary:
          'border-input-border bg-input-bg placeholder:font-normal placeholder:text-ring',
      },
      size_variant: {
        sm: 'px-2 py-1 text-base',
        base: 'p-4 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size_variant: 'base',
    },
  },
);

type GenInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'defaultValue'> &
  VariantProps<typeof inputVariants> & {
    name: TName;
    control: Control<TFieldValues>;
    label?: React.ReactNode;
    labelClassName?: string;
    containerClassName?: string;
  };

function GenInput<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  name,
  control,
  className,
  label,
  labelClassName,
  containerClassName,
  variant,
  size_variant,
  type,
  id,
  ...rest
}: GenInputProps<TFieldValues, TName>) {
  const [hidden, setHidden] = React.useState(true);

  const {
    field,
    fieldState: { error, isTouched },
  } = useController({
    name,
    control,
  });

  const inputId = id ?? name;
  const isPassword = type === 'password';

  return (
    <div
      className={cn(
        'flex w-full flex-col items-start gap-1',
        containerClassName,
      )}
    >
      {label && (
        <Label
          htmlFor={inputId}
          className={cn('text-sm font-normal', labelClassName)}
        >
          {label}
        </Label>
      )}

      <div className='relative w-full'>
        <Input
          {...field}
          {...rest}
          id={inputId}
          type={isPassword ? (hidden ? 'password' : 'text') : type}
          className={cn(inputVariants({ variant, size_variant }), className)}
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => setHidden((prev) => !prev)}
            className='absolute right-4 top-1/2 -translate-y-1/2 text-ring'
            aria-label={hidden ? 'Show password' : 'Hide password'}
          >
            {hidden ? (
              <Eye className='h-4 w-4' />
            ) : (
              <EyeOff className='h-4 w-4' />
            )}
          </button>
        )}
      </div>

      <InputError isError={isTouched && !!error} error={error?.message} />
    </div>
  );
}

export default GenInput;
