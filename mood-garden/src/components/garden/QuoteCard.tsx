"use client";

import { useState, useEffect } from "react";
import { QUOTES } from "@/lib/types";

export function QuoteCard() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    setQuote(QUOTES[dayOfYear % QUOTES.length]);
  }, []);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 p-6 text-center">
      <p className="text-lg font-medium text-foreground/80 italic leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <p className="mt-2 text-sm text-muted-foreground">— Kun ilhomlantiruvchi gap</p>
    </div>
  );
}