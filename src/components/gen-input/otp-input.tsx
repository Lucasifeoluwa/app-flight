import { REGEXP_ONLY_DIGITS } from 'input-otp';
import {
  type Control,
  type FieldPath,
  type FieldValues,
  useController,
} from 'react-hook-form';

import { cn } from '@/lib/utils';

import InputError from '@/components/gen-input/input-error';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

type OtpInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  name: TName;
  control: Control<TFieldValues>;
  id?: string;
  numberOfSlots: number;
  autoFocus?: boolean;
  className?: {
    inputSlot?: string;
  };
};

function OtpInput<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  name,
  control,
  id,
  numberOfSlots,
  autoFocus,
  className,
}: OtpInputProps<TFieldValues, TName>) {
  const {
    field: { onChange, onBlur, value },
    fieldState: { error, isTouched },
  } = useController({ name, control });

  const slots = Array.from({ length: numberOfSlots }, (_, i) => i);

  return (
    <div className='flex flex-col gap-2 justify-center'>
      <div className='flex items-center justify-center gap-4'>
        <InputOTP
          pattern={REGEXP_ONLY_DIGITS}
          maxLength={numberOfSlots}
          className='w-full'
          id={id ?? name}
          name={name}
          onFocus={onBlur}
          onBlur={onBlur}
          onChange={onChange}
          value={value ?? ''}
          autoFocus={autoFocus}
        >
          {slots.map((_, index) => (
            <InputOTPGroup key={index}>
              <InputOTPSlot
                className={cn(
                  isTouched && !!error && 'border-danger/70',
                  isTouched &&
                    !error &&
                    'border-primary-green ring-primary/50 ring-offset-2',
                  className?.inputSlot,
                )}
                index={index}
              />
            </InputOTPGroup>
          ))}
        </InputOTP>
      </div>

      <InputError isError={isTouched && !!error} error={error?.message} />
    </div>
  );
}

export default OtpInput;
