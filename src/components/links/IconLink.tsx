import { cva, type VariantProps } from 'class-variance-authority';
import { LucideIcon } from 'lucide-react';
import { IconType } from 'react-icons';

import { cn } from '@/lib/utils';

import UnstyledLink, {
  UnstyledLinkProps,
} from '@/components/links/UnstyledLink';

const iconLinkVariants = cva(
  cn(
    'inline-flex items-center justify-center rounded-sm font-medium',
    'focus-visible:ring-primary-500 focus:outline-hidden focus-visible:ring-3',
    'shadow-xs',
    'transition-colors duration-75',
    'size-7 p-1 md:size-8.5 md:p-2',
    'disabled:cursor-not-allowed',
  ),
  {
    variants: {
      variant: {
        primary: cn(
          'bg-primary-500 text-white',
          'border-primary-600 border',
          'hover:bg-primary-600 hover:text-white',
          'active:bg-primary-700',
          'disabled:bg-primary-700',
        ),
        outline: cn(
          'text-primary-500',
          'border-primary-500 border',
          'hover:bg-primary-50 active:bg-primary-100 disabled:bg-primary-100',
        ),
        ghost: cn(
          'text-primary-500',
          'shadow-none',
          'hover:bg-primary-50 active:bg-primary-100 disabled:bg-primary-100',
        ),
        light: cn(
          'bg-white text-gray-700',
          'border border-gray-300',
          'hover:text-dark hover:bg-gray-100',
          'active:bg-white/80 disabled:bg-gray-200',
        ),
        dark: cn(
          'bg-gray-900 text-white',
          'border border-gray-600',
          'hover:bg-gray-800 active:bg-gray-700 disabled:bg-gray-700',
        ),
      },
      isDarkBg: {
        true: null,
        false: null,
      },
    },
    compoundVariants: [
      {
        variant: ['outline', 'ghost'],
        isDarkBg: true,
        class: 'hover:bg-gray-900 active:bg-gray-800 disabled:bg-gray-800',
      },
    ],
    defaultVariants: {
      variant: 'outline',
      isDarkBg: false,
    },
  },
);

type IconLinkProps = {
  icon?: IconType | LucideIcon;
  classNames?: {
    icon?: string;
  };
} & Omit<UnstyledLinkProps, 'children'> &
  VariantProps<typeof iconLinkVariants>;

function IconLink({
  className,
  icon: Icon,
  variant,
  isDarkBg,
  classNames,
  ref,
  ...rest
}: IconLinkProps) {
  return (
    <UnstyledLink
      ref={ref}
      type='button'
      className={cn(iconLinkVariants({ variant, isDarkBg, className }))}
      {...rest}
    >
      {Icon && <Icon size='1em' className={cn(classNames?.icon)} />}
    </UnstyledLink>
  );
}

IconLink.displayName = 'IconLink';

export default IconLink;
