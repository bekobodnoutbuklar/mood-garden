"use client";

import { MOODS, type Mood } from "@/lib/types";

interface MoodSelectorProps {
  selected: Mood | null;
  onSelect: (mood: Mood) => void;
}

export function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-3">
      {MOODS.map((m) => (
        <button
          key={m.value}
          onClick={() => onSelect(m.value)}
          className={`group flex flex-col items-center gap-1 sm:gap-2 rounded-2xl p-2 sm:p-3 transition-all duration-300 ${
            selected === m.value
              ? "bg-white dark:bg-zinc-800 shadow-lg scale-105 ring-2 ring-purple-400"
              : "bg-white/50 dark:bg-zinc-800/50 hover:bg-white dark:hover:bg-zinc-800 hover:scale-105"
          }`}
        >
          <span className="text-2xl sm:text-3xl transition-transform group-hover:scale-110">
            {m.emoji}
          </span>
          <span className="text-[10px] sm:text-xs font-medium text-foreground/70">
            {m.label}
          </span>
          <div
            className="h-1.5 w-full rounded-full opacity-60"
            style={{ backgroundColor: m.color }}
          />
        </button>
      ))}
    </div>
  );
}