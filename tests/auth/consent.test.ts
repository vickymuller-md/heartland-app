import { describe, expect, it } from 'vitest';
import fs from 'fs';
import path from 'path';

const consentAcceptance = fs.readFileSync(
  path.resolve(__dirname, '../../app/(auth)/consent/consent-acceptance.tsx'),
  'utf-8',
);
const securityMigration = fs.readFileSync(
  path.resolve(__dirname, '../../supabase/migrations/00024_security_stop_ship.sql'),
  'utf-8',
);
const hardeningMigration = fs.readFileSync(
  path.resolve(__dirname, '../../supabase/migrations/00025_authorization_audit_hardening.sql'),
  'utf-8',
);

describe('Informed Consent (AUTH-03)', () => {
  it('asks invited users to accept the notice', () => {
    expect(consentAcceptance).toContain('<ConsentDialog');
    expect(consentAcceptance).toContain('onAccept={handleAccept}');
    expect(consentAcceptance).toContain('onCancel={handleCancel}');
  });

  it('records consent before continuing and signs out on cancellation', () => {
    expect(consentAcceptance).toContain('await recordConsent("v1.0", "registration")');
    expect(consentAcceptance.indexOf('if (!result.success)')).toBeLessThan(consentAcceptance.indexOf('router.replace(nextPath)'));
    expect(consentAcceptance).toContain('await supabase.auth.signOut()');
  });
});

describe('Consent Persistence (DBSC-06)', () => {
  it('signup trigger atomically records explicit self-service consent', () => {
    expect(securityMigration).toContain("COALESCE(NEW.raw_user_meta_data ->> 'consent_accepted', '') = 'true'");
    expect(securityMigration).toContain('INSERT INTO public.consents');
  });

  it('allows an administrative invite without falsely recording consent', () => {
    expect(securityMigration).not.toContain("RAISE EXCEPTION 'registration consent is required'");
    expect(securityMigration).toContain('INSERT INTO public.patients (id)');
  });

  it('uses a fixed version/type and a server-generated timestamp', () => {
    expect(securityMigration).toContain("VALUES (NEW.id, 'v1.0', 'registration', true, now())");
  });

  it('makes current registration consent unique and gates clinical access', () => {
    expect(hardeningMigration).toContain('consents_user_version_type_unique');
    expect(hardeningMigration).toContain('public.has_registration_consent()');
    expect(hardeningMigration).toContain("consent_version = 'v1.0'");
  });
});
