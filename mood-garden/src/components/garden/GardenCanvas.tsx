"use client";

import { motion } from "framer-motion";
import { FlowerSVG } from "./FlowerSVG";
import { type MoodEntry, type SecretEntry } from "@/lib/types";

interface GardenCanvasProps {
  entries: MoodEntry[];
  secrets: SecretEntry[];
}

export function GardenCanvas({ entries, secrets }: GardenCanvasProps) {
  const allFlowers = [
    ...entries.map((e, i) => ({ mood: e.mood, index: i, isSecret: false })),
    ...secrets.map((_, i) => ({ mood: "normal" as const, index: entries.length + i, isSecret: true })),
  ];

  return (
    <div className="w-full rounded-3xl bg-gradient-to-b from-sky-50 to-green-50 dark:from-zinc-900 dark:to-green-950/30 overflow-hidden shadow-inner">
      <svg
        viewBox="0 0 500 350"
        className="w-full h-auto"
        style={{ minHeight: "300px" }}
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8F4FD" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C8E6C9" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <rect width="500" height="350" fill="url(#sky)" rx="24" />

        <path
          d="M0 280 Q125 260 250 280 T500 280 L500 350 L0 350 Z"
          fill="#81C784"
          opacity="0.3"
        />
        <path
          d="M0 300 Q125 285 250 300 T500 300 L500 350 L0 350 Z"
          fill="#66BB6A"
          opacity="0.2"
        />

        {allFlowers.length === 0 && (
          <motion.text
            x="250"
            y="180"
            textAnchor="middle"
            fill="#9CA3AF"
            fontSize="14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            🌱 Bugun birinchi gulchingizni yarating
          </motion.text>
        )}

        {allFlowers.map((f) => (
          <FlowerSVG
            key={`${f.isSecret ? "s" : "m"}-${f.index}`}
            mood={f.mood}
            index={f.index}
            isSecret={f.isSecret}
          />
        ))}
      </svg>
    </div>
  );
}