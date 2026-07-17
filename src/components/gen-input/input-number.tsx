'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import CurrencyInput from 'react-currency-input-field';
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

type InputNumberProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'defaultValue'> &
  VariantProps<typeof inputVariants> & {
    name: TName;
    control: Control<TFieldValues>;
    label?: React.ReactNode;
    labelClassName?: string;
    containerClassName?: string;
    decimalsLimit?: number;
  };

function InputNumber<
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
  id,
  decimalsLimit = 2,
  ...rest
}: InputNumberProps<TFieldValues, TName>) {
  const {
    field: { onChange, onBlur, value },
    fieldState: { error, isTouched },
  } = useController({ name, control });

  const inputId = id ?? name;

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

      <CurrencyInput
        id={inputId}
        name={name}
        placeholder={rest.placeholder}
        decimalsLimit={decimalsLimit}
        value={value ?? ''}
        onValueChange={(val) => onChange(val ?? '')}
        onBlur={onBlur}
        allowNegativeValue={false}
        inputMode='numeric'
        customInput={Input}
        disabled={rest.disabled}
        className={cn(inputVariants({ variant, size_variant }), className)}
      />

      <InputError isError={isTouched && !!error} error={error?.message} />
    </div>
  );
}

export default InputNumber;
