import { notFound } from 'next/navigation';

// Next.js shows the not-found page of a language only when a page inside it asks for it
export default function UnknownPage() {
  notFound();
}
