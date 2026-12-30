/**
 * Controller Utama Web AR Pesona Dayak Ngaju
 * Mengelola Deteksi Perangkat, QR Code Dinamis + Ekspor PNG HD,
 * Scene Three.js 60fps, Hotspot 3D, Kamera AR, dan Foto AR.
 */
(function () {
  const { ARTIFACTS, Models, Audio } = window.DayakAR;

  // DOM References
  const desktopGate = document.getElementById('desktop-gate');
  const mobileApp = document.getElementById('mobile-app');
  const qrContainer = document.getElementById('qrcode-container');
  const qrUrlInput = document.getElementById('qr-url-input');
  const btnUpdateQr = document.getElementById('btn-update-qr');
  const btnDownloadQr = document.getElementById('btn-download-qr');
  const btnSimulateMobile = document.getElementById('btn-simulate-mobile');
  const btnBackDesktop = document.getElementById('btn-back-desktop');

  const arVideo = document.getElementById('ar-video');
  const studioBackdrop = document.getElementById('studio-backdrop');
  const canvasContainer = document.getElementById('canvas-container');
  const hotspotsLayer = document.getElementById('hotspots-layer');
  const hotspotCard = document.getElementById('hotspot-card');
  const hotspotBadge = document.getElementById('hotspot-badge');
  const hotspotTitle = document.getElementById('hotspot-title');
  const hotspotDesc = document.getElementById('hotspot-desc');
  const btnCloseHotspot = document.getElementById('btn-close-hotspot');

  const arReticle = document.getElementById('ar-reticle');
  const arToolbar = document.getElementById('ar-toolbar');
  const btnToggleAr = document.getElementById('btn-toggle-ar');
  const arBtnLabel = document.getElementById('ar-btn-label');
  const btnPlaceAr = document.getElementById('btn-place-ar');
  const arScaleSlider = document.getElementById('ar-scale-slider');
  const arScaleVal = document.getElementById('ar-scale-val');
  const btnSnapshot = document.getElementById('btn-snapshot');

  const btnToggleHotspots = document.getElementById('btn-toggle-hotspots');
  const btnToggleRotate = document.getElementById('btn-toggle-rotate');
  const btnResetView = document.getElementById('btn-reset-view');

  const navPills = document.querySelectorAll('.nav-pill');
  const musicPadBar = document.getElementById('music-pad-bar');
  const btnEnsemble = document.getElementById('btn-ensemble');

  const infoSheet = document.getElementById('info-sheet');
  const sheetHandleBtn = document.getElementById('sheet-handle-btn');
  const infoCategory = document.getElementById('info-category');
  const infoTitle = document.getElementById('info-title');
  const infoSubtitle = document.getElementById('info-subtitle');
  const infoSummary = document.getElementById('info-summary');
  const infoSpecs = document.getElementById('info-specs');
  const infoPhilosophy = document.getElementById('info-philosophy');
  const infoHotspotsList = document.getElementById('info-hotspots-list');
  const btnSpeak = document.getElementById('btn-speak');
  const speakLabel = document.getElementById('speak-label');
  const toastEl = document.getElementById('toast');

  // Application State
  const state = {
    isMobileDevice: false,
    isSimulatedMobile: false,
    sceneInitialized: false,
    currentKey: 'rumah',
    showHotspots: true,
    autoRotate: true,
    arActive: false,
    arPlaced: false,
    arStream: null,
    speaking: false,
    scale: 1,
    activeHotspotId: null
  };

  // Three.js Globals
  let scene, camera, renderer, controls, clock;
  let artifactRoot, currentModel, shadowFloor;
  let hotspotElements = [];
  const pulseAnimations = [];
  let toastTimeout = null;

  // =========================================================================
  // UTILITIES
  // =========================================================================
  function showToast(msg, duration = 2600) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add('hidden'), duration);
  }

  function detectMobile() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'mobile') return true;
    const ua = navigator.userAgent || '';
    const isMobileUA = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(ua);
    const isSmallTouch = window.innerWidth <= 820 && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    return isMobileUA || isSmallTouch;
  }

  function getCleanPublicUrl() {
    const url = new URL(window.location.href);
    url.searchParams.delete('mode');
    url.hash = '';
    return url.toString();
  }

  // =========================================================================
  // DESKTOP QR CODE GATE
  // =========================================================================
  function renderQRCode(targetUrl) {
    qrContainer.innerHTML = '';
    const finalUrl = (targetUrl || getCleanPublicUrl()).trim();
    new QRCode(qrContainer, {
      text: finalUrl,
      width: 216,
      height: 216,
      colorDark: '#160d09',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  function downloadHighResQR() {
    const targetUrl = (qrUrlInput.value || getCleanPublicUrl()).trim();

    // Generate QR di elemen tersembunyi beresolusi tinggi
    const tempDiv = document.createElement('div');
    tempDiv.style.display = 'none';
    document.body.appendChild(tempDiv);

    new QRCode(tempDiv, {
      text: targetUrl,
      width: 760,
      height: 760,
      colorDark: '#160d09',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });

    setTimeout(() => {
      const qrCanvas = tempDiv.querySelector('canvas');
      const qrImg = tempDiv.querySelector('img');
      const source = qrCanvas || qrImg;

      const poster = document.createElement('canvas');
      poster.width = 1200;
      poster.height = 1520;
      const ctx = poster.getContext('2d');

      // Background poster gelap elegan
      const grad = ctx.createLinearGradient(0, 0, 1200, 1520);
      grad.addColorStop(0, '#190f0b');
      grad.addColorStop(1, '#0e0806');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1200, 1520);

      // Bingkai emas Dayak
      ctx.strokeStyle = '#e0a84c';
      ctx.lineWidth = 8;
      ctx.strokeRect(48, 48, 1104, 1424);
      ctx.strokeStyle = 'rgba(181, 43, 39, 0.85)';
      ctx.lineWidth = 4;
      ctx.strokeRect(68, 68, 1064, 1384);

      // Header Teks
      ctx.textAlign = 'center';
      ctx.fillStyle = '#e0a84c';
      ctx.font = '700 28px sans-serif';
      ctx.fillText('WEBAR BUDAYA KALIMANTAN TENGAH', 600, 150);

      ctx.fillStyle = '#f7efe6';
      ctx.font = '700 66px Georgia, serif';
      ctx.fillText('PESONA DAYAK NGAJU', 600, 232);

      ctx.fillStyle = '#c8b6a6';
      ctx.font = '500 30px sans-serif';
      ctx.fillText('Huma Betang  •  Sangkarut & Lawung  •  Alat Musik 3D', 600, 290);

      // Kotak putih untuk QR
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(180, 355, 840, 840, 36);
      ctx.fill();

      if (source) {
        ctx.drawImage(source, 220, 395, 760, 760);
      }

      // Instruksi bawah
      ctx.fillStyle = '#f6d28b';
      ctx.font = '700 38px sans-serif';
      ctx.fillText('PINDAI QR CODE DENGAN KAMERA HP', 600, 1290);

      ctx.fillStyle = '#c8b6a6';
      ctx.font = '400 26px sans-serif';
      ctx.fillText('Buka di Chrome (Android) atau Safari (iOS) untuk pengalaman AR 3D', 600, 1345);

      ctx.fillStyle = 'rgba(224, 168, 76, 0.78)';
      ctx.font = '500 22px monospace';
      const shortUrl = targetUrl.length > 60 ? targetUrl.slice(0, 57) + '...' : targetUrl;
      ctx.fillText(shortUrl, 600, 1412);

      const link = document.createElement('a');
      link.download = 'QR-Pesona-Dayak-Ngaju-AR.png';
      link.href = poster.toDataURL('image/png');
      link.click();

      document.body.removeChild(tempDiv);
    }, 120);
  }

  // =========================================================================
  // THREE.JS SCENE & STUDIO LIGHTING (PMREM + ACESFilmic)
  // =========================================================================
  function createStudioEnvironment(targetRenderer) {
    const pmrem = new THREE.PMREMGenerator(targetRenderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x1f1410);

    const lightPanel1 = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 6),
      new THREE.MeshBasicMaterial({ color: 0xffecd2, side: THREE.DoubleSide })
    );
    lightPanel1.position.set(0, 6, 4);
    lightPanel1.lookAt(0, 0, 0);
    envScene.add(lightPanel1);

    const lightPanel2 = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 5),
      new THREE.MeshBasicMaterial({ color: 0xffb36b, side: THREE.DoubleSide })
    );
    lightPanel2.position.set(-6, 3, -3);
    lightPanel2.lookAt(0, 0, 0);
    envScene.add(lightPanel2);

    const lightPanel3 = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 5),
      new THREE.MeshBasicMaterial({ color: 0xaad4ff, side: THREE.DoubleSide })
    );
    lightPanel3.position.set(6, 2, -4);
    lightPanel3.lookAt(0, 0, 0);
    envScene.add(lightPanel3);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  function initThreeScene() {
    if (state.sceneInitialized) {
      handleResize();
      return;
    }

    clock = new THREE.Clock();
    scene = new THREE.Scene();

    const w = canvasContainer.clientWidth || window.innerWidth;
    const h = canvasContainer.clientHeight || window.innerHeight;

    camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
    camera.position.set(4.6, 2.7, 5.4);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    canvasContainer.innerHTML = '';
    canvasContainer.appendChild(renderer.domElement);

    // Environment reflection untuk kuningan & baja Mandau
    scene.environment = createStudioEnvironment(renderer);

    // Pencahayaan Studio 3 Titik
    const hemiLight = new THREE.HemisphereLight(0xfff1dc, 0x2c1a12, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe8c8, 1.45);
    keyLight.position.set(5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    const d = 4.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe0a84c, 0.65);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    // Lantai penangkap bayangan transparan
    shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.ShadowMaterial({ opacity: 0.36 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.01;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Root container untuk model aktif
    artifactRoot = new THREE.Group();
    scene.add(artifactRoot);

    // OrbitControls responsif
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.minDistance = 1.6;
    controls.maxDistance = 11.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.autoRotate = state.autoRotate;
    controls.autoRotateSpeed = 1.1;

    // Pulse callback dari simulator audio alat musik
    Audio.setPulseCallback((instrument, idx) => {
      if (state.currentKey !== 'musik' || !currentModel || !currentModel.userData.parts) return;
      const parts = currentModel.userData.parts;
      let targetObj = null;
      if (instrument === 'kangkanong' && parts.gongs && parts.gongs[idx]) {
        targetObj = parts.gongs[idx];
      } else if (instrument === 'katambung') {
        targetObj = parts.katambung;
      } else if (instrument === 'kacapi') {
        targetObj = parts.kacapi;
      }
      if (targetObj) {
        pulseAnimations.push({ obj: targetObj, start: performance.now(), baseScale: 1 });
      }
    });

    state.sceneInitialized = true;
    loadArtifact(state.currentKey);
    window.addEventListener('resize', handleResize);
    animate();
  }

  function handleResize() {
    if (!renderer || !camera) return;
    const w = canvasContainer.clientWidth || window.innerWidth;
    const h = canvasContainer.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  // =========================================================================
  // LOAD ARTIFACT, HOTSPOTS & CULTURAL PANEL
  // =========================================================================
  function loadArtifact(key) {
    const data = ARTIFACTS[key];
    if (!data) return;

    state.currentKey = key;
    state.activeHotspotId = null;
    hotspotCard.classList.add('hidden');
    Audio.stopEnsemble();
    btnEnsemble.classList.remove('playing');
    btnEnsemble.innerHTML = '<span>▶</span> Ansambel';
    stopNarration();

    // Update navigasi aktif
    navPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.artifact === key);
    });

    // Tampilkan pad musik hanya di tab alat musik
    musicPadBar.classList.toggle('hidden', key !== 'musik');
    musicPadBar.classList.toggle('shifted-up', state.arActive && key === 'musik');

    // Bersihkan model lama
    while (artifactRoot.children.length > 0) {
      artifactRoot.remove(artifactRoot.children[0]);
    }

    // Bangun model baru
    currentModel = Models.createArtifact(key);
    artifactRoot.add(currentModel);
    artifactRoot.scale.setScalar(state.scale);
    artifactRoot.position.set(0, 0, 0);

    // Posisikan kamera
    camera.position.set(...data.cameraPos);
    controls.target.set(...data.targetPos);
    controls.update();

    // Render hotspot 3D
    buildHotspotPins(data.hotspots);

    // Perbarui konten bottom sheet
    infoCategory.textContent = data.category;
    infoTitle.textContent = data.title;
    infoSubtitle.textContent = data.subtitle;
    infoSummary.textContent = data.summary;
    infoPhilosophy.textContent = data.philosophy;

    infoSpecs.innerHTML = data.specs
      .map((s) => `<div class="spec-card"><span>${s.label}</span><strong>${s.value}</strong></div>`)
      .join('');

    infoHotspotsList.innerHTML = data.hotspots
      .map(
        (h) => `
        <li data-hs-id="${h.id}">
          <span class="hs-num">${h.id}</span>
          <div><strong>${h.title}</strong>${h.desc}</div>
        </li>`
      )
      .join('');

    infoHotspotsList.querySelectorAll('li').forEach((li) => {
      li.addEventListener('click', () => {
        const hs = data.hotspots.find((item) => item.id === Number(li.dataset.hsId));
        if (hs) {
          infoSheet.classList.remove('expanded');
          openHotspotCard(hs);
        }
      });
    });
  }

  function buildHotspotPins(hotspots) {
    hotspotsLayer.innerHTML = '';
    hotspotElements = hotspots.map((hs) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-pin';
      btn.textContent = hs.id;
      btn.setAttribute('aria-label', hs.title);
      btn.addEventListener('click', () => openHotspotCard(hs));
      hotspotsLayer.appendChild(btn);
      return { data: hs, el: btn, vec: new THREE.Vector3(...hs.pos) };
    });
    hotspotsLayer.classList.toggle('hidden', !state.showHotspots);
  }

  function openHotspotCard(hs) {
    state.activeHotspotId = hs.id;
    hotspotBadge.textContent = hs.id;
    hotspotTitle.textContent = hs.title;
    hotspotDesc.textContent = hs.desc;
    hotspotCard.classList.remove('hidden');

    hotspotElements.forEach((item) => {
      item.el.classList.toggle('selected', item.data.id === hs.id);
    });
  }

  function updateHotspotPositions() {
    if (!state.showHotspots || !currentModel) return;
    const w = canvasContainer.clientWidth;
    const h = canvasContainer.clientHeight;
    const temp = new THREE.Vector3();

    hotspotElements.forEach(({ vec, el }) => {
      temp.copy(vec);
      currentModel.localToWorld(temp);
      temp.project(camera);

      const isBehind = temp.z > 1;
      if (isBehind) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
      } else {
        const x = (temp.x * 0.5 + 0.5) * w;
        const y = (-temp.y * 0.5 + 0.5) * h;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
      }
    });
  }

  // =========================================================================
  // AR CAMERA MODE & SNAPSHOT
  // =========================================================================
  async function toggleARMode() {
    if (state.arActive) {
      disableARMode();
      return;
    }

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Browser tidak mendukung kamera');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });

      state.arStream = stream;
      arVideo.srcObject = stream;
      await arVideo.play();
      arVideo.classList.remove('hidden');
      studioBackdrop.classList.add('transparent');
      showToast('Kamera AR aktif — arahkan ke permukaan datar');
    } catch (err) {
      // Fallback mulus jika kamera tidak tersedia / ditolak (misal simulasi desktop)
      arVideo.classList.add('hidden');
      studioBackdrop.classList.remove('transparent');
      showToast('Kamera tidak tersedia — menggunakan simulasi ruangan AR', 3200);
    }

    state.arActive = true;
    state.arPlaced = false;
    btnToggleAr.classList.add('ar-active');
    arBtnLabel.textContent = 'Keluar AR';
    arToolbar.classList.remove('hidden');
    arReticle.classList.remove('hidden');
    musicPadBar.classList.toggle('shifted-up', state.currentKey === 'musik');
  }

  function disableARMode() {
    if (state.arStream) {
      state.arStream.getTracks().forEach((t) => t.stop());
      state.arStream = null;
    }
    arVideo.srcObject = null;
    arVideo.classList.add('hidden');
    studioBackdrop.classList.remove('transparent');

    state.arActive = false;
    state.arPlaced = false;
    btnToggleAr.classList.remove('ar-active');
    arBtnLabel.textContent = 'Mode AR';
    arToolbar.classList.add('hidden');
    arReticle.classList.add('hidden');
    musicPadBar.classList.remove('shifted-up');
  }

  function captureARSnapshot() {
    const out = document.createElement('canvas');
    const w = renderer.domElement.width;
    const h = renderer.domElement.height;
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d');

    // 1. Latar kamera AR atau latar studio gelap
    if (state.arActive && !arVideo.classList.contains('hidden') && arVideo.videoWidth > 0) {
      const vRatio = arVideo.videoWidth / arVideo.videoHeight;
      const cRatio = w / h;
      let sx = 0, sy = 0, sw = arVideo.videoWidth, sh = arVideo.videoHeight;
      if (vRatio > cRatio) {
        sw = sh * cRatio;
        sx = (arVideo.videoWidth - sw) / 2;
      } else {
        sh = sw / cRatio;
        sy = (arVideo.videoHeight - sh) / 2;
      }
      ctx.drawImage(arVideo, sx, sy, sw, sh, 0, 0, w, h);
    } else {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1b110c');
      bg.addColorStop(1, '#0b0604');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Render frame WebGL terbaru di atasnya
    renderer.render(scene, camera);
    ctx.drawImage(renderer.domElement, 0, 0, w, h);

    // 3. Watermark elegan
    ctx.fillStyle = 'rgba(18, 11, 8, 0.72)';
    ctx.fillRect(24, h - 78, 430, 52);
    ctx.fillStyle = '#f6d28b';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`Pesona Dayak Ngaju AR — ${ARTIFACTS[state.currentKey].title}`, 42, h - 45);

    const a = document.createElement('a');
    a.download = `Dayak-Ngaju-AR-${state.currentKey}.png`;
    a.href = out.toDataURL('image/png');
    a.click();
    showToast('Foto AR berhasil disimpan!');
  }

  // =========================================================================
  // NARASI SUARA
  // =========================================================================
  function toggleNarration() {
    if (state.speaking) {
      stopNarration();
      return;
    }
    const text = ARTIFACTS[state.currentKey].narration;
    const ok = Audio.speak(text, () => {
      state.speaking = false;
      btnSpeak.classList.remove('speaking');
      speakLabel.textContent = 'Narasi';
    });

    if (ok) {
      state.speaking = true;
      btnSpeak.classList.add('speaking');
      speakLabel.textContent = 'Berhenti';
    } else {
      showToast('Browser tidak mendukung narasi suara');
    }
  }

  function stopNarration() {
    Audio.stopSpeak();
    state.speaking = false;
    btnSpeak.classList.remove('speaking');
    speakLabel.textContent = 'Narasi';
  }

  // =========================================================================
  // ANIMATION LOOP (60FPS)
  // =========================================================================
  function animate() {
    requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) return;

    const now = performance.now();

    // Efek getar / pantulan instrumen musik saat dimainkan
    for (let i = pulseAnimations.length - 1; i >= 0; i--) {
      const p = pulseAnimations[i];
      const elapsed = (now - p.start) / 260;
      if (elapsed >= 1) {
        p.obj.scale.setScalar(p.baseScale);
        pulseAnimations.splice(i, 1);
      } else {
        const bump = 1 + Math.sin(elapsed * Math.PI) * 0.14;
        p.obj.scale.setScalar(p.baseScale * bump);
      }
    }

    controls.update();
    renderer.render(scene, camera);
    updateHotspotPositions();
  }

  // =========================================================================
  // VIEW SWITCHING & EVENT LISTENERS
  // =========================================================================
  function showDesktopGate() {
    disableARMode();
    stopNarration();
    Audio.stopEnsemble();
    document.body.classList.remove('desktop-sim-mode');
    mobileApp.classList.add('hidden');
    desktopGate.classList.remove('hidden');

    const cleanUrl = getCleanPublicUrl();
    qrUrlInput.value = cleanUrl;
    renderQRCode(cleanUrl);
  }

  function showMobileApp(isSimulated = false) {
    state.isSimulatedMobile = isSimulated;
    desktopGate.classList.add('hidden');
    mobileApp.classList.remove('hidden');
    btnBackDesktop.classList.toggle('hidden', !isSimulated);
    document.body.classList.toggle('desktop-sim-mode', isSimulated && window.innerWidth > 540);

    requestAnimationFrame(() => initThreeScene());
  }

  function bindEvents() {
    // Desktop Gate
    btnUpdateQr.addEventListener('click', () => {
      if (!qrUrlInput.value.trim()) return;
      renderQRCode(qrUrlInput.value.trim());
    });
    btnDownloadQr.addEventListener('click', downloadHighResQR);
    btnSimulateMobile.addEventListener('click', () => showMobileApp(true));
    btnBackDesktop.addEventListener('click', showDesktopGate);

    // Navigation Tabs
    navPills.forEach((pill) => {
      pill.addEventListener('click', () => loadArtifact(pill.dataset.artifact));
    });

    // Viewer Controls
    btnToggleHotspots.addEventListener('click', () => {
      state.showHotspots = !state.showHotspots;
      btnToggleHotspots.classList.toggle('active', state.showHotspots);
      hotspotsLayer.classList.toggle('hidden', !state.showHotspots);
      if (!state.showHotspots) hotspotCard.classList.add('hidden');
    });

    btnToggleRotate.addEventListener('click', () => {
      state.autoRotate = !state.autoRotate;
      btnToggleRotate.classList.toggle('active', state.autoRotate);
      if (controls) controls.autoRotate = state.autoRotate;
    });

    btnResetView.addEventListener('click', () => {
      const data = ARTIFACTS[state.currentKey];
      camera.position.set(...data.cameraPos);
      controls.target.set(...data.targetPos);
      state.scale = 1;
      arScaleSlider.value = '1';
      arScaleVal.textContent = '100%';
      if (artifactRoot) {
        artifactRoot.scale.setScalar(1);
        artifactRoot.position.set(0, 0, 0);
      }
      controls.update();
      showToast('Tampilan 3D direset');
    });

    btnCloseHotspot.addEventListener('click', () => {
      hotspotCard.classList.add('hidden');
      hotspotElements.forEach((item) => item.el.classList.remove('selected'));
    });

    // AR Controls
    btnToggleAr.addEventListener('click', toggleARMode);
    btnSnapshot.addEventListener('click', captureARSnapshot);

    btnPlaceAr.addEventListener('click', () => {
      state.arPlaced = !state.arPlaced;
      arReticle.classList.toggle('hidden', state.arPlaced);
      btnPlaceAr.textContent = state.arPlaced ? '🔄 Pindahkan Posisi' : '📍 Tempatkan di Sini';
      showToast(state.arPlaced ? 'Objek 3D ditempatkan di permukaan' : 'Arahkan reticle untuk memindahkan');
    });

    arScaleSlider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      state.scale = val;
      arScaleVal.textContent = `${Math.round(val * 100)}%`;
      if (artifactRoot) artifactRoot.scale.setScalar(val);
    });

    // Music Pads
    document.querySelectorAll('.music-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.sound;
        if (s === 'kangkanong') Audio.playKangkanong();
        else if (s === 'katambung') Audio.playKatambung(true);
        else if (s === 'kacapi') Audio.playKacapi();
        else if (s === 'ensemble') {
          const playing = Audio.toggleEnsemble();
          btnEnsemble.classList.toggle('playing', playing);
          btnEnsemble.innerHTML = playing ? '<span>⏹</span> Stop' : '<span>▶</span> Ansambel';
        }
      });
    });

    // Bottom Sheet Toggle
    sheetHandleBtn.addEventListener('click', () => {
      const expanded = infoSheet.classList.toggle('expanded');
      sheetHandleBtn.setAttribute('aria-expanded', String(expanded));
    });

    // Narration
    btnSpeak.addEventListener('click', toggleNarration);
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  bindEvents();
  state.isMobileDevice = detectMobile();
  if (state.isMobileDevice) {
    showMobileApp(false);
  } else {
    showDesktopGate();
  }
})();
