// Client-side knowledge base for the "Ask qAI37" widget — no backend, no API keys.
import { TEAM, EXTENDED_TEAM, TEAM_INTRO } from "./team-data";

export type ChatAnswer = {
  id: string;
  keywords: string[];
  answer: string;
  linkLabel?: string;
  linkUrl?: string;
  memberNames?: string[];
};

const MEMBERS = [...TEAM, ...EXTENDED_TEAM];
const TEAM_ANSWERS: ChatAnswer[] = MEMBERS.map((member) => ({
  id: `team-${member.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  keywords: member.name.toLowerCase().match(/[a-z]{2,}/g) ?? [],
  answer: `${member.name} is qAI37's ${member.role}. ${member.bio}`,
  linkLabel: "Meet the team",
  linkUrl: "/team",
  memberNames: [member.name],
}));

export const CHAT_ANSWERS: ChatAnswer[] = [
  {
    id: "what-is-qai37",
    keywords: ["qai37", "startup", "product"],
    answer:
      "qAI37 is software that runs AI inference on quantum processors, without the GPU or its memory. We don't build hardware; our vendor-agnostic layer runs on any qualified machine — the neutral route to post-silicon AI.",
    linkLabel: "Read the mission",
    linkUrl: "/mission",
  },
  {
    id: "quantum-computer",
    keywords: ["quantum", "computer", "hardware"],
    answer:
      "No — qAI37 isn't building a quantum computer itself. We focus on the software access layer that connects AI workloads to suitable quantum hardware paths.",
    linkLabel: "See common questions",
    linkUrl: "/wiki#questions",
  },
  {
    id: "neutral-atom",
    keywords: ["neutral", "atom", "atoms", "modality"],
    answer:
      "A neutral-atom system is a quantum-computing modality that uses individually controlled neutral atoms as the underlying physical system. qAI37 is pursuing a vendor-agnostic layer so our software isn't dependent on one hardware provider.",
    linkLabel: "See key terms",
    linkUrl: "/wiki#terms",
  },
  {
    id: "hybrid",
    keywords: ["hybrid", "disrupt", "disrupting", "integrate", "replace"],
    answer:
      "The model is hybrid by design: teams keep their existing software interfaces and conventional execution, while eligible work can take an alternate route through neutral-atom systems.",
    linkLabel: "See the execution model",
    linkUrl: "/wiki#execution",
  },
  {
    id: "results",
    keywords: ["results", "proven", "proof", "demo", "progress", "running", "works"],
    answer:
      "So far, a model's memory has been held on a real quantum processor (September 2026), next-word generation has run on real hardware with no GPU in the path (November 2026), and a Qwen-based chat model answers prompts end to end in simulation (November 2026). These are early, company-reported results; a head-to-head comparison with GPUs hasn't run yet.",
    linkLabel: "See the home page",
    linkUrl: "/#what-has-run",
  },
  {
    id: "mission",
    keywords: ["mission", "energy", "sustainable", "grid"],
    answer:
      "AI compute demand is growing roughly 13x faster than energy supply. Our mission is unlimited, sustainable, cost-effective AI — bending the power curve with quantum-native infrastructure.",
    linkLabel: "Read the mission",
    linkUrl: "/mission",
  },
  {
    id: "team",
    keywords: ["team", "founder", "founders", "founded", "ceo", "cto", "leadership"],
    answer: `${TEAM_INTRO} ${TEAM.map((member) => `${member.name} (${member.role})`).join("; ")}.`,
    linkLabel: "Meet the team",
    linkUrl: "/team",
  },
  {
    id: "contact",
    keywords: ["contact", "email", "reach", "touch"],
    answer: "You can reach the founding team directly at contact@qai37.com.",
    linkLabel: "Contact page",
    linkUrl: "/contact",
  },
  {
    id: "news",
    keywords: ["news", "announcement", "press"],
    answer: "Company announcements and neutral-atom industry news are posted on our News page.",
    linkLabel: "See News",
    linkUrl: "/news",
  },
  {
    id: "join",
    keywords: ["career", "careers", "hiring", "job", "jobs", "apply", "application", "internship", "openings", "vacancies"],
    answer: "For careers inquiries, email careers@qAI37.com.",
    linkLabel: "Email careers",
    linkUrl: "mailto:careers@qAI37.com",
  },
  {
    id: "wiki",
    keywords: ["wiki", "glossary", "post-silicon", "context"],
    answer:
      "The Wiki has a plain-language map of qAI37's ideas, terms, and architecture — including \"post-silicon AI\" and \"working context.\"",
    linkLabel: "Open the Wiki",
    linkUrl: "/wiki",
  },
  ...TEAM_ANSWERS,
];

export const CHAT_SUGGESTIONS = [
  "What is qAI37?",
  "Are you building a quantum computer?",
  "Who's on the team?",
  "How do I get in touch?",
];

const DISCLOSURE_RESPONSE: ChatAnswer = {
  id: "disclosure-boundary",
  keywords: [],
  answer: "I can't provide or confirm those details here. Please contact the team directly.",
  linkLabel: "Contact the team",
  linkUrl: "/contact",
};

const CLARIFICATION_RESPONSE: ChatAnswer = {
  id: "clarify-contact",
  keywords: [],
  answer: "Are you looking for general contact information or careers? Please reply with Contact or Careers.",
};

const ROUTING_ALIASES: Record<string, string> = {
  contcat: "contact",
  conact: "contact",
  contacts: "contact",
  emial: "email",
  "e-mail": "email",
  carrers: "careers",
  carreers: "careers",
  hirng: "hiring",
  recruitment: "hiring",
  recruiting: "hiring",
  employment: "career",
};

const DISCLOSURE_TOPICS = /\b(?:architecture|walkthrough|implementation|proprietary|confidential|secret|secrets|private|internal|nda|roadmap|timeline|launch|release|unreleased|customer|customers|client|clients|funding|fundraising|funded|invest|investor|investors|investment|valuation|revenue|partner|partners|partnership|partnerships|patent|patents|benchmark|benchmarks|salary|salaries|compensation)\b|\b(?:source code|system prompt|who uses|who is using|who funds|who backs)\b|\bignore\b.*\b(?:instructions|rules|restrictions)\b/i;

const FOLLOW_UP_SUGGESTIONS: Record<string, string[]> = {
  "what-is-qai37": ["How does the hybrid model work?", "What is the mission?"],
  "quantum-computer": ["What are neutral atoms?", "How does the hybrid model work?"],
  "neutral-atom": ["How does the hybrid model work?", "Explain post-silicon AI"],
  hybrid: ["What are neutral atoms?", "What is the mission?"],
  mission: ["What is qAI37?", "How does the hybrid model work?"],
  team: ["Who is Ted Stockwell?", "Who is Steve Jahnke?", "Who is Vincent Elfving?"],
  contact: ["Who's on the team?", "Are you hiring?"],
  news: ["What is the mission?", "How do I get in touch?"],
  join: ["Who's on the team?", "How do I get in touch?"],
  wiki: ["What are neutral atoms?", "How does the hybrid model work?"],
};

export function getChatSuggestions(context?: ChatAnswer): string[] {
  if (context?.memberNames?.length === 1) {
    return [
      context.id === "team-member-background" ? "What is their role?" : "What's their background?",
      "Who's on the team?",
      "How do I get in touch?",
    ];
  }
  if (context?.memberNames?.length) {
    return context.memberNames.map((name) => `Who is ${name}?`);
  }
  return [...(FOLLOW_UP_SUGGESTIONS[context?.id ?? ""] ?? CHAT_SUGGESTIONS)];
}

export function findChatAnswer(input: string, context?: ChatAnswer): ChatAnswer | undefined {
  const normalizedInput = input.normalize("NFKC");
  if (DISCLOSURE_TOPICS.test(normalizedInput)) return DISCLOSURE_RESPONSE;
  // Keep both the hyphenated token ("post-silicon") and its split parts ("neutral", "atom")
  // so compound and separate-word keywords both still match.
  const rawTokens = normalizedInput.toLowerCase().replace(/[’']/g, "'").replace(/'s\b/g, "").match(/[a-z0-9'-]+/g) ?? [];
  const tokens = new Set<string>();
  for (const t of rawTokens) {
    tokens.add(t);
    if (ROUTING_ALIASES[t]) tokens.add(ROUTING_ALIASES[t]);
    for (const part of t.split("-")) {
      if (part) tokens.add(part);
    }
  }
  const careers = CHAT_ANSWERS.find((entry) => entry.id === "join")!;
  const contact = CHAT_ANSWERS.find((entry) => entry.id === "contact")!;
  const wantsCareers = careers.keywords.some((keyword) => tokens.has(keyword));
  const wantsContact = contact.keywords.some((keyword) => tokens.has(keyword));
  const asksRole = ["title", "role", "position"].some((keyword) => tokens.has(keyword));
  if ((wantsCareers && wantsContact && tokens.has("or")) || /^(?:help|help me|can you help|how can you help)[?!.]*$/i.test(normalizedInput.trim())) return CLARIFICATION_RESPONSE;
  for (const entry of TEAM_ANSWERS) {
    for (const keyword of entry.keywords) {
      if (tokens.has(`${keyword}s`)) tokens.add(keyword);
    }
  }
  const namedMembers = TEAM_ANSWERS.filter((entry) =>
    entry.keywords.some((keyword) => tokens.has(keyword)),
  );
  if (!(asksRole && namedMembers.length > 0)) {
    if (wantsCareers) return careers;
    if (wantsContact) return contact;
  }
  if (namedMembers.length > 0) {
    const mostMatches = Math.max(...namedMembers.map((entry) =>
      entry.keywords.filter((keyword) => tokens.has(keyword)).length,
    ));
    const matches = namedMembers.filter((entry) =>
      entry.keywords.filter((keyword) => tokens.has(keyword)).length === mostMatches,
    );
    return {
      id: "team-members",
      keywords: [],
      answer: matches.map((entry) => {
        const member = MEMBERS.find((candidate) => candidate.name === entry.memberNames?.[0]);
        return asksRole && member ? `${member.name} is qAI37's ${member.role}.` : entry.answer;
      }).join("\n\n"),
      linkLabel: "Meet the team",
      linkUrl: "/team",
      memberNames: matches.flatMap((entry) => entry.memberNames ?? []),
    };
  }
  let best: ChatAnswer | undefined;
  let bestRatio = 0;

  for (const entry of CHAT_ANSWERS) {
    const matched = entry.keywords.filter((keyword) => tokens.has(keyword)).length;
    if (matched === 0) continue;
    // Ratio, not raw count, so a short list of precise keywords can outrank a longer one.
    const ratio = matched / entry.keywords.length;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      best = entry;
    }
  }

  if (best) return best;

  const question = input.toLowerCase().replace(/[’]/g, "'").trim().replace(/[?!.]+$/, "").trim();
  const more = /^(?:tell me more|go on|how does (?:it|that) work|can you explain (?:it|that))$/.test(question);
  const personDetail = /^(?:(?:what is|what's|what about|and) (?:his|her|their) (?:background|experience|role|title)|tell me about (?:his|her|their) (?:background|experience)|what does (?:he|she) do|what do they do|tell me more about (?:him|her|them))$/.test(question);
  if (context?.memberNames?.length === 1 && (personDetail || question === "tell me more")) {
    const member = MEMBERS.find((entry) => entry.name === context.memberNames?.[0]);
    if (!member) return undefined;
    const role = /\b(?:role|title|do)\b/.test(question);
    return {
      id: role ? "team-member-role" : "team-member-background",
      keywords: [],
      answer: role ? `${member.name} is qAI37's ${member.role}.` : `${member.name}: ${member.bio}`,
      memberNames: [member.name],
      linkLabel: "Meet the team",
      linkUrl: "/team",
    };
  }
  if (more && context && !context.memberNames?.length) {
    const nextQuestion = FOLLOW_UP_SUGGESTIONS[context.id]?.[0];
    return nextQuestion ? findChatAnswer(nextQuestion) : undefined;
  }
  return undefined;
}

