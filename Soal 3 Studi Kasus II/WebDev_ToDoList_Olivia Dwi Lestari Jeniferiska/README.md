# Daftar Keinginanku (To Do List)

Aplikasi to do list yang berjalan penuh di browser memakai HTML, CSS, dan JavaScript biasa (Pendekatan A, Client-Side). Data disimpan di `localStorage` jadi tidak hilang saat halaman di-refresh.

## Fitur
- Create, menambah tugas baru dengan tenggat (opsional)
- Read, menampilkan tugas dengan filter Semua, Belum, dan Selesai, plus ringkasan progres
- Update, mengubah nama atau tenggat lewat tombol Ubah, dan menandai selesai lewat kotak centang
- Delete, menghapus satu tugas atau semua tugas yang sudah selesai
- Tampilan responsif untuk desktop dan mobile

## Cara menjalankan
1. Unduh atau clone repository ini.
2. Buka file `index.html` di browser.

Tidak ada dependensi yang perlu dipasang. Font diambil dari Google Fonts, jadi butuh koneksi internet.

## Struktur
- `index.html` halaman utama
- `css/style.css` gaya tampilan
- `js/storage.js` baca dan simpan data ke localStorage
- `js/tampilan.js` menggambar daftar tugas dan form ubah
- `js/app.js` logika CRUD, filter, dan penghubung antar bagian
