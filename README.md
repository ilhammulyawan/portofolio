# Portofolio (Next.js + Tailwind + Firebase)

Website portofolio publik dengan admin panel internal. Semua konten di halaman publik diambil dinamis dari Firebase dan bisa dikelola dari `/admin`.

## Fitur

### Halaman Publik
- Home (`/`)
- About (`/about`)
- Projects (`/projects`)
- Skills (`/skills`)
- Contact (`/contact`)

### Admin Panel
- Login admin dengan Firebase Authentication (`/admin/login`)
- Dashboard admin (`/admin`) untuk edit:
  - Profil dasar (nama, headline, bio, foto)
  - About
  - Skills (list + level optional)
  - Projects (CRUD: judul, deskripsi, tech stack, demo/github, thumbnail)
  - Contact info (email, phone, location, social links)
- Upload gambar profil/project ke Firebase Storage
- Validasi form dasar + feedback sukses/gagal
- Route admin diproteksi (harus login)

## Arsitektur Data Firestore

- Collection: `portfolioContent`
  - Doc `siteProfile`
  - Doc `about`
  - Doc `skills`
  - Doc `contact`
- Collection: `projects`
  - Satu dokumen per project

## Setup

### 1) Install dependency
```bash
npm install
```

### 2) Buat environment file
Copy `.env.example` menjadi `.env.local`, lalu isi nilai Firebase:

```bash
cp .env.example .env.local
```

Variabel yang dipakai:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

> Gunakan prefix `NEXT_PUBLIC_` hanya untuk nilai yang memang aman di client (konfigurasi Firebase Web App). Jangan simpan service account/private key di client env.

### 3) Jalankan development server
```bash
npm run dev
```

Buka `http://localhost:3000`.

## Membuat akun admin pertama

1. Buka Firebase Console > Authentication > Sign-in method > aktifkan **Email/Password**.
2. Buat user admin pertama di tab Users.
3. Login lewat `/admin/login` memakai email/password tersebut.

## Rules Firebase (minimal)

Contoh minimal rules ada di:
- `firebase.rules.example` (Firestore)
- `storage.rules.example` (Storage)

Aturan minimal proyek ini:
- Public pages: read-only untuk semua user
- Admin panel: write hanya untuk user yang sudah login (`request.auth != null`)

## Build & Lint

```bash
npm run lint
npm run build
```

## Deploy (ringkas)

Bisa deploy ke Vercel, Netlify, atau Firebase Hosting. Pastikan semua env Firebase di-set pada platform deploy.
