# HEARTLAND implementation toolkit — application reference

**Working edition for v3.5.0-rc.1.** The operational revisions in §§5.3 and 8 are proposals pending clinical review. Use only for synthetic exercises. The archive identifiers below refer to earlier editions.

Source: published Toolkit V3.4.1, Zenodo 10.5281/zenodo.23076249 (`protocol_v341.Rmd` + `tables_v341.R`, October 2026). Predecessor Toolkit V3.4: Zenodo 10.5281/zenodo.23073640, preserved unchanged. This reference incorporates the successor's operational clarifications and is not identical to archived V3.4. Publication does not establish clinical validation or authorize patient use; prototype and local-policy limitations remain in force.

---

## MODULE 1: Risk Stratification

### 1.1 CKM Staging (AHA 2023 Presidential Advisory)

| Stage | Description | Prevalence |
|-|-|-|
| 0 | No CKM risk factors | 13.2% |
| 1 | Excess adiposity (BMI ≥25) and/or prediabetes | 20.8% |
| 2 | Metabolic risk factors (T2DM, HTN, high TG) and/or moderate-high CKD | 53.1% |
| 3 | Subclinical CVD with CKM | 5.0% |
| 4 | Clinical CVD (including HF) ± kidney failure | **7.8%** |

Prevalence: Li and Wei (2025), NHANES 1999-2018, 34,809 adults; doi:10.1016/j.ajpc.2025.100985. A separate life-table analysis by Cheng et al. (2025), NHANES 2007-2018, 9,043 adults, estimated 12.4 fewer remaining years at age 50 for stage 4 versus **stages 0-1 combined**, not stage 0 alone (25.1 vs 37.5 years; doi:10.1016/j.ajpc.2025.101339). These observational estimates are not individual prognoses or validation of the HEARTLAND score.

### 1.2 HEARTLAND Risk Score (Table 1 from protocol)

**10 variables, maximum 18 points**

| Risk Factor | Points |
|-|-|
| Age ≥75 years | +2 |
| Prior HF hospitalization within 6 months | +3 |
| eGFR <45 mL/min/1.73m² | +2 |
| BNP ≥500 pg/mL or NT-proBNP ≥1500 pg/mL | +2 |
| SBP <100 mmHg at admission | +2 |
| Diabetes mellitus | +1 |
| LVEF <30% | +2 |
| CKM Stage 3 or 4 | +2 |
| Distance to cardiology care >50 miles | +1 |
| Lives alone or limited social support | +1 |

**Score interpretation:**
- 0-4: LOW → Standard discharge; PCP follow-up within 14 days; Basic self-monitoring
- 5-8: MODERATE → Enhanced bundle; PCP follow-up within 7 days; 72h telehealth check; Home monitoring
- ≥9: HIGH → Intensive bundle; Cardiology input before discharge; 48h phone follow-up; CHW or equivalent support

### Comparison with Existing Scores (Table 6)

| Characteristic | MAGGIC | GWTG-HF | SHFM | HEARTLAND |
|-|-|-|-|-|
| Number of variables | 13 | 7 | 24+ | **10** |
| Outcome addressed | 1-3 year mortality | In-hospital mortality | 1-, 2- and 3-year survival | **Monitoring intensity assignment (not an event prediction)** |
| Distance to care | No | No | No | **Yes** |
| Social support | No | No | No | **Yes** |
| Rurality code as an input | No | No | No | **No** |
| Primary care feasibility | Not assessed here | Not assessed here | Not assessed here | **To be tested** |
| Validation status | Developed using 30 studies | Validated (hospital registry) | Validated (multiple cohorts) | **Pragmatic heuristic (not yet validated)** |
| Intended use | Prognostic | Prognostic | Prognostic | **Clinical implementation support** |

**IMPORTANT DISCLAIMER:** This score is a **non-validated implementation heuristic** designed to supplement — not replace — validated prognostic instruments such as the MAGGIC score. It has not been statistically validated through derivation/validation cohorts with ROC analysis or calibration testing. The instrument yields **points, not a predicted probability**: no probability of death, readmission or any other event is implied, published or derivable from a HEARTLAND score or tier, and the comparison in Table 6 describes structural differences between instruments, not relative predictive performance. Its intended use is to assign **monitoring intensity** at discharge. Formal validation using registry data linked with geographic and social determinant variables represents a planned next step.

The [MAGGIC development study](https://pubmed.ncbi.nlm.nih.gov/23095984/) and [Seattle Heart Failure Model study](https://pubmed.ncbi.nlm.nih.gov/16534009/) address prognosis. Neither study tested HEARTLAND. Travel distance and social support are inputs in this heuristic. A geographic classification is not.

**Key evidence supporting rural-specific variables:**
- Rurality independently associated with higher risk of incident HF (Turecamo et al., JAMA Cardiol 2023)
- Mean distance to cardiology care 87 miles in counties without a cardiologist vs. 16 miles with one (Kim et al., JACC 2024)
- Perceived social isolation associated with HR 3.74 (95% CI 1.82-7.70) for HF mortality (Manemann et al., JAHA 2018)
- **Social deprivation and incident HF:** In US veterans with type 2 diabetes and no HF at baseline, Deo et al. examined residential deprivation when externally validating and recalibrating WATCH-DM for first HF hospitalization over five years (*Circ Cardiovasc Qual Outcomes* 2024). This is not a study of readmission among patients with established HF and does not validate the HEARTLAND score.

---

## MODULE 2: GDMT Optimization & Pharmacology

### 2.1 HFrEF (LVEF ≤40%) — Quadruple Therapy

| Drug Class | Agent (Generic) | Starting Dose | Target Dose | Safety Gates |
|-|-|-|-|-|
| ARNI | Sacubitril/valsartan | 24/26 mg BID (Toolkit conservative start — see note below) | 97/103 mg BID (double after 2-4 weeks as tolerated) | SBP >100; K+ <5.5 (Toolkit operational gate; the ENTRESTO label sets no numeric SBP or K+ threshold). eGFR <30: start at half the usual starting dose (label §2.7) — there is no renal floor for ARNI. 36-hour washout in BOTH directions when switching to or from an ACE inhibitor |
| Beta-blocker | Carvedilol | 3.125 mg BID | 25 mg BID (50 if >85kg) | HR >50; SBP >90 (Toolkit operational gate; no guideline sets a numeric threshold). For a clinician-selected intensive optimization plan, the STRONG-HF triggers remain: SBP <95 mmHg; HR <55 bpm |
| MRA (steroidal) | Spironolactone | 12.5-25 mg daily (2022 AHA/ACC/HFSA Table 14; the ALDACTONE label starts at 25 mg daily) | 25-50 mg daily | eGFR >30; K+ <5.0 (2022 AHA/ACC/HFSA, COR 1 A). eGFR 30-50: halve the dose or use 25 mg every other day (2022 AHA/ACC/HFSA p. e932; ALDACTONE label §2.2). Label indication is NYHA III-IV; guideline recommendation covers NYHA II-IV, supported by EMPHASIS-HF (eplerenone) |
| MRA (steroidal, alternative) | Eplerenone | 25 mg daily | 50 mg daily, preferably within 4 weeks as tolerated | Label contraindications: creatinine clearance ≤30 mL/min (CrCl, NOT indexed eGFR), K+ >5.5 mEq/L at initiation, or concomitant strong CYP3A inhibitors. Cap at 25 mg daily with a moderate CYP3A inhibitor |
| SGLT2i | Dapagliflozin or Empagliflozin | 10 mg daily (empagliflozin: in the morning) | 10 mg daily (no titration) | Dapagliflozin: do not initiate if eGFR <25 mL/min/1.73m²; if eGFR falls below 25 during treatment, continue 10 mg daily (FARXIGA label §2.3). Empagliflozin: the label sets no eGFR floor for the HF indication (JARDIANCE label §2); the EMPEROR trials did not enrol eGFR <20. Assess renal function before initiating and as clinically indicated |

**Note on the ARNI starting dose (declared protocol choice).** The ENTRESTO label sets the recommended starting dose at **49/51 mg BID**, and reserves **24/26 mg BID** for three situations: the patient is not taking an ACE inhibitor or ARB (or was taking a low dose), eGFR <30 mL/min/1.73m², or Child-Pugh B hepatic impairment. The 2022 AHA/ACC/HFSA guideline permits the lower start explicitly. **HEARTLAND adopts 24/26 mg BID as a deliberately conservative default for rural and resource-limited settings, where the interval to the next in-person reassessment is longer.** This is a protocol choice, not a label instruction; facilities with reliable short-interval follow-up should start at 49/51 mg BID per label. Double the dose after 2 to 4 weeks as tolerated (label §2.2), reassessing every 1-2 weeks during titration (2022 AHA/ACC/HFSA, COR 2a).

### 2.2 HFmrEF / HFpEF (LVEF >40%) — Evolving Evidence

SGLT2i carry a Class IIa recommendation per the 2022 AHA/ACC/HFSA guideline (EMPEROR-Preserved, Anker et al., *NEJM* 2021; DELIVER, Solomon et al., *NEJM* 2022); ESC has graded SGLT2i Class I, Level A in HFmrEF and HFpEF since its 2023 focused update.

**The LVEF boundary is stated per drug line, not once for the section:**
- **SGLT2i** — LVEF >40%, the entry criterion of EMPEROR-Preserved and DELIVER, which **excluded** LVEF exactly 40%. Neither the FARXIGA nor the JARDIANCE label mentions ejection fraction at all for the HF indication.
- **Finerenone** — **LVEF ≥40%**, which **includes** exactly 40%. FDA-approved indication (KERENDIA label, HF indication approved 15 July 2025; SPL revision 8/2025) and the FINEARTS-HF randomization criterion.
- **Diagnostic phenotype labels** remain the 2022 AHA/ACC/HFSA definitions: HFrEF LVEF ≤40%, HFmrEF 41-49%, HFpEF ≥50%.

A patient with an LVEF of exactly 40% is HFrEF by phenotype **and** within the finerenone label; that patient must not be denied an MRA line on the basis of a section heading.

| Priority | Agent (Generic) | Dose | Evidence Context |
|-|-|-|-|
| 1. SGLT2i | Dapagliflozin or Empagliflozin | 10 mg daily | 2022 AHA/ACC/HFSA Class IIa; ESC 2023 Class I, Level A. EMPEROR-Preserved and DELIVER enrolled LVEF >40% and reduced their primary composite of worsening HF events/HF hospitalization and CV death, mainly through fewer HF events. Neither trial established a significant reduction in CV death alone; benefit was consistent by diabetes status |
| 2. MRA | Finerenone or spironolactone — no automatic preference | Finerenone: start 20 mg daily if eGFR ≥60 at initiation, target 40 mg daily; start 10 mg daily if eGFR ≥25 to <60, target 20 mg daily; initiation not recommended if eGFR <25. Spironolactone: start 12.5-25 mg daily, target 25-50 mg daily | Finerenone: FDA-labeled in adults with HF and LVEF ≥40% (July 2025 label), informed by FINEARTS-HF. FINEARTS-HF lowered the rate of total worsening HF events plus CV death by 16% (rate ratio 0.84, 95% CI 0.74-0.95); CV death alone was not reduced; more hyperkalemia. Spironolactone: established, low-cost option, but TOPCAT — the only large trial of spironolactone in LVEF ≥45% — was formally negative on its primary endpoint (HR 0.89, 95% CI 0.77-1.04; P=0.14); only HF hospitalization alone fell (HR 0.83, 0.69-0.99), and hyperkalemia doubled. Benefit in preserved EF is not demonstrated; consider in subgroups per guideline (2022 AHA/ACC/HFSA COR 2b, particularly at the lower end of the LVEF spectrum) |
| 3. GLP-1 RA | Semaglutide | Start 0.25 mg weekly with scheduled escalation to the 2.4 mg weekly target dose | STEP-HFpEF: co-primary endpoints were symptoms and weight (KCCQ-CSS +7.8 points) in the obesity phenotype (BMI ≥30). Not a cardiovascular outcome trial. Best considered obesity therapy with CV benefits |
| 4. Diuretics | Loop diuretics | PRN | Symptom/volume control |

### Finerenone vs. Spironolactone Decision Guide

**Safety gates for finerenone initiation.** Do **not** initiate if serum potassium is >5.0 mEq/L — a potassium of exactly 5.0 is permitted by both the label and the trial — and initiation is **not recommended** if eGFR is <25 mL/min/1.73m². Since July 2025 both thresholds are **label rules** (KERENDIA, SPL revision 8/2025), not trial eligibility criteria; they must not be cited as "FINEARTS-HF inclusion criteria".

**Contraindications and interactions (finerenone).** Contraindicated with concomitant **strong CYP3A4 inhibitors** (for example clarithromycin, itraconazole, ritonavir), in **adrenal insufficiency**, and in hypersensitivity to any component. **Avoid** grapefruit and grapefruit juice; **avoid** concomitant strong or moderate CYP3A4 **inducers**; **avoid** use in severe hepatic impairment (Child-Pugh C).

**Monitoring schedule (finerenone).** *Label minimum (KERENDIA, revision 8/2025):* potassium and eGFR **before initiation**, **4 weeks after initiation**, and **4 weeks after every dose adjustment** — the 4-week measurement is the **titration decision point** — then periodically. *HEARTLAND schedule (more frequent, by declared protocol choice):* add a potassium and eGFR check **at 1 week** after initiation and after each dose change, per the 2022 AHA/ACC/HFSA MRA laboratory schedule ("approximately 1 week, then 4 weeks, then every 6 months") and the spironolactone label minimum. **The 1-week check is additional to the 4-week milestone; it does not replace it.** In the HF label table, an eGFR fall of more than 30% from the previous measurement prevents an otherwise permitted dose increase: **maintain the current dose instead of increasing**. This footnote does not cancel the potassium-based dose-reduction or withholding instructions. Do not substitute the generic creatinine/MRA gate in Module 3 for this indication-specific table; assess clinically significant worsening renal function separately under the label warnings.

| Clinical Scenario | Suggested Approach | Rationale |
|-|-|-|
| HF with LVEF ≥40%, K+ ≤5.0, eGFR ≥60 | Finerenone at full-dose band; consider spironolactone only under its own renal/potassium criteria. No automatic preference | Start finerenone 20 mg daily, target 40 mg daily. Selection between agents depends on label fit, renal function, potassium, CYP3A4 interactions, access and the monitoring that can actually be delivered |
| HF with LVEF ≥40%, K+ ≤5.0, eGFR ≥25 to <60 | Finerenone at reduced-dose band; consider spironolactone only under its own renal/potassium criteria. No automatic preference | Start finerenone 10 mg daily, target 20 mg daily. This is the REDUCED-dose band, not the typical finerenone scenario |
| History of hyperkalemia on an MRA | No automatic preference; reassess the cause and the monitoring plan before re-challenge with either agent | FINEARTS-HF compared finerenone with placebo, not spironolactone: K+ >5.5 was more frequent (HR 2.16, 95% CI 1.83-2.56; 14.3% vs 6.9%). ARTS (Pitt et al., 2013; doi:10.1093/eurheartj/eht187) included an open-label spironolactone comparator in a short phase II HFrEF/CKD study, not a comparative clinical-outcomes trial. Neither comparison establishes a universal preferred agent |
| Significant cost barrier | Spironolactone | Verified 2026-09-17: spironolactone 25 mg from about $5.90 (cash-price program) to $12.61 (retail discount card); finerenone has no US generic and lists from about $706.80 per 30 tablets. The prior figures (~$4 vs ~$500) were both wrong. Prices change — verify locally |
| HFrEF (LVEF <40%) | Steroidal MRA only (spironolactone or eplerenone) | Finerenone has NO completed dedicated outcome trial in HFrEF, and its HF indication is limited to LVEF ≥40%. FINALITY-HF is still recruiting and is restricted to patients intolerant of or ineligible for a steroidal MRA. Do not substitute finerenone for established steroidal MRA therapy in HFrEF |
| Uncertain, guideline-adherent approach | Steroidal MRA per 2022 AHA/ACC/HFSA, with the TOPCAT caveat in preserved EF | Eligible HFrEF (LVEF ≤40%) has a steroidal-MRA COR 1, Level A recommendation; HFmrEF (41-49%) and selected HFpEF (≥50%) have COR 2b recommendations. Exactly 40% remains HFrEF and is also within the finerenone HF label. TOPCAT did not significantly improve its primary endpoint; do not imply a blanket benefit in preserved EF |

### Titration Safety Gates Summary

**UPTITRATE IF:** SBP ≥100 and asymptomatic; HR ≥50 (beta-blockers); steroidal MRA K+ <5.0; finerenone K+ <5.0
**HOLD IF:** SBP <90 or symptomatic hypotension; HR <50; steroidal MRA K+ >5.5; finerenone K+ ≥6.0 (≥5.5 to <6.0 = decrease one step; at 10 mg daily, withhold; ≥5.0 to <5.5 = maintain, do NOT reduce). For Cr ↑>30%, use the ARNI/steroidal-MRA gate; finerenone follows its HF label table and renal-function warning, not this generic gate.

### 2.3 Non-Pharmacological Management

**Dietary Sodium:** Individual, set by the care team and written in the patient's care plan. A commonly used target is <2,000 mg/day (some guidelines suggest <1,500 mg for symptom control). This is NOT a universal prescription: patient-facing material must point to the individual target in the care plan rather than teach a single number.
**Fluid Intake:** Not a universal restriction. Teach recognition of fluid retention (daily weight, edema, orthopnea) first. A fluid limit applies only where the care team has written one in the care plan; FRESH-UP (n=504) found no difference in health status at 3 months with a 1,500 mL/day restriction and more thirst distress, so no fixed volume is prescribed here.
**Patient Education:** Provide written list of high/low sodium foods; teach label reading; teach the patient where to find their OWN sodium and fluid targets in the care plan.
**Physical Activity:** Walking 5-10 min daily, gradually increase to 30 min moderate activity most days
**Cardiac Rehabilitation:** Class I recommendation — refer all eligible patients

### 2.4 Generic Bridge (~$28-$36/month)

Foundational therapy using generics, typically about $5-$9 per drug per month in cash-price programs (about $28-$36/month for the bundle; verified 2026-09-17):

1. ACE inhibitor (Lisinopril) OR ARB (Losartan) — about $5-$9/month
2. Beta-blocker (Carvedilol generic) — about $6/month; **carvedilol is not on every discount list** (it does not appear at all on the Walmart retail program list effective 03/24/2025)
3. MRA (Spironolactone generic) — about $6-$13/month; the usual 25 mg HF starting strength is absent from the Walmart program tiers
4. Metformin (if diabetic/prediabetic) — about $5-$9/month

Prices vary by pharmacy, program and state and require local verification. The previously published figures of "$4/month per drug" and "~$15/month total" are **contradicted** by the current primary sources and have been withdrawn. **This bundle does not include an SGLT2i** and is not equivalent to all clinically indicated therapy. At any tier, where the bridge cannot deliver an indicated class, record the gap, named owner and access plan; pursue locally verified assistance or an available generic rather than silently lowering the treatment goal.

**Branded price context:** agents without a US generic (finerenone, empagliflozin, semaglutide) carry list prices in the hundreds to over a thousand dollars per month — finerenone lists from about $706.80 per 30 tablets (verified 2026-09-17). Sacubitril/valsartan and dapagliflozin **do** now have marketed US generics (dapagliflozin since April 2026).

**KEY PRINCIPLE:** Pursue indicated, tolerated therapy while addressing cost barriers. Clinician selection and monitoring still apply; a low price does not establish suitability or guarantee access.

---

## MODULE 3: Telephone-Based GDMT Titration

### 3.1 Hozho Trial Evidence

The Hózhó Trial (JAMA Internal Medicine 2024), a stepped-wedge pragmatic trial in rural Navajo Nation, tested telephone-based GDMT optimization in an underserved population and is the evidence base this module draws on.

| Parameter | Result |
|-|-|
| Population | 103 American Indian adults with HFrEF (LVEF ≤40%) in rural Navajo Nation; stepped-wedge pragmatic trial |
| Primary Outcome | 66.2% vs 13.1% GDMT class addition at 30 days (OR 12.99, 95% CI 6.87-24.53) |
| Absolute Increase | 53.1 percentage points |
| Telehealth Completion | 83 of 103 planned phone visits completed (80.5%) |
| Safety | No statistically significant difference in total adverse events (6.6% vs 5.0%, p=0.51); not evidence of equivalence |
| Method | Voice telephone calls (not smartphone apps) |

### 3.2 Dual-Track Execution

**Track A (Digital):** Smartphone, Bluetooth devices with auto-upload, app-based daily entry, video visits and secure messaging, automated transmission to the monitoring dashboard
**Track B (Analog):** Paper diary provided at discharge, standard devices (patient reads display), scheduled voice telephone calls, verbal report → staff enters manually

Both tracks follow **identical clinical decision algorithms**. Track selection is based on patient capability and preference, not clinical need.

### 3.3 Titration Decision Algorithm

| Parameter | Action |
|-|-|
| SBP ≥100 mmHg AND asymptomatic | UPTITRATE to next dose level |
| SBP 90-99 mmHg AND asymptomatic | HOLD current dose; reassess in 1 week |
| SBP <90 mmHg OR symptomatic hypotension | REDUCE dose or hold; consider cardiology input |
| HR <50 (for beta-blockers) | Reduce dose; if symptomatic, hold |
| K+ 5.0-5.5 — STEROIDAL MRA (spironolactone, eplerenone) | Reduce dose; recheck in 1 week |
| K+ >5.5 — STEROIDAL MRA and ARNI | Reduce the dose or hold; urgent recheck; dietary counseling. If potassium cannot be maintained <5.5 mEq/L, DISCONTINUE the MRA (2022 AHA/ACC/HFSA, COR 3: Harm) |
| FINERENONE, K+ <5.0 | At the label's 4-week decision point: current 10 mg -> 20 mg daily; current 20 mg -> maintain if initiating eGFR was 25 to <60, otherwise increase to 40 mg; current 40 mg -> maintain. If eGFR has fallen >30% from the previous measurement, maintain instead of increasing |
| FINERENONE, K+ ≥5.0 to <5.5 | MAINTAIN the current dose — do NOT reduce (KERENDIA label, HF table) |
| FINERENONE, K+ ≥5.5 to <6.0 | DECREASE one step: 40 mg to 20 mg daily; 20 mg to 10 mg daily. At 10 mg daily, withhold and restart at 10 mg only once K+ is <5.5 mEq/L |
| FINERENONE, K+ ≥6.0 | WITHHOLD at any dose. Restart at 10 mg daily once K+ is <5.5 mEq/L; if repeated measurements are ≥5.5, restart only once K+ is <5.0 (footnote to the label's ≥6.0 row) |
| FINERENONE, restart after a hold | Use the applicable withholding row above, not a single universal restart cutoff. HF and CKD/T2DM dose-adjustment tables are different and are not interchangeable |
| Cr increase >30% | HOLD ARNI/steroidal MRA; evaluate; cardiology consult. Finerenone: use the HF label table and renal-function warning, not this generic gate |

**Note on the potassium rows.** Finerenone and the steroidal MRAs do **not** share a potassium rule. The finerenone bands above are the label bands for the heart failure indication; applying the steroidal-MRA rule to finerenone de-escalates therapy at 5.0-5.4 where the label says maintain, and treats 5.6 identically to 6.5. Eplerenone follows the steroidal rows, with its own label contraindications at initiation (creatinine clearance ≤30 mL/min; K+ >5.5 mEq/L).

**Note on renal-function thresholds (two declared levels).** HEARTLAND operates two distinct eGFR alerting levels, and the difference is intentional. eGFR <15 mL/min/1.73m² is an **emergency threshold applied at the point of laboratory entry**, when a result first arrives. eGFR <30 mL/min/1.73m² is the threshold applied by the **daily monitoring scan**, a standing surveillance level that also matches the steroidal-MRA initiation gate in Module 2. Neither level is a titration gate by itself; titration decisions follow the per-drug renal rules in Module 2.

---

## MODULE 4: Structured Discharge Transitions

**Evidence base for the bundle.** In a network meta-analysis of 53 randomized trials (12,356 patients), nurse home visits, nurse case management and disease management clinics each lowered all-cause readmission after HF hospitalization (IRR 0.65-0.80), while telephone, telemonitoring, pharmacist and education-only interventions did not significantly improve clinical outcomes (Van Spall et al., *Eur J Heart Fail* 2017). The PILL-CVD trial (Kripalani et al., *Ann Intern Med* 2012) tested a pharmacist-delivered version of medication reconciliation and bedside delivery in 851 patients and **did not significantly reduce** clinically important medication errors at 30 days (IRR 0.92, 95% CI 0.77-1.10); those components are included for workflow completeness, not as an evidence-based readmission-reduction intervention.

### 4.1 Discharge Bundle Components

| Component | Timing | Tier 1 | Tier 2/3 |
|-|-|-|-|
| Case Management Assessment | Within 24h of admission | If available | Required |
| Teach-Back Education | Before discharge | All clinically relevant domains; condensed, print-first delivery | All clinically relevant domains; extended delivery with CHW or pharmacist reinforcement |
| Medication Reconciliation | Before discharge | Complete reconciliation, teach-back and access check; local or remote pharmacist when available | Complete reconciliation, teach-back and access check; pharmacist integrated when available |
| Follow-Up Scheduled | Before leaving | Risk-led deadline per Module 1.3; named owner and feasible contact route | Risk-led deadline per Module 1.3; appointment and backup confirmed |

### 4.2 Task-Shifting Framework

**Core principle:** any appropriately trained team member may recognize and promptly report a concern. Qualified staff assess it within their scope; medication changes and clinical disposition require documented professional authority and applicable local agreements. A job title, certificate or software permission alone does not confer that authority.

**Pharmacy across tiers:** community, ambulatory or remote pharmacists may participate at every tier when available. Define responsibility for medication reconciliation, patient/caregiver teach-back, access barriers, monitoring and recommendations. Pharmacy participation is an option across tiers, not a universal staffing prerequisite. A medication discrepancy or unresolved access barrier needs a named owner and follow-up, not a reconciliation checkbox alone.

**Respectful escalation:** acknowledge concerns respectfully, politely and gratefully, regardless of role or seniority. Confirm who will act and by when under local policy; if acknowledgment fails, use the agreed backup. Raising a concern does not transfer responsibility without acceptance.

| Task | Optimal Executor | Alternatives | No CHW Available |
|-|-|-|-|
| Teach-back education | RN | LPN (RN supervise), Pharmacist | RN with extended time; video education |
| Discharge checklist | RN | MA with script, LPN | RN or provider |
| Daily weight/BP calls | RN, Pharmacist | MA, CHW, Automated IVR | MA with script; IVR system |
| Symptom assessment | RN | LPN → RN review | RN via phone |
| Red-flag recognition, assessment and escalation | Trained observer reports; qualified clinician assesses within scope | Pharmacist may assess medication concerns within scope; disposition requires documented authority | Any trained team member reports to named clinician/backup; confirm acceptance and next action |
| Potassium/eGFR chain for MRA and finerenone | NAMED RESPONSIBLE CLINICIAN (prescriber of record) | Covering clinician named in a written coverage schedule. NO SUBSTITUTION by unlicensed staff for the decision; RN/MA may draw and chase the lab | Same; the chain has three named duties: (i) order and review the 4-week potassium/eGFR, (ii) act on K+ ≥6.0 out of hours, (iii) decide the restart after a hold |
| Home device setup | Home Health RN | CHW, Family caregiver | Family with phone instruction |
| Financial/PAP navigation | Social Worker | CHW, Financial navigator | SW via phone; self-service resources |
| Dietary education | Dietitian | RN, CHW (with script) | Written materials; phone dietitian |

### 4.3 Teach-Back Core Domains

**Education is delivered at every implementation tier.** Resource tier determines delivery **format, sequence and support** (printed versus on-screen, CHW reinforcement, session length), never the exclusion of a clinically relevant domain. Any domain not delivered must be recorded per patient as **deferred** or **not applicable** with a written reason — not silently withheld because of the facility's tier.

**Core Domains (all tiers):**
- DAILY WEIGHT: Weigh same time daily. Gain ≥3 lbs/2 days: call clinic same day. Gain ≥5 lbs/week: urgent evaluation within 24 hours. If both apply, retain the more urgent pathway — *"When should you call, and when do you need evaluation?"*
- MEDICATIONS: Take daily even when feeling well; never stop without calling — *"Why take your medicines every day?"*
- WARNING SIGNS: New/worsening breathlessness at rest: same-day evaluation. Severe breathing difficulty, chest pain or fainting: call 911. Report swelling or waking breathless to the care team — *"Which symptoms mean call 911?"*

**Extended domains (offered at every tier):** what heart failure is, sodium, fluids, when to call, activity guidance.

**Recording education: two distinct records, four states.** A patient completing a self-assessment is **not** the same event as teach-back verified by a professional; the two are recorded separately, and the **teach-back verified by a named professional** identifies that professional in the record. Each domain carries one of four states per patient — **pending**, **completed**, **deferred**, **not applicable** — and the last two require a written justification. Authorization to set `deferred` or `not applicable` is limited to team members holding the education authorization for that patient, and the reason and the person deciding are both stored. Completion rates are calculated over the **applicable** domain set for that patient, not over a fixed denominator.

### 4.4 Post-Discharge Contact Protocol

| Timing | Purpose | Tier 1 | Tier 2/3 |
|-|-|-|-|
| 48-72 hours | Medication check, side effects, barriers | Phone call | Phone or video |
| Day 7 | Vitals, GDMT tolerability, weight trend | Phone acceptable | In-person or video preferred |
| Weeks 2-4 | Titration, adherence | Weekly calls | Structured protocol |
| High-risk | Clinically indicated intensive support | Name the coverage gap and arrange additional support/referral | CHW engagement and frequent contact where clinically indicated |

These are contact-format examples, not tier-specific clinical deadlines. Clinical indication, severity, tolerability and safe monitoring determine timing; use Module 1.3 and the individual care plan. An unmet need remains visible with an owner and support/referral plan, rather than becoming a lower treatment goal.

---

## MODULE 5: Remote Patient Monitoring

### 5.1 TIM-HF2 Evidence

TIM-HF2 (Koehler et al., *Lancet* 2018), with its pre-specified geospatial analysis (Koehler et al., *Lancet Reg Health Eur* 2025;54:101321): 1,538 patients in a selected German population. These results inform RPM design and are not results of the HEARTLAND bundle.

| Outcome | Result |
|-|-|
| Days lost to unplanned CV admission or all-cause death (primary endpoint) | 4.88% vs 6.64% of days per year (ratio 0.80, 95% CI 0.65-1.00; p=0.046) |
| All-cause mortality (secondary endpoint) | HR 0.70 (95% CI 0.50-0.96), p=0.03 — 30% relative reduction |
| Effect by travel distance (pre-specified 2025 analysis) | 13% greater risk reduction per doubling of travel distance (2.2%-23.3%; p-interaction 0.021); effect comparable whether the cardiologist was rural or urban |

### 5.2 Red Flag Alert Criteria

| Finding | Action Required |
|-|-|
| Weight gain ≥3 lbs in 2 days | Call clinic same day |
| Weight gain ≥5 lbs in 1 week | Urgent evaluation within 24h |
| SBP <90 mmHg with symptoms | Contact the provider. Hold GDMT only as directed by a clinician or the patient's existing clinician-written plan; do not make independent medication changes. |
| SpO2 <92% at rest (if baseline normal) | Urgent evaluation |
| New/worsening dyspnea at rest | Same-day evaluation |
| **Chest pain, syncope** | **EMERGENCY — Call 911** |

**This table is the single source of weight-severity mapping for the whole HEARTLAND ecosystem.** Every channel — the printed patient card, the app's patient view, the provider dashboard and any interoperability profile — uses exactly these two weight rules and exactly these severities: **≥3 lbs in 2 days = call the clinic the same day**, and **≥5 lbs in 1 week = urgent evaluation within 24 hours**. No other weight rule (in particular no 2 lb / 24 h variant) is part of the protocol, and the two rules must not be inverted in severity in any channel. **Chest pain and syncope are the only findings in this table that instruct the patient to call 911**; no weight, blood-pressure or oxygen-saturation rule is a 911 instruction, and no printed card may present them as one.

**Renal-function alerting.** See Module 3.3: eGFR <15 mL/min/1.73m² is the emergency threshold applied when a laboratory result is entered; eGFR <30 mL/min/1.73m² is the threshold applied by the daily monitoring scan.

### 5.3 Monitoring costs and service verification

Estimate protected hours by role, including repeat calls, supervision, training and backup coverage. Count launch expenses separately from recurring staff, equipment, connectivity and partner costs. Start with no incremental collections. Identify a source of support for each gap. Report billed, allowed, denied and collected amounts separately. A resource profile, risk score or monitoring pathway cannot establish payment eligibility.

**CY2026 reference.** Confirm the service year, payer, site, qualified professional, device, data transmission, consent, monitoring days, documented time, interactive contact, supervision and overlapping activities. Medicare remote physiologic monitoring (RPM) requires a qualifying device with automatic transmission. Telephone, paper and manual logs remain useful for follow-up but cannot alone establish Medicare RPM eligibility.

| Service | Codes to check | Verification |
|-|-|-|
| RPM setup and education | 99453 | Confirm episode and one-time setup rules. |
| RPM device supply | 99445 or 99454 | Check 2–15 or 16–30 days of qualifying data in 30 days, respectively. Use the applicable alternative only. |
| RPM management | 99470 or 99457 | Check the first 10 or first 20 minutes, respectively. Verify interactive communication and choose only the applicable base code. |
| Additional RPM management | 99458 | Check each additional 20 minutes and required base code. |
| Remote therapeutic monitoring (RTM) | Selected codes in the 98975–98986 family | Check service, device, modality and payer separately. Status C means local pricing by the Medicare Administrative Contractor. Check the current status for the specific code. |

For Rural Health Clinics (RHCs) and Federally Qualified Health Centers (FQHCs), check permitted combinations and advanced primary care management (APCM) requirements separately. Avoid double counting time or automatically adding another service.

**CY2027 changes.** Medicare revises payment calculations, requires a separately reportable initiating visit at the start of RPM or RTM and limits RTM to established patients. Recheck the rule applicable to the service date with the billing team.

CMS sources reviewed 18 December 2026: [RPM device requirements](https://www.cms.gov/medicare/coverage/telehealth/remote-patient-monitoring), [monitoring tables 5 and 6](https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/care-management/transitional-care-management-services), [status indicators](https://www.cms.gov/help/status-indicators), [RHC and FQHC services](https://www.cms.gov/files/document/r13600bp.pdf#page=16) and [CY2027 final rule](https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule).

### Track Assignment Form (Table 4)

| Assessment Item | Response |
|-|-|
| Patient Name | [Text field] |
| Medical Record Number (MRN) | [Text field] |
| Risk Score | [Text field] |
| Smartphone with reliable connectivity? | Yes / No |
| Comfortable using apps? | Yes / No |
| Reliable telephone access? | Yes / No |
| Track Assignment | Track A (Digital) / Track B (Analog) / Hybrid |
| Implementation Tier | Tier 1 / Tier 2 / Tier 3 |
| Equipment Provided | Blood pressure (BP) cuff / Scale / Paper diary |
| Signature and Date | [Text field] |

---

## MODULE 6: Comorbidity Management

### Comorbidity Quick Reference (Table 3)

| Comorbidity | Key Considerations | What to Do | What to Avoid |
|-|-|-|-|
| Atrial Fibrillation | Rate vs rhythm | Rate control, anticoagulation | Stopping anticoagulation |
| Obstructive Sleep Apnea | Prevalent in HFpEF | Screen (STOP-BANG), CPAP | Assuming "just HF" |
| Iron Deficiency | Worsens symptoms | Check ferritin/TSAT, IV iron | Oral iron |
| Diabetes | SGLT2i is dual therapy | SGLT2i, metformin, GLP-1 RA | Thiazolidinediones |
| CKD | Limits dosing, hyperkalemia | Adjust doses, monitor potassium; finerenone per the heart failure indication (LVEF ≥40%), not the CKD-with-type-2-diabetes indication (the two have different target doses, potassium bands and restart thresholds) | Avoiding GDMT |
| COPD | Beta-blocker concerns overstated | Cardioselective BB (metoprolol succinate; metoprolol tartrate has no heart failure evidence) | Withholding BB |
| Depression | Affects adherence | Screen (PHQ-9), SSRIs | Tricyclic antidepressants (TCAs) |
| Hypertension | GDMT treats both | GDMT lowers BP, adjust others | Adding medications before GDMT optimization |

### 6.2 Advanced HF Referral Criteria

**Choose the referral context before using a checklist:**

- **Planned specialist consultation:** for a clinically stable person needing specialist input, document the clinical question, responsible clinician, destination and follow-up plan. Confirm acceptance and track attendance, report and communication.
- **Urgent or emergency assessment:** acute deterioration follows the locally approved urgent/emergency pathway. Do not wait for routine referral, software acknowledgment or the three-variable form; it does not assess acute stability or exclude an emergency.
- **Advanced HF / inpatient context:** the criteria below remain unchanged. Continuous or frequent IV inotrope need belongs to an advanced-HF/inpatient specialist context, not a routine outpatient prerequisite. A clinician considers the full presentation; the form is not a comprehensive referral assessment.

**Pharmacy entry and accepted handoff:** a pharmacist or another team member can initiate a concern and contact the named clinical decision-maker. Record the reason, relevant result/version, urgency under local policy, recipient, acceptance and next action. The current owner retains responsibility until an accepted transfer under the local workflow; a sent request is not completed care.

**Refer for advanced therapies evaluation if:**
- LVEF ≤35% despite ≥3 months of optimal GDMT
- ≥2 HF hospitalizations in past 12 months
- Need for continuous or frequent IV inotropes
- Peak VO2 <14 mL/kg/min on CPET (if available)
- Persistent NYHA Class IIIb-IV symptoms
- Considering LVAD or transplant listing

**Refer for device evaluation (ICD/CRT) if:**
- LVEF ≤35% after ≥3 months of GDMT
- LBBB with QRS ≥150 ms (CRT candidate)
- QRS 130-149 ms (possible CRT candidate)
- Primary prevention ICD consideration

**Special referrals:**
- Suspected cardiac amyloidosis (HFpEF + LVH + age >65 + carpal tunnel/neuropathy) — needs PYP scan, cardiology
- Palliative care/hospice discussion when refractory symptoms, recurrent hospitalizations with declining trajectory, or patient/family goals shift toward comfort

---

## MODULE 7: Primary Care Coordination

### 7.1 SBAR Handoff

| Element | Content for HF Handoff |
|-|-|
| S — Situation | Patient discharged with HF; Type (HFrEF/HFpEF); LVEF; Trigger; HEARTLAND Risk Score; Track Assignment |
| B — Background | Prior admissions; CKM stage; Key comorbidities; NYHA class; Social support; Insurance |
| A — Assessment | Current GDMT with doses; Volume status; Recent labs; Financial barriers |
| R — Recommendation | Follow-up interval; Titration plan; Labs to order; When to request cardiology input |

### 7.2 PCP Empowerment — What Can Be Managed Independently

- GDMT titration per Module 3 algorithm when hemodynamically stable
- Diuretic adjustments for mild volume overload
- Finerenone initiation in HF with LVEF ≥40% (per current label), provided the prescriber accepts the named responsibility for the potassium chain described in Module 4.2 — ordering and reviewing the 4-week potassium and eGFR, acting on K+ ≥6.0 out of hours, and deciding the restart after a hold
- Routine lab monitoring (BMP q1-2 weeks during titration, then quarterly), plus the drug-specific milestones: potassium at 1 week for a steroidal MRA, and potassium with eGFR at 1 week and again at 4 weeks for finerenone, the 4-week result being the titration decision point
- Vaccinations (influenza, pneumococcal, COVID-19)
- Depression/anxiety screening and treatment
- Cardiac rehabilitation referral
- Smoking cessation
- Diabetes co-management with HF-appropriate medications
- Iron deficiency screening and IV iron referral

### 7.3 Shared Medical Appointments (Tier 2/3)

| Component | Duration | Content |
|-|-|-|
| Group Education | 45-60 min | Sodium, weights, medications, warning signs |
| Individual Assessment | 5-10 min/patient | Vitals, symptom check, dose adjustments |

Candidates: NYHA I-II, stable GDMT ≥4 weeks, willing to participate.

---

## MODULE 8: Implementation Guidance

### 8.1 Quality Metrics

**Interpretation:** historical tier-specific percentages below are illustrative service-planning examples, not validated benchmarks, individual care targets or permission to omit indicated care. Report denominators, contraindications, access barriers and unmet needs. The two-class GDMT measure is incomplete treatment coverage, not the full treatment goal.

| Metric | Tier 1 Planning Example | Tier 2/3 Planning Example |
|-|-|-|
| 48-72h post-discharge contact | >70% | >90% |
| ≥2 GDMT classes at discharge (HFrEF) | >60% | >80% |
| 7-day follow-up attendance | >60% | >85% |
| 30-day readmission rate | Improvement from baseline | <15% |
| Teach-back documentation | >70% | >90% |

### 8.2 Implementation Tiers Summary (Table 2)

Use these profiles as examples for each function and shift. A facility type, number of beds or geographic classification cannot determine clinical capability. Rural Emergency Hospitals can coordinate emergency, observation and available outpatient transitions without an assumed acute inpatient ward. Verify access, governance, travel and support directly with each team. See [CMS rural emergency hospital guidance](https://www.cms.gov/medicare/health-safety-standards/certification-compliance/rural-emergency-hospitals).

For each domain, document local evidence and hours. Mark demonstrated local coverage (L), a partner who accepted the specified task (P), a confirmed gap (G) or unverified coverage (U). A blank remains unverified. A safety gap requires remediation at any tier. Keep the Tier Selector’s lowest of eight self-reported levels separate from this review. Never assign Tier 1 just to fill an unknown.

| Component | Tier 1 (Minimal) | Tier 2 (Standard) | Tier 3 (Advanced) |
|-|-|-|-|
| Risk Stratification | Score at discharge | Full CKM + Score | Full CKM + Score |
| GDMT support | All clinically indicated classes; coordinated access and monitoring | Same clinical goal; structured follow-up and laboratory review | Same clinical goal; multidisciplinary monitoring when indicated |
| Monitoring | Track B (Analog) | Dual-track (A/B) | Track A primary + RPM |
| Discharge Education | Teach-back, all 8 domains (condensed format) | Teach-back, all 8 domains | Teach-back, all 8 domains, CHW-reinforced |
| Follow-up | Risk-led timing (Module 1.3); phone/paper with named coverage | Risk-led timing (Module 1.3); coordinated visits and backup | Risk-led timing (Module 1.3); multidisciplinary coverage |
| Staffing | Named clinician with RN/MA; local/remote pharmacist option | RN champion, MA, pharmacist when available | Multidisciplinary team with pharmacist and CHW when available |
| CHW | Confirm a willing, appropriate alternative | Targeted capacity for higher needs | Integrated community support |
| Financial | Generic Bridge + coordinated assistance when indicated | PAP pursuit + Generic Bridge | Coordinated assistance and locally verified access |

**Principle:** clinical indication, severity, tolerability and safe monitoring determine the care plan and timing. Resource tier determines delivery format and support, not a lower treatment goal. Record unmet needs, a named owner and a plan for additional support or referral. Community, ambulatory or remote pharmacists may participate at every tier; a tier label neither requires nor excludes a particular professional.

**Intensive optimization is not a tier entitlement:** STRONG-HF (Mebazaa et al., *Lancet* 2022) supports intensive early optimization in its studied post-hospitalization setting. Applying an intensive plan requires clinical suitability, tolerability, close monitoring and adequate staffing; a Tier 3 label alone is not an indication, and a Tier 1 label is not an exclusion. Trial findings are not validation of HEARTLAND. The supporting post-hospitalization initiation reference remains DeVore et al., *JAMA Cardiology* 2020, doi:10.1001/jamacardio.2019.4665; it is not a separate validation of this framework.

### Local Readiness and Training

Test the referral in both directions. Document the sending role, receiver, reason, urgency, due time, escalation route and backup. The sender retains each task until acceptance. A consultation alone does not transfer overall care. Confirm the returned plan, follow-up owner and communication with the patient or caregiver. Follow emergency procedures immediately without waiting for routine acceptance.

Before any institutional evaluation, map site-specific competence, authority, workload, pharmacy access, primary/backup coverage, laboratory/referral availability and emergency routes. Hold a team huddle and rehearse paper/telephone and digital workflows using fictional cases. Document observed performance, unresolved gaps, remediation and repeat assessment. Respond to concerns respectfully regardless of role or seniority.

The public readiness pack provides worksheets and 12 synthetic scenarios: pending transfer, missed collection, absent classification, later evidence after closure, lost save response, uncertain delivery, revoked access, corrected result, unconfirmed contact, unverified recording, unresolved medication/referral request and downtime during a coverage change. A prepared pack or completed worksheet is not proof of training delivered, clinical competence, adoption or permission for patient use. Separate ambulatory-entry validation and a patient pilot remain deferred.

### 8.3 Coordination with participating specialists

The [CMS Ambulatory Specialty Model](https://www.cms.gov/priorities/innovation/innovation-models/asm) runs from **1 January 2027 through 31 December 2031**. Participation is mandatory for **selected specialists** treating people with Original Medicare, not for every rural hospital or primary care practice. For heart failure, CMS selects individual cardiologists in designated geographic areas. Verify the specialist and practice against the list for the performance year and any applicable exceptions. Confirm coordination responsibilities directly. Using HEARTLAND does not establish participation, compliance or payment.

### 8.4 Proposed feasibility assessment

Use the site and pilot worksheets with synthetic scenarios. Include local staff, patient and caregiver perspectives, a regional partner, a clinical lead, a site coordinator and an executive sponsor. Rehearse failed contact, an absent reviewer, an unaccepted transfer and downtime. Require observed remediation and retest of any failed safety step.

A proposed 90-day feasibility assessment at one or two rural sites requires separate institutional determinations, data access and privacy safeguards, clinical review, consent arrangements, staffing and funding. Prespecify denominators, response targets, observation minimums and stop criteria. Review exceptions weekly, workload and feedback monthly, and progression at day 90. Escalate safety events immediately. Consider a conditional extension up to 12 months in total only after explicit review. Short process measures cannot demonstrate clinical benefit or validate the risk score.

---

## APPENDIX A: Key Clinical Trials

| Trial | Year | Key Finding | Context |
|-|-|-|-|
| EMPEROR-Preserved | 2021 | Empagliflozin reduced the composite of CV death or HF hospitalization in LVEF >40%, mainly through fewer HF hospitalizations; CV death alone was not significantly reduced | Class IIa per 2022 AHA/ACC/HFSA guideline |
| DELIVER | 2022 | Dapagliflozin reduced the composite of worsening HF or CV death in LVEF >40%; CV death alone was not significantly reduced | Later evidence supporting SGLT2i use; ESC 2023 Class I, Level A |
| FINEARTS-HF | 2024 | Finerenone lowered the rate of total worsening HF events plus CV death by 16% (rate ratio 0.84, 0.74-0.95) in HF with LVEF ≥40%; CV death alone was not reduced; more hyperkalemia | FDA-labeled for HF with LVEF ≥40% since July 2025; US guideline integration ongoing |
| STEP-HFpEF | 2023 | Semaglutide improved symptoms and weight (co-primary endpoints) in obese HFpEF | Symptom and weight trial, not a CV outcome trial |
| Hozhó Trial | 2024 | Phone-based GDMT titration with a home BP cuff raised the proportion with a new GDMT class at 30 days from 13.1% to 66.2% (53.1 percentage points) in 103 adults with HFrEF in rural Navajo Nation | Stepped-wedge pragmatic trial; informs Module 3 analog track |
| STRONG-HF | 2022 | Rapid GDMT up-titration with close follow-up lowered 180-day HF readmission or all-cause death; more non-serious adverse events (41% vs 29%), with similar serious and fatal events | Clinician-selected intensive optimization with close monitoring |
| TIM-HF2 | 2018 | 30% lower all-cause death (HR 0.70, 95% CI 0.50-0.96), a secondary endpoint; primary endpoint (days lost to unplanned CV admission or death) 4.88% vs 6.64%, ratio 0.80 (0.65-1.00) | Selected German population; informs RPM design |

## APPENDIX B: Manufacturer Assistance Programs

*Program details change frequently. Verify current availability before applying. All statuses below verified 2026-09-17.*

**Two different instruments, often confused.** A **patient assistance program (PAP)** supplies the medicine free to uninsured or low-income patients, typically with a federal poverty level (FPL) ceiling. A **copay savings card** reduces out-of-pocket cost only for patients with **commercial** insurance and is explicitly **unavailable to beneficiaries of Medicare, Medicaid, TRICARE, VA/DOD or any state pharmaceutical assistance program**. In a rural population with high Medicare penetration this distinction decides whether a program is usable at all.

| Medication | Manufacturer | Resource |
|-|-|-|
| Sacubitril/valsartan | Novartis | NO manufacturer PAP coverage confirmed (verified 2026-09-17): not on the Novartis Patient Assistance Foundation medicine list and the brand sites redirect to a generic product index. A marketed US generic now exists — pursue the generic, not assistance |
| Finerenone | Bayer | COPAY SAVINGS CARD (commercial insurance only; government-program beneficiaries ineligible; annual cap). A separate Bayer US Patient Assistance Foundation PAP is reported at ≤300% FPL for uninsured patients but could not be verified at source (manufacturer pages returned HTTP 403) — confirm directly before relying on it |
| Empagliflozin | Lilly/BI | PAP (BI Cares). Income ceiling NOT verified — do not quote one. The Jardiance copay savings card is a COMMERCIAL-ONLY card and the version currently served still shows an expiration of 31 December 2024 |
| Dapagliflozin | AstraZeneca | PAP (AZ&Me) — CLOSED TO NEW PATIENTS since 1 May 2026; actively enrolled patients continue to receive assistance UNTIL 31 December 2026, not new enrollment through that date. Final refill request 15 December 2026; no extensions. Income ceiling while applicable: ≤300% FPL. The manufacturer cites generic availability from April 2026 |
| Semaglutide | Novo Nordisk | PAP (Novo Nordisk) — ≤200% FPL for Ozempic in uninsured patients; Medicare Part D beneficiaries with drug coverage became ineligible in 2026. Wegovy is NOT listed on the PAP pages; do not assert PAP coverage for Wegovy |

Additional: NeedyMeds.org, RxAssist.org, 340B pricing for eligible facilities (FQHC, CAH, certain hospitals).

---

## LIMITATIONS AND SCOPE

1. **No prospective validation.** The protocol has not been tested in a prospective clinical trial or pilot implementation study. Expected outcomes are extrapolated from source trials that tested individual interventions, not the integrated bundle.
2. **Risk score not statistically calibrated.** Pragmatic heuristic; no derivation/validation cohort testing, ROC analysis or calibration assessment. Variable weights reflect clinical reasoning informed by published evidence, not regression coefficients.
3. **Narrative review methodology.** Targeted narrative review, not a systematic review with predefined search strategies, inclusion/exclusion criteria or risk-of-bias assessment.
4. **Clinical judgment remains paramount.** The protocol provides a structured framework but does not substitute for clinical judgment.
5. **Population-specific adaptations may be necessary.** Designed for rural and resource-limited US settings; other populations may require modifications for local infrastructure, cultural factors and regulatory environments.
