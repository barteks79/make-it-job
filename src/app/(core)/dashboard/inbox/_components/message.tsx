import type { ConversationMessage } from '@/lib/inbox/get-conversation';
import { LocalTime } from '@/components/custom/local-time';

type MessageProps = {
  message: Pick<ConversationMessage, 'body' | 'createdAt'>;
  author: string;
  picture: React.ReactNode;
};

export function Message({ message, author, picture }: MessageProps) {
  return (
    <li className="flex gap-3 px-4 @2xl:px-6 py-5">
      {picture}

      <div className="flex flex-col flex-1 gap-1.5 min-w-0 text-sm">
        <div className="flex flex-wrap justify-between items-baseline gap-x-3">
          <span className="font-medium">{author}</span>
          <LocalTime
            date={message.createdAt}
            className="text-xs text-muted-foreground tabular-nums"
          />
        </div>

        <p className="max-w-prose leading-relaxed text-foreground/90 whitespace-pre-wrap wrap-anywhere">
          {message.body}
        </p>
      </div>
    </li>
  );
}
