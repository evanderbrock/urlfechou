import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className={cn('font-headline font-bold text-3xl tracking-tight text-foreground', props.className)}>
      FECHOU
    </div>
  );
}
