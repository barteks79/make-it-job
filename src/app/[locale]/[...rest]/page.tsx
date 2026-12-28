import { notFound } from 'next/navigation';
import { createPageMetadata } from '@/lib/page-metadata';

export const generateMetadata = createPageMetadata({
  title: 'NotFound.title',
  description: 'NotFound.text'
});

// Next.js shows the not-found page of a language only when a page inside it asks for it
export default function UnknownPage() {
  notFound();
}
