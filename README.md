# HEARTLAND Protocol App

**Clinical implementation companion for rural heart-failure workflows**

A Progressive Web Application that operationalizes the HEARTLAND Protocol — *Heart failure Evidence-based Access in Rural Treatment, Linking Advanced Network Delivery* — for primary care-led heart failure management in rural and resource-limited settings across the United States.

> **Source protocol**: Muller Ferreira V. *HEARTLAND Protocol: An Implementation Framework for Primary Care-Led Heart Failure Management in Rural Settings.* Published in Cureus (Springer Nature), indexed in PubMed, PubMed Central, Scopus, and Google Scholar.

---

## Disclaimers (read first)

> Public routes are an educational sandbox. The authenticated workspace is a controlled evaluation environment. Outputs do not independently diagnose, prescribe, establish billing eligibility, replace source-record review, or replace clinical judgment and institutional policy.

> *"The HEARTLAND Risk Stratification Framework is a proposed tool under development. It has not been validated against clinical outcomes data. Formal validation through registry data is a defined research objective."*

This release **does not establish FDA clearance or authorization and does not resolve medical-device classification**. It does not replace clinical judgment or institutional policy and does not establish HIPAA readiness or compliance. The schema can store health information, but **real PHI and unsupervised clinical use are not authorized** until organizational security, privacy, validation, staffing, incident-response, backup, legal/BAA, and governance gates are approved. Use synthetic or formally approved evaluation data only.

---

## Purpose

Rural teams may need different arrangements for the same task. A paper pathway still needs protected staff time, follow-up, clinical review and a regional route when local capacity runs out. This app supports rehearsal of those responsibilities with synthetic cases.

### Working candidate v1.12.0-rc.1

The implementation review follows the proposed v3.5.0-rc.1 Toolkit. The software and toolkit have separate version histories. This candidate has no published archive or authorization for patient use. The citation and archive metadata retain the last published app release.

1. Open `/tier-selector` and use a fictional service and shift. The lowest of eight self-reported selections describes a resource profile. An unknown leaves it incomplete.
2. Review coverage independently for each task. Select local provision, accepted partner, gap or unverified. Check evidence, primary and backup. A changed level or route clears that row’s checks. The exercise uses no names or free text, and its entries are never sent to the patient record or AI.
3. Print unresolved items even with an incomplete profile. Use the [worksheets](./public/resources/heartland-site-worksheets.pdf), [feasibility plan](./public/resources/heartland-site-and-pilot.md) and [existing rehearsal scenarios](./public/resources/heartland-local-readiness-training.md) to test an absence, a failed contact and the return of a referral.
4. In `/guide#implementation-readiness`, follow the six events and review the two fictional months. A failed contact, an unaccepted task and an inadequate observation count have different consequences. The exercise can be printed or cleared without writing a patient record.
5. Compare the time available and time required for each role. Include supervision, training, setup, ongoing costs and backup. Plan without assuming reimbursement. An exercise cannot establish pilot readiness or clinical benefit.

The session proxy and offline worker share a list of seven static educational documents in `lib/implementation/resources.json`. After the cache finishes installing, use the offline page to find the worksheets and workbook. Keep this allowlist narrow and test the exact download paths before a release.

## Features

| # | Module | Route |
|-|-|-|
| 1 | Risk Stratification Calculator | `/risk-calculator` |
| 2 | GDMT Optimization Pathway | `/gdmt-pathway` |
| 3 | Telephone Titration Checklist | `/titration-checklist` |
| 4 | Discharge Transitions (SBAR) | `/(provider)/discharge` |
| 5 | Remote Monitoring Track Assignment | `/remote-monitoring` |
| 6 | Comorbidity Management | `/(provider)/comorbidity-manager` |
| 7 | Primary Care Linkage | provider workspace |
| 8 | Implementation Tier Selector | `/tier-selector` |

Cross-cutting:

- Pocket Card Library — digital versions of all ten protocol figures
- Pharmacoeconomic Navigator — Generic Bridge calculator (low-cost generics; prices verified against dated retail lists)
- NIW Traction Report — monthly aggregate usage statistics (geographic spread, module engagement, growth)
- Offline-capable shell (PWA with service worker): the app shell, downtime page and the ten pocket cards are precached; AI features require connectivity
- Confirmed daily and weekly medication schedules, patient time-zone preferences, and traceable ten-input risk assessments
- Scoped alert reconciliation, explicit portal message read receipts, and consistent PDF, CSV and FHIR reporting for the data each format covers
- Mobile-first, print-friendly interface with a guided synthetic case, keyboard navigation, high-contrast controls and scalable chart labels
- Public local-readiness guide and downloadable 12-scenario training pack; common clinical goals across resource tiers, pharmacy participation, referral contexts and authority boundaries
- Privacy-minimizing exports, row-level access control, immutable work events, and explicit access revocation

## Access

New accounts are available by email invitation only. The synthetic demonstration is open to everyone at **`app.heartlandprotocol.org/sandbox`** without an account. Existing users sign in at **`app.heartlandprotocol.org/login`**.

Licensed healthcare professionals and implementation researchers may request an invitation at **`app.heartlandprotocol.org/request-access`**. The team reviews requests before issuing invitations. Authorized providers can invite patients from their workspace. Provider access requires approval and MFA/AAL2.

**Issuing invitations.** Use the authenticated provider invitation flow when the Auth mailer can deliver to the recipient. With Supabase's default team-only mailer, a trusted project administrator can prepare a one-time invitation for delivery from the institutional mailbox:

```sh
node --env-file=.env.local scripts/prepare-account-invitation.mjs recipient@example.org
```

Append `--tester` for a synthetic tester. The command creates a pending Auth identity and a private local email draft. Send the draft only to its original recipient, then remove it. Provider privileges and patient linkage require their usual separate authorization.

For research collaborations, feasibility planning or institutional inquiries, contact **vickymuller@heartlandprotocol.org**.

## Status

| Stream | State |
|-|-|
| Product workspace | Daily Loop, patient 60-second brief, action center, patient Today/Plan/Privacy, and privacy-minimized product telemetry implemented |
| Public sandbox | Account-free synthetic Evidence Lab with bilingual AI-assisted check-ins, provider workflow demonstrations, population replay, and inspectable decision receipts; not for real patient data or clinical use |
| Clinical release posture | Controlled evaluation only; real-PHI and pilot go-live gates remain closed pending independent validation and organizational controls |
| Product plan | Published in [`reference/HEARTLAND_PRODUCT_ADOPTION_PLAN.md`](./reference/HEARTLAND_PRODUCT_ADOPTION_PLAN.md) |
| Open-science release record | Version metadata in [`CITATION.cff`](./CITATION.cff) and [`.zenodo.json`](./.zenodo.json); last published release boundaries in [`reference/RELEASE_NOTES_v1.11.0.md`](./reference/RELEASE_NOTES_v1.11.0.md). Historical release notes remain preserved. |

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript 5
- Tailwind CSS v4 · shadcn primitives · base-ui
- Supabase (auth + Postgres + RLS) for controlled access
- Serwist (PWA / service worker)
- react-to-print (monthly report PDF)
- Vitest (unit/integration tests)
- Deployment: Vercel → `app.heartlandprotocol.org`

## Local development

```bash
npm install
cp .env.local.example .env.local   # fill Supabase + GA4 keys
npm run dev
npm test
```

## Open science

Protocol content and research materials are available through the existing deposits:

- **Cureus** (peer-reviewed, indexed PubMed/PMC/Scopus)
- **Zenodo** (protocol): [`10.5281/zenodo.23076249`](https://doi.org/10.5281/zenodo.23076249)
- **Zenodo** (software, all versions): [`10.5281/zenodo.19600593`](https://doi.org/10.5281/zenodo.19600593)
- **Zenodo** (software v1.11.0) — source commit `0a7a91e`. [Version DOI](https://doi.org/10.5281/zenodo.24404128) · [Release notes](./reference/RELEASE_NOTES_v1.11.0.md)
- The previous software release remains available. [App v1.10.1 archive](https://doi.org/10.5281/zenodo.23076550)
- **OSF**: [`10.17605/OSF.IO/YUSGH`](https://doi.org/10.17605/OSF.IO/YUSGH)
- **medRxiv**: three complementary systematic reviews registered in PROSPERO

## Software preservation

Tagged GitHub releases are deposited under the Zenodo software concept DOI above. Each version record exposes its own immutable archive, checksum inventory, and version-specific Software Heritage identifier when preservation processing completes. Archival does not imply endorsement or validation.

## License

[MIT](./LICENSE). The app is free to use, modify, and redistribute for research, education, and professional implementation support — subject to the release and intended-use boundaries above.

## Author

**Vicky Muller Ferreira, MD**
Cardiologist · Implementation Science Researcher
ORCID: [0009-0009-1099-5690](https://orcid.org/0009-0009-1099-5690)
Email: vickymuller@heartlandprotocol.org
