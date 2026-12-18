export interface Padukuhan {
  nomor: string;
  nama: string;
  luasHa: string;
}

export interface DemografiData {
  sumber: string;
  lakiLaki: string;
  perempuan: string;
  total: string;
}

export interface PekerjaanData {
  nama: string;
  jumlah: number;
}

export interface KelompokUsiaData {
  kelompok: string;
  rentang: string;
  jumlah: number;
}

export interface PendidikanData {
  tingkat: string;
  jumlah: number;
}

export interface WisataItem {
  nama: string;
  keterangan: string;
}

export const PADUKUHAN_INFO = {
  namaPadukuhan: "Padukuhan Kangkung A",
  kalurahan: "Ngeposari",
  kapanewon: "Semanu",
  kabupaten: "Gunungkidul",
  provinsi: "Daerah Istimewa Yogyakarta",
  kodePos: "55893",
  alamatLengkap:
    "Padukuhan Kangkung A, Kalurahan Ngeposari, Kapanewon Semanu, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta 55893",
  aksesUtama: "Jl. Nasional III (Jl. Wonosari–Semanu)",
  landmark: "Balai Padukuhan Kangkung A",
  plusCode: "2M29+X8F",
  latitude: -8.0008,
  longitude: 110.6683,
  koordinat: "8°0'3\"S 110°40'6\"E (-8.0008, 110.6683)",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=-8.0008,110.6683",
  mapsEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=110.6613%2C-8.0063%2C110.6753%2C-7.9953&layer=mapnik&marker=-8.0008%2C110.6683",
  luasHa: "16,75 km² (1.675 hektare)",
};

export const GEOGRAFI_DATA = {
  padukuhan: "Padukuhan Kangkung A",
  kalurahan: "Ngeposari",
  kapanewon: "Semanu",
  kabupaten: "Gunungkidul",
  provinsi: "Daerah Istimewa Yogyakarta",
  kodePos: "55893",
  aksesUtama: "Jl. Nasional III (Jl. Wonosari–Semanu)",
  landmark: "Balai Padukuhan Kangkung A (Plus Code: 2M29+X8F)",
  berdiri: "1946",
  ketinggian: "± 800 mdpl",
  koordinat: "8°0'3\"S 110°40'6\"E (-8.0008, 110.6683)",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=-8.0008,110.6683",
  mapsEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=110.6613%2C-8.0063%2C110.6753%2C-7.9953&layer=mapnik&marker=-8.0008%2C110.6683",
  batas: {
    utara: "Padukuhan Ngepos (Kalurahan Ngeposari)",
    selatan: "Padukuhan Keblak (Kalurahan Ngeposari)",
    barat: "Padukuhan Kangkung B (Kalurahan Ngeposari)",
    timur: "Padukuhan Mojo & Keblak (Kalurahan Ngeposari)",
  },
  jarak: [
    { tujuan: "Kapanewon Semanu", jarak: "2 km" },
    { tujuan: "Wonosari (via Jl. Nasional III)", jarak: "9 km" },
    { tujuan: "Yogyakarta", jarak: "52 km" },
  ],
};

export const PEMERINTAHAN_DATA = {
  ringkasan: {
    padukuhan: "Kangkung A (No. 06)",
    strukturWilayah: "1 RW (RW 06) · 3 RT (RT 01–RT 03)",
    luasWilayah: "16,75 km² (1.675 hektare)",
    landmark: "Balai Padukuhan Kangkung A",
    plusCode: "2M29+X8F",
    aksesUtama: "Jl. Nasional III (Jl. Wonosari–Semanu)",
    kodePos: "55893",
  },
  padukuhanList: [
    { nomor: "01", nama: "Tunggaknongko", luasHa: "51,72" },
    { nomor: "02", nama: "Kalangbangi Lor A", luasHa: "79,90" },
    { nomor: "03", nama: "Kalangbangi Lor B", luasHa: "70,87" },
    { nomor: "04", nama: "Kalangbangi Wetan", luasHa: "51,27" },
    { nomor: "05", nama: "Kalangbangi Kulon", luasHa: "35,67" },
    { nomor: "06", nama: "Kangkung A", luasHa: "1.675" },
    { nomor: "07", nama: "Kangkung B", luasHa: "57,43" },
    { nomor: "08", nama: "Ngepos", luasHa: "60,53" },
    { nomor: "09", nama: "Keblak", luasHa: "132,56" },
    { nomor: "10", nama: "Munggur", luasHa: "62,17" },
    { nomor: "11", nama: "Kranggan", luasHa: "72,47" },
    { nomor: "12", nama: "Gunungsari", luasHa: "100,41" },
    { nomor: "13", nama: "Mojo", luasHa: "85,22" },
    { nomor: "14", nama: "Semuluh Lor", luasHa: "66,37" },
    { nomor: "15", nama: "Semuluh Kidul", luasHa: "75,08" },
    { nomor: "16", nama: "Ngaglik", luasHa: "58,66" },
    { nomor: "17", nama: "Jragum", luasHa: "71,07" },
    { nomor: "18", nama: "Wediutah", luasHa: "189,36" },
    { nomor: "19", nama: "Gemulung", luasHa: "54,17" },
  ] as Padukuhan[],
};

export const DEMOGRAFI_DATA = {
  ringkasan: {
    totalPenduduk: 432,
    totalKK: 144,
    strukturWilayah: "1 RW (RW 06) dan 3 RT (RT 01 s.d. RT 03)",
    lakiLaki: 214,
    lakiLakiPersen: "49,5%",
    perempuan: 218,
    perempuanPersen: "50,5%",
  },
  populasi: [
    {
      sumber: "Profil Padukuhan Kangkung A",
      lakiLaki: "214 (49,5%)",
      perempuan: "218 (50,5%)",
      total: "± 432 Jiwa",
    },
  ] as DemografiData[],
  kelompokUsia: [
    { kelompok: "Anak-anak", rentang: "0–14 tahun", jumlah: 77 },
    { kelompok: "Usia Produktif", rentang: "15–64 tahun", jumlah: 290 },
    { kelompok: "Lansia", rentang: "65+ tahun", jumlah: 65 },
  ] as KelompokUsiaData[],
  mataPencaharian: [
    { nama: "Petani & Pekebun (Lahan Kering/Palawija)", jumlah: 112 },
    { nama: "Peternak (Sapi & Kambing)", jumlah: 38 },
    { nama: "Pedagang & UMKM (Koridor Jl. Wonosari–Semanu)", jumlah: 44 },
    { nama: "Karyawan Swasta & Buruh", jumlah: 51 },
    { nama: "Pelajar / Mahasiswa", jumlah: 88 },
    { nama: "Mengurus Rumah Tangga & Lainnya", jumlah: 99 },
  ] as PekerjaanData[],
  pendidikan: [
    { tingkat: "Belum / Tidak Sekolah", jumlah: 43 },
    { tingkat: "SD / Sederajat", jumlah: 117 },
    { tingkat: "SMP / Sederajat", jumlah: 104 },
    { tingkat: "SMA / SMK / Sederajat", jumlah: 138 },
    { tingkat: "Diploma / Sarjana (D3/S1)", jumlah: 30 },
  ] as PendidikanData[],
  catatan:
    "Data profil estimasi kewilayahan Padukuhan Kangkung A, Kalurahan Ngeposari",
};

export const EKONOMI_DATA = {
  sentra: [
    {
      judul: "Pertanian & Ladang",
      lokasi: "Padukuhan Kangkung A",
      keterangan: "Warga mengelola lahan tadah hujan untuk palawija, jagung, dan ketela.",
    },
    {
      judul: "Anyaman Bambu",
      lokasi: "Turun-temurun",
      keterangan: "Bambu dianyam menjadi keranjang, tampah, dan perabot rumah tangga.",
    },
    {
      judul: "Usaha Jalur Utama",
      lokasi: "Jl. Nasional III (Wonosari–Semanu)",
      keterangan: "Perdagangan harian dan jasa di koridor utama Padukuhan Kangkung A.",
    },
  ],
};

export const WISATA_DATA = {
  alam: [
    {
      nama: "Kali Ngereneng",
      keterangan: "Mata air perbukitan Wediutah, Ngeposari",
    },
    {
      nama: "Embung & Goa Jlamprong",
      keterangan: "Semuluh Lor & Mojo, Ngeposari",
    },
    {
      nama: "Goa Sinden, Gesing, Jlamprong",
      keterangan: "Kawasan Karst Kalurahan Ngeposari",
    },
    {
      nama: "Agrowisata",
      keterangan: "Wisata agro dan edukasi kawasan Semanu",
    },
  ] as WisataItem[],
  budaya: [
    {
      nama: "Kampung Hanacaraka",
      keterangan: "Pelestarian aksara Jawa di Ngeposari",
    },
    {
      nama: "Rasulan",
      keterangan: "Upacara adat bersih dusun tahunan",
    },
    {
      nama: "Cing-cing Goling",
      keterangan: "Selamatan & bersih kali adat setempat",
    },
    {
      nama: "Terbangan & Hadroh",
      keterangan: "Kesenian Dzikir Maulud warga padukuhan",
    },
  ] as WisataItem[],
  catatanPenutup:
    "Padukuhan Kangkung A merupakan bagian dari Kalurahan Ngeposari yang ditetapkan sebagai Kalurahan Budaya (2024) dan Desa Wisata Mandiri Budaya di Kapanewon Semanu, Kabupaten Gunungkidul.",
};
