export const TOOLKIT_CANDIDATE = 'v3.5.0-rc.1';

const resources = [
  ['overview.pdf', 'Start here (PDF)', 'Brief the team'],
  ['resource-profiles.html', 'Resource profiles (HTML)', 'Compare ways of delivering the work'],
  ['site-worksheets.pdf', 'Blank worksheets (PDF)', 'Map owners, shifts and backups'],
  ['workload.xlsx', 'Workload workbook (Excel)', 'Test protected hours and absences'],
  ['local-readiness-training.md', '12 synthetic scenarios (Markdown)', 'Observe the work and plan a retest'],
  ['site-and-pilot.md', 'Site and pilot plan (Markdown)', 'Review the day 90 criteria'],
  ['protocol.pdf', 'Full protocol (PDF)', 'Check the proposed implementation guidance'],
] as const;

export function ImplementationResources() {
  return (
    <nav aria-label="Implementation toolkit resources" className="space-y-3 print:hidden">
      <p className="text-sm">
        <strong>Toolkit {TOOLKIT_CANDIDATE} · Simulation only.</strong>{' '}
        Clinical review is pending. Files download for local use. The profile comparison opens in a new tab.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {resources.map(([file, title, purpose]) => (
          <a key={file} href={'/resources/heartland-' + file}
            {...(file.endsWith('.html') ? { target: '_blank', rel: 'noopener noreferrer' } : { download: true })}
            className="rounded-lg border border-gray-200 bg-white p-3 text-sm hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-blue-700">
            <span className="block font-semibold text-blue-800 underline">{title}</span>
            <span className="mt-1 block text-gray-700">{purpose}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
