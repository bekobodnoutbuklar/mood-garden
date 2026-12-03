"use client";

import { useState, useEffect, useCallback } from "react";
import { type MoodEntry, MOOD_MAP } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchMoodEntries } from "@/lib/store";

export default function CalendarPage() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  const loadData = useCallback(async () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).toISOString().split("T")[0];
    const lastDay = new Date(year, month + 1, 0).toISOString().split("T")[0];

    const all = await fetchMoodEntries();
    setEntries(all.filter((e) => e.date >= firstDay && e.date <= lastDay));
  }, [currentDate]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());

  const weeks: (Date | null)[][] = [];
  const currentDay = new Date(startDate);
  while (currentDay <= lastDayOfMonth || weeks.length === 0) {
    const week: (Date | null)[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(currentDay.getMonth() === month ? new Date(currentDay) : null);
      currentDay.setDate(currentDay.getDate() + 1);
    }
    weeks.push(week);
    if (currentDay > lastDayOfMonth && week.every((d) => d === null)) break;
    if (weeks.length > 6) break;
  }

  const monthNames = [
    "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
    "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr",
  ];
  const dayNames = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];

  function getEntryForDate(date: Date): MoodEntry | undefined {
    const dateStr = date.toISOString().split("T")[0];
    return entries.find((e) => e.date === dateStr);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold">Kalendar 📅</h1>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              {monthNames[month]} {year}
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {dayNames.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-muted-foreground py-2">
                {d}
              </div>
            ))}
            {weeks.flat().map((date, i) => {
              if (!date) return <div key={`empty-${i}`} className="aspect-square" />;
              const entry = getEntryForDate(date);
              const isToday = date.toISOString().split("T")[0] === new Date().toISOString().split("T")[0];
              return (
                <div
                  key={date.toISOString()}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-all hover:scale-105 ${
                    isToday ? "ring-2 ring-purple-400" : ""
                  } ${entry ? "bg-white dark:bg-zinc-800 shadow-sm" : ""}`}
                  title={entry ? `${MOOD_MAP[entry.mood].label}${entry.note ? `: ${entry.note}` : ""}` : String(date.getDate())}
                >
                  <span className="text-xs text-muted-foreground">{date.getDate()}</span>
                  {entry && (
                    <span className="text-base sm:text-lg">{MOOD_MAP[entry.mood].emoji}</span>
                  )}
                  {entry && (
                    <div
                      className="h-1 w-6 rounded-full mt-0.5"
                      style={{ backgroundColor: MOOD_MAP[entry.mood].color }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Oylik xulosa</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-2">
            {Object.entries(MOOD_MAP).map(([key, info]) => {
              const count = entries.filter((e) => e.mood === key).length;
              return (
                <div key={key} className="text-center rounded-lg bg-muted/30 p-3">
                  <span className="text-xl">{info.emoji}</span>
                  <p className="text-lg font-bold mt-1">{count}</p>
                  <p className="text-xs text-muted-foreground">{info.label}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}