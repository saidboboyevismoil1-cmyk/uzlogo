# Logistik Uz Backend

Express + SQLite server jo'natmalarni boshqarish, holatini yangilash va faoliyat lentasini yuritish uchun yaratilgan. API front-end (Vite/React) bilan ishlaydi va tez boshlash uchun seed ma'lumotlari bilan birga keladi.

## Boshlash

```bash
cd backend
npm install
npm run migrate # jadval va seedlar
npm start       # server http://localhost:4000 da ishga tushadi
```

> Eslatma: `npm run migrate` komandasi `backend/data/app.db` faylini yaratish uchun kerakli katalogni avtomatik hosil qiladi va seed ma'lumotlarini faqat jadval bo'sh bo'lsa qo'shadi.

### Muhit sozlamalari
- `PORT` (ixtiyoriy): standart port 4000.
- `.env` fayli orqali belgilashingiz mumkin.

## API ko'rinishi
- `GET /api/health` — xizmat holatini tekshirish.
- `GET /api/shipments` — barcha jo'natmalar ro'yxati.
- `POST /api/shipments` — yangi jo'natma yaratish (`reference`, `origin`, `destination`, `eta?`).
- `PATCH /api/shipments/:id/status` — holatni yangilash (`status`, `note?`).
- `GET /api/activities` — so'nggi 20 ta status tarixi.

## Ma'lumotlar bazasi
SQLite fayli `backend/data/app.db` da saqlanadi. `npm run migrate` komandasi jadval tuzilmalari va boshlang'ich ikkita jo'natma yozuvini yaratadi.
