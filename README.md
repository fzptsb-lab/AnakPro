# AnakPro v4.5 — Pengurusan & Pembelajaran Keluarga

Pakej modular 3 fail (`index.html`, `learn.js`, `games.js`) sedia untuk dimuat naik ke repositori GitHub Pages.

## Kemaskini v4.5 (Hotfix Penuh Quota Masa Skrin & Anti-Refresh)
- **Fix Mutlak Quota Reset ke 150 Minit:** Baki saat kini disimpan terus ke `localStorage` setiap **1 saat** (`usedSecondsToday`), dan proses *background sync* (`pullFromGist`) menggunakan nilai maksimum (`Math.max`) supaya data awan lama tidak lagi memulangkan masa yang sudah digunakan.
- **Anti-Refresh Semasa Bermain:** Semua butang permainan kini ditetapkan `type="button"` secara eksplisit dan *background polling* tidak akan menyegarkan semula skrin semasa anak sedang bermain.
- **Cache-Busting (`?v=4.5`):** Memastikan pelayar memuatkan versi baharu `learn.js` dan `games.js` serta-merta selepas *deploy* ke GitHub Pages.
