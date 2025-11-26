# Website Portofolio Pribadi

Website portofolio modern, minimalis, dan profesional dengan desain clean dan animasi smooth.

## 📁 Struktur Folder

```
Website Portofolio/
├── index.html          # Struktur HTML website
├── style.css           # Styling dan desain
├── script.js           # Interaksi dan animasi
├── images/             # Folder untuk menyimpan foto
│   └── profile.jpg     # Foto profil Anda
│   └── project1.jpg    # Foto karya 1
│   └── project2.jpg    # Foto karya 2
│   └── ...
└── README.md           # Dokumentasi (file ini)
```

## ✨ Fitur Utama

### 1. **Hero Section**
- Foto profil dengan efek hover
- Nama lengkap dan deskripsi pekerjaan
- Tombol WhatsApp langsung ke chat

### 2. **About Me**
- Deskripsi singkat tentang Anda
- Lokasi dan karakter pekerjaan
- Design card yang elegan

### 3. **Services**
- 6 layanan dalam card modern
- Ikon SVG untuk setiap layanan
- Animasi hover yang smooth

### 4. **Portfolio / Galeri Karya**
- Grid responsif 2-4 kolom
- Modal popup untuk gambar besar
- **Sistem dinamis - mudah menambah gambar!**

### 5. **Contact**
- WhatsApp, Email, Instagram
- Tombol CTA besar
- Design minimalis

## 🎨 Cara Kustomisasi

### Mengganti Informasi Pribadi

Edit file `index.html`, cari dan ganti bagian berikut:

```html
<!-- Hero Section -->
<h1 class="hero-title">Nama Lengkap Anda</h1>
<p class="hero-subtitle">Desainer Grafis & Creative Professional</p>

<!-- About Section -->
<p>Jakarta, Indonesia</p>
<p>Kreatif, Detail-Oriented, Profesional</p>

<!-- Contact -->
<p>+62 812-3456-7890</p>
<p>nama@email.com</p>
<p>@username</p>
```

### Mengganti Nomor WhatsApp

Cari semua link WhatsApp di `index.html` dan ganti dengan nomor Anda:

```html
<!-- Ganti 6281234567890 dengan nomor Anda (format: 62xxx) -->
<a href="https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20layanan%20Anda">
```

### 📸 Menambahkan Foto Karya (SUPER MUDAH!)

**Langkah 1:** Taruh file gambar ke folder `images/`
```
images/
├── profile.jpg
├── project1.jpg  ← Foto Anda
├── project2.jpg  ← Foto Anda
└── project3.jpg  ← Foto Anda
```

**Langkah 2:** Buka file `script.js`, cari bagian ini:

```javascript
const portfolioImages = [
    'project1.jpg',
    'project2.jpg',
    'project3.jpg',
    'project4.jpg',
    'project5.jpg',
    'project6.jpg',
    // Tambahkan nama file gambar Anda di sini
    // 'project7.jpg',
    // 'project8.jpg',
];
```

**Langkah 3:** Tambahkan nama file gambar Anda:

```javascript
const portfolioImages = [
    'project1.jpg',
    'project2.jpg',
    'project3.jpg',
    'desain-logo.jpg',      // ← Gambar baru Anda
    'poster-event.png',     // ← Gambar baru Anda
    'ui-design-app.jpg',    // ← Gambar baru Anda
];
```

**Selesai!** Gambar akan otomatis muncul di website 🎉

## 🎨 Mengganti Warna Website

Edit file `style.css`, bagian `:root`:

```css
:root {
    --primary-color: #6366f1;      /* Warna utama */
    --primary-dark: #4f46e5;       /* Warna utama lebih gelap */
    --text-primary: #1e293b;       /* Warna teks */
    --text-secondary: #64748b;     /* Warna teks sekunder */
}
```

**Contoh warna alternatif:**
- Biru: `#3b82f6`
- Hijau: `#10b981`
- Ungu: `#8b5cf6`
- Pink: `#ec4899`
- Oranye: `#f59e0b`

## 📱 Responsif

Website otomatis menyesuaikan tampilan di:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

## 🚀 Cara Menggunakan

1. **Lokal (di komputer Anda):**
   - Buka file `index.html` di browser
   - Atau gunakan Live Server di VS Code

2. **Online (hosting):**
   - Upload semua file ke hosting (Netlify, Vercel, GitHub Pages)
   - Pastikan struktur folder tetap sama

## 📋 Checklist Kustomisasi

- [ ] Ganti nama lengkap
- [ ] Ganti deskripsi pekerjaan
- [ ] Upload foto profil → `images/profile.jpg`
- [ ] Ganti nomor WhatsApp di semua link
- [ ] Ganti email
- [ ] Ganti username Instagram
- [ ] Update deskripsi About Me
- [ ] Update lokasi
- [ ] Upload foto karya ke folder `images/`
- [ ] Tambahkan nama file foto ke array `portfolioImages` di `script.js`
- [ ] (Opsional) Ganti warna tema

## 🎯 Tips

1. **Foto profil terbaik:**
   - Ukuran: 500x500px
   - Format: JPG atau PNG
   - Background netral

2. **Foto karya portfolio:**
   - Ukuran: 1000x1000px (rasio 1:1)
   - Format: JPG (untuk ukuran file lebih kecil)
   - Kualitas tinggi

3. **Performa:**
   - Kompres gambar sebelum upload
   - Gunakan format WebP jika memungkinkan
   - Jangan upload gambar lebih dari 2MB

## 🆘 Troubleshooting

**Gambar tidak muncul?**
- Pastikan nama file di `script.js` sama persis dengan nama file di folder `images/`
- Cek huruf besar/kecil (case-sensitive)
- Pastikan ekstensi file benar (.jpg, .png, dll)

**WhatsApp tidak terbuka?**
- Pastikan format nomor: 62xxx (tanpa +, tanpa spasi)
- Contoh: `6281234567890`

**Website tidak responsif?**
- Clear cache browser (Ctrl + Shift + R)
- Pastikan viewport meta tag ada di `<head>`

## 📞 Support

Jika ada pertanyaan atau butuh bantuan, hubungi via:
- WhatsApp: [nomor Anda]
- Email: [email Anda]

---

**Dibuat dengan ❤️ menggunakan HTML, CSS, dan JavaScript murni**
