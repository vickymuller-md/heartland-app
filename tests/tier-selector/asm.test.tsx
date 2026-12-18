import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import AboutPage from '@/app/(public)/about/page';
import { GuideContent } from '@/app/(public)/guide/_components/guide-content';
import { ASMReadiness } from '@/app/(public)/tier-selector/asm-readiness';
import { PrintLayout } from '@/app/(public)/tier-selector/print-layout';
import { CATEGORY_DEFINITIONS } from '@/lib/tier-selector/constants';
import { MONITORING_POLICY } from '@/lib/remote-monitoring/constants';
import { CARE_PATHWAYS, RISK_VARIABLES } from '@/lib/risk-score/constants';
import { assessTier } from '@/lib/tier-selector/engine';

afterEach(cleanup);

describe('Payment model and monitoring scope', () => {
  const result = assessTier(CATEGORY_DEFINITIONS.map((category) => ({
    categoryId: category.id,
    categoryLabel: category.label,
    selectedLevel: 1,
    description: category.levels[1].description,
  })));

  it.each([
    ['About', <AboutPage />],
    ['Selector', <ASMReadiness />],
    ['Print', <PrintLayout result={result} />],
  ] as const)('limits ASM participation on %s', (surface, view) => {
    const { container } = render(view);
    expect(container).toHaveTextContent('CMS Ambulatory Specialty Model (ASM)');
    expect(container).toHaveTextContent('January 1, 2027 through December 31, 2031');
    expect(container).toHaveTextContent('selected cardiologists in designated areas');
    expect(container).toHaveTextContent('Original Medicare');
    expect(container).toHaveTextContent('does not enroll a hospital or primary care practice');
    expect(container).not.toHaveTextContent(/Accountable Care Model|8,600 physicians|seeking CMS.+compliance/i);
    if (surface !== 'About') {
      expect(container).toHaveTextContent('do not establish ASM participation, compliance or payment eligibility');
    }
  });

  it('keeps all six planning items local and links to the CMS model', () => {
    render(<ASMReadiness />);
    expect(screen.getAllByRole('checkbox')).toHaveLength(6);
    expect(screen.getByRole('link', { name: /CMS Ambulatory Specialty Model page/ }))
      .toHaveAttribute('href', 'https://www.cms.gov/priorities/innovation/innovation-models/asm');
    const first = screen.getByRole('checkbox', { name: 'Register for CMS Innovation Center updates' });
    expect(screen.getByRole('checkbox', { name: 'Establish specialist teleconsult relationships' })).not.toBeChecked();
    fireEvent.click(first);
    expect(first).toBeChecked();
    expect(screen.getByText('1 of 6 items completed')).toBeVisible();
    fireEvent.click(first);
    expect(screen.getByText('0 of 6 items completed')).toBeVisible();
  });

  it('does not infer RPM billing eligibility from risk or monitoring track', () => {
    const { container } = render(<GuideContent />);
    expect(container).not.toHaveTextContent(/RPM billing eligible/i);
    expect(container).toHaveTextContent('Neither a risk tier nor a monitoring track establishes RPM billing eligibility');
    for (const policy of Object.values(MONITORING_POLICY)) expect(container).toHaveTextContent(policy);
  });

  it('uses the canonical weighted criteria and follow-up windows in the Guide', () => {
    const { container } = render(<GuideContent />);
    const risk = container.querySelector('#risk-calculator')!;
    const rows = Array.from(risk.querySelectorAll('tbody tr'));
    expect(rows.map((row) => Array.from(row.children, (cell) => cell.textContent)))
      .toEqual(RISK_VARIABLES.map(({ label, points, category }) => [label, String(points), category]));
    expect(RISK_VARIABLES.reduce((sum, variable) => sum + variable.points, 0)).toBe(18);
    for (const { followUp, monitoring } of Object.values(CARE_PATHWAYS)) {
      expect(risk).toHaveTextContent(followUp);
      expect(risk).toHaveTextContent(monitoring);
    }
    expect(risk).not.toHaveTextContent(/bi-weekly|monthly follow-up|weekly titration|each scored 0/i);
  });
});
