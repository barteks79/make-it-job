import { SelectedPost } from './_components/selected-post';

export default function DetailsView({ searchParams }: { searchParams: Promise<{ job?: string }> }) {
  return <SelectedPost searchParams={searchParams} />;
}
