// bagian utama, menyimpan data tugas dan menghubungkan form, tombol, penyimpanan, dan tampilan
(function () {
  let daftar = Penyimpanan.muat();
  let filterAktif = "semua";
  let idDiedit = null;

  const form = document.getElementById("formTugas");
  const inputJudul = document.getElementById("inputJudul");
  const inputTanggal = document.getElementById("inputTanggal");
  const wadah = document.getElementById("daftarTugas");
  const pesanKosong = document.getElementById("pesanKosong");
  const teksRingkasan = document.getElementById("teksRingkasan");
  const barIsi = document.getElementById("barIsi");
  const tombolFilter = document.querySelectorAll(".filter");
  const tombolHapusSelesai = document.getElementById("hapusSelesai");

  const PESAN_KOSONG = {
    semua: "Belum ada tugas, yuk tambah satu dulu ✨",
    belum: "Semua tugas sudah beres, hebat banget 🎉",
    selesai: "Belum ada tugas yang selesai"
  };

  // tanggal hari ini dalam bentuk yyyy-mm-dd sesuai jam di perangkat
  function hariIni() {
    return new Date().toLocaleDateString("sv-SE");
  }

  function buatId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  // Create
  function tambah(judul, tanggal) {
    daftar = [{ id: buatId(), judul: judul, tanggal: tanggal, selesai: false }, ...daftar];
    simpanDanTampil();
  }

  // Update, dipakai untuk mengubah nama, tanggal, maupun status selesai
  function ubah(id, perubahan) {
    daftar = daftar.map((t) => (t.id === id ? { ...t, ...perubahan } : t));
    simpanDanTampil();
  }

  // Delete
  function hapus(id) {
    daftar = daftar.filter((t) => t.id !== id);
    simpanDanTampil();
  }

  function simpanDanTampil() {
    Penyimpanan.simpan(daftar);
    tampilkan();
  }

  // Read, menampilkan tugas sesuai filter yang dipilih
  function tampilkan() {
    const tersaring = daftar.filter((t) => {
      if (filterAktif === "belum") return !t.selesai;
      if (filterAktif === "selesai") return t.selesai;
      return true;
    });

    Tampilan.render(wadah, tersaring, {
      idDiedit: idDiedit,
      hariIni: hariIni(),
      aksi: {
        ubahStatus: (id, selesai) => ubah(id, { selesai: selesai }),
        mulaiEdit: (id) => { idDiedit = id; tampilkan(); },
        batalEdit: () => { idDiedit = null; tampilkan(); },
        simpanEdit: (id, judul, tanggal) => {
          const bersih = judul.trim();
          if (!bersih) return;
          idDiedit = null;
          ubah(id, { judul: bersih, tanggal: tanggal });
        },
        hapus: hapus
      }
    });

    pesanKosong.hidden = tersaring.length > 0;
    pesanKosong.textContent = PESAN_KOSONG[filterAktif];
    tombolHapusSelesai.hidden = !daftar.some((t) => t.selesai);
    Tampilan.ringkasan(teksRingkasan, barIsi, daftar);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const judul = inputJudul.value.trim();
    if (!judul) return;
    tambah(judul, inputTanggal.value);
    form.reset();
    inputJudul.focus();
  });

  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      tombolFilter.forEach((t) => t.classList.remove("aktif"));
      tombol.classList.add("aktif");
      filterAktif = tombol.dataset.filter;
      tampilkan();
    });
  });

  tombolHapusSelesai.addEventListener("click", function () {
    if (!window.confirm("Hapus semua tugas yang sudah selesai?")) return;
    daftar = daftar.filter((t) => !t.selesai);
    simpanDanTampil();
  });

  tampilkan();
})();
