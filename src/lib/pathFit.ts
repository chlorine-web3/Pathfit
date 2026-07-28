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
  character: RoleArchetype;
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
    keywords: [
      "software", "developer", "engineer", "programming", "backend", "frontend", "full stack", "fullstack",
      "coding", "web development", "mobile development", "api", "github", "software engineer", "programmer",
      "pengembang perangkat lunak", "pemrograman", "perangkat lunak",
    ],
  },
  {
    key: "data-analyst",
    role: "Data Analyst / Data Scientist",
    tagline: "Finds the story hiding inside the numbers.",
    personality: "Detail-oriented, analytical, and driven by evidence over opinion.",
    keywords: [
      "data", "analytics", "sql", "machine learning", "data science", "statistics", "data analyst",
      "data visualization", "power bi", "tableau", "big data", "data mining",
      "analisis data", "ilmu data", "statistik",
    ],
  },
  {
    key: "product-manager",
    role: "Product Manager",
    tagline: "Turns a rough idea into something people actually want.",
    personality: "Big-picture thinker who balances user needs with business goals.",
    keywords: [
      "product manager", "product owner", "roadmap", "product strategy", "product management",
      "user stories", "mvp", "manajer produk", "strategi produk",
    ],
  },
  {
    key: "project-manager",
    role: "Project Manager",
    tagline: "Keeps every moving piece on schedule.",
    personality: "Organized, calm under pressure, and great at herding cats.",
    keywords: [
      "project manager", "scrum", "agile", "pmp", "project coordination", "project management",
      "gantt", "kanban", "manajer proyek", "koordinasi proyek", "manajemen proyek",
    ],
  },
  {
    key: "ui-ux-designer",
    role: "UI/UX Designer",
    tagline: "Makes complicated things feel simple to use.",
    personality: "Empathetic, visual, and obsessed with the small details users notice.",
    keywords: [
      "ui", "ux", "designer", "figma", "ux design", "user interface", "user experience", "wireframe",
      "prototyping", "usability", "desainer antarmuka", "pengalaman pengguna",
    ],
  },
  {
    key: "marketing-specialist",
    role: "Marketing Specialist",
    tagline: "Gets the right message in front of the right people.",
    personality: "Creative, persuasive, and always testing what resonates.",
    keywords: [
      "marketing", "seo", "campaign", "brand", "social media", "digital marketing", "content marketing",
      "google ads", "branding", "pemasaran", "kampanye", "media sosial",
    ],
  },
  {
    key: "sales-executive",
    role: "Sales Executive",
    tagline: "Turns conversations into partnerships.",
    personality: "Confident, relationship-driven, and comfortable hearing no.",
    keywords: [
      "sales", "account executive", "business development", "revenue", "negotiation", "client acquisition",
      "sales target", "penjualan", "pengembangan bisnis", "target penjualan",
    ],
  },
  {
    key: "business-analyst",
    role: "Business Analyst",
    tagline: "Bridges what the business needs with what gets built.",
    personality: "Inquisitive, structured, and fluent in translating between both sides.",
    keywords: [
      "business analyst", "requirements", "process improvement", "stakeholder", "business process",
      "gap analysis", "sop", "analis bisnis", "proses bisnis", "pemangku kepentingan",
    ],
  },
  {
    key: "hr-specialist",
    role: "HR Specialist",
    tagline: "Makes sure the people side of the company actually works.",
    personality: "Discreet, people-first, and steady in a difficult conversation.",
    keywords: [
      "human resources", "recruiter", "recruiting", "talent acquisition", "hr ", "employee relations",
      "onboarding", "payroll", "sumber daya manusia", "perekrutan", "rekrutmen",
    ],
  },
  {
    key: "content-writer",
    role: "Content Writer / Editor",
    tagline: "Turns a blank page into something worth reading.",
    personality: "Precise with words, curious by default, deadline-driven.",
    keywords: [
      "content", "copywriter", "editor", "writer", "journalism", "blog", "storytelling", "editorial",
      "penulis konten", "penulis", "jurnalistik",
    ],
  },
  {
    key: "finance-accounting",
    role: "Finance / Accounting",
    tagline: "Keeps the numbers honest down to the last cent.",
    personality: "Careful, rule-following, and calm even when the books don't balance yet.",
    keywords: [
      "finance", "accounting", "accountant", "audit", "financial analyst", "accounting cycle", "journal entries",
      "financial reporting", "bookkeeping", "reconciliation", "tax", "general ledger",
      "akuntansi", "pembukuan", "laporan keuangan", "pajak", "rekonsiliasi",
    ],
  },
  {
    key: "customer-support",
    role: "Customer Support",
    tagline: "The first (and best) impression when something goes wrong.",
    personality: "Patient, clear communicator, genuinely likes solving people's problems.",
    keywords: [
      "customer support", "customer service", "support specialist", "helpdesk", "technical support",
      "customer satisfaction", "layanan pelanggan", "dukungan pelanggan",
    ],
  },
  {
    key: "graphic-designer",
    role: "Graphic Designer",
    tagline: "Turns a concept into something people actually look at twice.",
    personality: "Visual, expressive, and particular about spacing nobody else notices.",
    keywords: [
      "graphic design", "graphic designer", "illustrator", "photoshop", "visual design", "typography",
      "adobe illustrator", "desain grafis", "ilustrator",
    ],
  },
  {
    key: "operations-logistics",
    role: "Operations / Supply Chain",
    tagline: "Keeps things moving from warehouse to doorstep.",
    personality: "Systematic, unflappable, and allergic to bottlenecks.",
    keywords: [
      "operations", "logistics", "supply chain", "warehouse", "inventory", "procurement", "distribution",
      "operasional", "logistik", "rantai pasok", "gudang",
    ],
  },
  {
    key: "it-support",
    role: "IT Support / System Administrator",
    tagline: "Keeps the lights on when the network won't.",
    personality: "Calm under a blinking red light, methodical, and a natural troubleshooter.",
    keywords: [
      "it support", "system administrator", "sysadmin", "network administrator", "troubleshooting",
      "hardware", "server", "active directory", "dukungan ti", "administrator jaringan", "administrator sistem",
    ],
  },
  {
    key: "quality-assurance",
    role: "Quality Assurance",
    tagline: "Finds the bug before the user does.",
    personality: "Skeptical by habit, thorough, and quietly satisfied by a clean test run.",
    keywords: [
      "quality assurance", "qa", "quality control", "tester", "test case", "bug tracking", "software testing",
      "automation testing", "penjamin mutu", "kontrol kualitas", "penguji",
    ],
  },
  {
    key: "legal-compliance",
    role: "Legal / Compliance",
    tagline: "Reads the fine print so nobody else has to worry about it.",
    personality: "Precise, risk-aware, and comfortable saying no when it matters.",
    keywords: [
      "legal", "compliance", "contract", "regulatory", "paralegal", "legal counsel", "corporate law",
      "litigation", "hukum", "kepatuhan", "kontrak", "regulasi",
    ],
  },
  {
    key: "teacher-trainer",
    role: "Teacher / Trainer",
    tagline: "Makes a hard idea click for someone else.",
    personality: "Patient, clear, and energized by watching something land.",
    keywords: [
      "teacher", "trainer", "educator", "instructor", "curriculum", "lesson plan", "teaching", "training",
      "tutor", "guru", "pengajar", "pelatih", "kurikulum",
    ],
  },
  {
    key: "administrative-staff",
    role: "Administrative Staff",
    tagline: "Keeps the office running without anyone noticing the effort.",
    personality: "Organized, dependable, and good at juggling five things quietly.",
    keywords: [
      "administrative", "admin staff", "office administration", "data entry", "filing", "scheduling",
      "correspondence", "administrasi", "staf admin", "tata usaha",
    ],
  },
  {
    key: "public-relations",
    role: "Public Relations / Communications",
    tagline: "Shapes how the outside world sees the story.",
    personality: "Articulate, calm in a crisis, and careful with every word that goes out.",
    keywords: [
      "public relations", "communications", "media relations", "press release", "corporate communications",
      "spokesperson", "humas", "hubungan masyarakat", "siaran pers",
    ],
  },
  {
    key: "research-analyst",
    role: "Research Analyst",
    tagline: "Answers the question properly instead of quickly.",
    personality: "Rigorous, curious, and suspicious of conclusions drawn too fast.",
    keywords: [
      "research", "researcher", "research analyst", "survey", "literature review", "qualitative research",
      "quantitative research", "riset", "peneliti", "penelitian",
    ],
  },
  {
    key: "management-consultant",
    role: "Management Consultant",
    tagline: "Walks into a messy problem and leaves with a plan.",
    personality: "Structured thinker, comfortable with ambiguity, persuasive under pressure.",
    keywords: [
      "consultant", "consulting", "strategy consultant", "advisory", "client engagement", "business strategy",
      "konsultan", "strategi bisnis", "penasihat",
    ],
  },
];

// Shown when no archetype's keywords overlap with the profile text at all —
// an honest "we don't have a read on this" result rather than a dead end.
export const OTHER_ARCHETYPE: RoleArchetype = {
  key: "other",
  role: "Other / General",
  tagline: "Doesn't clearly match any of the roles we track yet.",
  personality:
    "Your headline and about section didn't share enough language with the roles in our list to call a match. That's a gap in what we could read, not a verdict on you — adding more detail about what you actually do could sharpen this.",
  keywords: [],
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Short tokens (<=3 chars, e.g. "ui", "hr", "qa") need word boundaries or
// they false-positive inside unrelated words (e.g. "ui" inside "quiet").
// Longer tokens keep plain substring matching, which is intentionally
// suffix-tolerant (e.g. "engineer" also catches "engineering").
function containsToken(profileText: string, token: string): boolean {
  if (token.length <= 3) {
    return new RegExp(`\\b${escapeRegExp(token)}\\b`).test(profileText);
  }
  return profileText.includes(token);
}

const STOPWORDS = new Set(["and", "dan", "the", "of", "a", "an", "in", "on", "for", "to", "di", "ke", "yang"]);

// A keyword is "found" if its significant words all appear somewhere in the
// profile text — not necessarily as one exact adjacent phrase. This is a
// looser definition of "matched" than requiring the literal phrase, so
// fewer profiles fall through to the no-signal "Other" result, while every
// match is still a real word actually present in the profile.
function keywordMatches(profileText: string, keyword: string): boolean {
  const tokens = keyword
    .split(" ")
    .map((token) => token.trim())
    .filter((token) => token.length > 0 && !STOPWORDS.has(token));
  if (tokens.length === 0) return false;
  return tokens.every((token) => containsToken(profileText, token));
}

export function analyzeFit(profile: LinkedInProfile | null): FitAnalysis {
  const headline = profile?.headline?.trim() || null;
  const about = profile?.about ?? "";
  const profileText = `${headline ?? ""} ${about}`.toLowerCase();

  const scored = ROLE_ARCHETYPES.map((archetype) => {
    const matchedKeywordList = archetype.keywords.filter((keyword) => keywordMatches(profileText, keyword));
    // Derived directly from the same keyword count the ranking uses — not a
    // separately invented confidence number.
    const matchPercent = Math.min(100, Math.round((matchedKeywordList.length / archetype.keywords.length) * 100));
    return { archetype, matchedKeywordList, matchedKeywords: matchedKeywordList.length, matchPercent };
  })
    .filter((match) => match.matchedKeywords > 0)
    .sort((a, b) => b.matchedKeywords - a.matchedKeywords);

  const best = scored[0] ?? null;
  const character = best?.archetype ?? OTHER_ARCHETYPE;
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
