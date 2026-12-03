export type Mood = "happy" | "calm" | "normal" | "sad" | "stressed";

export interface MoodEntry {
  id: string;
  user_id: string;
  date: string;
  mood: Mood;
  note: string | null;
  created_at: string;
}

export interface SecretEntry {
  id: string;
  user_id: string;
  date: string;
  secret_text: string;
  created_at: string;
}

export interface MoodInfo {
  value: Mood;
  label: string;
  emoji: string;
  color: string;
  gradient: string;
}

export const MOODS: MoodInfo[] = [
  { value: "happy", label: "Xursand", emoji: "😊", color: "#FFD700", gradient: "from-yellow-300 to-amber-400" },
  { value: "calm", label: "Xotirjam", emoji: "😌", color: "#87CEEB", gradient: "from-sky-300 to-blue-400" },
  { value: "normal", label: "Normal", emoji: "😐", color: "#98FB98", gradient: "from-green-300 to-emerald-400" },
  { value: "sad", label: "G'amgin", emoji: "😔", color: "#9370DB", gradient: "from-purple-300 to-violet-400" },
  { value: "stressed", label: "Stress", emoji: "😰", color: "#FF6B6B", gradient: "from-red-300 to-rose-400" },
];

export const MOOD_MAP = Object.fromEntries(MOODS.map((m) => [m.value, m])) as Record<Mood, MoodInfo>;

export const QUOTES: string[] = [
  "Har bir kun yangi boshlanish — o'z ingichka gullaringizni yarating.",
  "Bugun o'zingizga vaqtingizni ajrating. Siz bunga loyiqsiz.",
  "Qiyinchiliklar — bu o'sish uchun ko'rinmas tomchilar.",
  "O'z kichik qadamlariizni baxor eting. Ularning har biri muhim.",
  "Xato qilishdan qo'rqmang — bu o'rganishning boshqa bir yo'li.",
  "Sizning hikoyangiz hali tugamadi. Yangi boblarni yozing.",
  "Kichik ilhomlarni kuzating — ular katta o'zgarishlarga aylanadi.",
  "O'zingizga nisbatan sabrli bo'ling. O'sish vaqtda sodir bo'ladi.",
  "Bugun o'tkazilgan kun ertangi kunga poydevor bo'ladi.",
  "Qalbingizni tinglang. U sizga yo'l ko'rsatadi.",
  "Muvaffaqiyat — bu har kuni kichik yaxshilik qilishdir.",
  "Gullar singari, siz ham yorug'likka intiling.",
  "O'z o'singizga ishoning. Siz kuchliroqsiz, xabardorsiz.",
  "Har bir nafas — yangi imkoniyat.",
  "Bugun o'zingiz uchun biror yaxshi ish qiling.",
  "Sizning kayfiyatingiz — bu sizning haqiqatingiz. Uni qabul qiling.",
  "Kichik qadamlar katta masofalarni bosib o'tadi.",
  "O'zingizni sevish — bu eng go'zal sovg'a.",
  "Havoning har bir tomchisi yangi umid keltiradi.",
  "Ertangi kun nima bo'lishini bilmaysiz, lekin bugun o'z qo'lingizda.",
  "Sabr — bu gulning ochilishini kutishdek go'zal.",
  "O'z ichingizdagi yorug'likni qidiring. U sizni yoritadi.",
  "Bugun yangi narsalarni o'rganish uchun ajoyib kun.",
  "Sizning orzularingiz — bu sizning kelajagingizning loyihasi.",
  "Kichik mamnuniyatlar hayotni go'zal qiladi.",
  "O'zingizga vaqt bering. Siz muhim issiz.",
  "Qiyin kunlar o'tadi, lekin siz kuchli bo'lib qolasiz.",
  "Har bir kun — bu yangi sahifa. Uni go'zal yozing.",
  "O'z yuragingizga ishoning. U sizni to'g'ri yo'la olib boradi.",
  "Bugun o'zingizni yaxshi his qilish uchun sabab toping.",
];