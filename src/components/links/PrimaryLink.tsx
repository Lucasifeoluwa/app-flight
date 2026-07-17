import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

import UnstyledLink, {
  UnstyledLinkProps,
} from '@/components/links/UnstyledLink';

const primaryLinkVariants = cva(
  cn(
    'inline-flex items-center',
    'focus-visible:ring-primary-500 focus:outline-hidden focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-offset-2',
    'font-medium',
  ),
  {
    variants: {
      variant: {
        primary: cn(
          'text-primary-500 hover:text-primary-600 active:text-primary-700',
          'disabled:text-primary-200',
        ),
        basic: cn(
          'text-black hover:text-gray-600 active:text-gray-800',
          'disabled:text-gray-300',
        ),
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

type PrimaryLinkProps = UnstyledLinkProps &
  VariantProps<typeof primaryLinkVariants>;

function PrimaryLink({
  className,
  children,
  variant,
  ref,
  ...rest
}: PrimaryLinkProps) {
  return (
    <UnstyledLink
      ref={ref}
      {...rest}
      className={cn(primaryLinkVariants({ variant, className }))}
    >
      {children}
    </UnstyledLink>
  );
}

PrimaryLink.displayName = 'PrimaryLink';

export default PrimaryLink;
