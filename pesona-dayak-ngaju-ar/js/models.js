/**
 * Builder Model 3D Skulptural Budaya Dayak Ngaju (Three.js)
 * 1. Huma Betang + Hejan + Sapundu + Sandung
 * 2. Pakaian Adat (Baju Sangkarut, Lawung, Ewah, Talawang, Mandau)
 * 3. Alat Musik (Kangkanong 5 Gong, Katambung, Kacapi Ukir Tingang)
 */
window.DayakAR = window.DayakAR || {};

window.DayakAR.Models = (function () {
  const T = window.DayakAR.Textures;

  function enableShadows(obj) {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return obj;
  }

  // =========================================================================
  // 1. HUMA BETANG (RUMAH ADAT)
  // =========================================================================
  function buildHumaBetang() {
    const group = new THREE.Group();
    group.name = 'HumaBetang';

    const ulinDark = new THREE.MeshStandardMaterial({
      map: T.getUlinWood(1, 2, true),
      roughness: 0.78,
      metalness: 0.05
    });
    const ulinWall = new THREE.MeshStandardMaterial({
      map: T.getUlinWood(3, 1, false),
      roughness: 0.72,
      metalness: 0.04
    });
    const sirapMat = new THREE.MeshStandardMaterial({
      map: T.getSirapRoof(5, 2),
      roughness: 0.85,
      metalness: 0.04
    });
    const redAccent = new THREE.MeshStandardMaterial({ color: 0x9e221e, roughness: 0.55 });
    const goldAccent = new THREE.MeshStandardMaterial({ color: 0xdca444, roughness: 0.38, metalness: 0.55 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x625d58, roughness: 0.92 });
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x2f3b26, roughness: 0.95 });

    // Alas pekarangan melingkar rapi
    const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.35, 3.5, 0.14, 48), groundMat);
    baseDisc.position.y = -0.07;
    group.add(baseDisc);

    const baseRim = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.05, 10, 64), ulinDark);
    baseRim.rotation.x = Math.PI / 2;
    baseRim.position.y = -0.02;
    group.add(baseRim);

    // Tiang panggung kayu ulin + umpak batu + balok pengikat
    const colX = [-1.75, -0.88, 0, 0.88, 1.75];
    const colZ = [-0.85, 0, 0.85, 1.28];
    const pillarGeo = new THREE.CylinderGeometry(0.068, 0.078, 1.12, 12);
    const umpakGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.14, 8);

    colX.forEach((x) => {
      colZ.forEach((z) => {
        const pillar = new THREE.Mesh(pillarGeo, ulinDark);
        pillar.position.set(x, 0.56, z);
        group.add(pillar);

        const umpak = new THREE.Mesh(umpakGeo, stoneMat);
        umpak.position.set(x, 0.07, z);
        group.add(umpak);
      });
    });

    // Balok pengikat horizontal & silang di kolong rumah
    colZ.forEach((z) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.08, 0.09), ulinDark);
      beam.position.set(0, 0.98, z);
      group.add(beam);
    });
    colX.forEach((x) => {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.25), ulinDark);
      cross.position.set(x, 1.04, 0.2);
      group.add(cross);
    });

    // Lantai utama & teras depan (Karayan)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.1, 2.38), ulinWall);
    deck.position.set(0, 1.12, 0.22);
    group.add(deck);

    // Dinding utama Huma Betang
    const houseBody = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.94, 1.65), ulinWall);
    houseBody.position.set(0, 1.64, -0.05);
    group.add(houseBody);

    // Pintu utama & jendela berbingkai motif merah-emas
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.68, 0.06), redAccent);
    doorFrame.position.set(0.35, 1.52, 0.78);
    group.add(doorFrame);

    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.62, 0.07), ulinDark);
    doorPanel.position.set(0.35, 1.5, 0.79);
    group.add(doorPanel);

    [-1.15, -0.45, 1.15].forEach((wx) => {
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.05), goldAccent);
      winFrame.position.set(wx, 1.68, 0.78);
      group.add(winFrame);

      const winDark = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.06), ulinDark);
      winDark.position.set(wx, 1.68, 0.79);
      group.add(winDark);
    });

    // Pagar teras depan (Karayan)
    const railLeft = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.06), ulinDark);
    railLeft.position.set(-0.98, 1.52, 1.32);
    group.add(railLeft);

    const railRight = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.06), ulinDark);
    railRight.position.set(1.28, 1.52, 1.32);
    group.add(railRight);

    for (let px = -1.8; px <= 1.82; px += 0.26) {
      if (px > 0.05 && px < 0.65) continue; // celah masuk tangga Hejan
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.38, 0.045), ulinDark);
      post.position.set(px, 1.34, 1.32);
      group.add(post);
    }

    // Atap Sirap Pelana (Prism Extrusion)
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-1.38, 0);
    roofShape.lineTo(0, 1.12);
    roofShape.lineTo(1.38, 0);
    roofShape.closePath();

    const roofExtrude = new THREE.ExtrudeGeometry(roofShape, {
      depth: 4.35,
      bevelEnabled: false
    });
    roofExtrude.translate(0, 0, -2.175);
    const roofMesh = new THREE.Mesh(roofExtrude, sirapMat);
    roofMesh.rotation.y = Math.PI / 2;
    roofMesh.position.set(0, 2.04, 0.12);
    group.add(roofMesh);

    // Balok bubungan & ornamen ujung atap (Burung Tingang / tanduk silang)
    const ridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.09, 0.09), redAccent);
    ridgeBeam.position.set(0, 3.16, 0.12);
    group.add(ridgeBeam);

    [-2.2, 2.2].forEach((rx) => {
      [-1, 1].forEach((dir) => {
        const finial = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.42, 6), goldAccent);
        finial.position.set(rx, 3.28, 0.12 + dir * 0.12);
        finial.rotation.x = dir * 0.55;
        group.add(finial);
      });
    });

    // Tangga Tunggal Bertakik (HEJAN)
    const hejanGroup = new THREE.Group();
    const hejanLog = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.65, 10), ulinDark);
    hejanGroup.add(hejanLog);
    for (let s = -0.62; s <= 0.62; s += 0.22) {
      const notch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.14), ulinWall);
      notch.position.set(0, s, 0.08);
      hejanGroup.add(notch);
    }
    hejanGroup.position.set(0.35, 0.58, 1.62);
    hejanGroup.rotation.x = -0.58;
    group.add(hejanGroup);

    // PATUNG SAPUNDU (Kiri depan)
    const sapundu = new THREE.Group();
    const sapBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.55, 12), ulinDark);
    sapBase.position.y = 0.78;
    sapundu.add(sapBase);

    const sapHead = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 14), ulinWall);
    sapHead.position.y = 1.68;
    sapHead.scale.set(0.95, 1.2, 0.95);
    sapundu.add(sapHead);

    const sapCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.14, 8), redAccent);
    sapCrown.position.y = 1.88;
    sapundu.add(sapCrown);

    const sapBand = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 18), goldAccent);
    sapBand.rotation.x = Math.PI / 2;
    sapBand.position.y = 1.2;
    sapundu.add(sapBand);

    sapundu.position.set(-2.15, 0, 1.45);
    group.add(sapundu);

    // BANGUNAN MINI SANDUNG (Kanan depan)
    const sandung = new THREE.Group();
    [[-0.22, -0.18], [0.22, -0.18], [-0.22, 0.18], [0.22, 0.18]].forEach(([px, pz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.95, 8), ulinDark);
      leg.position.set(px, 0.475, pz);
      sandung.add(leg);
    });
    const sandungBox = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.52), redAccent);
    sandungBox.position.y = 1.15;
    sandung.add(sandungBox);

    const sandungTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.56), goldAccent);
    sandungTrim.position.y = 0.96;
    sandung.add(sandungTrim);

    const sandungRoof = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.36, 4), sirapMat);
    sandungRoof.rotation.y = Math.PI / 4;
    sandungRoof.position.y = 1.54;
    sandung.add(sandungRoof);

    const sandungTop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), goldAccent);
    sandungTop.position.y = 1.75;
    sandung.add(sandungTop);

    sandung.position.set(2.25, 0, 1.15);
    sandung.rotation.y = -0.35;
    group.add(sandung);

    return enableShadows(group);
  }

  // =========================================================================
  // 2. PAKAIAN ADAT (SANGKARUT, LAWUNG, TALAWANG & MANDAU)
  // =========================================================================
  function buildPakaianAdat() {
    const group = new THREE.Group();
    group.name = 'PakaianAdat';

    const woodDark = new THREE.MeshStandardMaterial({
      map: T.getUlinWood(1, 1, true),
      roughness: 0.58,
      metalness: 0.08
    });
    const sangkarutMat = new THREE.MeshStandardMaterial({
      map: T.getSangkarutBeads(),
      roughness: 0.62,
      metalness: 0.1
    });
    const redCloth = new THREE.MeshStandardMaterial({ color: 0x9f211e, roughness: 0.78 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xe3b34c, roughness: 0.25, metalness: 0.85 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dbe2, roughness: 0.22, metalness: 0.92 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4eee2, roughness: 0.6 });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x161210, roughness: 0.55 });
    const talawangMat = new THREE.MeshStandardMaterial({
      map: T.getTalawangTexture(),
      roughness: 0.65,
      metalness: 0.05
    });

    // Alas panggung display bundar bertingkat
    const pedestal1 = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.9, 0.14, 48), woodDark);
    pedestal1.position.y = 0.07;
    group.add(pedestal1);

    const pedestalRing = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.028, 10, 64), brassMat);
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = 0.14;
    group.add(pedestalRing);

    // Tiang manekin kayu gelap
    const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.9, 14), woodDark);
    standPole.position.y = 0.55;
    group.add(standPole);

    // Torso Manekin + Baju Sangkarut
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.25, 0.74, 24), sangkarutMat);
    torso.scale.set(1.18, 1, 0.72);
    torso.position.y = 1.4;
    group.add(torso);

    // Bahu manekin
    const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.52, 8, 16), woodDark);
    shoulders.rotation.z = Math.PI / 2;
    shoulders.position.y = 1.73;
    group.add(shoulders);

    // Rumbai koin kuningan di tepi bawah Baju Sangkarut
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.008, 12), brassMat);
      coin.rotation.x = Math.PI / 2;
      coin.rotation.z = -ang;
      coin.position.set(Math.cos(ang) * 0.31, 1.0, Math.sin(ang) * 0.19);
      group.add(coin);
    }

    // Kain Ewah (Lilitan pinggang & kain menjuntai depan-belakang)
    const waistWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.22, 24), redCloth);
    waistWrap.scale.set(1.18, 1, 0.74);
    waistWrap.position.y = 0.94;
    group.add(waistWrap);

    const ewahFront = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.03), redCloth);
    ewahFront.position.set(0, 0.62, 0.22);
    group.add(ewahFront);

    const ewahTrim = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.07, 0.035), brassMat);
    ewahTrim.position.set(0, 0.34, 0.22);
    group.add(ewahTrim);

    // Leher & Kepala Manekin
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.18, 16), woodDark);
    neck.position.y = 1.84;
    group.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 24), woodDark);
    head.scale.set(0.92, 1.16, 1.0);
    head.position.y = 2.04;
    group.add(head);

    // Kalung Taring & Manik
    for (let i = -4; i <= 4; i++) {
      const ang = (i / 5) * 0.95;
      const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.085, 8), whiteMat);
      tusk.position.set(Math.sin(ang) * 0.19, 1.69 - Math.abs(i) * 0.01, Math.cos(ang) * 0.16);
      tusk.rotation.x = Math.PI + 0.25;
      tusk.rotation.z = -ang * 0.3;
      group.add(tusk);
    }

    // LAWUNG (Ikat Kepala) + BULU BURUNG TINGANG melengkung
    const lawungBand = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.16, 0.11, 24), redCloth);
    lawungBand.position.y = 2.13;
    group.add(lawungBand);

    const lawungGold = new THREE.Mesh(new THREE.TorusGeometry(0.164, 0.016, 8, 28), brassMat);
    lawungGold.rotation.x = Math.PI / 2;
    lawungGold.position.y = 2.13;
    group.add(lawungGold);

    // 3 Helai Bulu Tingang melengkung anggun (belang putih-hitam-putih)
    [-0.22, 0, 0.22].forEach((offset, idx) => {
      const feather = new THREE.Group();
      const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.22, 0.008), whiteMat);
      seg1.position.y = 0.11;
      const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.14, 0.008), blackMat);
      seg2.position.set(0, 0.28, -0.02);
      seg2.rotation.x = -0.18;
      const seg3 = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.16, 4), whiteMat);
      seg3.position.set(0, 0.41, -0.055);
      seg3.rotation.x = -0.35;
      feather.add(seg1, seg2, seg3);
      feather.position.set(offset * 0.45, 2.17, -0.04);
      feather.rotation.z = -offset * 0.9;
      feather.scale.setScalar(idx === 1 ? 1.15 : 0.95);
      group.add(feather);
    });

    // PERISAI TALAWANG (Kiri Manekin)
    const talawangGroup = new THREE.Group();
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 0.68);
    shieldShape.lineTo(0.24, 0.48);
    shieldShape.lineTo(0.22, -0.48);
    shieldShape.lineTo(0, -0.68);
    shieldShape.lineTo(-0.22, -0.48);
    shieldShape.lineTo(-0.24, 0.48);
    shieldShape.closePath();

    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.035,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2
    });
    // Normalisasi UV agar tekstur motif Talawang tepat di tengah
    shieldGeo.computeBoundingBox();
    const bb = shieldGeo.boundingBox;
    const posAttr = shieldGeo.attributes.position;
    const uvAttr = shieldGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const u = (posAttr.getX(i) - bb.min.x) / (bb.max.x - bb.min.x);
      const v = (posAttr.getY(i) - bb.min.y) / (bb.max.y - bb.min.y);
      uvAttr.setXY(i, u, v);
    }

    const shieldMesh = new THREE.Mesh(shieldGeo, [talawangMat, woodDark]);
    talawangGroup.add(shieldMesh);

    const shieldStand = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.45, 8), woodDark);
    shieldStand.position.set(0, -0.82, -0.05);
    talawangGroup.add(shieldStand);

    talawangGroup.position.set(-1.12, 1.12, 0.16);
    talawangGroup.rotation.y = 0.35;
    talawangGroup.rotation.x = -0.08;
    group.add(talawangGroup);

    // MANDAU & KUMPANG (Kanan Manekin)
    const mandauGroup = new THREE.Group();
    // Bilah baja Mandau melengkung
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(0.04, 0);
    bladeShape.quadraticCurveTo(0.075, 0.45, 0.09, 0.85);
    bladeShape.lineTo(0.02, 0.96);
    bladeShape.quadraticCurveTo(0.01, 0.45, 0, 0);

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.01, bevelEnabled: false });
    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.y = 0.22;
    mandauGroup.add(blade);

    // Gagang tanduk berukir & rumbai merah
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.02, 0.24, 10), whiteMat);
    hilt.position.set(0.02, 0.11, 0.005);
    hilt.rotation.z = 0.18;
    mandauGroup.add(hilt);

    const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 10), brassMat);
    guard.position.set(0.02, 0.22, 0.005);
    mandauGroup.add(guard);

    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.15, 8), redCloth);
    tuft.position.set(-0.02, -0.03, 0.005);
    tuft.rotation.z = 0.3;
    mandauGroup.add(tuft);

    // Sarung kayu (Kumpang) di sampingnya
    const kumpang = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.92, 0.028), woodDark);
    kumpang.position.set(0.18, 0.65, -0.02);
    kumpang.rotation.z = -0.08;
    mandauGroup.add(kumpang);

    // Ikat rotan emas pada kumpang
    [0.35, 0.65, 0.95].forEach((ky) => {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.03, 0.034), brassMat);
      band.position.set(0.18 + (0.65 - ky) * 0.08, ky, -0.02);
      band.rotation.z = -0.08;
      mandauGroup.add(band);
    });

    const mStand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.55, 8), woodDark);
    mStand.position.set(0.08, -0.25, -0.03);
    mandauGroup.add(mStand);

    mandauGroup.position.set(1.06, 0.68, 0.14);
    mandauGroup.rotation.y = -0.35;
    group.add(mandauGroup);

    return enableShadows(group);
  }

  // =========================================================================
  // 3. ALAT MUSIK TRADISIONAL (KANGKANONG, KATAMBUNG, KACAPI)
  // =========================================================================
  function buildAlatMusik() {
    const group = new THREE.Group();
    group.name = 'AlatMusik';
    group.userData.parts = {};

    const rancakMat = new THREE.MeshStandardMaterial({
      map: T.getCarvedRancak(),
      roughness: 0.62,
      metalness: 0.08
    });
    const ulinMat = new THREE.MeshStandardMaterial({
      map: T.getUlinWood(1, 2, true),
      roughness: 0.68,
      metalness: 0.06
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xebb94d,
      roughness: 0.2,
      metalness: 0.92
    });
    const brassDark = new THREE.MeshStandardMaterial({
      color: 0x9c6e22,
      roughness: 0.35,
      metalness: 0.85
    });
    const skinMat = new THREE.MeshStandardMaterial({
      map: T.getDrumSkin(),
      roughness: 0.78
    });
    const rattanMat = new THREE.MeshStandardMaterial({ color: 0xc99c5b, roughness: 0.82 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xa82424, roughness: 0.55 });

    // Alas bundar ansambel
    const stage = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.35, 0.14, 48), ulinMat);
    stage.position.y = 0.07;
    group.add(stage);

    // ----- A. KANGKANONG (Kotak Rancak + 5 Gong Pencu + Stik Pemukul) -----
    const kangkanong = new THREE.Group();
    const boxBody = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.42, 0.64), rancakMat);
    boxBody.position.y = 0.36;
    kangkanong.add(boxBody);

    // Kaki rancak
    [[-1.08, -0.24], [1.08, -0.24], [-1.08, 0.24], [1.08, 0.24]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.12), ulinMat);
      leg.position.set(lx, 0.08, lz);
      kangkanong.add(leg);
    });

    // 5 Gong Pencu Kuningan (ukuran mengecil dari kiri ke kanan)
    const gongRefs = [];
    for (let i = 0; i < 5; i++) {
      const gong = new THREE.Group();
      const radius = 0.215 - i * 0.012;

      const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.06, 0.11, 28), brassDark);
      rim.position.y = 0.055;
      gong.add(rim);

      const face = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 0.98, 0.03, 28), brassMat);
      face.position.y = 0.115;
      gong.add(face);

      // Pencu (tonjolan tengah gong)
      const boss = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.34, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), brassMat);
      boss.position.y = 0.12;
      gong.add(boss);

      gong.position.set(-0.92 + i * 0.46, 0.56, 0);
      kangkanong.add(gong);
      gongRefs.push(gong);
    }

    // Sepasang stik pemukul kayu
    [-0.18, 0.18].forEach((offset, idx) => {
      const mallet = new THREE.Group();
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.42, 8), rattanMat);
      stick.rotation.z = Math.PI / 2;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), redMat);
      head.position.x = idx === 0 ? 0.21 : -0.21;
      mallet.add(stick, head);
      mallet.position.set(offset, 0.6, 0.28);
      mallet.rotation.y = idx === 0 ? 0.25 : -0.25;
      kangkanong.add(mallet);
    });

    kangkanong.position.set(0, 0.14, -0.42);
    group.add(kangkanong);
    group.userData.parts.kangkanong = kangkanong;
    group.userData.parts.gongs = gongRefs;

    // ----- B. KATAMBUNG (Gendang Jam Pasir + Rotan + Pasak Nada) -----
    const katambung = new THREE.Group();
    const lathePts = [
      new THREE.Vector2(0.19, 0.0),
      new THREE.Vector2(0.17, 0.18),
      new THREE.Vector2(0.11, 0.42),
      new THREE.Vector2(0.12, 0.58),
      new THREE.Vector2(0.22, 0.85),
      new THREE.Vector2(0.24, 1.02)
    ];
    const drumBody = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 28), ulinMat);
    katambung.add(drumBody);

    // Membran kulit atas
    const drumHead = new THREE.Mesh(new THREE.CylinderGeometry(0.236, 0.236, 0.025, 28), skinMat);
    drumHead.position.y = 1.02;
    katambung.add(drumHead);

    // Cincin rotan & pasak nada
    [0.86, 0.99].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 8, 28), rattanMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      katambung.add(ring);
    });

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const peg = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.12, 0.028), rattanMat);
      peg.position.set(Math.cos(ang) * 0.24, 0.84, Math.sin(ang) * 0.24);
      peg.rotation.y = -ang;
      peg.rotation.z = 0.22;
      katambung.add(peg);
    }

    katambung.position.set(-1.35, 0.14, 0.62);
    katambung.rotation.z = -0.14;
    katambung.rotation.y = 0.4;
    group.add(katambung);
    group.userData.parts.katambung = katambung;

    // ----- C. KACAPI (Alat Musik Petik 2 Senar Ukir Kepala Tingang) -----
    const kacapi = new THREE.Group();

    // Badan perahu ramping (resonator)
    const bodyGeo = new THREE.BoxGeometry(1.18, 0.12, 0.24);
    const kacapiBody = new THREE.Mesh(bodyGeo, ulinMat);
    kacapi.add(kacapiBody);

    const soundboard = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.016, 0.2), rattanMat);
    soundboard.position.y = 0.065;
    kacapi.add(soundboard);

    // Leher ramping
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.065, 0.09), ulinMat);
    neck.position.set(0.86, 0.02, 0);
    kacapi.add(neck);

    // Ukiran Kepala Burung Tingang di ujung leher
    const headBase = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), redMat);
    headBase.position.set(1.22, 0.09, 0);
    kacapi.add(headBase);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.26, 8), brassMat);
    beak.rotation.z = -Math.PI / 2 - 0.18;
    beak.position.set(1.37, 0.07, 0);
    kacapi.add(beak);

    const casque = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.04), redMat);
    casque.position.set(1.27, 0.15, 0);
    kacapi.add(casque);

    // 2 Senar logam & fret (pasak nada)
    [-0.025, 0.025].forEach((sz) => {
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.65, 6), brassMat);
      str.rotation.z = Math.PI / 2;
      str.position.set(0.28, 0.095, sz);
      kacapi.add(str);
    });

    for (let f = 0; f < 6; f++) {
      const fret = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.016, 0.09), brassMat);
      fret.position.set(0.45 + f * 0.11, 0.076, 0);
      kacapi.add(fret);
    }

    // Penyangga display miring agar Kacapi terlihat jelas
    const standL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.28), ulinMat);
    standL.position.set(-0.35, -0.18, 0);
    const standR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.28), ulinMat);
    standR.position.set(0.35, -0.18, 0);
    kacapi.add(standL, standR);

    kacapi.position.set(0.65, 0.48, 0.72);
    kacapi.rotation.y = -0.32;
    kacapi.rotation.x = 0.22;
    group.add(kacapi);
    group.userData.parts.kacapi = kacapi;

    return enableShadows(group);
  }

  function createArtifact(key) {
    if (key === 'rumah') return buildHumaBetang();
    if (key === 'pakaian') return buildPakaianAdat();
    return buildAlatMusik();
  }

  return { createArtifact };
})();
