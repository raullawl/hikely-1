# 🏔️ Hikely - Aplikasi Pendamping Pendakian

Aplikasi mobile berbasis React Native yang berfokus pada gaya hidup sehat, keselamatan, etika pendakian, dan karakter peduli lingkungan.

## 🎯 Tujuan Aplikasi

- Membantu persiapan pendakian gunung dengan lebih aman
- Menyediakan checklist perlengkapan yang relevan
- Memberikan pengingat keselamatan dan etika pendakian
- Menjadi panduan digital yang ringan, praktis, dan mudah digunakan

## 🛠️ Teknologi

- **Platform**: React Native dengan Expo
- **Navigasi**: Bottom Tab Navigation
- **AI**: Rule-based Smart Assistant (sederhana)
- **UI**: Modern, minimalis, bertema alam

## 📱 Fitur Utama

### 1. Home
- Halaman utama dengan logo dan sambutan
- Ringkasan fitur aplikasi
- Navigasi ke fitur utama

### 2. Smart Checklist
- AI sederhana berbasis rule untuk rekomendasi perlengkapan
- Input: tingkat pendakian, durasi, kondisi cuaca
- Output: daftar perlengkapan yang disesuaikan
- Checklist interaktif

### 3. Smart Assist
- Pengingat keselamatan otomatis
- Tips etika pendakian
- Kontak darurat
- Rotasi tips secara otomatis

### 4. Safety & Etika
- Panduan keselamatan lengkap
- Etika pendakian gunung
- Tips pelestarian lingkungan
- Layout card yang mudah dibaca

## 🚀 Cara Menjalankan

1. **Install dependencies**
   ```bash
   cd Hikely
   npm install
   ```

2. **Jalankan aplikasi**
   ```bash
   # Android
   npm run android
   
   # iOS (memerlukan macOS)
   npm run ios
   
   # Web
   npm run web
   ```

## 📁 Struktur Project

```
Hikely/
├── src/
│   ├── components/          # Komponen reusable
│   ├── constants/           # Konstanta (warna, ukuran)
│   ├── navigation/          # Konfigurasi navigasi
│   ├── screens/            # Halaman aplikasi
│   └── utils/              # Utility functions
├── assets/
│   └── images/             # Gambar dan ikon
├── App.js                  # Entry point aplikasi
└── package.json           # Dependencies
```

## 🎨 Design System

### Warna
- **Primary**: #2E7D32 (Hijau alam)
- **Secondary**: #5D4037 (Coklat tanah)
- **Dark**: #424242 (Abu-abu gelap)
- **Accent**: #66BB6A (Hijau terang)

### Typography
- Font: Sans-serif modern
- Ukuran: 12px - 32px
- Weight: Normal, Bold

## 🔧 Pengembangan Selanjutnya

- [ ] Tambah animasi transisi
- [ ] Implementasi storage lokal
- [ ] Tambah fitur favorit
- [ ] Integrasi dengan API cuaca
- [ ] Tambah mode offline

## 📝 Catatan

- Aplikasi tidak menggunakan backend atau database
- AI bersifat sederhana berbasis aturan (rule-based)
- Fokus pada edukasi dan pendampingan
- Cocok untuk pendaki pemula hingga menengah

## 🤝 Kontribusi

Project ini dibuat untuk tujuan akademik dan pembelajaran. Kontribusi dan saran sangat diterima!

---

**Dikembangkan dengan ❤️ untuk komunitas pendaki Indonesia**