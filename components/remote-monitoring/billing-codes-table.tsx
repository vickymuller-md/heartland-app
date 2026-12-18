import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { BILLING_CODES, MONITORING_POLICY, MONITORING_SOURCES } from '@/lib/remote-monitoring/constants';

export function BillingCodesTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Remote Monitoring Billing Navigation</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-sm">
          CY2026 code examples. Verify the date of service, billing professional, consent,
          documentation, supervision and payer rules before considering a claim.
        </p>
        <Table scrollLabel="Monitoring billing reference">
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Verification required</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BILLING_CODES.map((code) => (
              <TableRow key={code.code}>
                <TableCell className="font-mono font-medium">
                  {code.code}
                </TableCell>
                <TableCell>{code.description}</TableCell>
                <TableCell>{code.verification}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
          <p className="font-medium">Reference only — not a billing eligibility determination.</p>
          <p className="mt-2">{MONITORING_POLICY.device}</p>
          <p className="mt-2">{MONITORING_POLICY.overlap}</p>
          <p className="mt-2">{MONITORING_POLICY.nextYear}</p>
          <p className="mt-2">{MONITORING_POLICY.funding}</p>
        </div>
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-medium">CMS sources reviewed December 18, 2026</summary>
          <ul className="mt-2 space-y-1">
            {MONITORING_SOURCES.map(({ label, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer" className="underline">{label}</a>
              </li>
            ))}
          </ul>
        </details>
      </CardContent>
    </Card>
  );
}
