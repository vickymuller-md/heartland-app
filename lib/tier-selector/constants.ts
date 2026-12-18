/**
 * Implementation Tier Selector -- Clinical Constants
 *
 * ALL data sourced from reference/clinical_content.md Module 8.
 * Operational descriptions distinguish delivery capacity from clinical goals.
 */

import type {
  TierLevel,
  CategoryDefinition,
  QualityMetric,
  ASMReadinessItem,
} from './types';

// ==========================================================================
// Tier Labels -- Display names for each tier level
// ==========================================================================
export const TIER_LABELS: Record<TierLevel, string> = {
  1: 'Tier 1 (Minimal)',
  2: 'Tier 2 (Standard)',
  3: 'Tier 3 (Advanced)',
};

// ==========================================================================
// Tier Colors -- Tailwind CSS classes for visual differentiation
// Amber = Tier 1 (caution/minimal), Blue = Tier 2 (standard), Emerald = Tier 3 (advanced)
// ==========================================================================
export const TIER_COLORS: Record<
  TierLevel,
  { badge: string; bg: string; border: string; text: string }
> = {
  1: {
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
  },
  2: {
    badge: 'bg-blue-100 text-blue-800 border-blue-300',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
  },
  3: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
  },
};

// ==========================================================================
// Category Definitions -- 8 protocol components with 3 tiers each
// Source: reference/clinical_content.md Module 8, Section 8.2 (Table 2)
// ==========================================================================
export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'risk-stratification',
    label: 'Risk Stratification',
    description:
      'How does your facility assess heart failure risk at discharge?',
    protocolComponent: 'Module 1',
    levels: {
      1: {
        label: 'Score at discharge',
        description:
          'Confirm all ten discharge score inputs, including required admission values. Keep unresolved inputs visible.',
        upgradeAction:
          'Add CKM staging to discharge assessment for comprehensive risk profiling.',
      },
      2: {
        label: 'Full CKM + Score',
        description:
          'Full CKM staging integrated with HEARTLAND risk score. Comprehensive assessment at discharge.',
        upgradeAction:
          'Implement automated scoring within EHR to reduce provider burden.',
      },
      3: {
        label: 'Full CKM + Score',
        description:
          'Full CKM staging integrated with HEARTLAND risk score. Automated calculation and workflow support.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'gdmt',
    label: 'GDMT',
    description:
      "What is your facility's approach to guideline-directed medical therapy optimization?",
    protocolComponent: 'Module 2',
    levels: {
      1: {
        label: 'Indicated therapy with coordinated support',
        description:
          'Pursue all clinically indicated GDMT classes with individualized timing, tolerability and safe monitoring. Coordinate laboratory access, pharmacy support and referral when local capacity is insufficient.',
        upgradeAction:
          'Add structured follow-up and monitoring capacity without changing the clinical goal.',
      },
      2: {
        label: 'Indicated therapy with structured follow-up',
        description:
          'Pursue all clinically indicated GDMT classes with individualized timing, tolerability and safe monitoring. Use structured team follow-up and documented laboratory review.',
        upgradeAction:
          'Expand multidisciplinary monitoring for clinician-selected optimization plans.',
      },
      3: {
        label: 'Indicated therapy with multidisciplinary monitoring',
        description:
          'Pursue all clinically indicated GDMT classes with individualized timing, tolerability and safe monitoring. Intensive optimization requires clinical suitability and adequate monitoring, not a Tier 3 label alone.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    description:
      'What remote monitoring capabilities does your facility have?',
    protocolComponent: 'Module 5',
    levels: {
      1: {
        label: 'Track B (Analog)',
        description:
          'Analog monitoring: paper diary, standard devices (scale, BP cuff), telephone check-ins.',
        upgradeAction:
          'Add digital track option for patients with smartphone access (dual-track model).',
      },
      2: {
        label: 'Dual-track (Digital + Analog)',
        description:
          'Dual-track monitoring: digital app-based monitoring for eligible patients, analog track for others.',
        upgradeAction:
          'Plan for eligible digital monitoring with assigned reviewers, coverage hours, backup and a downtime route.',
      },
      3: {
        label: 'Track A with remote monitoring',
        description:
          'A connected-device pathway with a named reviewer and backup. Rehearse missed transmissions and downtime. A dashboard cannot guarantee continuous coverage.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'discharge-education',
    label: 'Discharge Education',
    description:
      'How does your facility deliver discharge education to HF patients?',
    protocolComponent: 'Module 4',
    levels: {
      1: {
        label: 'Condensed teach-back',
        description:
          'Teach-back across all eight domains, delivered in condensed form where staffing is limited.',
        upgradeAction:
          'Move to full-length teach-back with structured documentation.',
      },
      2: {
        label: 'Full teach-back',
        description:
          'Full-length teach-back across all eight domains with structured documentation and competency verification.',
        upgradeAction:
          'Add CHW reinforcement for education retention and ongoing support.',
      },
      3: {
        label: 'Full + CHW reinforcement',
        description:
          'Full-length teach-back across all eight domains with CHW reinforcement visits for education retention and behavior change support.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'follow-up',
    label: 'Follow-up',
    description:
      'What is your post-discharge follow-up schedule for HF patients?',
    protocolComponent: 'Module 3',
    levels: {
      1: {
        label: 'Risk-led timing; phone/paper coordination',
        description:
          'Use the risk-led timing in Module 1.3 and the individual care plan. Name the owner and backup; arrange feasible phone, paper and in-person follow-up. A resource gap does not extend a clinically indicated deadline.',
        upgradeAction:
          'Add scheduling and coverage support to meet the clinically indicated plan.',
      },
      2: {
        label: 'Risk-led timing; coordinated visits',
        description:
          'Use the risk-led timing in Module 1.3 and the individual care plan. Coordinate telephone, video and in-person visits with accepted coverage.',
        upgradeAction:
          'Expand multidisciplinary contact capacity where clinically needed.',
      },
      3: {
        label: 'Risk-led timing; multidisciplinary coverage',
        description:
          'Use the risk-led timing in Module 1.3 and the individual care plan. Provide multidisciplinary coverage and additional contacts when indicated; tier alone does not determine timing.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'staffing',
    label: 'Staffing',
    description:
      'What staffing model supports your HF program?',
    protocolComponent: 'Module 8',
    levels: {
      1: {
        label: 'Core team + local/remote pharmacy option',
        description:
          'Named clinician with trained RN/MA support; community, ambulatory or remote pharmacist may participate when available. Define competence, authority and backup for each task.',
        upgradeAction:
          'Add dedicated coordination time and strengthen pharmacy access; pharmacist participation is not restricted to higher tiers.',
      },
      2: {
        label: 'RN champion and MA with pharmacy access when available',
        description:
          'RN champion coordinates the team with medical assistant support. Verify pharmacy participation and protected hours by role.',
        upgradeAction:
          'Check whether protected coordination time and community support can cover the unmet work.',
      },
      3: {
        label: 'Multidisciplinary team and regional coordination',
        description:
          'The coordinator tracks accepted regional tasks, return of the plan and local follow-up. Verify pharmacist and community health worker availability.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'chw',
    label: 'CHW',
    description:
      'How does your facility integrate community health workers into HF care?',
    protocolComponent: 'Module 8',
    levels: {
      1: {
        label: 'Confirm a willing, appropriate alternative',
        description:
          'Identify trained staff and willing community or family support for permitted tasks. Keep clinical decisions with authorized professionals.',
        upgradeAction:
          'Identify trained community support for unmet needs and confirm availability.',
      },
      2: {
        label: 'Targeted capacity for higher needs',
        description:
          'A trained community health worker provides targeted support based on needs, access barriers and patient preferences.',
        upgradeAction:
          'Integrate CHW as full team member across all risk levels.',
      },
      3: {
        label: 'Integrated community support',
        description:
          'CHW fully integrated into the care team with defined responsibilities, training, and documentation access.',
        upgradeAction: '',
      },
    },
  },
  {
    id: 'financial',
    label: 'Financial',
    description:
      'What financial navigation support does your facility provide for HF medications?',
    protocolComponent: 'Module 6',
    levels: {
      1: {
        label: 'Generic Bridge + coordinated assistance',
        description:
          'Verify local prices, eligibility and access. Include assistance pursuit whenever indicated. A bridge is not an equivalent substitute for a missing class.',
        upgradeAction:
          'Add dedicated patient assistance program (PAP) navigation capacity; assistance pursuit is already appropriate at every tier when indicated.',
      },
      2: {
        label: 'PAP pursuit + Generic Bridge',
        description:
          'Patient assistance programs actively pursued alongside Generic Bridge for maximum cost reduction.',
        upgradeAction:
          'Confirm site-specific pharmacy and program eligibility and plan for denied assistance.',
      },
      3: {
        label: 'Coordinated assistance and locally verified access',
        description:
          'Coordinate assistance with pharmacy and community partners. Verify 340B eligibility where relevant and track actual medication access.',
        upgradeAction: '',
      },
    },
  },
];

// ==========================================================================
// Quality Metrics -- 5 performance targets by tier
// Source: reference/clinical_content.md Module 8, Section 8.1
// ==========================================================================
export const QUALITY_METRICS: QualityMetric[] = [
  {
    // Source: "48-72h post-discharge contact | >70% | >90%"
    name: '48-72h post-discharge contact',
    tier1Target: '>70%',
    tier23Target: '>90%',
  },
  {
    // Source: ">=2 GDMT classes at discharge (HFrEF) | >60% | >80%"
    name: '\u22652 GDMT classes at discharge (HFrEF)',
    tier1Target: '>60%',
    tier23Target: '>80%',
  },
  {
    // Source: "7-day follow-up attendance | >60% | >85%"
    name: '7-day follow-up attendance',
    tier1Target: '>60%',
    tier23Target: '>85%',
  },
  {
    // Source: "30-day readmission rate | Improvement from baseline | <15%"
    name: '30-day readmission rate',
    tier1Target: 'Improvement from baseline',
    tier23Target: '<15%',
  },
  {
    // Source: "Teach-back documentation | >70% | >90%"
    name: 'Teach-back documentation',
    tier1Target: '>70%',
    tier23Target: '>90%',
  },
];

// ==========================================================================
// ASM 2027 Readiness -- 6 preparatory items
// Source: reference/clinical_content.md Module 8, Section 8.3
// ==========================================================================
export const ASM_SCOPE =
  'The CMS Ambulatory Specialty Model (ASM) runs from January 1, 2027 through December 31, 2031. ' +
  'For heart failure, participation is mandatory for selected cardiologists in designated areas who treat people with Original Medicare, subject to applicable exceptions. ' +
  'Using HEARTLAND does not enroll a hospital or primary care practice in ASM.';

export const ASM_PLANNING_NOTE =
  'These local planning steps do not establish ASM participation, compliance or payment eligibility.';

export const ASM_MODEL_URL = 'https://www.cms.gov/priorities/innovation/innovation-models/asm';

export const ASM_READINESS_ITEMS: ASMReadinessItem[] = [
  {
    id: 'cms-register',
    label: 'Register for CMS Innovation Center updates',
    description:
      'Check the CMS participant list for the specialist and practice location. Confirm any coordination responsibilities with the participating team.',
  },
  {
    id: 'baseline-metrics',
    label: 'Establish baseline quality metrics',
    description:
      'Document current performance on 5 key HF metrics (post-discharge contact rate, GDMT utilization, follow-up attendance, readmission rate, teach-back completion) to measure improvement.',
  },
  {
    id: 'gdmt-optimization',
    label: 'Implement structured GDMT optimization',
    description:
      'Track indicated therapy, tolerability, laboratory follow-up and documented barriers. Preserve clinical judgment and report unmet needs.',
  },
  {
    id: 'telehealth',
    label: 'Document telehealth capabilities',
    description:
      'Inventory current telehealth infrastructure including video visit platforms, remote monitoring devices, and patient connectivity. Verify device, transmission, documentation and payer requirements before assuming RPM billing eligibility.',
  },
  {
    id: 'hrrp-review',
    label: 'Review HRRP readmission history',
    description:
      'If the hospital participates in the separate Hospital Readmissions Reduction Program (HRRP), review local readmission trends for quality improvement.',
  },
  {
    id: 'teleconsult',
    label: 'Establish specialist teleconsult relationships',
    description:
      'Develop formal or informal teleconsultation agreements with cardiologists and HF specialists for complex case review, bridging the rural specialist access gap.',
  },
];
