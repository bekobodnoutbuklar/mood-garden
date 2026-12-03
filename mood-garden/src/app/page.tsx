"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Flower2, Loader2 } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const configured = isSupabaseConfigured();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!configured) {
      router.push("/garden");
      return;
    }

    const supabase = createClient();
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      }
      router.push("/garden");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-purple-950 px-4">
      <div className="absolute top-10 left-10 text-4xl opacity-20 animate-pulse">🌸</div>
      <div className="absolute top-20 right-20 text-3xl opacity-15">🌷</div>
      <div className="absolute bottom-20 left-20 text-3xl opacity-15">🌻</div>
      <div className="absolute bottom-10 right-10 text-4xl opacity-20">🌺</div>

      <Card className="w-full max-w-md backdrop-blur-sm bg-white/80 dark:bg-zinc-900/80 shadow-xl border-0">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-200 to-purple-200 dark:from-pink-900 dark:to-purple-900">
            <Flower2 className="h-8 w-8 text-purple-600 dark:text-purple-400" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            Mood Garden
          </CardTitle>
          <CardDescription className="text-base">
            Kayfiyat bog'ingiz — har kuni yangi gul
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email manzilingiz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Parol"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="h-11"
              />
            </div>
            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}
            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : configured ? (
                isLogin ? "Kirish" : "Ro'yxatdan o'tish"
              ) : (
                "Boshlash"
              )}
            </Button>
          </form>
          {configured ? (
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">
                {isLogin ? "Akkauntingiz yo'qmi?" : "Akkauntingiz bormi?"}
              </span>{" "}
              <button
                onClick={() => { setIsLogin(!isLogin); setError(""); }}
                className="text-purple-600 dark:text-purple-400 font-medium hover:underline"
              >
                {isLogin ? "Ro'yxatdan o'ting" : "Kirish"}
              </button>
            </div>
          ) : (
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Demo rejim — ma'lumotlar brauzerda saqlanadi
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}