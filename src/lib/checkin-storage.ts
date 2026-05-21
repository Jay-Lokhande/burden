import type { CheckInEntry, CheckInTrendPoint, CheckInWeight } from "@/types/checkin";

export const CHECKINS_STORAGE_KEY = "kuch_checkins";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function isCheckInEntry(value: unknown): value is CheckInEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Record<string, unknown>;
  const weight = entry.weight;
  return (
    typeof entry.date === "string" &&
    typeof entry.createdAt === "string" &&
    typeof weight === "number" &&
    weight >= 1 &&
    weight <= 5
  );
}

function readAll(): CheckInEntry[] {
  if (!isBrowser()) return [];

  try {
    const raw = localStorage.getItem(CHECKINS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCheckInEntry);
  } catch {
    return [];
  }
}

function writeAll(entries: CheckInEntry[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(CHECKINS_STORAGE_KEY, JSON.stringify(entries));
}

export function toDateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function getCheckIns(): CheckInEntry[] {
  return readAll().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getTodayCheckIn(): CheckInEntry | null {
  const today = toDateKey();
  return getCheckIns().find((entry) => entry.date === today) ?? null;
}

export function saveCheckIn(weight: CheckInWeight, date = new Date()): CheckInEntry {
  const dateKey = toDateKey(date);
  const entries = readAll().filter((entry) => entry.date !== dateKey);

  const entry: CheckInEntry = {
    date: dateKey,
    weight,
    createdAt: new Date().toISOString(),
  };

  entries.unshift(entry);
  writeAll(entries);
  return entry;
}

export function getLast7DaysTrend(): CheckInTrendPoint[] {
  const entries = readAll();
  const byDate = new Map(entries.map((e) => [e.date, e.weight]));
  const points: CheckInTrendPoint[] = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const key = toDateKey(date);
    points.push({
      date: key,
      label: date.toLocaleDateString(undefined, { weekday: "short" }),
      weight: byDate.get(key),
    });
  }

  return points;
}

export function getAverageWeightLast7Days(): number | null {
  const trend = getLast7DaysTrend();
  const weights = trend.map((p) => p.weight).filter((w): w is CheckInWeight => !!w);
  if (weights.length === 0) return null;
  return weights.reduce((sum, w) => sum + w, 0) / weights.length;
}
