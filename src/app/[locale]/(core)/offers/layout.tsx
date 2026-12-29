import { SelectedOfferProvider } from '@/store/selected-offer-context';
import { Toaster } from '@/components/ui/sonner';
import { FiltersHeader } from './_components/filters-header';

export default function OffersLayout({
  children,
  details,
  filters
}: {
  children: React.ReactNode;
  details: React.ReactNode;
  filters: React.ReactNode;
}) {
  return (
    <main className="flex flex-1 min-h-0 overflow-hidden">
      {filters}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <FiltersHeader />
        <div className="@container flex flex-1 min-h-0">
          <SelectedOfferProvider>
            {children}
            {details}
          </SelectedOfferProvider>
        </div>
      </div>
      <Toaster position="top-center" />
    </main>
  );
}
