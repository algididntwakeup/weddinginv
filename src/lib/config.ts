/**
 * Satu-satunya sumber data konten undangan.
 * Semua nilai di bawah masih PLACEHOLDER -- ganti di sini saja, seluruh
 * halaman ikut berubah.
 */

export const wedding = {
  bride: {
    name: "Unan",
    fullName: "Unan Placeholder",
    parents: "Putri dari Bapak [Nama Ayah] & Ibu [Nama Ibu]",
    instagram: "#",
  },
  groom: {
    name: "Algi",
    fullName: "Algi Placeholder",
    parents: "Putra dari Bapak [Nama Ayah] & Ibu [Nama Ibu]",
    instagram: "#",
  },

  /**
   * TODO: tanggal & jam pasti belum ditentukan (lihat bagian 15 PRD).
   * Selama `isDateConfirmed` masih false, UI menampilkan label
   * "tanggal menyusul" dan countdown memakai tanggal sementara di bawah.
   */
  isDateConfirmed: false,
  date: "2027-05-15T09:00:00+07:00",

  venue: {
    name: "Green Forest Lembang",
    address: "Jl. Sersan Bajuri, Lembang, Kabupaten Bandung Barat, Jawa Barat",
    mapsEmbedQuery: "Green Forest Resort Lembang",
    mapsLink: "https://maps.google.com/?q=Green+Forest+Resort+Lembang",
  },

  events: [
    {
      title: "Akad Nikah",
      time: "09.00 WIB",
      note: "Waktu masih sementara",
    },
    {
      title: "Resepsi",
      time: "11.00 - 14.00 WIB",
      note: "Waktu masih sementara",
    },
  ],

  story: [
    {
      scene: "Kenalan",
      year: "20XX",
      text: "Dua orang yang belum saling kenal, berjalan di jalur yang berbeda.",
    },
    {
      scene: "Dekat",
      year: "20XX",
      text: "Jarak yang tadinya jauh perlahan menipis, kabut mulai terangkat.",
    },
    {
      scene: "Lamaran",
      year: "20XX",
      text: "Satu langkah berhenti, satu pertanyaan diajukan, satu jawaban mengubah segalanya.",
    },
    {
      scene: "Menikah",
      year: "20XX",
      text: "Dan hari ini kami berjalan beriringan menuju pelaminan.",
    },
  ],

  gifts: [
    { bank: "Bank Placeholder", number: "1234567890", holder: "Nama Penerima" },
    { bank: "E-Wallet Placeholder", number: "08xxxxxxxxxx", holder: "Nama Penerima" },
  ],

  gallery: [
    "Momen pertama",
    "Sore di Lembang",
    "Tertawa",
    "Tangan",
    "Berjalan",
    "Menunggu",
  ],
} as const;

export const attendanceLabels = {
  hadir: "Insya Allah hadir",
  tidak_hadir: "Berhalangan hadir",
  masih_ragu: "Masih belum pasti",
} as const;
