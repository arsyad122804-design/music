# 🎵 Music Playlist Website

Website playlist musik yang dibuat dengan Next.js dan Tailwind CSS. Aplikasi ini dapat memutar musik secara online dengan fitur lengkap seperti play, pause, next, previous, dan progress bar.

## Fitur

- ▶️ Play/Pause musik
- ⏭️ Next/Previous track
- 📊 Progress bar dengan seek functionality
- 🎨 UI modern dengan gradient dan glassmorphism
- 📱 Responsive design
- 🎵 Playlist interaktif
- 🖼️ Cover album dari Unsplash

## Cara Menjalankan

1. Masuk ke folder project:
```bash
cd music-playlist
```

2. Install dependencies (jika belum):
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

4. Buka browser dan akses:
```
http://localhost:3000
```

## Teknologi

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- SoundHelix (untuk sample musik)
- Unsplash (untuk cover album)

## Struktur Project

```
music-playlist/
├── app/
│   ├── page.tsx          # Halaman utama
│   └── globals.css       # Global styles
├── components/
│   ├── MusicPlayer.tsx   # Komponen player
│   └── Playlist.tsx      # Komponen playlist
└── next.config.ts        # Konfigurasi Next.js
```

## Customisasi

Untuk menambah atau mengubah playlist, edit array `playlist` di file `app/page.tsx`:

```typescript
const playlist = [
  {
    id: 1,
    title: 'Judul Lagu',
    artist: 'Nama Artist',
    url: 'URL_MUSIK.mp3',
    cover: 'URL_COVER_IMAGE'
  },
  // tambahkan lagu lainnya...
];
```
