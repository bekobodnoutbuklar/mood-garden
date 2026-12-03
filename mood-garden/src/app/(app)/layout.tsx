import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (configured) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      redirect("/");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50/50 to-purple-50/50 dark:from-zinc-950 dark:to-purple-950/30">
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-zinc-900/70 border-b border-purple-100 dark:border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="/garden" className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              <span>🌸</span> Mood Garden
            </a>
            <div className="flex items-center gap-1 sm:gap-2">
              <a
                href="/garden"
                className="px-3 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
              >
                Bog&apos;
              </a>
              <a
                href="/calendar"
                className="px-3 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
              >
                Kalendar
              </a>
              <a
                href="/stats"
                className="px-3 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
              >
                Statistika
              </a>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Yuklanmoqda...</div>}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}