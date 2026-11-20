import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cn } from '@/utils/cn';

type ContainerProps<T extends ElementType> = {
  as?: T;
  size?: 'site' | 'prose';
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = 'div'>({
  as,
  size = 'site',
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? 'div';
  return (
    <Component
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        size === 'site' ? 'max-w-site' : 'max-w-prose',
        className,
      )}
      {...props}
    />
  );
}
