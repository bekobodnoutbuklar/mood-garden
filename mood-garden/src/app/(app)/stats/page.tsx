"use client";

import { useState, useEffect, useCallback } from "react";
import { type MoodEntry, MOODS, MOOD_MAP } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from "recharts";
import { getStreak } from "@/lib/demo-store";
import { fetchMoodEntries } from "@/lib/store";

export default function StatsPage() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [streak, setStreak] = useState(0);

  const loadData = useCallback(async () => {
    const data = await fetchMoodEntries();
    setEntries(data);
    setStreak(getStreak(data));
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function getLast7Days() {
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const entry = entries.find((e) => e.date === dateStr);
      const dayName = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"][d.getDay()];
      result.push({
        name: dayName,
        date: dateStr,
        mood: entry?.mood || null,
        moodLabel: entry ? MOOD_MAP[entry.mood].label : "Yo'q",
        value: entry ? MOODS.findIndex((m) => m.value === entry.mood) + 1 : 0,
      });
    }
    return result;
  }

  function getLast30Days() {
    const result = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const entry = entries.find((e) => e.date === dateStr);
      result.push({
        name: `${d.getDate()}/${d.getMonth() + 1}`,
        mood: entry?.mood || null,
        value: entry ? MOODS.findIndex((m) => m.value === entry.mood) + 1 : 0,
      });
    }
    return result;
  }

  function getMoodDistribution() {
    return MOODS.map((m) => ({
      name: m.label,
      value: entries.filter((e) => e.mood === m.value).length,
      color: m.color,
    }));
  }

  const weekData = getLast7Days();
  const monthData = getLast30Days();
  const distribution = getMoodDistribution();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Statistika 📊</h1>
        {streak > 0 && (
          <Badge variant="secondary" className="h-8 px-3 gap-1.5">
            <Flame className="h-4 w-4 text-orange-500" />
            {streak} kun ketma-ket
          </Badge>
        )}
      </div>

      <Tabs defaultValue="week" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
          <TabsTrigger value="day">Kunlik</TabsTrigger>
          <TabsTrigger value="week">Haftalik</TabsTrigger>
          <TabsTrigger value="month">Oylik</TabsTrigger>
        </TabsList>

        <TabsContent value="day" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Bugungi kayfiyat</CardTitle>
              </CardHeader>
              <CardContent>
                {entries.length > 0 ? (
                  <div className="text-center py-8">
                    <span className="text-6xl">
                      {MOOD_MAP[entries[entries.length - 1].mood].emoji}
                    </span>
                    <p className="text-xl font-bold mt-4">
                      {MOOD_MAP[entries[entries.length - 1].mood].label}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {entries[entries.length - 1].date}
                    </p>
                    {entries[entries.length - 1].note && (
                      <p className="text-sm mt-4 italic text-muted-foreground max-w-xs mx-auto">
                        &ldquo;{entries[entries.length - 1].note}&rdquo;
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    Hali yozuv yo'q
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Kayfiyatlar taqsimoti</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={distribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {distribution.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="week" className="mt-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>So'nggi 7 kun</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weekData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} />
                  <Tooltip
                    formatter={(value) => {
                      const idx = Number(value) - 1;
                      return idx >= 0 && idx < MOODS.length ? MOODS[idx].label : "Yo'q";
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {weekData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.mood ? MOOD_MAP[entry.mood].color : "#E5E7EB"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="month" className="mt-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>So'nggi 30 kun</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" interval={4} />
                  <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} />
                  <Tooltip
                    formatter={(value) => {
                      const idx = Number(value) - 1;
                      return idx >= 0 && idx < MOODS.length ? MOODS[idx].label : "Yo'q";
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#A855F7"
                    strokeWidth={3}
                    dot={{ fill: "#A855F7", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}