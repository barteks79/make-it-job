import Image from 'next/image';
import { cn } from '@/lib/utils';

export function ProfilePicture({ src, className }: { src: string; className?: string }) {
  return (
    <div
      className={cn(
        'relative size-12 shrink-0 overflow-hidden rounded-full bg-secondary shadow-raised',
        className
      )}
    >
      <Image src={src} className="object-cover" alt="Profile picture" fill sizes="80px" />
    </div>
  );
}
