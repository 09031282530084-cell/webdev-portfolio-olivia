// bagian tampilan, tugasnya hanya menggambar elemen dan memanggil aksi yang diberikan app.js
const Tampilan = {
  // membuat elemen dengan kelas dan teks, teks dipasang lewat textContent supaya aman
  buatEl(tag, kelas, teks) {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks) el.textContent = teks;
    return el;
  },

  buatTombol(teks, kelas, labelAria, klik) {
    const tombol = this.buatEl("button", kelas, teks);
    tombol.type = "button";
    tombol.setAttribute("aria-label", labelAria);
    tombol.addEventListener("click", klik);
    return tombol;
  },

  formatTanggal(teks) {
    return new Date(teks + "T00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  },

  // satu tugas dalam keadaan biasa
  buatItem(t, ctx) {
    if (t.id === ctx.idDiedit) return this.buatFormEdit(t, ctx);

    const li = this.buatEl("li", "tugas" + (t.selesai ? " selesai" : ""));

    const cek = document.createElement("input");
    cek.type = "checkbox";
    cek.checked = t.selesai;
    cek.setAttribute("aria-label", "Tandai selesai " + t.judul);
    cek.addEventListener("change", () => ctx.aksi.ubahStatus(t.id, cek.checked));

    const isi = this.buatEl("div", "isi");
    isi.append(this.buatEl("span", "judul", t.judul));
    if (t.tanggal) {
      const telat = !t.selesai && t.tanggal < ctx.hariIni;
      const label = (telat ? "Lewat tenggat " : "Tenggat ") + this.formatTanggal(t.tanggal);
      isi.append(this.buatEl("span", "tanggal" + (telat ? " telat" : ""), label));
    }

    const aksi = this.buatEl("div", "aksi");
    aksi.append(
      this.buatTombol("Ubah", "kecil", "Ubah " + t.judul, () => ctx.aksi.mulaiEdit(t.id)),
      this.buatTombol("Hapus", "kecil bahaya", "Hapus " + t.judul, () => ctx.aksi.hapus(t.id))
    );

    li.append(cek, isi, aksi);
    return li;
  },

  // satu tugas dalam keadaan sedang diubah
  buatFormEdit(t, ctx) {
    const li = this.buatEl("li", "tugas edit");
    const form = this.buatEl("form", "form-edit");

    const judul = document.createElement("input");
    judul.type = "text";
    judul.value = t.judul;
    judul.maxLength = 80;
    judul.required = true;
    judul.setAttribute("aria-label", "Nama tugas");

    const tanggal = document.createElement("input");
    tanggal.type = "date";
    tanggal.value = t.tanggal;
    tanggal.setAttribute("aria-label", "Tanggal tenggat");

    const simpan = this.buatEl("button", "kecil", "Simpan");
    simpan.type = "submit";
    const batal = this.buatTombol("Batal", "kecil", "Batalkan perubahan", () => ctx.aksi.batalEdit());

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      ctx.aksi.simpanEdit(t.id, judul.value, tanggal.value);
    });
    form.addEventListener("keydown", (e) => { if (e.key === "Escape") ctx.aksi.batalEdit(); });

    form.append(judul, tanggal, simpan, batal);
    li.append(form);
    setTimeout(() => judul.focus(), 0);
    return li;
  },

  render(wadah, daftar, ctx) {
    wadah.innerHTML = "";
    daftar.forEach((t) => wadah.appendChild(this.buatItem(t, ctx)));
  },

  ringkasan(teksEl, barEl, semua) {
    const selesai = semua.filter((t) => t.selesai).length;
    teksEl.textContent = semua.length === 0 ? "Belum ada tugas" : selesai + " dari " + semua.length + " tugas selesai";
    barEl.style.width = (semua.length ? (selesai / semua.length) * 100 : 0) + "%";
  }
};
