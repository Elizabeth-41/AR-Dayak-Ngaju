/**
 * Generator Tekstur PBR Kanvas Prosedural
 * Menghasilkan diffuse, bump, dan pola ukiran Dayak Ngaju tanpa butuh file gambar eksternal.
 */
window.DayakAR = window.DayakAR || {};

window.DayakAR.Textures = (function () {
  const cache = {};

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function configureTex(canvas, repeatX = 1, repeatY = 1, isColor = true) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor) tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // Tekstur Kayu Ulin (Ironwood)
  function getUlinWood(repeatX = 1, repeatY = 1, dark = false) {
    const key = `ulin_${repeatX}_${repeatY}_${dark}`;
    if (cache[key]) return cache[key];

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = dark ? '#2a1811' : '#4a2b1d';
    ctx.fillRect(0, 0, 512, 512);

    // Serat kayu
    for (let i = 0; i < 160; i++) {
      const y = (i / 160) * 512;
      ctx.strokeStyle = i % 3 === 0
        ? (dark ? 'rgba(15, 7, 4, 0.45)' : 'rgba(34, 18, 10, 0.35)')
        : (dark ? 'rgba(72, 42, 26, 0.25)' : 'rgba(105, 66, 42, 0.28)');
      ctx.lineWidth = 1 + (i % 4);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 512; x += 32) {
        const wave = Math.sin(x * 0.02 + i * 0.4) * 3.5;
        ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    // Garis sambungan papan tipis
    ctx.strokeStyle = 'rgba(10, 5, 3, 0.45)';
    ctx.lineWidth = 2;
    for (let y = 64; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    const tex = configureTex(c, repeatX, repeatY, true);
    cache[key] = tex;
    return tex;
  }

  // Tekstur Atap Sirap (Shingles)
  function getSirapRoof(repeatX = 4, repeatY = 2) {
    const key = `sirap_${repeatX}_${repeatY}`;
    if (cache[key]) return cache[key];

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2d1c14';
    ctx.fillRect(0, 0, 512, 512);

    const rows = 8;
    const cols = 8;
    const rw = 512 / cols;
    const rh = 512 / rows;

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (rw / 2);
      for (let col = -1; col <= cols; col++) {
        const x = col * rw + offset;
        const y = r * rh;
        const shade = 36 + ((r * 13 + col * 19) % 24);
        ctx.fillStyle = `rgb(${shade + 16}, ${shade}, ${Math.max(12, shade - 10)})`;
        ctx.fillRect(x + 2, y + 2, rw - 4, rh - 3);

        // Bayangan bawah bilah sirap
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(x, y + rh - 4, rw, 4);
      }
    }

    const tex = configureTex(c, repeatX, repeatY, true);
    cache[key] = tex;
    return tex;
  }

  // Tekstur Manik-Manik Baju Sangkarut (Motif Batang Garing & Dayak Ngaju)
  function getSangkarutBeads() {
    if (cache.sangkarut) return cache.sangkarut;

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');

    // Dasar hitam/marun pekat
    ctx.fillStyle = '#1b110f';
    ctx.fillRect(0, 0, 512, 512);

    // Pita border atas & bawah khas Dayak (Merah, Emas, Putih)
    const drawBorderBand = (y) => {
      ctx.fillStyle = '#b52b27';
      ctx.fillRect(0, y, 512, 34);
      ctx.fillStyle = '#e8b44c';
      ctx.fillRect(0, y + 5, 512, 5);
      ctx.fillRect(0, y + 24, 512, 5);

      // Motif tumpal / segitiga manik
      ctx.fillStyle = '#f8f2e8';
      for (let x = 0; x < 512; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, y + 22);
        ctx.lineTo(x + 12, y + 11);
        ctx.lineTo(x + 24, y + 22);
        ctx.closePath();
        ctx.fill();
      }
    };

    drawBorderBand(18);
    drawBorderBand(456);

    // Motif Pohon Kehidupan (Batang Garing) di bagian tengah dada
    const cx = 256;
    ctx.strokeStyle = '#e8b44c';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx, 430);
    ctx.lineTo(cx, 95);
    ctx.stroke();

    // Ujung tombak atas Batang Garing
    ctx.fillStyle = '#f7efe6';
    ctx.beginPath();
    ctx.moveTo(cx, 66);
    ctx.lineTo(cx - 16, 106);
    ctx.lineTo(cx + 16, 106);
    ctx.closePath();
    ctx.fill();

    // Cabang melengkung simetris (sulur Dayak)
    const branchY = [150, 215, 280, 345];
    branchY.forEach((by, idx) => {
      const span = 65 + idx * 24;
      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = idx % 2 === 0 ? '#d93829' : '#e8b44c';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, by);
        ctx.bezierCurveTo(
          cx + dir * span * 0.45, by - 30,
          cx + dir * span * 0.85, by + 22,
          cx + dir * span, by - 14
        );
        ctx.stroke();

        // Ujung spiral/bulatan manik
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx + dir * span, by - 14, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2d936c';
        ctx.beginPath();
        ctx.arc(cx + dir * span, by - 14, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    // Guci / wadah bawah Batang Garing
    ctx.fillStyle = '#e8b44c';
    ctx.beginPath();
    ctx.ellipse(cx, 412, 34, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b52b27';
    ctx.beginPath();
    ctx.ellipse(cx, 412, 20, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tekstur titik-titik manik halus
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let y = 0; y < 512; y += 8) {
      for (let x = 0; x < 512; x += 8) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    const tex = configureTex(c, 1, 1, true);
    cache.sangkarut = tex;
    return tex;
  }

  // Tekstur Perisai Talawang (Motif Kamang & Sulur Dayak)
  function getTalawangTexture() {
    if (cache.talawang) return cache.talawang;

    const c = makeCanvas(512, 1024);
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#21130e';
    ctx.fillRect(0, 0, 512, 1024);

    // Bingkai merah & putih
    ctx.strokeStyle = '#c42e27';
    ctx.lineWidth = 22;
    ctx.strokeRect(24, 24, 464, 976);

    ctx.strokeStyle = '#f3ebd8';
    ctx.lineWidth = 6;
    ctx.strokeRect(42, 42, 428, 940);

    // Wajah stilasi Kamang (penjaga) di tengah
    const cx = 256;
    const cy = 512;

    // Lingkaran aura merah-emas
    ctx.fillStyle = '#b52b27';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 155, 225, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#e8b44c';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 138, 206, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Mata stilasi besar simetris
    [-64, 64].forEach((dx) => {
      ctx.fillStyle = '#fff9ec';
      ctx.beginPath();
      ctx.arc(cx + dx, cy - 42, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#140c09';
      ctx.beginPath();
      ctx.arc(cx + dx, cy - 42, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e8b44c';
      ctx.beginPath();
      ctx.arc(cx + dx, cy - 42, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    // Mulut & taring simbolis
    ctx.fillStyle = '#160d0a';
    ctx.beginPath();
    ctx.roundRect(cx - 72, cy + 38, 144, 52, 20);
    ctx.fill();

    ctx.fillStyle = '#fff9ec';
    [-46, -18, 18, 46].forEach((dx) => {
      ctx.beginPath();
      ctx.moveTo(cx + dx - 9, cy + 40);
      ctx.lineTo(cx + dx, cy + 72);
      ctx.lineTo(cx + dx + 9, cy + 40);
      ctx.closePath();
      ctx.fill();
    });

    // Sulur ornamen atas dan bawah
    [160, 864].forEach((oy, idx) => {
      const flip = idx === 0 ? 1 : -1;
      ctx.strokeStyle = '#e8b44c';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(cx, oy - flip * 80);
      ctx.lineTo(cx, oy + flip * 80);
      ctx.stroke();

      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = '#f8f2e8';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx + dir * 75, oy, 46, 0, Math.PI * 1.4);
        ctx.stroke();
      });
    });

    const tex = configureTex(c, 1, 1, true);
    cache.talawang = tex;
    return tex;
  }

  // Tekstur Rancak Kangkanong (Kayu Ukir Merah Emas)
  function getCarvedRancak() {
    if (cache.rancak) return cache.rancak;

    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#381b13';
    ctx.fillRect(0, 0, 512, 256);

    // Strip ornamen emas & merah
    ctx.fillStyle = '#a82424';
    ctx.fillRect(0, 20, 512, 24);
    ctx.fillRect(0, 212, 512, 24);

    ctx.strokeStyle = '#e0a84c';
    ctx.lineWidth = 5;
    for (let x = 32; x < 512; x += 64) {
      ctx.beginPath();
      ctx.arc(x, 128, 28, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x - 32, 128);
      ctx.bezierCurveTo(x - 16, 70, x + 16, 186, x + 32, 128);
      ctx.stroke();
    }

    const tex = configureTex(c, 2, 1, true);
    cache.rancak = tex;
    return tex;
  }

  // Tekstur Kulit Gendang Katambung
  function getDrumSkin() {
    if (cache.drumSkin) return cache.drumSkin;

    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
    grad.addColorStop(0, '#ead8b8');
    grad.addColorStop(0.7, '#d3b88c');
    grad.addColorStop(1, '#9c7d54');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Bintik tekstur organik kulit
    for (let i = 0; i < 320; i++) {
      const x = (i * 53) % 256;
      const y = (i * 97) % 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(110, 78, 42, 0.16)' : 'rgba(255, 248, 232, 0.18)';
      ctx.beginPath();
      ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = configureTex(c, 1, 1, true);
    cache.drumSkin = tex;
    return tex;
  }

  return {
    getUlinWood,
    getSirapRoof,
    getSangkarutBeads,
    getTalawangTexture,
    getCarvedRancak,
    getDrumSkin
  };
})();
