import type { Message } from '@/db/schema';

// Messages at the end of a conversation that the other side has not answered yet. They go from the
// oldest
export function countUnansweredMessages(
  messages: Pick<Message, 'sender'>[],
  sender: Message['sender']
) {
  const lastAnswer = messages.findLastIndex(message => message.sender !== sender);
  return messages.length - 1 - lastAnswer;
}
