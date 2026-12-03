"use client";

import { type MoodEntry, type SecretEntry, type Mood } from "@/lib/types";

const MOOD_KEY = "mood_garden_entries";
const SECRET_KEY = "mood_garden_secrets";

function read<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function write<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function getMoodEntries(): MoodEntry[] {
  return read<MoodEntry>(MOOD_KEY);
}

export function saveMoodEntry(entry: Omit<MoodEntry, "id" | "created_at">): MoodEntry[] {
  const entries = read<MoodEntry>(MOOD_KEY);
  const existing = entries.find((e) => e.date === entry.date);
  let updated: MoodEntry[];
  if (existing) {
    updated = entries.map((e) =>
      e.id === existing.id ? { ...e, mood: entry.mood, note: entry.note } : e
    );
  } else {
    const newEntry: MoodEntry = {
      ...entry,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    updated = [...entries, newEntry];
  }
  write(MOOD_KEY, updated);
  return updated;
}

export function getSecretEntries(): SecretEntry[] {
  return read<SecretEntry>(SECRET_KEY);
}

export function saveSecretEntry(date: string, text: string): SecretEntry[] {
  const secrets = read<SecretEntry>(SECRET_KEY);
  const existing = secrets.find((s) => s.date === date);
  let updated: SecretEntry[];
  if (existing) {
    updated = secrets.map((s) =>
      s.id === existing.id ? { ...s, secret_text: text } : s
    );
  } else {
    updated = [
      ...secrets,
      { id: crypto.randomUUID(), user_id: "demo", date, secret_text: text, created_at: new Date().toISOString() },
    ];
  }
  write(SECRET_KEY, updated);
  return updated;
}

export function getStreak(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0;
  const dates = new Set(entries.map((e) => e.date));
  let count = 0;
  const d = new Date();
  while (dates.has(d.toISOString().split("T")[0])) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

export type { Mood };