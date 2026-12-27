export const pluralizeJobPosts = (count: number) => `${count} job ${count === 1 ? 'post' : 'posts'}`;

// The limits start over at midnight UTC, so the day is also given in UTC
export const formatResetDate = (date: Date) =>
  new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
