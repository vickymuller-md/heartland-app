import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { LocalReadinessGuide } from '@/components/implementation/implementation-guidance';
import { TransitionExercise } from '@/components/implementation/transition-exercise';
import { handoff, reviewExercise, safeguards, type RehearsalChecks } from '@/lib/implementation/rehearsal';
import resources from '@/lib/implementation/resources.json';

const print = vi.hoisted(() => vi.fn());
vi.mock('react-to-print', () => ({
  useReactToPrint: ({ contentRef }: { contentRef: { current: HTMLElement } }) => () => print(contentRef.current.textContent),
}));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const complete: RehearsalChecks = Object.fromEntries([...handoff, ...safeguards].map(({ id }) => [id, true]));

describe('exercise and pilot discussion', () => {
  it('links all and only the packaged resources and preserves the exercise when comparing profiles', () => {
    render(<LocalReadinessGuide />);
    const nav = screen.getByRole('navigation', { name: 'Implementation toolkit resources' });
    expect(within(nav).getAllByRole('link').map((el) => el.getAttribute('href')).sort()).toEqual([...resources].sort());
    expect(nav).toHaveTextContent('v3.5.0-rc.1');
    expect(nav).toHaveTextContent('Clinical review is pending');
    expect(screen.getByRole('link', { name: /Tier Selector/ })).toHaveAttribute('target', '_blank');
  });

  it('keeps separate evidence for a missed call, partial acceptance and recovery', () => {
    const { container, unmount } = render(<TransitionExercise />);
    expect(container.querySelector('textarea,input:not([type=checkbox]),form')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('6 handoff steps open');
    expect(screen.getByRole('status')).toHaveTextContent('Safety review pending');
    fireEvent.change(screen.getByLabelText('Safety finding'), { target: { value: 'reviewed' } });
    fireEvent.change(screen.getByLabelText('Month 3 referral returns'), { target: { value: 'met' } });
    for (const box of screen.getAllByRole('checkbox')) fireEvent.click(box);
    expect(screen.getByRole('status')).toHaveTextContent('Consider continuation at day 90');
    for (const { event, pending } of handoff) {
      const box = screen.getByRole('checkbox', { name: event });
      fireEvent.click(box);
      expect(screen.getByRole('status')).toHaveTextContent(pending);
      expect(screen.getByRole('status')).toHaveTextContent('Adjust or extend observation');
      fireEvent.click(box);
    }
    fireEvent.change(screen.getByLabelText('Safety finding'), { target: { value: 'stop' } });
    expect(screen.getByRole('alert')).toHaveTextContent('Pause the affected work now');
    expect(screen.getByRole('status')).toHaveTextContent('Pause the affected work now');
    unmount();
    render(<TransitionExercise />);
    expect(screen.queryAllByRole('checkbox', { checked: true })).toHaveLength(0);
  });

  it('prints evidence and open steps separately and resets locally', () => {
    render(<TransitionExercise />);
    fireEvent.click(screen.getByRole('checkbox', { name: handoff[0].event }));
    fireEvent.change(screen.getByLabelText('Month 3 referral returns'), { target: { value: 'sparse' } });
    fireEvent.click(screen.getByRole('button', { name: /Print exercise/ }));
    expect(print).toHaveBeenCalledOnce();
    const record = print.mock.calls[0][0];
    expect(record).toContain('5 handoff steps open');
    expect(record).toContain('Referrals · 3 of 3 returned');
    expect(record).toContain('Recorded. Message delivered');
    expect(record).toContain('Pending. The local call');
    expect(record).not.toContain('Take the exercise to a team meeting');
    fireEvent.click(screen.getByRole('button', { name: 'Clear exercise' }));
    expect(screen.getByRole('status')).toHaveTextContent('6 handoff steps open');
    expect(screen.getByLabelText('Month 3 referral returns')).toHaveValue('unknown');
  });

  it.each([...handoff, ...safeguards])('does not offer continuation without $id', ({ id }) => {
    expect(reviewExercise({ ...complete, [id]: false }, 'reviewed', 'met').title).toBe('Adjust or extend observation');
  });

  it.each([
    ['unknown', 'missing month 3'],
    ['empty', 'zero denominator'],
    ['sparse', 'fewer than five'],
    ['missed', 'only three returned'],
  ] as const)('does not pool months or infer success with %s referrals', (returns, reason) => {
    const review = reviewExercise(complete, 'reviewed', returns);
    expect(review.title).toBe('Adjust or extend observation');
    expect(review.detail).toContain(reason);
    expect(reviewExercise({}, 'stop', returns).title).toBe('Pause the affected work now');
  });
});
