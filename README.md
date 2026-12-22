# Tikuvchi 3D — ko'ylak konstruktori

Tikuvchilar uchun veb-ilova: ko'ylak dizaynini 3D da o'zgartirish → o'lchovlarga ko'ra bichish andozasi → matoga joylash va mato sarfi → bosqichma-bosqich tikish texnologiyasi.

## Ishga tushirish

```powershell
node server.js
```

So'ng brauzerda http://localhost:5173 ni oching (internet kerak: Three.js CDN dan yuklanadi).

## Imkoniyatlar

- **Dizayn**: 5 xil yubka (to'g'ri, trapetsiya, yarim/to'liq klyosh, burmali), 4 xil yeng, 4 xil bo'yin (shu jumladan Piter Pen yoqasi), erkinlik darajasi, mato turi, naqsh (atlas/abr ham bor), rang.
- **O'lchovlar**: 11 ta o'lchov yoki tayyor 42–54 razmerlar; har birida qanday o'lchash ko'rsatmasi.
- **Bichish andozasi**: chok haqlari bilan, vitochkalar, kertiklar, ip yo'nalishi, buklama; 1:1 SVG yuklab olish (10×10 sm nazorat kvadrati bilan).
- **Avtomatik tekshiruvlar**: yon choklar tengligi, lif va yubka beli mosligi, yeng boshi posadkasi.
- **Matoga joylash**: ip yo'nalishini saqlagan holda, mato eni bo'yicha; mato sarfi (kirishish va zaxira bilan).
- **Tikish bosqichlari**: dizayn va matoga moslashadigan 18–21 bosqich, har birida maslahatlar va 3D da tegishli qism ta'kidlanadi.

## Test

```powershell
node tests/pattern.test.mjs
```

## Jonli havola

https://tikuvchilar-3d.uzbecoder.workers.dev
