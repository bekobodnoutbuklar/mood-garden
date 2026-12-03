"use client";

import { motion } from "framer-motion";
import { MOOD_MAP, type Mood } from "@/lib/types";

interface FlowerSVGProps {
  mood: Mood;
  index: number;
  isSecret?: boolean;
}

export function FlowerSVG({ mood, index, isSecret }: FlowerSVGProps) {
  const info = MOOD_MAP[mood];
  const color = isSecret ? "#2D1B4E" : info.color;
  const delay = index * 0.15;
  const size = 60 + (index % 3) * 10;
  const x = 50 + (index % 5) * 80;
  const y = 120 + Math.floor(index / 5) * 10;

  const petals = Array.from({ length: 6 }, (_, i) => i * 60);

  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, delay, ease: "easeOut" }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      <motion.line
        x1={x}
        y1={y + 20}
        x2={x}
        y2={y + 80}
        stroke="#4A7C59"
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: delay + 0.3 }}
      />
      <motion.ellipse
        cx={x - 10}
        cy={y + 55}
        rx="12"
        ry="6"
        fill="#5BAF5B"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.8 }}
        transform={`rotate(-30 ${x - 10} ${y + 55})`}
      />
      {petals.map((angle, i) => (
        <motion.ellipse
          key={i}
          cx={x}
          cy={y - 15}
          rx={size / 3}
          ry={size / 2.5}
          fill={color}
          opacity={0.85}
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: angle }}
          transition={{ duration: 0.8, delay: delay + 0.5 + i * 0.1, ease: "backOut" }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
      <motion.circle
        cx={x}
        cy={y}
        r={size / 5}
        fill={isSecret ? "#FFD700" : "#FFF8E7"}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: delay + 1 }}
      />
    </motion.g>
  );
}