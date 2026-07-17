'use client';

import { usePathname } from 'next/navigation';

export const normalizePath = (path: string) => path.replace(/\/$/, '') || '/';

export const matchPath = ({
  pathname,
  href,
  options,
}: {
  pathname: string;
  href: string;
  options?: {
    exact?: boolean;
  };
}) => {
  const current = normalizePath(pathname);
  const target = normalizePath(href);

  // Handle dynamic routes: /account/[id]
  const isDynamic = target.includes('[');

  if (isDynamic) {
    const currentParts = current.split('/');
    const targetParts = target.split('/');

    if (options?.exact && currentParts.length !== targetParts.length) {
      return false;
    }

    return targetParts.every((part, index) => {
      if (!part) return true;
      if (part.startsWith('[')) return true; // dynamic match
      return part === currentParts[index];
    });
  }

  // Exact match
  if (options?.exact) {
    return current === target;
  }

  // Default: prefix match
  return current.startsWith(target);
};

export const useIsActivePath = ({
  href,
  exact = false,
}: {
  href: string;
  exact?: boolean;
}) => {
  const pathname = usePathname();

  return matchPath({ pathname, href, options: { exact } });
};
