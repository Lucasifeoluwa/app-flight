'use client';

import { useId } from 'react';
import {
  type Control,
  type FieldPath,
  type FieldValues,
  useController,
} from 'react-hook-form';

import { cn } from '@/lib/utils';

import InputError from '@/components/gen-input/input-error';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export type SelectOption = { readonly value: string; readonly label: string };

type GenSelectProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  name: TName;
  control: Control<TFieldValues>;
  id?: string;
  label?: string;
  labelClassName?: string;
  className?: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
};

function GenSelect<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  name,
  control,
  label,
  labelClassName,
  className,
  options,
  placeholder = 'Select Option',
  disabled,
  isLoading,
}: GenSelectProps<TFieldValues, TName>) {
  const generatedId = useId();

  const {
    field: { onChange, onBlur, value },
    fieldState: { error, isTouched },
  } = useController({ name, control });

  return (
    <div
      className={cn(
        'w-full outline-none border-none focus:ring-0 grid place-items-center h-full',
        className,
      )}
    >
      <div className='flex flex-col gap-2'>
        {label && (
          <Label
            htmlFor={generatedId}
            className={cn('font-normal text-sm', labelClassName)}
          >
            {label}
          </Label>
        )}

        <Select
          value={value ?? ''}
          onValueChange={onChange}
          onOpenChange={() => onBlur()}
          disabled={disabled || isLoading}
          name={name}
        >
          <SelectTrigger
            id={generatedId}
            aria-invalid={isTouched && !!error}
            className={cn(
              'w-full rounded-lg border p-3.5 capitalize outline-none transition-all duration-300 ease-in',
              'border-input-border bg-input-bg placeholder:font-normal placeholder:text-ring',
              isTouched && !!error && 'border-danger/70',
              isTouched && !error && value && 'border-primary-green',
            )}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>

          <SelectContent
            className='bg-white'
            side='bottom'
            alignItemWithTrigger={false}
          >
            {isLoading ? (
              <SelectItem value='__loading__' disabled>
                Loading…
              </SelectItem>
            ) : options.length === 0 ? (
              <SelectItem value='__empty__' disabled>
                No options available
              </SelectItem>
            ) : (
              options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className='capitalize'
                >
                  {option.label}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>

        <InputError isError={isTouched && !!error} error={error?.message} />
      </div>
    </div>
  );
}

export default GenSelect;
