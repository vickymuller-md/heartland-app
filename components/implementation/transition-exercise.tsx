'use client';

import { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import {
  handoff, referralExamples, reviewExercise, safeguards, safetyOptions, type RehearsalChecks,
} from '@/lib/implementation/rehearsal';
import { TOOLKIT_CANDIDATE } from './implementation-resources';

const control = 'mt-1 block min-h-11 w-full min-w-0 rounded-md border border-gray-400 bg-white px-2 text-base text-gray-950';

export function TransitionExercise() {
  const [checks, setChecks] = useState<RehearsalChecks>({});
  const [safety, setSafety] = useState<keyof typeof safetyOptions>('unknown');
  const [returns, setReturns] = useState<keyof typeof referralExamples>('unknown');
  const printRef = useRef<HTMLDivElement>(null);
  const print = useReactToPrint({ contentRef: printRef, documentTitle: 'HEARTLAND-synthetic-transition' });
  const review = reviewExercise(checks, safety, returns);
  const open = handoff.filter(({ id }) => !checks[id]);

  function check(id: keyof RehearsalChecks, label: string, action: string) {
    const done = !!checks[id];
    return (
      <label key={id} className="flex min-h-11 cursor-pointer items-start gap-3 py-3 print:break-inside-avoid print:py-1">
        <input type="checkbox" checked={done} aria-label={label}
          aria-describedby={label === action ? undefined : 'rehearsal-' + id}
          className="mt-1 size-5 shrink-0 accent-blue-800 print:hidden"
          onChange={() => setChecks((current) => ({ ...current, [id]: !current[id] }))} />
        <span>
          <span className="hidden font-bold print:inline">{done ? 'Recorded. ' : 'Pending. '}</span>
          {label !== action && <strong className="block text-gray-950">{label}</strong>}
          <span id={'rehearsal-' + id}>{action}</span>
        </span>
      </label>
    );
  }

  function reset() {
    setChecks({});
    setSafety('unknown');
    setReturns('unknown');
  }

  return (
    <section aria-labelledby="transition-exercise" className="min-w-0 rounded-xl border border-gray-300 bg-white text-sm leading-6 text-gray-800">
      <div ref={printRef} className="space-y-5 p-4 sm:p-6 print:space-y-2 print:p-0 print:text-[10pt] print:leading-normal">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">HEARTLAND {TOOLKIT_CANDIDATE} · Simulation only · Clinical review pending</p>
          <h3 id="transition-exercise" className="text-xl font-semibold text-gray-950">Rehearse a referral and its return</h3>
          <p>A rural clinic asks a regional team for advice about a medication access problem after discharge.
            Take the sender, receiver and observer roles. Mark only what the team demonstrates. Leave untested steps open.</p>
          <p className="print:hidden">Use fictional information only. Choices stay on this page and clear when you reload.
            Compare resources and coverage in the{' '}
            <a href="/tier-selector" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-800 underline">Tier Selector (new tab)</a>.
            No entries transfer between tools.</p>
        </div>

        <fieldset className="min-w-0">
          <legend className="font-semibold text-gray-950">1. Follow the six events</legend>
          <div className="divide-y divide-gray-200">
            {handoff.map(({ id, event, action }) => check(id, event, action))}
          </div>
          <p className="rounded-lg bg-blue-50 p-3 text-blue-950 print:p-0" aria-live="polite">
            <strong>{open.length ? 'Next open task' : 'All six actions recorded'}</strong>{' '}
            {open[0]?.pending ?? 'Review the evidence with the observer. This exercise cannot verify actual care.'}
          </p>
        </fieldset>

        <div className="space-y-2 border-t pt-4 print:break-inside-avoid">
          <h4 className="font-semibold text-gray-950">2. Check safety first</h4>
          <p>Pause affected work immediately for absent coverage or ownership, unsafe escalation, assumed delivery,
            unauthorized action or disclosure, a missing emergency route or another serious concern.
            Protect continuity under local policy. Never wait for a scheduled review.</p>
          <label className="block font-medium print:hidden">Safety finding
            <select className={control} value={safety} onChange={(e) => setSafety(e.target.value as typeof safety)}>
              {Object.entries(safetyOptions).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
            </select>
          </label>
          <p className="hidden font-semibold print:block">{safetyOptions[safety]}</p>
          {safety === 'stop' && <p role="alert" className="font-semibold text-red-900 print:hidden">Pause the affected work now. Follow the local incident process and require a retest.</p>}
        </div>

        <fieldset className="min-w-0">
          <legend className="font-semibold text-gray-950">3. Review a fictional 90-day study</legend>
          <p>For this example only, each of two consecutive months needs at least 10 due contacts and 5 due referrals.
            Targets are 90% timely contacts, 80% returned referrals and 95% complete records.
            Count all due work, including misses. These examples set no clinical deadlines.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 print:break-inside-avoid">
            <div className="rounded-lg bg-gray-50 p-3 print:p-0">
              <strong>Month 2</strong>
              <p>9 of 10 contacts on time</p>
              <p>19 of 20 records complete</p>
              <p>4 of 5 referrals returned</p>
            </div>
            <div className="min-w-0 rounded-lg bg-gray-50 p-3 print:p-0">
              <strong>Month 3</strong>
              <p>10 of 10 contacts on time</p>
              <p>20 of 20 records complete</p>
              <label className="block font-medium print:hidden">Month 3 referral returns
                <select className={control} value={returns} onChange={(e) => setReturns(e.target.value as typeof returns)}>
                  {Object.entries(referralExamples).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
              <p className="hidden print:block">Referrals · {referralExamples[returns].label}</p>
            </div>
          </div>
          <div className="mt-2 divide-y divide-gray-200">
            {safeguards.map(({ id, action }) => check(id, action, action))}
          </div>
        </fieldset>
        <div role="status" aria-atomic="true" className="space-y-1 rounded-lg border border-gray-300 bg-gray-50 p-4 print:break-inside-avoid">
          <p className="font-semibold">{review.summary}</p>
          <h4 className="text-base font-semibold text-gray-950">{review.title}</h4>
          <p>{review.detail}</p>
          <p className="text-xs">Discussion only. This simulation cannot authorize care, enrollment or expansion.</p>
          <p className="hidden print:block">Exercise code __________ Role responsible __________ Next review __________</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 px-4 pb-4 sm:px-6 print:hidden">
        <button type="button" onClick={() => print()} className="min-h-11 rounded-md bg-blue-800 px-4 font-semibold text-white hover:bg-blue-900">Print exercise and open tasks</button>
        <button type="button" onClick={reset} className="min-h-11 rounded-md border border-gray-400 px-4 font-semibold hover:bg-gray-50">Clear exercise</button>
      </div>
    </section>
  );
}
