export interface LinkedInProfile {
  profileUrl?: string;
  fullName?: string;
  headline?: string;
  location?: string;
  connections?: string;
  profilePictureUrl?: string;
  about?: string;
}

export interface RoleMatch {
  role: string;
  score: number;
  reason: string;
}

export interface FitAnalysis {
  summary: string;
  recommendations: RoleMatch[];
}

const ROLE_KEYWORDS: { role: string; keywords: string[] }[] = [
  { role: "Software Engineer", keywords: ["software", "developer", "engineer", "programming", "backend", "frontend", "full stack", "fullstack"] },
  { role: "Data Analyst / Data Scientist", keywords: ["data", "analytics", "sql", "machine learning", "data science", "statistics"] },
  { role: "Product Manager", keywords: ["product manager", "product owner", "roadmap", "product strategy"] },
  { role: "Project Manager", keywords: ["project manager", "scrum", "agile", "pmp", "project coordination"] },
  { role: "UI/UX Designer", keywords: ["ui", "ux", "designer", "figma", "ux design", "user interface"] },
  { role: "Marketing Specialist", keywords: ["marketing", "seo", "campaign", "brand", "social media"] },
  { role: "Sales Executive", keywords: ["sales", "account executive", "business development", "revenue"] },
  { role: "Business Analyst", keywords: ["business analyst", "requirements", "process improvement", "stakeholder"] },
  { role: "HR Specialist", keywords: ["human resources", "recruiter", "recruiting", "talent acquisition", "hr "] },
  { role: "Content Writer / Editor", keywords: ["content", "copywriter", "editor", "writer", "journalism"] },
  { role: "Finance / Accounting", keywords: ["finance", "accounting", "accountant", "audit", "financial analyst"] },
  { role: "Customer Support", keywords: ["customer support", "customer service", "support specialist", "helpdesk"] },
];

export function analyzeFit(profile: LinkedInProfile | null): FitAnalysis {
  const profileText = `${profile?.headline ?? ""} ${profile?.about ?? ""}`.toLowerCase();

  const recommendations: RoleMatch[] = ROLE_KEYWORDS.map(({ role, keywords }) => {
    const score = keywords.filter((keyword) => profileText.includes(keyword)).length;
    return {
      role,
      score,
      reason: "Matches keywords in your LinkedIn headline/about",
    };
  })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const nameOrYou = profile?.fullName ?? "You";
  const summary = profile?.headline
    ? `${nameOrYou} currently presents as "${profile.headline}".`
    : `${nameOrYou}'s LinkedIn profile doesn't have a headline set.`;

  return { summary, recommendations };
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
