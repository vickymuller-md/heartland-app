// Fictional evidence only. See heartland-site-and-pilot.md §§2 and 4.
export const handoff = [
  {
    id: 'sent',
    event: 'Message delivered, hub clinician absent',
    action: 'Keep the request with the sender. Record scope, urgency and due time. Use the agreed backup at the policy deadline.',
    pending: 'Sender must confirm a route. Delivery alone leaves the request open.',
  },
  {
    id: 'attempt',
    event: 'The local call goes unanswered',
    action: 'Log an attempt only. Assign the next try and escalate to the reviewer under local policy.',
    pending: 'Coordinator must document the failed attempt and escalation.',
  },
  {
    id: 'scope',
    event: 'Covering specialist accepts the consultation only',
    action: 'Record acceptance of the consultation. Confirm the local clinician still owns the other work, including follow-up.',
    pending: 'Both teams must agree on scope. Overall care stays local.',
  },
  {
    id: 'paper',
    event: 'The plan returns during an outage',
    action: 'Use the approved paper log. Read back the plan, record acknowledgment and confirm who accepts each open task and when it is due.',
    pending: 'Local receiver must acknowledge the plan and assign remaining work.',
  },
  {
    id: 'recovery',
    event: 'The record is available again',
    action: 'Match the paper entry to the restored record. Resolve discrepancies and duplicates. Check outstanding tasks with each owner.',
    pending: 'Local team must reconcile both records before closure.',
  },
  {
    id: 'contact',
    event: 'A later contact succeeds',
    action: 'Verify communication of the returned plan and follow-up. Record the successful contact separately. Keep the earlier missed attempt visible.',
    pending: 'Coordinator must verify actual communication and follow-up.',
  },
] as const;

export const safeguards = [
  { id: 'coverage', action: 'Two reviewers resolved differences. All required domains have evidence, with verified authority and accepted primary and backup coverage.' },
  { id: 'practice', action: 'Observers saw all critical tasks demonstrated independently, including retests. No critical failure remains open.' },
  { id: 'capacity', action: 'Every role has enough protected time, including during an absence. Funding and displaced work have been addressed.' },
  { id: 'feedback', action: 'The team documented referral returns, reviewed feedback from staff, patients and caregivers and addressed barriers.' },
  { id: 'targets', action: 'Before the exercise, the team justified the minimum counts and targets for two consecutive monthly reviews. All other required observations are sufficient.' },
] as const;

export const safetyOptions = {
  unknown: 'Review pending',
  stop: 'Critical problem open',
  reviewed: 'No critical issue open',
} as const;

// The worked example fixes month 2 at 9/10, 4/5, 19/20. Only the
// month 3 referral observation varies. These are not clinical thresholds.
export const referralExamples = {
  unknown: { label: 'No report yet', reason: 'Obtain the missing month 3 referral report.' },
  empty: { label: '0 of 0 returned', reason: 'No referrals were due. A zero denominator cannot be evaluated.' },
  sparse: { label: '3 of 3 returned', reason: 'All three returned, but fewer than five were due. Do not pool months to meet the minimum.' },
  missed: { label: '3 of 5 returned', reason: 'Five were due, but only three returned. Review the two missing returns and retest.' },
  met: { label: '4 of 5 returned', reason: '' },
} as const;

export type RehearsalChecks = Partial<Record<(typeof handoff | typeof safeguards)[number]['id'], boolean>>;

export function reviewExercise(
  observed: RehearsalChecks,
  safety: keyof typeof safetyOptions,
  returns: keyof typeof referralExamples,
) {
  const remaining = handoff.filter(({ id }) => !observed[id]);
  const missing = safeguards.filter(({ id }) => !observed[id]);
  const reason = referralExamples[returns].reason;
  const summary = [
    remaining.length + (remaining.length === 1 ? ' handoff step open' : ' handoff steps open'),
    missing.length + (missing.length === 1 ? ' study check pending' : ' study checks pending'),
  ].join(' · ');
  if (safety === 'stop') {
    return {
      title: 'Pause the affected work now',
      detail: 'Protect continuity under local policy. Preserve the event, escalate through the institution, correct the gap and require review and an observed retest before restarting.',
      summary,
    };
  }
  if (safety === 'unknown') {
    return {
      title: 'Safety review pending',
      detail: 'Check for critical problems first. No continuation decision is available.',
      summary,
    };
  }
  if (remaining.length || missing.length || reason) {
    return {
      title: 'Adjust or extend observation',
      detail: [reason, remaining[0]?.pending, missing.length ? 'Review unchecked study conditions.' : '', 'Assign a remedy, owner and review date before repeating the exercise.'].filter(Boolean).join(' '),
      summary,
    };
  }
  return {
    title: 'Consider continuation at day 90',
    detail: 'Both fictional months meet the example criteria. The steering team would document its rationale, objections and next review. Any extension needs separate approval and a defined purpose, up to 12 months total.',
    summary,
  };
}
