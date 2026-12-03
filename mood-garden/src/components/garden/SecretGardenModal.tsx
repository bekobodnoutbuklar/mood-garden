"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Lock, Loader2 } from "lucide-react";

interface SecretGardenModalProps {
  onSave: (text: string) => Promise<void>;
  existingSecret?: string;
}

export function SecretGardenModal({ onSave, existingSecret }: SecretGardenModalProps) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(existingSecret || "");
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    if (!text.trim()) return;
    setLoading(true);
    try {
      await onSave(text);
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="w-full h-12 border-2 border-purple-300 dark:border-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/30 text-purple-700 dark:text-purple-300"
      >
        <Lock className="mr-2 h-4 w-4" />
        My Secret Garden
      </Button>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-purple-500" />
            My Secret Garden
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Bugungi sir, fikr yoki orzuingizni yozing. Bu faqat siz ko'ra oladigan maxsus gul ichida saqlanadi.
          </p>
          <Textarea
            placeholder="Bugungi sirringiz..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            className="resize-none"
          />
          <Button
            onClick={handleSave}
            disabled={loading || !text.trim()}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Saqlash"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}