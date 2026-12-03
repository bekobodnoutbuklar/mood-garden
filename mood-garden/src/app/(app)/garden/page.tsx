"use client";

import { useState, useEffect, useCallback } from "react";
import { type MoodEntry, type SecretEntry, type Mood, MOOD_MAP } from "@/lib/types";
import { MoodSelector } from "@/components/garden/MoodSelector";
import { GardenCanvas } from "@/components/garden/GardenCanvas";
import { QuoteCard } from "@/components/garden/QuoteCard";
import { SecretGardenModal } from "@/components/garden/SecretGardenModal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Flame } from "lucide-react";
import { fetchMoodEntries, fetchSecretEntries, upsertMoodEntry, upsertSecretEntry, isSupabaseConfigured } from "@/lib/store";
import { getStreak } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function GardenPage() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [secrets, setSecrets] = useState<SecretEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [todayEntry, setTodayEntry] = useState<MoodEntry | null>(null);
  const [streak, setStreak] = useState(0);
  const router = useRouter();

  const today = new Date().toISOString().split("T")[0];

  const loadData = useCallback(async () => {
    const [moodData, secretData] = await Promise.all([fetchMoodEntries(), fetchSecretEntries()]);
    setEntries(moodData);
    setSecrets(secretData);

    const todayMood = moodData.find((e) => e.date === today);
    setTodayEntry(todayMood || null);
    if (todayMood) {
      setSelectedMood(todayMood.mood);
      setNote(todayMood.note || "");
    }
    setStreak(getStreak(moodData));
  }, [today]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleSaveMood() {
    if (!selectedMood) return;
    setLoading(true);
    try {
      const updated = await upsertMoodEntry({ date: today, mood: selectedMood, note: note || null });
      setEntries(updated);
      setTodayEntry(updated.find((e) => e.date === today) || null);
      setStreak(getStreak(updated));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveSecret(text: string) {
    try {
      const updated = await upsertSecretEntry(today, text);
      setSecrets(updated);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Xatolik yuz berdi");
    }
  }

  async function handleSignOut() {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.refresh();
    }
    router.push("/");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Salom! 🌺
          </h1>
          <p className="text-muted-foreground mt-1">
            Bugun o'z kayfiyatingizni qayd eting
          </p>
        </div>
        <div className="flex items-center gap-3">
          {streak > 0 && (
            <Badge variant="secondary" className="h-8 px-3 gap-1.5">
              <Flame className="h-4 w-4 text-orange-500" />
              {streak} kun ketma-ket
            </Badge>
          )}
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            Chiqish
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GardenCanvas entries={entries} secrets={secrets} />

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Bugungi kayfiyatingiz</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MoodSelector selected={selectedMood} onSelect={setSelectedMood} />

              {selectedMood && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{MOOD_MAP[selectedMood].emoji}</span>
                    <span className="font-medium">{MOOD_MAP[selectedMood].label}</span>
                    <div
                      className="h-2 w-16 rounded-full"
                      style={{ backgroundColor: MOOD_MAP[selectedMood].color }}
                    />
                  </div>
                  <Textarea
                    placeholder="Izoh qoldiring (ixtiyoriy)..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    className="resize-none"
                  />
                  <Button
                    onClick={handleSaveMood}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : todayEntry ? (
                      "Yangilash"
                    ) : (
                      "Saqlash va gul yaratish"
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <QuoteCard />
          <SecretGardenModal
            onSave={handleSaveSecret}
            existingSecret={secrets.find((s) => s.date === today)?.secret_text}
          />

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Oxirgi kunlar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {entries.slice(0, 7).map((e) => (
                  <div
                    key={e.id}
                    className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-lg">{MOOD_MAP[e.mood].emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{MOOD_MAP[e.mood].label}</p>
                      <p className="text-xs text-muted-foreground">{e.date}</p>
                    </div>
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: MOOD_MAP[e.mood].color }}
                    />
                  </div>
                ))}
                {entries.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Hali yozuvlar yo'q
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}