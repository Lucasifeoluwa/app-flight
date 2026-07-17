'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { useIsActivePath } from '@/hooks/useIsActivePath';

import UnstyledLink, {
  UnstyledLinkProps,
} from '@/components/links/UnstyledLink';

type AsProp<C extends React.ElementType> = {
  componentAs?: C;
};

type PropsToOmit<C extends React.ElementType, P> = keyof (AsProp<C> & P);

type PolymorphicComponentProps<
  C extends React.ElementType,
  Props = object,
> = Props &
  AsProp<C> &
  Omit<React.ComponentPropsWithoutRef<C>, PropsToOmit<C, Props>>;

type ActiveLinkBaseProps = {
  activeClassName?: string;
  index?: boolean;
} & UnstyledLinkProps;

export type ActiveLinkProps<C extends React.ElementType> =
  PolymorphicComponentProps<C, ActiveLinkBaseProps>;

function ActiveLink<C extends React.ElementType = typeof UnstyledLink>({
  children,
  componentAs,
  className,
  activeClassName,
  href,
  index = false,
  ...rest
}: ActiveLinkProps<C>) {
  const Component = componentAs || UnstyledLink;
  const isActive = useIsActivePath({ href: String(href), exact: index });

  return (
    <Component
      {...rest}
      href={href}
      className={cn(
        'focus-visible:ring-primary focus:outline-none focus-visible:ring focus-visible:ring-offset-2',
        'transition duration-300 ease-linear',
        className,
        isActive && activeClassName,
      )}
    >
      {children}
    </Component>
  );
}

export default ActiveLink;
