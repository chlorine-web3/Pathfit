// Generic, non-personalized advisory content per role archetype — entry-level
// job titles to search for, and broad next-step suggestions. Unlike the
// matching in pathFit.ts, none of this is computed from the connected
// profile; it's the same content for every user who lands on a given role.
// Swap these out per role independently as the advice gets more specific
// (e.g. tailored to which keywords were *missing* from the profile).

import type { RoleArchetype } from "./pathFit";

export interface RoleExtra {
  entryLevelTitles: string[];
  nextSteps: {
    skills: string[];
    certifications: string[];
    portfolio: string[];
  };
}

export const ROLE_EXTRAS: Record<string, RoleExtra> = {
  "software-engineer": {
    entryLevelTitles: [
      "Junior Software Engineer",
      "Software Engineer I",
      "Backend Developer (Entry-Level)",
      "Frontend Developer (Entry-Level)",
      "Graduate Software Engineer",
    ],
    nextSteps: {
      skills: [
        "One programming language end-to-end — ship something with it, not just syntax drills",
        "Git and a real code-review workflow",
        "Core data structures & algorithms",
      ],
      certifications: [
        "None required — a public portfolio matters more than a badge here",
        "A cloud fundamentals cert (AWS/GCP/Azure) if targeting infra-heavy roles",
      ],
      portfolio: [
        "2–3 finished projects on GitHub, not tutorials left half-done",
        "One project actually deployed and usable by someone else",
        "Clean READMEs — reviewers read those before the code",
      ],
    },
  },
  "data-analyst": {
    entryLevelTitles: [
      "Junior Data Analyst",
      "Data Analyst I",
      "Business Intelligence Analyst (Entry-Level)",
      "Reporting Analyst",
      "Data Coordinator",
    ],
    nextSteps: {
      skills: [
        "SQL — comfortable writing joins and aggregations from scratch",
        "A BI tool: Power BI, Tableau, or Looker",
        "Basic statistics — knowing when a number is misleading",
      ],
      certifications: ["Google Data Analytics Certificate", "A Power BI or Tableau certification"],
      portfolio: [
        "A public dashboard built on a real (or realistic) dataset",
        "One written analysis that ends in a recommendation, not just charts",
      ],
    },
  },
  "product-manager": {
    entryLevelTitles: [
      "Associate Product Manager",
      "Junior Product Manager",
      "Product Analyst",
      "Technical Product Manager (Entry-Level)",
    ],
    nextSteps: {
      skills: [
        "Writing a spec engineers can actually build from",
        "Prioritization frameworks (RICE, MoSCoW)",
        "Reading basic product analytics",
      ],
      certifications: ["None required — case studies carry more weight than certs here"],
      portfolio: [
        "One detailed case study: problem, decision, tradeoffs, outcome",
        "Evidence of shipping something end-to-end, even a side project",
      ],
    },
  },
  "project-manager": {
    entryLevelTitles: [
      "Project Coordinator",
      "Junior Project Manager",
      "Associate Project Manager",
      "Scrum Master (Entry-Level)",
    ],
    nextSteps: {
      skills: [
        "Running a status meeting that actually resolves blockers",
        "A PM tool (Jira, Asana) beyond just data entry",
        "Risk and timeline tracking",
      ],
      certifications: ["CAPM (entry-level PMP)", "Certified ScrumMaster (CSM)"],
      portfolio: [
        "A documented project timeline or retro from school, work, or volunteering",
        "Evidence you kept a project on schedule under real constraints",
      ],
    },
  },
  "ui-ux-designer": {
    entryLevelTitles: [
      "Junior UI/UX Designer",
      "Product Designer (Entry-Level)",
      "UX Researcher (Entry-Level)",
      "Visual Designer",
    ],
    nextSteps: {
      skills: [
        "Figma end to end — wireframe through hi-fi",
        "Basic usability testing",
        "Design-systems thinking, not just single screens",
      ],
      certifications: ["Google UX Design Certificate"],
      portfolio: [
        "3 case studies that show process, not just final screens",
        "One project with real (even informal) user feedback baked in",
      ],
    },
  },
  "marketing-specialist": {
    entryLevelTitles: [
      "Marketing Coordinator",
      "Junior Marketing Specialist",
      "Social Media Coordinator",
      "Content Marketing Associate",
    ],
    nextSteps: {
      skills: [
        "Writing copy tied to a measurable goal",
        "Basic analytics (GA4 or platform-native insights)",
        "One channel run end-to-end: email, social, or SEO",
      ],
      certifications: ["Google Analytics certification", "HubSpot Content Marketing certification"],
      portfolio: [
        "A campaign you ran, even small or unpaid, with before/after numbers",
        "Writing samples tied to a real audience, not class assignments",
      ],
    },
  },
  "sales-executive": {
    entryLevelTitles: [
      "Sales Development Representative (SDR)",
      "Business Development Representative (BDR)",
      "Junior Account Executive",
      "Inside Sales Representative",
    ],
    nextSteps: {
      skills: [
        "Cold outreach that gets replies, not just gets sent",
        "Objection handling in a live conversation",
        "Basic CRM hygiene (Salesforce/HubSpot)",
      ],
      certifications: ["None required — booked meetings beat a badge here"],
      portfolio: [
        "Any measurable outreach result: meetings booked, response rate, a closed deal",
        "A short case study of one deal from first contact to close (or loss)",
      ],
    },
  },
  "business-analyst": {
    entryLevelTitles: ["Junior Business Analyst", "Business Analyst I", "Process Analyst", "Systems Analyst (Entry-Level)"],
    nextSteps: {
      skills: [
        "Writing requirements a developer won't have to guess at",
        "Basic process mapping (BPMN or plain flowcharts)",
        "Stakeholder interviews that surface the real problem",
      ],
      certifications: ["ECBA (Entry Certificate in Business Analysis)"],
      portfolio: [
        "One documented requirements doc or process map from a real (or realistic) scenario",
        "A before/after on a process you improved, even informally",
      ],
    },
  },
  "hr-specialist": {
    entryLevelTitles: ["HR Coordinator", "Junior Recruiter", "Talent Acquisition Coordinator", "People Operations Associate"],
    nextSteps: {
      skills: [
        "Structured interviewing, not just gut-feel conversations",
        "Basic labor/employment law awareness for your region",
        "Daily use of an ATS (applicant tracking system)",
      ],
      certifications: ["SHRM-CP or aPHR (entry-level HR certifications)"],
      portfolio: [
        "Evidence of a hiring or onboarding process you helped run",
        "A writing sample: a job posting or policy doc you'd publish as-is",
      ],
    },
  },
  "content-writer": {
    entryLevelTitles: ["Junior Content Writer", "Copywriter (Entry-Level)", "Editorial Assistant", "Content Coordinator"],
    nextSteps: {
      skills: [
        "Writing to a brief, on deadline, in someone else's voice",
        "Basic SEO — writing for readers first, search second",
        "Editing your own work down, not just up",
      ],
      certifications: ["None required — a strong writing sample beats a cert"],
      portfolio: [
        "3–5 published or publishable pieces across different formats",
        "One piece with the real edits/revisions shown, not just the final version",
      ],
    },
  },
  "finance-accounting": {
    entryLevelTitles: ["Junior Accountant", "Accounting Staff", "Finance Admin", "AP/AR Staff", "Tax Assistant"],
    nextSteps: {
      skills: [
        "Journal entries and reconciliations without hand-holding",
        "Excel beyond basic formulas — pivot tables, lookups",
        "Reading a financial statement, not just producing one",
      ],
      certifications: [
        "Brevet Pajak, for tax-focused roles",
        "Working toward CPA/CA if you're aiming for audit or senior finance",
      ],
      portfolio: [
        "A mock financial close or reconciliation you can walk someone through",
        "Evidence of accuracy under a deadline — even a school or internship example",
      ],
    },
  },
  "customer-support": {
    entryLevelTitles: [
      "Customer Support Representative",
      "Junior Support Specialist",
      "Help Desk Associate",
      "Customer Success Coordinator (Entry-Level)",
    ],
    nextSteps: {
      skills: [
        "De-escalating a frustrated customer without a script",
        "A support tool: Zendesk, Freshdesk, or similar",
        "Writing clear replies fast, not just fast replies",
      ],
      certifications: ["None required — response quality matters more than a badge"],
      portfolio: [
        "Sample written responses to a few difficult (simulated) tickets",
        "Any metric from past support work: CSAT, response time, resolution rate",
      ],
    },
  },
};

export function getRoleExtra(archetype: RoleArchetype | null): RoleExtra | null {
  if (!archetype) return null;
  return ROLE_EXTRAS[archetype.key] ?? null;
}
