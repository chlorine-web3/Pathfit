export interface LinkedInProfile {
  profileUrl?: string;
  fullName?: string;
  headline?: string;
  location?: string;
  connections?: string;
  profilePictureUrl?: string;
  about?: string;
}

export interface LinkedInExperience {
  jobTitle?: string;
  companyName?: string;
  dates?: string;
  location?: string;
  description?: string;
}

export interface RoleMatch {
  role: string;
  score: number;
  matchedTitles: string[];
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
  { role: "UI/UX Designer", keywords: ["ui", "ux", "designer", "figma", "user experience", "user interface"] },
  { role: "Marketing Specialist", keywords: ["marketing", "seo", "campaign", "brand", "social media"] },
  { role: "Sales Executive", keywords: ["sales", "account executive", "business development", "revenue"] },
  { role: "Business Analyst", keywords: ["business analyst", "requirements", "process improvement", "stakeholder"] },
  { role: "HR Specialist", keywords: ["human resources", "recruiter", "recruiting", "talent acquisition", "hr "] },
  { role: "Content Writer / Editor", keywords: ["content", "copywriter", "editor", "writer", "journalism"] },
  { role: "Finance / Accounting", keywords: ["finance", "accounting", "accountant", "audit", "financial analyst"] },
  { role: "Customer Support", keywords: ["customer support", "customer service", "support specialist", "helpdesk"] },
];

function experienceText(exp: LinkedInExperience): string {
  return `${exp.jobTitle ?? ""} ${exp.description ?? ""}`.toLowerCase();
}

export function analyzeFit(
  profile: LinkedInProfile | null,
  experiences: LinkedInExperience[],
): FitAnalysis {
  const profileText = `${profile?.headline ?? ""} ${profile?.about ?? ""}`.toLowerCase();
  const expTexts = experiences.map(experienceText);

  const recommendations: RoleMatch[] = ROLE_KEYWORDS.map(({ role, keywords }) => {
    let score = 0;
    const matchedTitles: string[] = [];

    for (const keyword of keywords) {
      if (profileText.includes(keyword)) score += 1;
    }

    experiences.forEach((exp, i) => {
      const hit = keywords.some((keyword) => expTexts[i].includes(keyword));
      if (hit) {
        score += 1;
        if (exp.jobTitle) matchedTitles.push(exp.jobTitle);
      }
    });

    const reason =
      matchedTitles.length > 0
        ? `Matches your experience as ${matchedTitles.slice(0, 2).join(" and ")}`
        : "Matches keywords in your LinkedIn headline/about";

    return { role, score, matchedTitles: [...new Set(matchedTitles)], reason };
  })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const latest = experiences[0];
  const yearsOfExperience = experiences.length;
  const nameOrYou = profile?.fullName ?? "You";

  const summaryParts = [
    profile?.headline
      ? `${nameOrYou} currently presents as "${profile.headline}".`
      : `${nameOrYou}'s LinkedIn profile doesn't have a headline set.`,
    latest?.jobTitle && latest?.companyName
      ? `Most recent role: ${latest.jobTitle} at ${latest.companyName}.`
      : null,
    yearsOfExperience > 0
      ? `Profile lists ${yearsOfExperience} experience ${yearsOfExperience === 1 ? "entry" : "entries"} on LinkedIn.`
      : "No experience entries were found on the profile.",
  ].filter(Boolean);

  return {
    summary: summaryParts.join(" "),
    recommendations,
  };
}

// readApprovedData() returns { scope, data }; when multiple scopes are
// granted together the payload may nest each scope's data under its own key,
// or hand back a single scope's shape directly, so both are checked.
export function extractLinkedInProfile(payload: unknown): LinkedInProfile | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;

  if (typeof record.fullName === "string" || typeof record.headline === "string") {
    return record as LinkedInProfile;
  }

  if (record["linkedin.profile"] && typeof record["linkedin.profile"] === "object") {
    return record["linkedin.profile"] as LinkedInProfile;
  }

  if (record.data && typeof record.data === "object") {
    return extractLinkedInProfile(record.data);
  }

  return null;
}

export function extractLinkedInExperiences(payload: unknown): LinkedInExperience[] {
  if (!payload || typeof payload !== "object") return [];
  const record = payload as Record<string, unknown>;

  if (Array.isArray(record.experiences)) {
    return record.experiences as LinkedInExperience[];
  }

  const nestedScope = record["linkedin.experience"];
  if (nestedScope && typeof nestedScope === "object") {
    return extractLinkedInExperiences(nestedScope);
  }

  if (record.data && typeof record.data === "object") {
    return extractLinkedInExperiences(record.data);
  }

  return [];
}
