"use client";

import { CATEGORY_DEFINITIONS } from "@/lib/tier-selector/constants";
import { ImplementationResources } from "@/components/implementation/implementation-resources";
import { Button } from "@/components/ui/button";

const ROUTES = {
  U: "Unverified",
  L: "Local",
  P: "Partner accepted",
  G: "Gap",
} as const;

const SOURCES = {
  none: "No evidence yet",
  exercise: "Observed exercise",
  roster: "Staffing schedule",
  procedure: "Local policy",
  agreement: "Partner agreement",
} as const;

type Coverage = {
  route: keyof typeof ROUTES;
  source: keyof typeof SOURCES;
  primary: boolean;
  backup: boolean;
};

const UNVERIFIED: Coverage = { route: "U", source: "none", primary: false, backup: false };
export type CoverageMap = Partial<Record<string, Coverage>>;

function issues(row: Coverage): string[] {
  if (row.route === "G") return ["Known gap"];
  if (row.route === "U") return ["Unverified"];
  const missing = [];
  if (row.source === "none") missing.push("Evidence");
  if (!row.primary) missing.push("Primary");
  if (!row.backup) missing.push("Backup");
  return missing;
}

const EXERCISE_LIMIT = "Synthetic exercise only. These entries cannot establish staff competence, service availability or approval to begin care.";
const TRANSFER = "The sender retains responsibility until the receiving team accepts the specific task. A consultation alone leaves overall care with the local team. Confirm the returned plan, outstanding work, next owner and communication. Use the approved emergency route immediately for emergencies.";

interface ChecklistProps {
  coverage: CoverageMap;
  onChange: (id: string, entry: Coverage) => void;
}

export function ImplementationChecklist({ coverage, onChange }: ChecklistProps) {
  const remaining = CATEGORY_DEFINITIONS.filter(({ id }) => issues(coverage[id] ?? UNVERIFIED).length);

  return (
    <section aria-labelledby="coverage-title" className="mt-8 rounded-xl border bg-white p-4 sm:p-6 print:hidden">
      <h2 id="coverage-title" className="text-lg font-semibold">Coverage by task and shift</h2>
      <p className="mt-2 text-sm">{EXERCISE_LIMIT} Use the worksheet for one fictional location and shift at a time.
        Select a partner only after explicit acceptance. For each role, check authority and protected hours, including absences.
        Changing a profile level or route clears that row’s evidence. Entries stay on this page until you leave or reload.</p>
      <div className="mt-4 divide-y">
        {CATEGORY_DEFINITIONS.map(({ id, label }) => {
          const row = coverage[id] ?? UNVERIFIED;
          const active = row.route === "L" || row.route === "P";
          const open = issues(row);
          return (
            <div key={id} role="group" aria-label={label + " coverage"} className="grid gap-3 py-4 text-sm sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
              <div>
                <h3 className="font-medium">{label}</h3>
                <p className={open.length ? "text-amber-800" : "text-muted-foreground"}>
                  {open.length ? open.join(" · ") : "Recorded for discussion"}
                </p>
              </div>
              <label>Delivery route
                <select className="mt-1 block min-h-11 w-full rounded-md border bg-white p-2" value={row.route}
                  onChange={(e) => onChange(id, { ...UNVERIFIED, route: e.target.value as Coverage["route"] })}>
                  {Object.entries(ROUTES).map(([value, name]) => <option key={value} value={value}>{value} — {name}</option>)}
                </select>
              </label>
              <label>Evidence source
                <select className="mt-1 block min-h-11 w-full rounded-md border bg-white p-2 disabled:bg-gray-50" value={row.source}
                  disabled={!active}
                  onChange={(e) => onChange(id, { ...row, source: e.target.value as Coverage["source"] })}>
                  {Object.entries(SOURCES).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
                </select>
              </label>
              <div>
                {(["primary", "backup"] as const).map((role) => (
                  <label key={role} className="flex min-h-8 items-center gap-2">
                    <input type="checkbox" disabled={!active} checked={row[role]}
                      onChange={(e) => onChange(id, { ...row, [role]: e.target.checked })} />
                    {role === "primary" ? "Primary" : "Backup"} accepted
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div aria-live="polite" className="rounded-lg bg-slate-100 p-4 text-sm">
        <strong>{remaining.length} of {CATEGORY_DEFINITIONS.length} rows need review.</strong>{" "}
        {remaining.length ? "Assign a gap owner and repeat the affected exercise. Pause any task with a critical coverage gap."
          : "Review the evidence, workload and safeguards with the team. No readiness decision is made here."}
      </div>
      <h3 className="mt-4 font-semibold">Rehearse the return from a regional partner</h3>
      <p className="mt-1 text-sm">{TRANSFER}</p>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <Button type="button" variant="outline" onClick={() => window.print()}>Print planning worksheet</Button>
        <a className="inline-flex min-h-11 items-center font-semibold text-blue-800 underline" href="/guide#implementation-readiness" target="_blank" rel="noopener noreferrer">
          Rehearse a referral and review a pilot (new tab)
        </a>
      </div>
      <div className="mt-4"><ImplementationResources /></div>
    </section>
  );
}

export function CoveragePrint({ coverage }: { coverage: CoverageMap }) {
  return (
    <section className="break-inside-avoid">
      <h3 className="font-bold">Coverage by task and shift</h3>
      <p>{EXERCISE_LIMIT}</p>
      <p className="my-2">Exercise ID ____________ Fictional site ____________ Shift ____________</p>
      <table className="w-full text-left text-xs">
        <thead><tr>{["Task", "Route", "Evidence", "Primary", "Backup", "To review"].map((heading) => (
          <th scope="col" className="py-1" key={heading}>{heading}</th>
        ))}</tr></thead>
        <tbody>
          {CATEGORY_DEFINITIONS.map(({ id, label }) => {
            const row = coverage[id] ?? UNVERIFIED;
            return <tr className="border-t" key={id}>
              <th className="py-2" scope="row">{label}</th>
              <td>{row.route} — {ROUTES[row.route]}</td>
              <td>{SOURCES[row.source]}</td>
              <td>{row.primary ? "Accepted" : "Open"}</td>
              <td>{row.backup ? "Accepted" : "Open"}</td>
              <td>{issues(row).join(", ") || "Discuss"}</td>
            </tr>;
          })}
        </tbody>
      </table>
      <p className="mt-3">{TRANSFER}</p>
      <p className="mt-3">Gap ____________ Responsible role ____________ Next action and retest ____________</p>
    </section>
  );
}
