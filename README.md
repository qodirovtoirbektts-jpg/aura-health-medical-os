# AURA HEALTH OS — Dunyo Darajasidagi Tibbiy Boshqaruv & Shifoxona Portali (Darslik 8)

Aura Health OS — Mayo Clinic, Cleveland Clinic va Epic Systems kabi dunyoning eng nufuzli tibbiyot majmualari andozalari asosida yaratilgan zamonaviy tibbiy boshqaruv platformasi (Medical Management Web Template).

![Aura Health OS Preview](./assets/images/hero-doctor.jpg)

## Asosiy Imkoniyatlar & Texnologiyalar

### 1. Vizual Estetika & Dizayn Tizimi (Design Aesthetics)
- **Clinical Glassmorphism**: `backdrop-filter: blur(18px)`, neon yoritilgan holat ko'rsatkichlari, nafis soyalar va yumshoq burchaklar.
- **Mukammal Rang Palitrasi**: Clinical Cyan (`#0ea5e9`), Hospital Teal (`#0d9488`), Surgeon Navy (`#070b13`) va yuqori kontrastli WCAG AAA standartidagi matnlar.
- **Mavzular (Theme Switcher)**: Kunduzgi klinik rejim (Clinical Daylight) va Tungi xirurgik rejim (Surgeon Dark) localStorage orqali saqlanadi.
- **Ko'p tilli qo'llab-quvvatlash (i18n)**: O'zbekcha (UZ), English (EN) va Русский (RU) tillariga tezkor almashish.

### 2. Jonli Telemetriya & Shifoxona Nazorat Markazi (Hospital Operations KPI)
- **24/7 Shoshilinch Ticker**: ER kutish vaqti, ICU (reanimatsiya) bo'sh o'rinlari, navbatchi reanimobillar va 24/7 tezkor aloqa liniyasi.
- **Resurslar monitoringi**: Statsionar o'rinlar bandligi, faol operatsion bloklar (OR), kunlik qabullar statistikasi va dinamik progress-barlar.

### 3. Bemorlar Elektron Kartasi (Patient EHR Management)
- **Dinamik jadval**: Bemor ID, to'liq ism, bo'lim, triage darajasi (Kritik 🔴, Shoshilinch 🟡, Barqaror 🟢), vital ko'rsatkichlar (BPM / BP), mas'ul shifokor.
- **Qidiruv & Filtr**: Ism, ID yoki tashxis bo'yicha lahzalik qidirish va status bo'yicha filtrlash.
- **Yangi Bemor Qo'shish**: Shakl tekshiruvi (validation) va real vaqt rejimida bazaga kiritish.
- **Elektron Tibbiy Karta (Modal)**: Bemorning to'liq klinik tashxislari, tahlil natijalari va chop etish (print) imkoniyati.

### 4. Aqlli AI Simptom Triage & Algoritmik Yo'naltirish
- Belgilarni interaktiv tanlash (ko'krak og'rig'i, nafas qisishi, nevrologik simptomlar va h.k.).
- Zudlik darajasini hisoblash (Kritik, Shoshilinch, Rejali) va tegishli bo'lim va shifokorga 1-klikda yo'naltirish.

### 5. Mutaxassis Shifokorlar Katalogi & Qabulga Yozilish (Booking Wizard)
- Kardiologiya, Neyroxirurgiya, Pediatriya va Ortopediya mutaxassislari.
- 3 bosqichli qabulga yozilish tizimi (Format: Klinika yoki Telemeditsina, Sana va Vaqt tanlash, Bemor ma'lumotlari).
- **QR Pass Chiptasi**: Tasdiqlangandan so'ng rasmiy tibbiy chipta generatsiya qilinadi (chop etish imkoniyati bilan).

### 6. Diagnostik EKG & WHO BMI Laboratoriyasi
- **Jonli Canvas EKG Monitor**: Sinus ritmi (72 BPM), Taxikardiya (115 BPM) va Bradikardiya (52 BPM) rejimlarida real vaqtli yurak impulsi simulyatsiyasi.
- **Web Audio API Puls Tovushi**: Haqiqiy kardio-monitor tovushini yoqish/o'chirish imkoniyati.
- **JSST (WHO) BMI Kalkulyatori**: Bo'y va vazn slayderlari orqali tana massasi indeksini hisoblash va rangli barometrda ko'rsatish.

### 7. HD Telemeditsina (Virtual Konsultatsiya)
- Shifrlangan video aloqa simulyatori, shifokor bilan jonli muloqot va avtomatik elektron retsept (E-Rx) yuklab olish.

---

## Mahalliy Serverda Ishga Tushirish (Local Run)

Loyiha ichki Node.js serveri bilan ta'minlangan:

```bash
# Loyiha papkasiga o'ting
cd "d:\DARS 3\darslik 8"

# Serverni ishga tushiring
npm start
# yoki: node serve.js
```

Brauzerda oching: **`http://localhost:7008`**

---

## Vercel Platformasiga Joylashtirish (Vercel Deploy)

```bash
cd "d:\DARS 3\darslik 8"
npx vercel --prod
```
