type InboxParams = { conversation?: string; filter?: string };

export function createInboxUrl({ conversation, filter }: InboxParams) {
  const params = new URLSearchParams();
  if (filter) params.set('filter', filter);
  if (conversation) params.set('conversation', conversation);

  return params.size > 0 ? `/dashboard/inbox?${params}` : '/dashboard/inbox';
}
