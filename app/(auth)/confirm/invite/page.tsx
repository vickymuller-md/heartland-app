"use client";

import Link from "next/link";
import { useState } from "react";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

export default function AcceptInvitationPage() {
  const [busy, setBusy] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [error, setError] = useState("");

  async function acceptInvitation() {
    // The email keeps the one-time credential in the fragment. Opening or previewing
    // the page sends no credential to the web server and does not redeem the invite.
    const token = new URLSearchParams(window.location.hash.slice(1)).get("token_hash");
    if (!token) {
      setError("Open the full link in your invitation email, or ask the sender for a new invitation.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const { auth } = createClient();
      const current = await auth.getSession();
      if (current.error) throw current.error;
      if (current.data.session) {
        setSignedIn(true);
        setError("You are already signed in. Sign out, then reopen the invitation email.");
        return;
      }

      const { data, error: verificationError } = await auth.verifyOtp({ type: "invite", token_hash: token });
      if (verificationError?.code === "otp_expired") {
        setError("This invitation has expired or has already been used. Sign in or ask the sender for a new invitation.");
        return;
      }
      if (verificationError || !data.session) throw new Error("Invitation verification failed");

      window.location.replace("/consent?invited=1");
    } catch {
      setError("We could not verify the invitation. Try again or ask the sender for a new link.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <h1 className="section-title">Accept your invitation</h1>
        <CardDescription>Continue to review the consent notice and set your password.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {signedIn ? <SignOutButton /> : (
          <Button type="button" disabled={busy} onClick={acceptInvitation}>
            {busy ? "Verifying invitation…" : "Accept invitation"}
          </Button>
        )}
        <Link href="/login" className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-primary hover:underline">
          Sign in to an existing account
        </Link>
      </CardContent>
    </Card>
  );
}
