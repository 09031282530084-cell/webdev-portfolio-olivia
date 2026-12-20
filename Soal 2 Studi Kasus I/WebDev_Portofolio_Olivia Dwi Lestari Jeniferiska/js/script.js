// data pengalaman, kalau mau menambah cukup tambah satu blok di sini
const pengalaman = [
  {
    nama: "HIMSI",
    peran: "Staff Departemen Pengembangan Minat dan Bakat, Divisi Seni",
    tahun: "2025 sampai 2026",
    kategori: "kampus",
    poin: ["Penanggung jawab Divisi Seni Porgeselsi 2026", "Panitia SI FEST 2026 divisi Seminar dan Sales", "Mentor PKKMB Sistem Informasi Unsri 2026", "Panitia dan pengisi hiburan di SSMO dan SJF 2026"]
  },
  {
    nama: "UKM Harmoni",
    peran: "Anggota Divisi Tari, Subdivisi Tari Tradisional",
    tahun: "2025 sampai sekarang",
    kategori: "kampus",
    poin: ["Pemeran utama Pagelaran 2026", "Pembimbing Ladas dan Pensi 2026", "Penanggung jawab Divisi Kestari Oprec 2026", "Panitia Divisi Acara Raker 2026"]
  },
  {
    nama: "Owithy Business",
    peran: "Founder",
    tahun: "2025 sampai sekarang",
    kategori: "usaha",
    poin: ["Ngurus bisnis online reseller sendiri", "Jualan kosmetik, makeup, makanan ringan, fashion, dan banyak lagi"]
  },
  {
    nama: "Princess Kitchen",
    peran: "Digital Marketing dan Business Development",
    tahun: "Usaha kuliner keluarga",
    kategori: "usaha",
    poin: ["Pegang media sosial usahanya", "Bikin desain promosi dan menu", "Bikin sistem pencatatan penjualan"]
  },
  {
    nama: "Ekstrakurikuler Seni Tari",
    peran: "Ketua Seni Tari",
    tahun: "2023 sampai 2024",
    kategori: "sekolah",
    poin: ["Ngatur latihan dan pentas seni", "Bimbing adik adik junior", "Mewakili sekolah di lomba tari"]
  },
  {
    nama: "Putra Putri Srijaya Negara",
    peran: "Putri Adiwiyata",
    tahun: "2022 sampai 2023",
    kategori: "sekolah",
    poin: ["Bikin pojok baca buat lingkungan sekolah", "Bikin program kelas terbersih"]
  },
  {
    nama: "OSIS SMA",
    peran: "Anggota Sekbid 7",
    tahun: "2022 sampai 2025",
    kategori: "sekolah",
    poin: ["Jadi pembawa acara (MC)", "Panitia 17-an, Hari Guru, Hari Kartini, dan MPLS", "Mewakili OSIS di Festival Berbudaya FOSTAN"]
  },
  {
    nama: "OSIS SMP dan Pramuka",
    peran: "Anggota",
    tahun: "2019 sampai 2022",
    kategori: "sekolah",
    poin: ["Ikut bikin pentas seni dan MPLS", "Ikut pelatihan kepemimpinan dan perkemahan"]
  }
];

const wadah = document.getElementById("daftarPengalaman");
const tombolFilter = document.querySelectorAll(".filter");
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const salinBtn = document.getElementById("salinBtn");

// membuat elemen kecil dengan kelas dan teks, supaya kode di bawah tidak berulang
function buatEl(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks) el.textContent = teks;
  return el;
}

// membuat satu kartu pengalaman, dipakai untuk semua data
function buatKartu(item) {
  const kartu = buatEl("article", "kartu");
  const daftar = buatEl("ul");
  item.poin.forEach(function (teks) {
    daftar.appendChild(buatEl("li", "", teks));
  });
  kartu.append(
    buatEl("h3", "", item.nama),
    buatEl("p", "peran", item.peran),
    buatEl("p", "tahun", item.tahun),
    daftar
  );
  return kartu;
}

// menampilkan kartu sesuai kategori yang dipilih
function tampilkan(kategori) {
  wadah.innerHTML = "";
  pengalaman
    .filter(function (p) { return kategori === "semua" || p.kategori === kategori; })
    .forEach(function (p) { wadah.appendChild(buatKartu(p)); });
}

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolFilter.forEach(function (t) { t.classList.remove("aktif"); });
    tombol.classList.add("aktif");
    tampilkan(tombol.dataset.filter);
  });
});

// menu untuk layar kecil
menuBtn.addEventListener("click", function () {
  const terbuka = menu.classList.toggle("buka");
  menuBtn.setAttribute("aria-expanded", terbuka);
});
menu.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    menu.classList.remove("buka");
    menuBtn.setAttribute("aria-expanded", false);
  }
});

// tombol salin email
salinBtn.addEventListener("click", function () {
  const email = document.getElementById("emailTeks").textContent;
  navigator.clipboard.writeText(email).then(function () {
    salinBtn.textContent = "Tersalin yaaa ><";
    const kotak = salinBtn.getBoundingClientRect();
    hujanEmoji(kotak.left + kotak.width / 2, kotak.top);
    setTimeout(function () { salinBtn.textContent = "Salin email"; }, 2000);
  }).catch(function () {
    salinBtn.textContent = "Salin manual yaa";
  });
});

tampilkan("semua");

// hujan emoji kecil dari satu titik, dipakai saat foto diklik dan email disalin
const emojiHujan = ["💖", "✨", "🎀", "🌸", "💗"];
function hujanEmoji(x, y) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 12; i++) {
    const el = buatEl("span", "emoji-terbang", emojiHujan[i % emojiHujan.length]);
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);

    const sudut = (Math.PI * 2 * i) / 12 + Math.random() * 0.5;
    const jarak = 60 + Math.random() * 80;
    const geserX = Math.cos(sudut) * jarak;
    const geserY = Math.sin(sudut) * jarak - 40;
    const gerak = el.animate([
      { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
      { transform: "translate(calc(-50% + " + geserX + "px), calc(-50% + " + geserY + "px)) scale(1.1)", opacity: 0 }
    ], { duration: 900 + Math.random() * 400, easing: "ease-out" });
    gerak.onfinish = function () { el.remove(); };
  }
}

// foto bisa diklik, fotonya goyang dan emoji berhamburan
const fotoBtn = document.getElementById("fotoBtn");
fotoBtn.addEventListener("click", function (e) {
  const kotak = fotoBtn.getBoundingClientRect();
  hujanEmoji(e.clientX || kotak.left + kotak.width / 2, e.clientY || kotak.top + kotak.height / 3);
  fotoBtn.classList.remove("goyang");
  void fotoBtn.offsetWidth; // memulai ulang animasi
  fotoBtn.classList.add("goyang");
  bunyiCekrek();
  jepret();
  setTimeout(jepret, 220); // cekrek yang kedua
});

// pilihan warna, pilihan terakhir disimpan di browser
const titikTema = document.querySelectorAll(".titik");
function pasangTema(nama) {
  document.documentElement.dataset.tema = nama;
  titikTema.forEach(function (t) { t.setAttribute("aria-pressed", t.dataset.tema === nama); });
}
let temaAwal = "pink";
try { temaAwal = localStorage.getItem("tema") || "pink"; } catch (e) { /* abaikan kalau penyimpanan ditolak */ }
pasangTema(temaAwal);
titikTema.forEach(function (t) {
  t.addEventListener("click", function () {
    pasangTema(t.dataset.tema);
    try { localStorage.setItem("tema", t.dataset.tema); } catch (e) { /* abaikan */ }
  });
});

// kamera yang dipegang bisa cekrek, kilatnya muncul lagi dan lagi selama kursor ada di foto
const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let pengulang = null;
function jepret() {
  if (kurangiGerak) return;
  fotoBtn.classList.remove("jepret");
  void fotoBtn.offsetWidth; // memulai ulang animasi
  fotoBtn.classList.add("jepret");
}
fotoBtn.addEventListener("pointerenter", function (e) {
  if (e.pointerType !== "mouse") return;
  jepret();
  pengulang = setInterval(jepret, 1100);
});
fotoBtn.addEventListener("pointerleave", function () { clearInterval(pengulang); });

// suara cekrek dibuat dari bunyi acak yang sangat pendek, hanya jalan setelah foto diklik
let suara = null;
function bunyiCekrek() {
  try {
    suara = suara || new (window.AudioContext || window.webkitAudioContext)();
    if (suara.state === "suspended") suara.resume();
    [0, 0.14].forEach(function (jeda) {
      const panjang = Math.floor(suara.sampleRate * 0.05);
      const buf = suara.createBuffer(1, panjang, suara.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < panjang; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / panjang);
      const sumber = suara.createBufferSource();
      const volume = suara.createGain();
      sumber.buffer = buf;
      volume.gain.value = 0.25;
      sumber.connect(volume);
      volume.connect(suara.destination);
      sumber.start(suara.currentTime + jeda);
    });
  } catch (e) { /* tanpa suara juga tidak apa apa */ }
}
