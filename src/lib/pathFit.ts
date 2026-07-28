export interface LinkedInProfile {
  profileUrl?: string;
  fullName?: string;
  headline?: string;
  location?: string;
  connections?: string;
  profilePictureUrl?: string;
  about?: string;
}

export interface RoleArchetype {
  key: string;
  role: string;
  tagline: string;
  personality: string;
  keywords: string[];
}

export interface RoleMatch {
  key: string;
  role: string;
  tagline: string;
  /** Real, derived from keyword overlap — not a fabricated confidence score. */
  matchPercent: number;
  matchedKeywords: number;
  totalKeywords: number;
}

export interface FitAnalysis {
  summary: string;
  profileName: string;
  profileHeadline: string | null;
  character: RoleArchetype | null;
  /** Same derivation as RoleMatch.matchPercent, for the best-fit role. */
  characterMatchPercent: number;
  /** The subset of the best-fit role's keywords actually found in the profile text. */
  characterMatchedKeywords: string[];
  recommendations: RoleMatch[];
}

export const ROLE_ARCHETYPES: RoleArchetype[] = [
  {
    key: "software-engineer",
    role: "Software Engineer",
    tagline: "Builds the systems everyone else relies on.",
    personality: "Methodical, curious, and happiest solving a hard technical problem.",
    keywords: ["software", "developer", "engineer", "programming", "backend", "frontend", "full stack", "fullstack"],
  },
  {
    key: "data-analyst",
    role: "Data Analyst / Data Scientist",
    tagline: "Finds the story hiding inside the numbers.",
    personality: "Detail-oriented, analytical, and driven by evidence over opinion.",
    keywords: ["data", "analytics", "sql", "machine learning", "data science", "statistics"],
  },
  {
    key: "product-manager",
    role: "Product Manager",
    tagline: "Turns a rough idea into something people actually want.",
    personality: "Big-picture thinker who balances user needs with business goals.",
    keywords: ["product manager", "product owner", "roadmap", "product strategy"],
  },
  {
    key: "project-manager",
    role: "Project Manager",
    tagline: "Keeps every moving piece on schedule.",
    personality: "Organized, calm under pressure, and great at herding cats.",
    keywords: ["project manager", "scrum", "agile", "pmp", "project coordination"],
  },
  {
    key: "ui-ux-designer",
    role: "UI/UX Designer",
    tagline: "Makes complicated things feel simple to use.",
    personality: "Empathetic, visual, and obsessed with the small details users notice.",
    keywords: ["ui", "ux", "designer", "figma", "ux design", "user interface"],
  },
  {
    key: "marketing-specialist",
    role: "Marketing Specialist",
    tagline: "Gets the right message in front of the right people.",
    personality: "Creative, persuasive, and always testing what resonates.",
    keywords: ["marketing", "seo", "campaign", "brand", "social media"],
  },
  {
    key: "sales-executive",
    role: "Sales Executive",
    tagline: "Turns conversations into partnerships.",
    personality: "Confident, relationship-driven, and comfortable hearing no.",
    keywords: ["sales", "account executive", "business development", "revenue"],
  },
  {
    key: "business-analyst",
    role: "Business Analyst",
    tagline: "Bridges what the business needs with what gets built.",
    personality: "Inquisitive, structured, and fluent in translating between both sides.",
    keywords: ["business analyst", "requirements", "process improvement", "stakeholder"],
  },
  {
    key: "hr-specialist",
    role: "HR Specialist",
    tagline: "Makes sure the people side of the company actually works.",
    personality: "Discreet, people-first, and steady in a difficult conversation.",
    keywords: ["human resources", "recruiter", "recruiting", "talent acquisition", "hr "],
  },
  {
    key: "content-writer",
    role: "Content Writer / Editor",
    tagline: "Turns a blank page into something worth reading.",
    personality: "Precise with words, curious by default, deadline-driven.",
    keywords: ["content", "copywriter", "editor", "writer", "journalism"],
  },
  {
    key: "finance-accounting",
    role: "Finance / Accounting",
    tagline: "Keeps the numbers honest down to the last cent.",
    personality: "Careful, rule-following, and calm even when the books don't balance yet.",
    keywords: ["finance", "accounting", "accountant", "audit", "financial analyst", "accounting cycle", "journal entries", "financial reporting"],
  },
  {
    key: "customer-support",
    role: "Customer Support",
    tagline: "The first (and best) impression when something goes wrong.",
    personality: "Patient, clear communicator, genuinely likes solving people's problems.",
    keywords: ["customer support", "customer service", "support specialist", "helpdesk"],
  },
];

export function analyzeFit(profile: LinkedInProfile | null): FitAnalysis {
  const headline = profile?.headline?.trim() || null;
  const about = profile?.about ?? "";
  const profileText = `${headline ?? ""} ${about}`.toLowerCase();

  const scored = ROLE_ARCHETYPES.map((archetype) => {
    const matchedKeywordList = archetype.keywords.filter((keyword) => profileText.includes(keyword));
    // Derived directly from the same keyword count the ranking uses — not a
    // separately invented confidence number.
    const matchPercent = Math.min(100, Math.round((matchedKeywordList.length / archetype.keywords.length) * 100));
    return { archetype, matchedKeywordList, matchedKeywords: matchedKeywordList.length, matchPercent };
  })
    .filter((match) => match.matchedKeywords > 0)
    .sort((a, b) => b.matchedKeywords - a.matchedKeywords);

  const best = scored[0] ?? null;
  const character = best?.archetype ?? null;
  const characterMatchPercent = best?.matchPercent ?? 0;
  const characterMatchedKeywords = best?.matchedKeywordList ?? [];

  const recommendations: RoleMatch[] = scored.slice(1, 5).map(({ archetype, matchedKeywords, matchPercent }) => ({
    key: archetype.key,
    role: archetype.role,
    tagline: archetype.tagline,
    matchPercent,
    matchedKeywords,
    totalKeywords: archetype.keywords.length,
  }));

  const nameOrYou = profile?.fullName ?? "You";
  const summary = headline
    ? `${nameOrYou} currently presents as "${headline}".`
    : `${nameOrYou}'s LinkedIn profile doesn't have a headline set.`;

  return {
    summary,
    profileName: nameOrYou,
    profileHeadline: headline,
    character,
    characterMatchPercent,
    characterMatchedKeywords,
    recommendations,
  };
}

// The exact shape readApprovedData() hands back isn't fixed (varies by
// nesting/key naming), so instead of checking a couple of guessed paths,
// walk the whole payload tree and pick out whichever object looks like a
// profile.
function findDeep<T>(
  payload: unknown,
  matches: (value: Record<string, unknown>) => boolean,
  seen: Set<unknown> = new Set(),
): T | null {
  if (!payload || typeof payload !== "object" || seen.has(payload)) return null;
  seen.add(payload);

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = findDeep<T>(item, matches, seen);
      if (found) return found;
    }
    return null;
  }

  const record = payload as Record<string, unknown>;
  if (matches(record)) return record as T;

  for (const value of Object.values(record)) {
    const found = findDeep<T>(value, matches, seen);
    if (found) return found;
  }
  return null;
}

export function extractLinkedInProfile(payload: unknown): LinkedInProfile | null {
  return findDeep<LinkedInProfile>(
    payload,
    (record) => typeof record.fullName === "string" || typeof record.headline === "string",
  );
}

export const FIT_RESULT_KEY = "path-fit:result";
