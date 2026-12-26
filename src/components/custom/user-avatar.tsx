import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type UserAvatarProps = {
  src: string;
  alt: string;
  className?: string;
};

export function UserAvatar({ src, alt, className }: UserAvatarProps) {
  return (
    <Avatar className={cn('size-9 rounded-md', className)}>
      {/* Fills the square and crops the rest, whatever the proportions of the picture */}
      <AvatarImage className="object-cover object-center" src={src} alt={alt} />
      <AvatarFallback>
        <AvatarSkeleton />
      </AvatarFallback>
    </Avatar>
  );
}

function AvatarSkeleton() {
  return <div className="animate-pulse bg-accent w-full h-full"></div>;
}
