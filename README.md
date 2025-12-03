# Logistik Uz Mobile App Design

Vite + React dagi front-end va Express + SQLite dagi backend logistik jo'natmalarni kuzatish va boshqarish uchun ishlaydi. Asl dizayn https://www.figma.com/design/6aw2FNR86fV0mJPHxMdizi/Logistik-Uz-Mobile-App-Design manzilda joylashgan.

## Ilovani ishga tushirish tartibi
1. **Backendni tayyorlash**
   - `cd backend`
   - `npm install`
   - `npm run migrate` — `backend/data/app.db` bazasini va seed ma'lumotlarini yaratadi (katalog avtomatik hosil bo'ladi)
   - `npm start` — API serveri `http://localhost:4000` da ishlaydi
2. **Frontendni ishga tushirish**
   - `cd ..` (agar backend papkasidasiz)
   - `npm install`
   - `npm run dev` — UI http://localhost:3000 da ochiladi

> Agar backend boshqa portda/hostda bo'lsa, `VITE_API_BASE` muhit o'zgaruvchisini (masalan `.env` faylida) `http://HOST:PORT/api` ko'rinishida belgilang.

Qo'shimcha tafsilotlar va API misollari uchun [backend/README.md](backend/README.md) faylini ko'ring.
