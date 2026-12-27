import Image from 'next/image';
import { cn } from '@/lib/utils';

type UserAvatarProps = {
  src: string;
  alt: string;
  className?: string;
};

// The picture goes through next/image, so the browser never asks Google or GitHub for it directly
export function UserAvatar({ src, alt, className }: UserAvatarProps) {
  return (
    <div
      className={cn(
        'relative size-12 shrink-0 overflow-hidden rounded-full bg-secondary shadow-raised',
        className
      )}
    >
      <Image src={src} className="object-cover" alt={alt} fill sizes="80px" />
    </div>
  );
}
