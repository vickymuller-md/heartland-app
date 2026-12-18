// Run locally as a trusted administrator after reviewing the intended recipient.
// Prepares a private email draft. Never log its one-time credential.
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

async function main() {
  const [recipient, kind, ...extra] = process.argv.slice(2);
  const parsed = z.email().max(254).safeParse(recipient);
  if (!parsed.success || /[\r\n]/.test(recipient) || extra.length || (kind !== undefined && kind !== '--tester')) {
    throw new Error('Usage: node --env-file=.env.local scripts/prepare-account-invitation.mjs recipient@example.org [--tester]');
  }
  const email = parsed.data.toLowerCase();
  const api = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);
  let site = 'https://app.heartlandprotocol.org';
  if (api.hostname === '127.0.0.1' || api.hostname === 'localhost') {
    const localSite = new URL(process.env.NEXT_PUBLIC_SITE_URL);
    if (api.hostname !== localSite.hostname || api.protocol !== 'http:' || localSite.protocol !== 'http:') {
      throw new Error('Local rehearsals must use the same loopback host for Auth and the app.');
    }
    site = localSite.origin;
  } else if (api.origin !== 'https://ssnycsykpncaurxybbhb.supabase.co') {
    throw new Error('Use the HEARTLAND Auth project.');
  }
  const admin = createClient(api.origin, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const template = await readFile(new URL('../supabase/templates/invite.html', import.meta.url), 'utf8');
  const folder = await mkdtemp(path.join(tmpdir(), 'heartland-invite-'));
  const draft = path.join(folder, 'invitation.eml');
  try {
    const { data, error } = await admin.auth.admin.generateLink({
      type: 'invite', email, options: kind === '--tester' ? { data: { signup_intent: 'sandbox' } } : {},
    });
    if (error || data.user?.email?.toLowerCase() !== email || data.properties?.verification_type !== 'invite' || !data.properties.hashed_token) {
      throw new Error('Could not issue an invitation. Check administrator access and whether the recipient already has an account.');
    }
    const html = template.replaceAll('{{ .SiteURL }}', site)
      .replaceAll('{{ .TokenHash }}', encodeURIComponent(data.properties.hashed_token));
    await writeFile(draft, [
      'X-Unsent: 1', 'To: ' + email, 'Subject: Your HEARTLAND invitation',
      'MIME-Version: 1.0', 'Content-Type: text/html; charset=UTF-8',
      'Content-Transfer-Encoding: base64', '',
      Buffer.from(html).toString('base64').match(/.{1,76}/g).join('\r\n'), '',
    ].join('\r\n'), { flag: 'wx', mode: 0o600 });
  } catch (error) {
    await rm(folder, { recursive: true, force: true });
    throw error;
  }
  console.log('Private invitation draft:', draft);
  console.log('Send it only to the approved address in the To field, then remove the local draft.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
