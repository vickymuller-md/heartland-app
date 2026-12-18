import type { Metadata } from 'next';
import { CardGallery } from './card-gallery';
import { ProviderPageDisclaimer } from '@/components/disclaimers/provider-page-disclaimer';

export const metadata: Metadata = {
  title: 'Pocket Card Library | HEARTLAND Protocol',
  description:
    'Digital reference library for all 10 HEARTLAND Protocol pocket cards, checklists, and reference materials. View, zoom, and download clinical reference figures.',
};

export default function PocketCardsPage() {
  return (
    <div className="space-y-8 print:space-y-4">
      {/* Screen header */}
      <div className="print:hidden">
        <h1 className="text-2xl font-bold tracking-tight">
          Protocol Pocket Cards
        </h1>
        <p className="text-muted-foreground mt-1">
          Digital reference library for all HEARTLAND Protocol pocket cards,
          checklists, and reference materials. Click any card to view full size
          with zoom.
        </p>
      </div>

      <aside className="space-y-2 rounded-xl border bg-muted/30 p-5 text-sm">
        <h2 className="font-semibold">Planning an exercise with a regional partner?</h2>
        <p>Use the <a className="underline" href="/resources/heartland-resource-profiles.html">resource profiles for eight functions</a> and
          the <a className="underline" href="/resources/heartland-site-worksheets.pdf" download>blank worksheets (PDF)</a> from
          toolkit v3.5.0-rc.1. Use fictional cases only. Clinical review is pending.</p>
        <p>The ten earlier figures below retain their original scope. The oxygen alert on the historical red flags card is under review. Keep it out of patient use.</p>
      </aside>

      {/* Card gallery */}
      <CardGallery />

      <ProviderPageDisclaimer />
    </div>
  );
}
