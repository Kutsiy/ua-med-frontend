import * as React from 'react';
import { cn } from '@/src/shared/libs/utils';

export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('animate-pulse rounded-xl bg-muted/60', className)} {...props} />;
}
