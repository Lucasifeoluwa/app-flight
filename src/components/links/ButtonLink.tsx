import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { VariantProps } from 'class-variance-authority';
import type * as React from 'react';

import { cn } from '@/lib/utils';

import UnstyledLink, {
  UnstyledLinkProps,
} from '@/components/links/UnstyledLink';
import { buttonVariants } from '@/components/ui/button';

type ButtonLinkProps = Omit<UnstyledLinkProps, 'type'> &
  Omit<ButtonPrimitive.Props, 'children' | 'className' | 'render'> &
  VariantProps<typeof buttonVariants> & {
    render?: ButtonPrimitive.Props['render'];
  };

function ButtonLink({
  className,
  variant,
  size,
  render,
  ref,
  children,
  href,
  openNewTab,
  nextLinkProps,
  ...rest
}: ButtonLinkProps) {
  return (
    <ButtonPrimitive
      ref={ref}
      data-slot='button-link'
      nativeButton={false}
      render={
        render ?? (
          <UnstyledLink
            href={href}
            openNewTab={openNewTab}
            nextLinkProps={nextLinkProps}
          >
            {children}
          </UnstyledLink>
        )
      }
      className={cn(buttonVariants({ variant, size, className }))}
      {...rest}
    >
      {children}
    </ButtonPrimitive>
  );
}

export default ButtonLink;
