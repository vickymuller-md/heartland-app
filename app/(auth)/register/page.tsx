import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

export default function RegisterPage() {
  return (
    <Card>
      <CardHeader>
        <h1 className="section-title">Accounts are by invitation only</h1>
        <CardDescription>
          Already invited? Open the link in your invitation email to set up your account.
          Patients can ask their provider for an invitation.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        <Link href="/request-access" className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Request professional access
        </Link>
        <Link href="/sandbox" className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-4 text-sm font-semibold hover:bg-muted">
          Explore the demo without an account
        </Link>
        <Link href="/login" className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-primary hover:underline">
          Sign in to an existing account
        </Link>
      </CardContent>
    </Card>
  );
}
