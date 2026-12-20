// semua urusan penyimpanan data ada di sini, bagian lain tidak perlu tahu cara kerjanya
const KUNCI_DATA = "daftar-keinginan-olivia";

const Penyimpanan = {
  // mengambil daftar tugas, kalau kosong atau rusak hasilnya array kosong
  muat() {
    try {
      const data = JSON.parse(localStorage.getItem(KUNCI_DATA));
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  },

  // menyimpan daftar tugas supaya tidak hilang saat halaman di-refresh
  simpan(daftar) {
    try {
      localStorage.setItem(KUNCI_DATA, JSON.stringify(daftar));
    } catch (e) {
      /* kalau penyimpanan ditolak browser, aplikasi tetap jalan tanpa menyimpan */
    }
  }
};
