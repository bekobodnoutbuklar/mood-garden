"use client";

import { createClient } from "@/lib/supabase/client";
import { type MoodEntry, type SecretEntry, type Mood } from "@/lib/types";
import * as demo from "@/lib/demo-store";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function fetchMoodEntries(): Promise<MoodEntry[]> {
  if (!isSupabaseConfigured()) return demo.getMoodEntries();
  const supabase = createClient();
  const { data } = await supabase
    .from("mood_entries")
    .select("*")
    .order("date", { ascending: false });
  return data || [];
}

export async function upsertMoodEntry(entry: {
  date: string;
  mood: Mood;
  note: string | null;
}): Promise<MoodEntry[]> {
  if (!isSupabaseConfigured()) {
    return demo.saveMoodEntry({ user_id: "demo", ...entry });
  }
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Foydalanuvchi topilmadi");
  const { data: existing } = await supabase
    .from("mood_entries")
    .select("id")
    .eq("date", entry.date)
    .maybeSingle();
  if (existing) {
    await supabase
      .from("mood_entries")
      .update({ mood: entry.mood, note: entry.note })
      .eq("id", existing.id);
  } else {
    await supabase
      .from("mood_entries")
      .insert({ user_id: user.id, ...entry });
  }
  return fetchMoodEntries();
}

export async function fetchSecretEntries(): Promise<SecretEntry[]> {
  if (!isSupabaseConfigured()) return demo.getSecretEntries();
  const supabase = createClient();
  const { data } = await supabase
    .from("secret_garden")
    .select("*")
    .order("date", { ascending: false });
  return data || [];
}

export async function upsertSecretEntry(date: string, text: string): Promise<SecretEntry[]> {
  if (!isSupabaseConfigured()) {
    return demo.saveSecretEntry(date, text);
  }
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Foydalanuvchi topilmadi");
  const { data: existing } = await supabase
    .from("secret_garden")
    .select("id")
    .eq("date", date)
    .maybeSingle();
  if (existing) {
    await supabase
      .from("secret_garden")
      .update({ secret_text: text })
      .eq("id", existing.id);
  } else {
    await supabase
      .from("secret_garden")
      .insert({ user_id: user.id, date, secret_text: text });
  }
  return fetchSecretEntries();
}