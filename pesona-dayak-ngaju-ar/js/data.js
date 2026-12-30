/**
 * Data Budaya & Hotspot 3D Suku Dayak Ngaju
 * Kalimantan Tengah
 */
window.DayakAR = window.DayakAR || {};

window.DayakAR.ARTIFACTS = {
  rumah: {
    id: 'rumah',
    category: 'ARSITEKTUR TRADISIONAL',
    title: 'Huma Betang',
    subtitle: 'Rumah Panjang Suku Dayak Ngaju',
    summary:
      'Huma Betang adalah rumah panggung panjang berbahan kayu ulin yang menjadi pusat kehidupan komunal masyarakat Dayak Ngaju. Dihuni oleh puluhan keluarga sekaligus, bangunan ini melambangkan persatuan, toleransi, dan gotong royong.',
    philosophy:
      'Konsep "Budaya Betang" mengajarkan hidup rukun berdampingan tanpa memandang perbedaan. Posisi rumah yang tinggi melindunginya dari banjir sungai dan satwa liar, sementara orientasi hulu-hilir mengikuti aliran sungai sebagai sumber kehidupan.',
    narration:
      'Huma Betang adalah rumah adat Suku Dayak Ngaju di Kalimantan Tengah. Dibangun di atas tiang tinggi dari kayu ulin yang sangat kuat, rumah panjang ini menjadi simbol persatuan karena dihuni banyak keluarga secara harmonis. Di halamannya sering berdiri patung Sapundu dan bangunan mini Sandung yang sakral.',
    cameraPos: [4.6, 2.7, 5.4],
    targetPos: [0, 1.0, 0],
    specs: [
      { label: 'Material Utama', value: 'Kayu Ulin (Kayu Besi)' },
      { label: 'Tinggi Kolong', value: '3 – 5 Meter' },
      { label: 'Kapasitas', value: '10 – 30+ Kepala Keluarga' },
      { label: 'Ciri Halaman', value: 'Hejan, Sapundu & Sandung' }
    ],
    hotspots: [
      {
        id: 1,
        title: 'Atap Sirap & Ornamen Tingang',
        desc: 'Atap dari bilah kayu ulin tipis (sirap) yang tahan puluhan tahun, dihiasi ukiran siluet Burung Tingang dan Batang Garing di bubungan.',
        pos: [0, 2.55, 0.2]
      },
      {
        id: 2,
        title: 'Tangga Tunggal (Hejan)',
        desc: 'Tangga kayu utuh bertakik yang biasanya berjumlah ganjil. Dahulu dapat ditarik ke atas pada malam hari demi keamanan penghuni.',
        pos: [0.35, 0.72, 1.55]
      },
      {
        id: 3,
        title: 'Patung Sapundu',
        desc: 'Tiang kayu ulin berukir figur manusia atau leluhur yang berdiri di depan Betang, erat kaitannya dengan upacara adat Tiwah.',
        pos: [-2.15, 1.1, 1.45]
      },
      {
        id: 4,
        title: 'Sandung',
        desc: 'Bangunan kecil bertiang tinggi dan berukir indah di pekarangan Betang, tempat penyimpanan tulang-belulang leluhur pasca upacara Tiwah.',
        pos: [2.25, 1.15, 1.15]
      }
    ]
  },

  pakaian: {
    id: 'pakaian',
    category: 'BUSANA & ATRIBUT ADAT',
    title: 'Sangkarut & Lawung',
    subtitle: 'Pakaian Adat Dayak Ngaju beserta Talawang & Mandau',
    summary:
      'Baju Sangkarut adalah rompi adat tanpa lengan dari serat kulit kayu nyamu atau kain tenun yang dihiasi manik-manik motif Batang Garing, koin kuningan, dan dipadukan dengan ikat kepala Lawung berbulu Burung Tingang.',
    philosophy:
      'Setiap warna manik-manik memiliki makna kosmologis: merah melambangkan keberanian, kuning keagungan, putih kesucian, dan hitam keteguhan. Perisai Talawang dan Mandau merepresentasikan kehormatan serta kesiapan menjaga marwah keluarga.',
    narration:
      'Ini adalah busana adat Suku Dayak Ngaju. Baju Sangkarut berupa rompi berhias manik-manik motif Batang Garing dan rumbai kuningan, dipadukan dengan kain Ewah dan mahkota Lawung berbulu burung Tingang. Di sisinya terdapat perisai Talawang dan senjata tradisional Mandau.',
    cameraPos: [0.4, 1.85, 3.85],
    targetPos: [0, 1.15, 0],
    specs: [
      { label: 'Busana Atas', value: 'Baju Sangkarut Bermotif Manik' },
      { label: 'Penutup Kepala', value: 'Lawung + Bulu Tingang' },
      { label: 'Busana Bawah', value: 'Kain Ewah & Rumbai' },
      { label: 'Atribut Adat', value: 'Perisai Talawang & Mandau' }
    ],
    hotspots: [
      {
        id: 1,
        title: 'Lawung & Bulu Burung Tingang',
        desc: 'Ikat kepala bermotif khas Dayak yang diperindah bulu Burung Tingang (Rangkong), lambang kepemimpinan, kewibawaan, dan hubungan dengan alam atas.',
        pos: [0, 2.28, 0.05]
      },
      {
        id: 2,
        title: 'Baju Sangkarut & Kalung Taring',
        desc: 'Rompi adat bertabur manik-manik pola Pohon Kehidupan (Batang Garing), dilengkapi hiasan koin logam kuningan dan kalung manik taring.',
        pos: [0, 1.38, 0.34]
      },
      {
        id: 3,
        title: 'Perisai Talawang',
        desc: 'Perisai kayu ringan berbentuk heksagonal memanjang dengan ukiran bermotif Kamang dan Tingang berwarna merah, hitam, kuning, dan putih.',
        pos: [-1.15, 1.15, 0.25]
      },
      {
        id: 4,
        title: 'Mandau & Kumpang',
        desc: 'Senjata pusaka khas Kalimantan dengan bilah baja melengkung tajam, gagang tanduk berukir, serta sarung kayu (kumpang) berhias anyaman rotan.',
        pos: [1.1, 1.1, 0.2]
      }
    ]
  },

  musik: {
    id: 'musik',
    category: 'ALAT MUSIK TRADISIONAL',
    title: 'Kangkanong, Katambung & Kacapi',
    subtitle: 'Ansambel Musik Pengiring Adat Dayak Ngaju',
    summary:
      'Ketiga instrumen ini membentuk harmoni khas dalam upacara adat, tarian penyambutan, hingga sastra lisan Karungut. Anda dapat menekan tombol nada di bawah untuk mencoba suara masing-masing alat musik.',
    philosophy:
      'Alunan Kangkanong yang nyaring, tabuhan Katambung yang ritmis, dan petikan Kacapi yang syahdu mencerminkan keseimbangan antara energi kegembiraan, ketegasan langkah, dan kelembutan hati masyarakat Dayak Ngaju.',
    narration:
      'Suku Dayak Ngaju memiliki ansambel musik tradisional yang harmonis, terdiri dari Kangkanong yaitu lima buah gong kuningan di atas kotak kayu berukir, gendang Katambung berbentuk jam pasir, serta alat musik petik Kacapi berukir kepala Burung Tingang. Silakan sentuh tombol instrumen untuk mendengarkan suaranya.',
    cameraPos: [0.2, 2.25, 4.2],
    targetPos: [0, 0.65, 0],
    specs: [
      { label: 'Kangkanong', value: '5 Gong Pencu Kuningan (Melodi)' },
      { label: 'Katambung', value: 'Gendang Jam Pasir (Ritme)' },
      { label: 'Kacapi', value: 'Petik 2 Senar Ukir Tingang' },
      { label: 'Penggunaan', value: 'Tari Adat, Karungut & Upacara' }
    ],
    hotspots: [
      {
        id: 1,
        title: 'Kangkanong (5 Gong Kuningan)',
        desc: 'Lima buah gong kecil berbahan kuningan yang diletakkan berjajar di atas kotak kayu rancak berukir dan dimainkan dengan dua stik pemukul kayu.',
        pos: [0, 0.95, -0.35]
      },
      {
        id: 2,
        title: 'Gendang Katambung',
        desc: 'Gendang bermembran tunggal berbentuk ramping di tengah (jam pasir), diikat anyaman rotan dan pasak kayu untuk menyetem ketegangan kulit.',
        pos: [-1.45, 0.82, 0.6]
      },
      {
        id: 3,
        title: 'Kacapi Dayak Ngaju',
        desc: 'Alat musik berdawai dua menyerupai perahu ramping dengan ujung kepala berukir Burung Tingang, lazim mengiringi tembang Karungut.',
        pos: [1.2, 0.62, 0.72]
      }
    ]
  }
};
