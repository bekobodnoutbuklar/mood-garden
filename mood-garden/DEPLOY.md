# Mood Garden — Vercel'ga chiqarish: to'liq qo'llanma

Loyiha **hybrid rejimda** ishlaydi:
- Supabase sozlanmagan bo'lsa → demo rejim (ma'lumotlar brauzerda, localStorage)
- Supabase sozlangan bo'lsa → haqiqiy backend (email/parol auth, ma'lumotlar bulutda)

Quyidagi 2 variantdan birini tanlang.

---

## Variant A — Demo rejimda chiqarish (eng oson, 10 daqiqa)

Ma'lumotlar har bir foydalanuvchining brauzerida saqlanadi. Telefon va kompyuter sinxronlanmaydi.

### 1. Git o'rnatish (kompyuteringizda yo'q)
https://git-scm.com/download/win — o'rnating, "Next" tugma, hammasi default.
Tekshirish: `git --version`

### 2. GitHub akkaunt
https://github.com/signup — ro'yxatdan o'ting.

### 3. Loyihani GitHub'ga yuklash
```powershell
cd C:\Users\stech\Desktop\Sabina\mood-garden
git init
git add .
git commit -m "Mood Garden - initial"
```
GitHub'da yangi repozitoriya yarating (masalan `mood-garden`), so'ng:
```powershell
git remote add origin https://github.com/SIZNING_LOGIN/mood-garden.git
git branch -M main
git push -u origin main
```

### 4. Vercel import
1. https://vercel.com/signup — GitHub orqali kirish
2. "Add New" → "Project"
3. `mood-garden` repozitoriyani "Import"
4. Framework: Next.js (avtomatik aniqlanadi)
5. "Deploy" tugmasi — 2 daqiqada tayyor!

### 5. Tayyor
Sayt `https://mood-garden-xxx.vercel.app` manzilida ochildi.
Vercel har safar `git push` qilganingizda avtomatik yangilaydi.

---

## Variant B — Supabase bilan haqiqiy backend (tavsiya etiladi)

Foydalanuvchilar ro'yxatdan o'tadi, ma'lumotlar bulutda saqlanadi, telefon/kompyuter sinxron.

### 1. Supabase loyihasi (5 daqiqa)
1. https://supabase.com — GitHub orqali kirish
2. "New project" — nom: `mood-garden`, parol qo'ying, region yaqin (Frankfurt)
3. Loyiha tayyor bo'lgach: **Project Settings → API**
4. Quyidagilarni nusxalang:
   - `Project URL`
   - `anon public` kaliti

### 2. Jadval yaratish
Supabase panel → **SQL Editor** → `mood-garden\supabase\migrations\001_init.sql` faylidagi barcha kodni joylashtirib → **Run**.

### 3. Lokal tekshirish (ixtiyoriy)
`mood-garden` papkasida `.env.local` fayl yarating:
```
NEXT_PUBLIC_SUPABASE_URL=https://SIZNING_LOYIHA.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SIZNING_ANON_KALIT
```
`npm run dev` — endi haqiqiy auth ishlaydi.

### 4. GitHub'ga yuklash
Variant A dagi 1–3 qadamlar (`.env.local` git'ga tushmaydi — .gitignore bor).

### 5. Vercel deploy + env o'zgaruvchilar
1. https://vercel.com → "Add New" → "Project" → repozitoriyani import
2. Deploy'dan oldin **Environment Variables** bo'limida qo'shing:
   - `NEXT_PUBLIC_SUPABASE_URL` = loyiha URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon kalit
3. "Deploy"

### 6. Supabase Auth sozlash
1. Supabase panel → **Authentication → URL Configuration**
2. **Site URL**: `https://SIZNING-SAYT.vercel.app`
3. **Redirect URLs**: `https://SIZNING-SAYT.vercel.app/**`
4. Email tasdiqlash: **Authentication → Providers → Email** → "Confirm email" ni o'chiring (test uchun) yoki qoldiring.

### 7. Tayyor
Sayt Vercel'da, ma'lumotlar Supabase'da. Yangi o'zgarish → `git push` → avtomatik deploy.

---

## Bepul domen ulash (ixtiyoriy)
1. Domenni boshqa xizmatdan sotib oling (masalan, `moodgarden.uz`)
2. Vercel → Project → **Settings → Domains** → domen qo'shing
3. Vercel ko'rsatgan DNS yozuvlarini domen sotuvchida kiriting
4. 24 soat ichida HTTPS bilan ochiladi

## Deploy'dan keyin tekshirish ro'yxati
- [ ] Bosh sahifa ochiladi (login)
- [ ] Ro'yxatdan o'tish / kirish ishlaydi (Variant B)
- [ ] Kayfiyat tanlash → gul yaratish → saqlash
- [ ] "My Secret Garden" sir saqlash
- [ ] Kalendar: oylik ko'rinish, ranglar
- [ ] Statistika: 3 ta grafik (kun/hafta/oy)
- [ ] Chiqish tugmasi
- [ ] Telefonda ochib ko'rish (responsive)

## Muammolar
| Muammo | Yechim |
|---|---|
| "URL and Key required" xatosi | Vercel env o'zgaruvchilarini qo'shing va **Redeploy** qiling |
| Login ishlamayapti | Supabase Site URL / Redirect URLs ni to'g'ri kiriting |
| git topilmadi | https://git-scm.com/download/win o'rnating, terminalni qayta oching |
| Push rad etildi | `git pull --rebase origin main` keyin qayta `git push` |