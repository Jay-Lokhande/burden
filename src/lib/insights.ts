import { getVents } from "@/lib/storage";
import type { StoredVent } from "@/types/vent";

export interface Insight {
  id: string;
  text: string;
}

const THEME_PATTERNS: { id: string; label: string; keywords: string[] }[] = [
  {
    id: "career",
    label: "Career stress",
    keywords: [
      "work",
      "job",
      "boss",
      "career",
      "office",
      "coworker",
      "colleague",
      "meeting",
      "deadline",
      "promotion",
      "salary",
      "manager",
    ],
  },
  {
    id: "relationships",
    label: "Relationships",
    keywords: [
      "friend",
      "family",
      "partner",
      "relationship",
      "love",
      "mom",
      "dad",
      "parent",
      "sibling",
      "breakup",
      "marriage",
    ],
  },
  {
    id: "self",
    label: "Personal wellbeing",
    keywords: [
      "anxious",
      "anxiety",
      "tired",
      "overwhelmed",
      "lonely",
      "sad",
      "stress",
      "stressed",
      "exhausted",
      "burnout",
    ],
  },
  {
    id: "health",
    label: "Health",
    keywords: ["health", "sick", "sleep", "insomnia", "body", "pain", "doctor"],
  },
];

function countThisWeek(vents: StoredVent[]): number {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  weekAgo.setHours(0, 0, 0, 0);

  return vents.filter((vent) => new Date(vent.createdAt) >= weekAgo).length;
}

function getTimeOfDayInsight(vents: StoredVent[]): Insight | null {
  if (vents.length < 3) return null;

  const buckets = { morning: 0, afternoon: 0, evening: 0, night: 0 };

  for (const vent of vents) {
    const hour = new Date(vent.createdAt).getHours();
    if (hour >= 5 && hour < 12) buckets.morning++;
    else if (hour >= 12 && hour < 17) buckets.afternoon++;
    else if (hour >= 17 && hour < 22) buckets.evening++;
    else buckets.night++;
  }

  const total = vents.length;
  const entries = Object.entries(buckets).sort((a, b) => b[1] - a[1]);
  const [top, count] = entries[0];

  if (count / total < 0.45) return null;

  const labels: Record<string, string> = {
    morning: "Most vents happen in the morning.",
    afternoon: "Most vents happen in the afternoon.",
    evening: "Most vents happen in the evening.",
    night: "Most vents happen late at night.",
  };

  return { id: "time-of-day", text: labels[top] };
}

function getThemeInsight(vents: StoredVent[]): Insight | null {
  if (vents.length < 2) return null;

  const scores = new Map<string, number>();

  for (const vent of vents) {
    const lower = vent.text.toLowerCase();
    for (const theme of THEME_PATTERNS) {
      const hits = theme.keywords.filter((word) => lower.includes(word)).length;
      if (hits > 0) {
        scores.set(theme.id, (scores.get(theme.id) ?? 0) + hits);
      }
    }
  }

  if (scores.size === 0) return null;

  const sorted = [...scores.entries()].sort((a, b) => b[1] - a[1]);
  const [topId, topScore] = sorted[0];
  if (topScore < 2) return null;

  const theme = THEME_PATTERNS.find((t) => t.id === topId);
  if (!theme) return null;

  return {
    id: "theme",
    text: `${theme.label} appeared most.`,
  };
}

export function generateInsights(vents?: StoredVent[]): Insight[] {
  const data = vents ?? getVents();
  const insights: Insight[] = [];

  const weekCount = countThisWeek(data);
  if (weekCount > 0) {
    insights.push({
      id: "week-count",
      text: `You wrote ${weekCount} time${weekCount === 1 ? "" : "s"} this week.`,
    });
  }

  const timeInsight = getTimeOfDayInsight(data);
  if (timeInsight) insights.push(timeInsight);

  const themeInsight = getThemeInsight(data);
  if (themeInsight) insights.push(themeInsight);

  return insights.slice(0, 3);
}
