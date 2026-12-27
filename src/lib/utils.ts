import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function createFilterQuery(searchParams: URLSearchParams, name: string, value?: string) {
  const newUrl = new URLSearchParams(searchParams);

  if (value) {
    newUrl.set(name, value);
  } else {
    newUrl.delete(name);
  }

  return newUrl.toString();
}

export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const shallowCompare = <T extends object>(obj1: T, obj2: T): boolean => {
  const keys1 = Object.keys(obj1) as (keyof T)[];
  const keys2 = Object.keys(obj2) as (keyof T)[];

  if (keys1.length !== keys2.length) {
    return false; // They are different
  }

  for (const key of keys1) {
    if (obj1[key] !== obj2[key]) {
      return false; // Found a difference
    }
  }

  // If no differences were found, they are the same
  return true;
};
