import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { CoveragePrint, ImplementationChecklist, type CoverageMap } from '@/app/(public)/tier-selector/checklist';
import { QualityMetricsTable } from '@/app/(public)/tier-selector/quality-metrics';
import { QUALITY_METRICS, TIER_COLORS } from '@/lib/tier-selector/constants';

afterEach(cleanup);

function Exercise() {
  const [coverage, set] = useState<CoverageMap>({});
  return <>
    <ImplementationChecklist coverage={coverage} onChange={(id, row) => set({ ...coverage, [id]: row })} />
    <CoveragePrint coverage={coverage} />
  </>;
}

describe('Coverage exercise', () => {
  it('requires evidence and separate primary and backup acceptance, then clears stale evidence', () => {
    const view = render(<Exercise />);
    const staffing = within(screen.getByRole('group', { name: 'Staffing coverage' }));
    const route = staffing.getByLabelText('Delivery route');
    const evidence = staffing.getByLabelText('Evidence source');
    expect(route).toHaveValue('U');
    expect(evidence).toBeDisabled();
    fireEvent.change(route, { target: { value: 'P' } });
    fireEvent.change(evidence, { target: { value: 'agreement' } });
    fireEvent.click(staffing.getByLabelText('Primary accepted'));
    expect(screen.getByText('8 of 8 rows need review.')).toBeVisible();
    expect(staffing.getByText('Backup')).toBeVisible();
    fireEvent.click(staffing.getByLabelText('Backup accepted'));
    expect(screen.getByText('7 of 8 rows need review.')).toBeVisible();
    const printRow = within(screen.getByRole('row', { name: /Staffing/ }));
    expect(printRow.getByText('P — Partner accepted')).toBeInTheDocument();
    expect(printRow.getByText('Partner agreement')).toBeInTheDocument();
    expect(printRow.getAllByText('Accepted')).toHaveLength(2);
    fireEvent.change(route, { target: { value: 'G' } });
    expect(evidence).toHaveValue('none');
    expect(staffing.getByLabelText('Primary accepted')).not.toBeChecked();
    expect(staffing.getByLabelText('Backup accepted')).toBeDisabled();
    expect(printRow.getByText('Known gap')).toBeInTheDocument();
    expect(printRow.queryByText('Partner agreement')).toBeNull();
    view.unmount();
    render(<Exercise />);
    expect(within(screen.getByRole('group', { name: 'Staffing coverage' })).getByLabelText('Delivery route')).toHaveValue('U');
  });

  it('does not claim authorization when every exercise row is complete', () => {
    render(<Exercise />);
    for (const domain of screen.getAllByRole('group', { name: /coverage$/ })) {
      const row = within(domain);
      fireEvent.change(row.getByLabelText('Delivery route'), { target: { value: 'L' } });
      fireEvent.change(row.getByLabelText('Evidence source'), { target: { value: 'exercise' } });
      fireEvent.click(row.getByLabelText('Primary accepted'));
      fireEvent.click(row.getByLabelText('Backup accepted'));
    }
    expect(screen.getByText('0 of 8 rows need review.')).toBeVisible();
    expect(screen.getByText(/No readiness decision is made here/)).toBeVisible();
    expect(screen.getAllByText(/sender retains responsibility/)).toHaveLength(2);
  });
});

describe('Historical metrics', () => {
  it.each([1, 2, 3] as const)('highlights only the matching example for tier %s', (tier) => {
    render(<QualityMetricsTable tierLevel={tier} />);
    const headers = screen.getAllByRole('columnheader');
    expect(headers[tier === 1 ? 1 : 2]).toHaveClass(TIER_COLORS[tier].text);
    expect(screen.getAllByRole('row')).toHaveLength(1 + QUALITY_METRICS.length);
    expect(screen.getByText(/not validated benchmarks/)).toBeVisible();
  });
});
