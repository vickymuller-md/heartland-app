import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { TierQuestionnaire } from '@/app/(public)/tier-selector/questionnaire';
import { CATEGORY_DEFINITIONS } from '@/lib/tier-selector/constants';

vi.mock('@/components/ai/explain-result-button', () => ({ ExplainResultButton: () => null }));
vi.mock('@/components/shared/patient-selector', () => ({ PatientSelector: () => null }));
vi.mock('@/lib/integration/actions', () => ({ saveFacilityTier: vi.fn() }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('TierQuestionnaire', () => {
  it('leaves unknown resources unresolved, including when clearing a completed profile', () => {
    const { container } = render(<TierQuestionnaire />);
    const groups = screen.getAllByRole('radiogroup');
    expect(groups).toHaveLength(8);
    expect(screen.getByText('0 of 8 categories assessed')).toBeVisible();
    expect(container).toHaveTextContent('Incomplete profile. No overall tier assigned.');
    for (const [i, group] of groups.entries()) {
      expect(group).toHaveAccessibleName(CATEGORY_DEFINITIONS[i].label + ' resource profile');
      const choices = within(group).getAllByRole('radio');
      expect(choices).toHaveLength(4);
      expect(choices[3]).toHaveAttribute('aria-checked', 'true');
      fireEvent.click(choices[i === 7 ? 0 : 2]);
      expect(screen.getByText(`${i + 1} of 8 categories assessed`)).toBeVisible();
      if (i < 7) expect(container).not.toHaveTextContent('Upgrade Recommendations');
    }
    expect(container).toHaveTextContent('Overall tier limited to Tier 1 (Minimal) by: Financial');
    expect(container).toHaveTextContent('Upgrade Recommendations');
    expect(container).toHaveTextContent('8 of 8 rows need review.');
    fireEvent.click(within(groups[7]).getAllByRole('radio')[3]);
    expect(screen.getByText('7 of 8 categories assessed')).toBeVisible();
    expect(container).toHaveTextContent('Incomplete profile. No overall tier assigned.');
    expect(container).not.toHaveTextContent('Overall tier limited');
  });

  it('keeps domain evidence distinct from the tier and resets a changed row only', () => {
    const { container } = render(<TierQuestionnaire />);
    const groups = screen.getAllByRole('radiogroup');
    for (const group of groups) fireEvent.click(within(group).getAllByRole('radio')[2]);
    for (const row of ['Staffing', 'Monitoring']) {
      const domain = within(screen.getByRole('group', { name: row + ' coverage' }));
      fireEvent.change(domain.getByLabelText('Delivery route'), { target: { value: 'G' } });
    }
    expect(container).toHaveTextContent('Tier 3 capacity across all 8');
    expect(screen.getAllByText('Known gap')).toHaveLength(4);
    fireEvent.click(within(groups[2]).getAllByRole('radio')[1]);
    expect(screen.getAllByText('Known gap')).toHaveLength(2);
    expect(container).toHaveTextContent('Overall tier limited to Tier 2 (Standard) by: Monitoring');
    expect(container.querySelector('[name="patientId"]')).toBeNull();
    expect(container.querySelector('textarea,input[type=text]')).toBeNull();
  });

  it('prints a partial profile and offers the synthetic worksheets without sign-in', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<TierQuestionnaire />);
    fireEvent.click(screen.getByRole('button', { name: 'Print planning worksheet' }));
    expect(print).toHaveBeenCalledOnce();
    expect(screen.getByText('Incomplete profile. No overall tier assigned.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Blank worksheets/ })).toHaveAttribute('href', '/resources/heartland-site-worksheets.pdf');
    expect(screen.getByRole('link', { name: /Site and pilot/ })).toHaveAttribute('href', '/resources/heartland-site-and-pilot.md');
    expect(screen.queryByText('Save to Patient Record')).toBeNull();
  });
});
