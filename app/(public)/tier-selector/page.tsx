import type { Metadata } from 'next';
import { TierQuestionnaire } from './questionnaire';
import { ProviderPageDisclaimer } from '@/components/disclaimers/provider-page-disclaimer';
import { authorize } from '@/lib/auth/authorization';
import { ImplementationPrinciples } from '@/components/implementation/implementation-guidance';

export const metadata: Metadata = {
  title: 'Implementation Tier Selector | HEARTLAND Protocol',
  description:
    'Explore eight self-reported resource domains and rehearse local coverage and regional handoffs with fictional examples.',
};

/**
 * Server component shell for the Tier Selector page.
 * Renders the client-side TierQuestionnaire which handles all assessment logic.
 */
export default async function TierSelectorPage() {
  const clinicalIntegrationEnabled = (await authorize('provider')).authorized;
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 print:hidden">
        <h1 className="text-2xl font-bold tracking-tight">
          Implementation Tier Selector
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Use a fictional team and shift. Select the closest description for each resource.
          The lowest of eight levels describes the self-reported profile. Facility type and
          geography alone cannot determine a tier. Check coverage separately below.
        </p>
        <a href="/guide#implementation-readiness" target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline">
          Practice a handoff with a fictional team (new tab)
        </a>
      </div>

      <ProviderPageDisclaimer className="mb-6" />
      <div className="print:hidden"><ImplementationPrinciples /></div>

      <TierQuestionnaire clinicalIntegrationEnabled={clinicalIntegrationEnabled} />
    </div>
  );
}
