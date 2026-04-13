# Aristo Decky Susilo — Portfolio

Portfolio website profesional dengan tema Honkai Star Rail (dark sci-fi elegant).
Dibangun dengan HTML, CSS, dan Vanilla JS — siap deploy ke GitHub Pages.

---

## 🗂️ Struktur File

```
portfolio/
├── index.html   → Halaman utama
├── style.css    → Semua styling
├── script.js    → Interaksi & animasi
├── cv.pdf       → File CV (ganti dengan CV kamu)
└── README.md    → File ini
```

---

## 🚀 Cara Deploy ke GitHub Pages

### Langkah 1 — Buat Repository GitHub
1. Buka [github.com](https://github.com) dan login
2. Klik tombol **New repository**
3. Beri nama: `portfolio` (atau nama apapun)
4. Pilih **Public**
5. Klik **Create repository**

### Langkah 2 — Upload File
**Cara A — Drag & Drop (paling mudah):**
1. Buka repository yang baru dibuat
2. Klik **uploading an existing file**
3. Drag semua file (`index.html`, `style.css`, `script.js`, `cv.pdf`) ke area upload
4. Klik **Commit changes**

**Cara B — Git CLI:**
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

### Langkah 3 — Aktifkan GitHub Pages
1. Di repository, buka tab **Settings**
2. Scroll ke bagian **Pages** (sidebar kiri)
3. Di **Source**, pilih branch **main** dan folder **/ (root)**
4. Klik **Save**
5. Tunggu 1–2 menit, lalu buka URL yang muncul:
   ```
   https://USERNAME.github.io/REPO/
   ```

---

## ✏️ Cara Edit Konten

Semua konten ada di `index.html`. Buka dengan text editor (VS Code, Notepad++, dll).

| Yang ingin diubah | Cari di `index.html` |
|---|---|
| Nama / role | Section `#hero` |
| Pengalaman kerja | Section `#experience` |
| Skills | Section `#skills` |
| Nomor WA | Ganti semua `6281295162233` |
| Email | Ganti semua `deckysusilo7@gmail.com` |
| File CV | Ganti `cv.pdf` dengan CV kamu (nama file harus `cv.pdf`) |

---

## 🛠️ Tech Stack

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur & konten |
| CSS3 | Styling, glassmorphism, animasi |
| Vanilla JS | Scroll reveal, nav sticky, modal, skill bars |
| Google Fonts | Syne + JetBrains Mono |
| IntersectionObserver API | Scroll animations (native, no library) |

**Tidak ada dependency eksternal** — semua berjalan langsung tanpa npm install.

---

## 📱 Fitur

- ✅ Mobile-first responsive
- ✅ Hamburger menu untuk HP
- ✅ Fade-in saat scroll (IntersectionObserver)
- ✅ Navbar blur saat scroll
- ✅ Active section highlight di nav
- ✅ Hover effect: lift + glow border
- ✅ Button sweep animation
- ✅ Skill bar animated fill
- ✅ CV modal (lihat + download)
- ✅ Back to top button
- ✅ WhatsApp direct link

---

## 👤 Author

**Aristo Decky Susilo**  
📧 deckysusilo7@gmail.com  
📱 +62 812-9516-2233  
💼 [LinkedIn](https://www.linkedin.com/in/aristo-d-093467210)
