function isToday(date: Date) {
  const currentDate = new Date();

  if (
    date.getFullYear() === currentDate.getFullYear() &&
    date.getMonth() === currentDate.getMonth() &&
    date.getDate() === currentDate.getDate()
  ) {
    return true;
  }

  return false;
}

export function countDaysAgo(date: Date) {
  if (date.getTime() > new Date().getTime()) {
    return -1;
  }

  let i: number = 0;

  while (true) {
    const newDate = new Date(date.getTime() + 1000 * 60 * 60 * 24 * i);

    if (isToday(newDate)) {
      break;
    }

    i++;
  }

  return i;
}

// A key from "Dates" in the translations, with the number that goes into the text
export function getRelativeDay(daysAgo: number) {
  if (daysAgo < 0) return { key: 'upcoming', count: 0 } as const;
  if (daysAgo === 0) return { key: 'today', count: 0 } as const;
  if (daysAgo < 7) return { key: 'daysAgo', count: daysAgo } as const;
  if (daysAgo <= 30) return { key: 'weeksAgo', count: Math.floor(daysAgo / 7) } as const;

  return { key: 'monthAgo', count: 0 } as const;
}
