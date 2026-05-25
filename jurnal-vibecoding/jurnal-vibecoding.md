# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [ Ibrahim ]

**Kelas:** [ XII ]

**Nama Proyek:** Wanderlust — Travel Destination Cards


---

## 🗂️ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** React Router DOM (untuk multi-page navigation)
- **Styling:** CSS Murni (tanpa framework CSS, design sendiri)
- **Manajemen State:** `useState` untuk search/filter, `localStorage` untuk favorit
- **AI Code Editor / LLM Assistant:** Opencode (Trae)

**Alasan Pemisahan Komponen:**

Aplikasi ini didesain dengan prinsip **Single Responsibility Principle** (SRP). Setiap komponen memiliki peran spesifik:

- **Header.jsx** → Navigasi bar, branding, search bar
- **CardList.jsx** → Mengiterasi array destinasi dan merender card list
- **CardItem.jsx** → Menampilkan detail satu destinasi (menerima props)
- **Footer.jsx** → Copyright, social media links, informasi credit
- **Home.jsx** → Page utama, state management, orchestration komponen
- **App.jsx** → Router setup, layout global

Struktur folder `src/components` dipisah per komponen agar mudah di-maintain dan reusable. Setiap komponen punya satu file JSX dan styles yang terpisah.

```
src/
├── components/
│   ├── Header.jsx
│   ├── CardList.jsx
│   ├── CardItem.jsx
│   └── Footer.jsx
├── pages/
│   └── Home.jsx
├── data/
│   └── data.js (array of travel destinations)
├── styles/
│   └── global.css
└── App.jsx
```

---

## 🗣️ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks.*

**Prompt 1 (Fokus pada Struktur & Komponen):**

> "Buatkan aplikasi ReactJS + Vite untuk menampilkan daftar destinasi travel dalam bentuk cards. Gunakan struktur: components/ (Header, CardList, CardItem, Footer), pages/ (Home), data/ (data.js dengan array of objects berisi 10 destinasi). Setiap card menampilkan: nama, lokasi, kategori, gambar, rating, dan deskripsi singkat. Gunakan CSS murni, tema gelap modern dengan gradient warna. Navbar harus sticky di top. Responsive untuk mobile dan desktop. Destinasi: Bali, Tokyo, Paris, New York, Dubai, Bangkok, Amsterdam, Barcelona, Singapura, dan Roma."

**Prompt 2 (Fokus pada Fitur Interaktif):**

> "Tambahkan fitur search/filter di Header yang bisa filter berdasarkan nama destinasi, lokasi, atau kategori secara real-time. State search disimpan di Home.jsx menggunakan useState. Implementasikan hover effect pada card: scale up, shadow glow, gambar zoom 1.05x. Tambah tombol 'Add to Favorites' di setiap card yang simpan ke localStorage. Buat animasi transition smooth dengan cubic-bezier(0.175, 0.885, 0.32, 1.275). Pastikan responsive di mobile dengan media query breakpoint 768px."

**Hasil Evaluasi Prompt:**

Prompt pertama langsung menghasilkan struktur folder dan komponen yang rapi. Opencode memahami requirement dengan baik karena spesifik menyebutkan nama komponen, struktur folder, dan teknologi yang dipakai.

Prompt kedua memerlukan iterasi kecil: awalnya localStorage tidak bekerja optimal, jadi perlu tambahan prompt: *"Gunakan useEffect hook untuk load favorit dari localStorage saat komponen mount, dan update localStorage setiap kali favorit berubah."* Setelah itu berfungsi sempurna.

Kesimpulan: **Semakin detail dan spesifik prompt, semakin bagus output Opencode**. Menyelip batasan teknis (CSS murni, breakpoint mobile) membuat AI tidak membuat assumption yang salah.

---

## 🛠️ 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:**
    
    > **Masalah:** Ketika user melakukan search/filter, hasilnya kosong meskipun seharusnya ada data yang cocok. Contohnya: mengetik "Bali" tidak menampilkan kartu destinasi Bali, padahal data sudah ada di data.js.
    > 

- **Langkah Investigasi:**
    
    > Pertama, saya pakai `console.log()` di Home.jsx untuk log:
    > 1. Search term yang diinput user
    > 2. Array data original
    > 3. Filtered array hasil filter
    > 4. Props yang dikirim ke CardList
    > 
    > Hasilnya: filter term lowercase bekerja, tapi string comparison case-sensitive pada data yang belum di-lowercase. Ternyata data dari data.js punya huruf capital (e.g., "Bali" bukan "bali").
    > 

- **Kolaborasi dengan AI:**
    
    > Saya minta Opencode dengan prompt: *"Fungsi filter saya tidak bekerja. Data dari data.js ada (verified pakai console.log), tapi filter selalu return empty array. Fix: pastikan comparison case-insensitive dengan toLowerCase() pada kedua sisi (search term DAN data property). Juga expand filter bukan cuma 'name' tapi juga 'location' dan 'category'."*
    > 
    > Opencode langsung mengerti dan provide solusi:
    > ```jsx
    > const filtered = data.filter(dest =>
    >   dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    >   dest.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    >   dest.category.toLowerCase().includes(searchTerm.toLowerCase())
    > )
    > ```
    > 

- **Solusi Akhir:**
    
    > Logika di balik masalah: JavaScript string comparison case-sensitive, jadi "Bali" !== "bali". Solusi: **convert kedua string ke lowercase sebelum comparison**. Selain itu, **expand filter ke multiple fields** (name, location, category) agar user punya fleksibilitas mencari. Ini pattern yang disebut **multi-field search** dan sangat umum di aplikasi modern.
    > 
    > Lesson: Selalu test data di console log terlebih dahulu sebelum assume logic-nya salah. 80% bug di React karena data tidak flow sesuai ekspektasi, bukan kode logicnya yang salah.

---

## 🎯 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> Proyek Travel Cards ini buka mata saya tentang pembagian peran antara manusia dan AI:
> 
> **Peran Manusia (Arsitek):**
> - Defining the vision: Apa yang mau dibangun? Tema travel destination, bukan buku tahunan
> - Planning struktur: Folder organization, komponen hierarchy, data structure (array of objects)
> - Problem-solving mindset: Debugging dengan console.log, bukan langsung tanya AI
> - Design decision: Warna gradient, hover animation, responsive breakpoint — ini aesthetic choice
> - Quality check: Test di mobile, browser compatibility, user experience
> 
> **Peran AI (Asisten Pengetik):**
> - Code generation: "Tulis komponen Header dengan JSX ini"
> - Implementasi detail: "Filter harus case-insensitive dan multi-field"
> - Syntax assistance: "Gimana cara pakai localStorage di React? useState + useEffect?"
> - Quick fix: "Tambahin cubic-bezier animation di sini"
> 
> **Aha moment:** Saat pertama kali search bar filter card real-time dan bekerja sempurna. Di saat itu saya realize bahwa AI bisa generate 1000 line kode dalam 5 detik, tapi **hanya manusia yang bisa decide "ini timing yang tepat untuk add search feature"** dan **"filter harus multi-field biar useful"**.
> 
> **Kesimpulan:** Vibecoding bukan AI yang nulis kode, tapi **human architect yang pakai AI sebagai alat produktivitas**. Kode itu hanya 30% dari development, 70% adalah planning, design, testing, dan decision-making. Manusia harus jadi "creative director", AI harus jadi "production assistant".

---

*Ditulis dengan ❤ menggunakan Vibecoding method bersama Opencode di VS Code*

---

### Problem 3: Gambar Card Tidak Proporsional

**Gejala**: Gambar destinasi terdistorsi atau tidak rapi di beberapa ukuran layar.

**Root Cause**: Menggunakan `height: auto` tanpa fixed height wrapper.

**Solusi**: Memberi fixed height pada wrapper (200px) dan menggunakan `object-fit: cover` pada gambar agar terpotong rapi tanpa distorsi.

```css
.card-image-wrapper { height: 200px; overflow: hidden; }
.card-image { width: 100%; height: 100%; object-fit: cover; }
```

---

### Problem 4: Navbar Tidak Sticky di Mobile

**Gejala**: Di layar kecil, navbar ikut tergulir ke atas bersama konten.

**Root Cause**: `position: sticky` tidak bekerja dengan baik tanpa `top` yang jelas.

**Solusi**: Memastikan `top: 0` dan menambah `z-index` tinggi agar selalu di atas konten lain.

```css
.header {
  position: sticky;
  top: 0;
  z-index: 100;
}
```

---

## 4. Refleksi Pribadi

### Apa yang Dipelajari?

Proyek ini menjadi pengalaman hands-on pertama dalam membangun aplikasi React yang terstruktur dengan komponen terpisah. Konsep **props** dan **state** yang sebelumnya abstrak menjadi jelas setelah melihat langsung bagaimana data mengalir dari `data.js` → `Home.jsx` (state search) → `CardList.jsx` (.map) → `CardItem.jsx` (render card).

### Tantangan Terbesar

Mendesain UI yang **responsive** dan **aesthetic** hanya dengan CSS murni tanpa framework. Menyeimbangkan antara gradient, glassmorphism, dan animasi agar terlihat modern tapi tidak berlebihan. Menemukan nilai transisi yang tepat untuk hover effect juga membutuhkan beberapa kali percobaan.

### Momen "Aha!"

Saat pertama kali search bar berhasil memfilter card secara real-time — melihat daftar destinasi menyusut/meluas saat mengetik memberikan kepuasan tersendiri. Di situlah terasa *power* dari React: **state change → re-render UI** secara otomatis.

### Kesimpulan

ReactJS dengan pendekatan komponen sangat cocok untuk aplikasi berbasis data seperti card gallery ini. Pemisahan file `data.js` (data), komponen (UI), dan halaman (layout) membuat kode mudah dipelihara dan dikembangkan. Ke depannya, fitur seperti filter kategori, sorting rating, atau detail page bisa ditambahkan tanpa mengubah struktur yang sudah ada.

> *"Vibecoding bukan sekadar mengetik kode, tapi menikmati proses kreatif di baliknya."*

---
*Ditulis dengan ❤ menggunakan AI-assisted vibecoding di VS Code*
