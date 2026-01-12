import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <Image
        src="https://i.postimg.cc/qRz4cQ0T/logo-fechou-5.png"
        alt="Logo FECHOU"
        width={180}
        height={45}
        priority
      />
    </div>
  );
}
