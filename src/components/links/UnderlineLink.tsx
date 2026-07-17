import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

import UnstyledLink, {
  UnstyledLinkProps,
} from '@/components/links/UnstyledLink';

const underlineLinkVariants = cva(
  cn(
    'animated-underline custom-link inline-flex items-center font-medium',
    'focus-visible:ring-primary-500 focus:outline-hidden focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-offset-2',
    'border-dark border-b border-dotted hover:border-black/0',
  ),
);

type UnderlineLinkProps = UnstyledLinkProps &
  VariantProps<typeof underlineLinkVariants>;

function UnderlineLink({
  children,
  className,
  ref,
  ...rest
}: UnderlineLinkProps) {
  return (
    <UnstyledLink
      ref={ref}
      {...rest}
      className={cn(underlineLinkVariants({ className }))}
    >
      {children}
    </UnstyledLink>
  );
}

UnderlineLink.displayName = 'UnderlineLink';

export default UnderlineLink;
