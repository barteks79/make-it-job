import type { ConversationMessage } from '@/lib/inbox/get-conversation';
import { CompanyMark } from '@/components/custom/company-mark';
import { LocalTime } from '@/components/custom/local-time';
import { UserAvatar } from '@/components/custom/user-avatar';

type MessageProps = {
  message: ConversationMessage;
  companyName: string;
  userImage: string;
};

export function Message({ message, companyName, userImage }: MessageProps) {
  const isFromCompany = message.sender === 'Company';

  return (
    <li className="flex gap-3 px-4 @2xl:px-6 py-5">
      {isFromCompany ? (
        <CompanyMark name={companyName} />
      ) : (
        <UserAvatar src={userImage} alt="" className="shrink-0 rounded-lg" />
      )}

      <div className="flex flex-col flex-1 gap-1.5 min-w-0 text-sm">
        <div className="flex flex-wrap justify-between items-baseline gap-x-3">
          <span className="font-medium">{isFromCompany ? companyName : 'You'}</span>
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
