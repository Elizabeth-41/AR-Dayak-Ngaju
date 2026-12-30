# Pesona Dayak Ngaju — Web AR Budaya 3D

Website Augmented Reality (WebAR) interaktif bertema budaya **Suku Dayak Ngaju (Kalimantan Tengah)**. Dirancang khusus untuk akses melalui **Scan QR Code dari HP**, lengkap dengan gerbang QR Code dinamis untuk desktop dan mode simulasi HP.

## Struktur Folder
```
pesona-dayak-ngaju-ar/
├── index.html       # Halaman utama (Gerbang QR Desktop + Penampil AR Mobile)
├── css/
│   └── styles.css   # Tema visual Dayak Ngaju & layout responsif
├── js/
│   ├── data.js      # Konten budaya, spesifikasi & koordinat hotspot 3D
│   ├── textures.js  # Tekstur PBR kanvas prosedural (ulin, sirap, manik, talawang)
│   ├── models.js    # Model 3D Three.js (Huma Betang, Pakaian Adat, Alat Musik)
│   ├── audio.js     # Simulator suara alat musik (Web Audio API) & narasi suara
│   └── app.js       # Logika deteksi perangkat, QR Code HD, Kamera AR & Foto AR
├── netlify.toml     # Konfigurasi header izin kamera untuk Netlify
└── README.md        # Panduan singkat
```

## Cara Hosting Cepat di Netlify (Gratis + Otomatis HTTPS)
1. Ekstrak file ZIP ini sehingga menjadi satu folder (pastikan file `index.html` berada langsung di dalam folder tersebut).
2. Buka **https://app.netlify.com/drop** (login/daftar gratis menggunakan akun Google atau GitHub).
3. Seret (*drag & drop*) folder hasil ekstrak ke kotak unggah di Netlify Drop.
4. Tunggu beberapa detik hingga link `https://...netlify.app` aktif.
5. Buka link tersebut di laptop untuk melihat QR Code atau klik **Unduh QR Code (PNG HD)**, lalu pindai dengan kamera HP.
