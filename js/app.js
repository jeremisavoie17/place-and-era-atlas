/* ==========================================================================
   1. GÉNÉRATEURS DE PLANCHES ANCIENNES (CARTE D'ORIGINE 2D vs SCÈNE 3D)
   ========================================================================== */
const generatedReliefCache = {};
const generatedAntiqueMapCache = {};

function getAntiqueMapPlateDataUrl(placeId) {
  if (generatedAntiqueMapCache[placeId]) return generatedAntiqueMapCache[placeId];

  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 625;
  const ctx = canvas.getContext('2d');

  const vellum = ctx.createRadialGradient(500, 312, 60, 500, 312, 580);
  vellum.addColorStop(0, '#f4e7cb');
  vellum.addColorStop(0.65, '#e2cfa8');
  vellum.addColorStop(1, '#c5ad80');
  ctx.fillStyle = vellum;
  ctx.fillRect(0, 0, 1000, 625);

  ctx.strokeStyle = 'rgba(139, 38, 29, 0.16)';
  ctx.lineWidth = 1;
  for (let a = 0; a < 16; a++) {
    const ang = (a * Math.PI) / 8;
    ctx.beginPath();
    ctx.moveTo(220, 440);
    ctx.lineTo(220 + Math.cos(ang) * 900, 440 + Math.sin(ang) * 900);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(35, 25, 18, 0.18)';
  for (let x = 80; x < 960; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 32); ctx.lineTo(x, 593); ctx.stroke();
  }
  for (let y = 70; y < 580; y += 80) {
    ctx.beginPath(); ctx.moveTo(32, y); ctx.lineTo(968, y); ctx.stroke();
  }

  ctx.fillStyle = '#d4bd92';
  ctx.strokeStyle = '#3b2c1e';
  ctx.lineWidth = 2.5;

  if (placeId === 'villa-deste') {
    ctx.beginPath();
    ctx.moveTo(180, 90); ctx.lineTo(440, 110); ctx.lineTo(540, 220);
    ctx.lineTo(740, 390); ctx.lineTo(840, 460); ctx.lineTo(790, 510);
    ctx.lineTo(680, 450); ctx.lineTo(650, 560); ctx.lineTo(580, 550);
    ctx.lineTo(550, 430); ctx.lineTo(390, 310); ctx.lineTo(240, 180);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (placeId === 'skara-brae') {
    ctx.beginPath();
    ctx.moveTo(260, 560); ctx.lineTo(330, 380); ctx.lineTo(540, 360); ctx.lineTo(490, 560);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(470, 210, 68, 45, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(535, 145, 42, 26, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(140, 140);
    ctx.quadraticCurveTo(480, 80, 840, 170);
    ctx.quadraticCurveTo(890, 360, 780, 510);
    ctx.quadraticCurveTo(460, 560, 170, 470);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  const rx = 220, ry = 440;
  ctx.strokeStyle = '#8b261d';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(rx, ry, 42, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(rx, ry, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8b261d';
  ctx.beginPath();
  ctx.moveTo(rx, ry - 52); ctx.lineTo(rx + 10, ry); ctx.lineTo(rx, ry + 52); ctx.lineTo(rx - 10, ry);
  ctx.closePath(); ctx.fill();

  const place = PLACES.find(p => p.id === placeId) || PLACES[0];
  ctx.fillStyle = '#f8eed9';
  ctx.strokeStyle = '#231912';
  ctx.lineWidth = 2;
  ctx.fillRect(590, 58, 355, 92);
  ctx.strokeRect(590, 58, 355, 92);
  ctx.strokeRect(596, 64, 343, 80);

  ctx.fillStyle = '#8b261d';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('TABULA ANTIQUA · ANNO MDLXXIX', 615, 92);
  ctx.fillStyle = '#231912';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(place.fr.title.toUpperCase(), 615, 124);

  ctx.strokeStyle = '#231912';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 952, 577);
  ctx.lineWidth = 1.2;
  ctx.strokeRect(32, 32, 936, 561);

  const url = canvas.toDataURL('image/png');
  generatedAntiqueMapCache[placeId] = url;
  return url;
}

function getArtisticSceneDataUrl(placeId) {
  if (generatedReliefCache[placeId]) return generatedReliefCache[placeId];

  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 625;
  const ctx = canvas.getContext('2d');

  if (placeId === 'villa-deste') {
    const sky = ctx.createLinearGradient(0, 0, 0, 360);
    sky.addColorStop(0, '#1f3038'); sky.addColorStop(0.55, '#8c693e'); sky.addColorStop(1, '#ebd09e');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 1000, 625);

    ctx.fillStyle = '#324236';
    ctx.beginPath(); ctx.moveTo(0, 290); ctx.quadraticCurveTo(260, 200, 540, 260);
    ctx.quadraticCurveTo(800, 310, 1000, 230); ctx.lineTo(1000, 625); ctx.lineTo(0, 625); ctx.fill();

    ctx.fillStyle = '#dfd0b2'; ctx.fillRect(360, 175, 280, 68);
    ctx.fillStyle = '#8b261d'; ctx.fillRect(352, 165, 296, 12);
    ctx.fillStyle = '#cbb68d'; ctx.fillRect(140, 243, 720, 48);
    ctx.fillStyle = '#b59d72'; ctx.fillRect(100, 320, 800, 56);
    ctx.fillStyle = '#9e865c'; ctx.fillRect(60, 410, 880, 75);

    const water = ctx.createLinearGradient(0, 485, 0, 625);
    water.addColorStop(0, '#2c5350'); water.addColorStop(1, '#162928');
    ctx.fillStyle = water; ctx.fillRect(0, 485, 1000, 140);

    ctx.strokeStyle = 'rgba(249, 243, 230, 0.9)';
    ctx.lineWidth = 3.2;
    for (let j = 0; j < 7; j++) {
      const jx = 260 + j * 80;
      ctx.beginPath();
      ctx.moveTo(jx, 485); ctx.quadraticCurveTo(jx - 18, 355, jx - 36, 440);
      ctx.moveTo(jx, 485); ctx.lineTo(jx, 330); ctx.quadraticCurveTo(jx + 18, 355, jx + 36, 440);
      ctx.stroke();
    }
  } else if (placeId === 'skara-brae') {
    const sky = ctx.createLinearGradient(0, 0, 0, 340);
    sky.addColorStop(0, '#1e2830'); sky.addColorStop(0.7, '#4e606b'); sky.addColorStop(1, '#98abb3');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 1000, 340);
    ctx.fillStyle = '#2d4652'; ctx.fillRect(0, 260, 1000, 90);
    ctx.fillStyle = '#475232';
    ctx.beginPath(); ctx.moveTo(0, 330); ctx.quadraticCurveTo(500, 270, 1000, 340);
    ctx.lineTo(1000, 625); ctx.lineTo(0, 625); ctx.fill();
    ctx.fillStyle = '#685f53'; ctx.beginPath(); ctx.roundRect(210, 330, 580, 255, 45); ctx.fill();
  } else if (placeId === 'rani-ki-vav') {
    const bg = ctx.createLinearGradient(0, 0, 0, 625);
    bg.addColorStop(0, '#c99e63'); bg.addColorStop(1, '#5c4123');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1000, 625);
    for (let lvl = 0; lvl < 6; lvl++) {
      const inset = lvl * 58;
      ctx.fillStyle = lvl % 2 === 0 ? '#b38950' : '#8f6938';
      ctx.fillRect(110 + inset, 80 + lvl * 55, 780 - inset * 2, 460 - lvl * 55);
    }
    ctx.fillStyle = '#20524f'; ctx.beginPath(); ctx.arc(500, 465, 88, 0, Math.PI * 2); ctx.fill();
  } else if (placeId === 'nan-madol') {
    const sea = ctx.createLinearGradient(0, 0, 0, 625);
    sea.addColorStop(0, '#1e5e5b'); sea.addColorStop(1, '#123836');
    ctx.fillStyle = sea; ctx.fillRect(0, 0, 1000, 625);
    ctx.fillStyle = '#2b2623';
    ctx.fillRect(130, 125, 330, 190); ctx.fillRect(540, 150, 330, 200); ctx.fillRect(210, 375, 580, 180);
  } else if (placeId === 'ani') {
    const sky = ctx.createLinearGradient(0, 0, 0, 625);
    sky.addColorStop(0, '#c9966b'); sky.addColorStop(1, '#5e3d2b');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 1000, 625);
    ctx.strokeStyle = '#3b1c14'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(270, 560); ctx.lineTo(270, 260);
    ctx.quadraticCurveTo(335, 110, 500, 85); ctx.quadraticCurveTo(665, 110, 730, 260);
    ctx.lineTo(730, 560); ctx.stroke();
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, 625);
    sky.addColorStop(0, '#d9a45b'); sky.addColorStop(0.55, '#8a9c6e'); sky.addColorStop(1, '#445433');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 1000, 625);
    ctx.fillStyle = '#4e6138';
    ctx.beginPath(); ctx.moveTo(80, 530); ctx.lineTo(220, 355); ctx.lineTo(360, 355);
    ctx.lineTo(440, 215); ctx.lineTo(660, 215); ctx.lineTo(900, 530); ctx.closePath(); ctx.fill();
  }

  const url = canvas.toDataURL('image/png');
  generatedReliefCache[placeId] = url;
  return url;
}

function getDriveDirectUrl(driveId, width = 1400) {
  return `https://lh3.googleusercontent.com/d/${driveId}=w${width}`;
}

function getDriveThumbUrl(driveId, width = 1400) {
  return `https://drive.google.com/thumbnail?id=${driveId}&sz=w${width}`;
}

/* ==========================================================================
   2. ÉTAT GLOBAL DE L'APPLICATION
   ========================================================================== */
let lang = 'fr';
let selectedPlaceId = 'villa-deste';
let activeShotIndex = 0;
let activeTheme = 'all';
let activeEra = 'all';
let activeDossierTab = 'story';
let cinemaMotionEnabled = true;
let slideshowTimer = null;

let customPlaceImages = {};
let heartVotes = {};

const CREATOR_PIN = '1581';
let isCreatorUnlocked = false;
let secretYearClicks = 0;

let isRegional2D = false;
let worldCountriesGeo = null;
let globeRotation = [-12.8, -32, 0];
let globeBaseScale = 198;
let globeZoomFactor = 1.0;
let globeAutoSpin = true;
let isPointerDownOnAtlas = false;
let pointerLastPos = [0, 0];

let quizAnswers = {};

let puzzleGridSize = 3;
let puzzleIs3D = false;
let puzzleOrder = [];
let selectedTileIdx = null;
let puzzleMoves = 0;
let puzzleSeconds = 0;
let puzzleTimerInterval = null;
let customPuzzlePhotoUrl = null;
let activePuzzleImageSrc = '';

function getCurrentPlace() {
  return PLACES.find(p => p.id === selectedPlaceId) || PLACES[0];
}

function getFilteredPlaces() {
  return PLACES.filter(p => {
    const matchTheme = activeTheme === 'all' || p.themeKey === activeTheme;
    const matchEra = activeEra === 'all' || p.eraKey === activeEra;
    return matchTheme && matchEra;
  });
}

function showToast(msg) {
  const box = document.getElementById('globalToast');
  const txt = document.getElementById('globalToastText');
  if (!box || !txt) return;
  txt.textContent = msg;
  box.classList.remove('hidden');
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.add('hidden'), 3400);
}

function copyTextToClipboard(text, confirmMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
  showToast(confirmMsg);
}

/* ==========================================================================
   3. ACCÈS SECRET À L'ATELIER CRÉATEUR (?atelier=1 / Ctrl+Shift+A / 3x 1581)
   ========================================================================== */
function checkSecretAtelierTriggers() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('atelier') === '1' || window.location.hash === '#atelier') {
    openPinModal();
  }
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      openPinModal();
    }
  });
}

function handleSecretYearTap() {
  secretYearClicks++;
  clearTimeout(window._secTapTimer);
  window._secTapTimer = setTimeout(() => { secretYearClicks = 0; }, 1200);
  if (secretYearClicks >= 3) {
    secretYearClicks = 0;
    openPinModal();
  }
}

function openPinModal() {
  if (isCreatorUnlocked) {
    document.getElementById('secretCreatorBar').classList.remove('hidden');
    return;
  }
  const modal = document.getElementById('secretPinModal');
  const input = document.getElementById('secretPinInput');
  const err = document.getElementById('secretPinError');
  if (err) err.classList.add('hidden');
  if (input) input.value = '';
  if (modal) modal.classList.remove('hidden');
  setTimeout(() => input && input.focus(), 80);
}

function closePinModal() {
  document.getElementById('secretPinModal').classList.add('hidden');
}

function verifyCreatorPin() {
  const val = (document.getElementById('secretPinInput').value || '').trim();
  if (val === CREATOR_PIN) {
    isCreatorUnlocked = true;
    closePinModal();
    document.getElementById('secretCreatorBar').classList.remove('hidden');
    renderStudioHeartsRanking();
    showToast('Atelier Créateur déverrouillé.');
  } else {
    document.getElementById('secretPinError').classList.remove('hidden');
  }
}

function lockCreatorMode() {
  isCreatorUnlocked = false;
  document.getElementById('secretCreatorBar').classList.add('hidden');
  showToast('Atelier verrouillé.');
}

function handleLocalStudioImageUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    customPlaceImages[selectedPlaceId] = e.target.result;
    customPuzzlePhotoUrl = e.target.result;
    renderStoryMedia(getCurrentPlace());
    preparePuzzleImageAndStart();
    showToast(`Visuel HD chargé pour ${getCurrentPlace()[lang].title} !`);
  };
  reader.readAsDataURL(file);
}

function exportStudioOrderJSON() {
  const ranking = PLACES.map(p => ({
    id: p.id,
    code: p.code,
    titre: p.fr.title,
    epoque: p.fr.eraBadge,
    collection: p.fr.collection,
    coeurs_public: (heartVotes[p.id] && heartVotes[p.id].count) || p.baseHearts
  })).sort((a, b) => b.coeurs_public - a.coeurs_public);

  const payload = {
    studio: 'PLACE & ERA · Pilote Créateur',
    date: new Date().toISOString(),
    priorite_votes_public: ranking
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `place-era-atelier-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Commande Studio exportée en JSON.');
}

/* ==========================================================================
   4. VOTES PUBLICS PAR CŒURS (♥) & ABONNEMENT GAZETTE
   ========================================================================== */
function initHeartVotes() {
  try {
    const saved = localStorage.getItem('place_era_hearts_v4');
    if (saved) heartVotes = JSON.parse(saved);
  } catch (e) {}

  PLACES.forEach(p => {
    if (!heartVotes[p.id]) {
      heartVotes[p.id] = { count: p.baseHearts, voted: false };
    }
  });
}

function toggleHeartVote(placeId) {
  if (!heartVotes[placeId]) {
    const p = PLACES.find(x => x.id === placeId);
    heartVotes[placeId] = { count: p ? p.baseHearts : 20, voted: false };
  }
  const entry = heartVotes[placeId];
  entry.voted = !entry.voted;
  entry.count += entry.voted ? 1 : -1;

  try {
    localStorage.setItem('place_era_hearts_v4', JSON.stringify(heartVotes));
  } catch (e) {}

  updateDossierHeartUI();
  renderEditorialDirectory();
  if (isCreatorUnlocked) renderStudioHeartsRanking();
}

function updateDossierHeartUI() {
  const entry = heartVotes[selectedPlaceId] || { count: 40, voted: false };
  const btn = document.getElementById('dossierHeartBtn');
  const icon = document.getElementById('dossierHeartIcon');
  const count = document.getElementById('dossierHeartCount');
  if (!btn || !icon || !count) return;

  icon.textContent = entry.voted ? '♥' : '♡';
  count.textContent = entry.count;
  btn.className = entry.voted
    ? 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8b261d] text-xs font-bold transition-all bg-[#8b261d] text-[#f7efe0] shadow-sm'
    : 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8b261d]/40 text-xs font-bold transition-all bg-[#f7efe0] text-[#8b261d] hover:bg-[#8b261d] hover:text-[#f7efe0] shadow-xs';
}

function renderStudioHeartsRanking() {
  const box = document.getElementById('studioHeartsRanking');
  if (!box) return;
  const sorted = [...PLACES].sort((a, b) =>
    ((heartVotes[b.id] && heartVotes[b.id].count) || b.baseHearts) -
    ((heartVotes[a.id] && heartVotes[a.id].count) || a.baseHearts)
  );
  box.innerHTML = sorted.map((p, idx) => {
    const c = (heartVotes[p.id] && heartVotes[p.id].count) || p.baseHearts;
    return `<div class="flex justify-between text-[#f7efe0]"><span>${idx + 1}. ${p.fr.title}</span><span class="text-[#dfc17b] font-bold">♥ ${c}</span></div>`;
  }).join('');
}

function handleGazetteSubscribe(event) {
  event.preventDefault();
  const input = document.getElementById('gazetteEmailInput');
  if (!input || !input.value.trim()) return;
  const email = input.value.trim();
  try {
    const list = JSON.parse(localStorage.getItem('place_era_subscribers') || '[]');
    if (!list.includes(email)) list.push(email);
    localStorage.setItem('place_era_subscribers', JSON.stringify(list));
  } catch (e) {}
  input.value = '';
  showToast(lang === 'fr'
    ? 'Bienvenue dans la Gazette PLACE & ERA ! Votre inscription est confirmée.'
    : 'Welcome to the PLACE & ERA Gazette! Your subscription is confirmed.');
}

/* ==========================================================================
   5. GRAND GLOBE TERRESTRE NOCTURNE & AMBRÉ 3D -> FEUILLET RÉGIONAL 2D
   ========================================================================== */
async function loadWorldAtlasData() {
  try {
    const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    const topo = await res.json();
    worldCountriesGeo = topojson.feature(topo, topo.objects.countries);
  } catch (e) {
    worldCountriesGeo = null;
  }
  renderAtlasMap();
}

function renderAtlasMap() {
  const svg = d3.select('#atlasSvg');
  if (svg.empty()) return;
  svg.selectAll('*').remove();

  const width = 760;
  const height = 460;
  const visiblePlaces = getFilteredPlaces();
  const currentPlace = getCurrentPlace();

  const defs = svg.append('defs');

  // Océan bleu saphir nocturne profond avec reflet chaud
  const oceanGrad = defs.append('radialGradient')
    .attr('id', 'midnightOceanSphere')
    .attr('cx', '38%').attr('cy', '30%').attr('r', '70%');
  oceanGrad.append('stop').attr('offset', '0%').attr('stop-color', '#1c4668');
  oceanGrad.append('stop').attr('offset', '55%').attr('stop-color', '#0d263d');
  oceanGrad.append('stop').attr('offset', '100%').attr('stop-color', '#05101c');

  // Continents ambrés & terre cuite illuminés à la bougie
  const landGrad = defs.append('linearGradient')
    .attr('id', 'amberContinents')
    .attr('x1', '0%').attr('y1', '0%').attr('x2', '100%').attr('y2', '100%');
  landGrad.append('stop').attr('offset', '0%').attr('stop-color', '#e5b973');
  landGrad.append('stop').attr('offset', '55%').attr('stop-color', '#c98a42');
  landGrad.append('stop').attr('offset', '100%').attr('stop-color', '#8c5624');

  // Halo doré autour du globe
  const dropShadow = defs.append('filter')
    .attr('id', 'globeHalo')
    .attr('x', '-20%').attr('y', '-20%').attr('width', '140%').attr('height', '140%');
  dropShadow.append('feDropShadow')
    .attr('dx', '0').attr('dy', '12').attr('stdDeviation', '18')
    .attr('flood-color', '#000000').attr('flood-opacity', '0.75');

  let projection;
  if (!isRegional2D) {
    projection = d3.geoOrthographic()
      .scale(globeBaseScale * globeZoomFactor)
      .translate([width / 2, height / 2])
      .clipAngle(90)
      .rotate(globeRotation);
  } else {
    projection = d3.geoNaturalEarth1()
      .center([currentPlace.lon, currentPlace.lat])
      .scale(780 * globeZoomFactor)
      .translate([width / 2, height / 2]);
  }

  const pathGenerator = d3.geoPath().projection(projection);
  const graticule = d3.geoGraticule().step(isRegional2D ? [10, 10] : [20, 20]);

  // Lignes de rhumbs dorées subtiles dans l'arrière-plan céleste
  const rhumbG = svg.append('g')
    .attr('stroke', isRegional2D ? '#8b261d' : '#dfc17b')
    .attr('stroke-opacity', isRegional2D ? 0.14 : 0.09)
    .attr('stroke-width', 0.7);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    rhumbG.append('line')
      .attr('x1', width / 2).attr('y1', height / 2)
      .attr('x2', width / 2 + Math.cos(a) * 650).attr('y2', height / 2 + Math.sin(a) * 650);
  }

  if (!isRegional2D) {
    const r = globeBaseScale * globeZoomFactor;

    // Anneau méridien extérieur en laiton gravé
    svg.append('circle')
      .attr('cx', width / 2).attr('cy', height / 2)
      .attr('r', r + 12)
      .attr('fill', 'none')
      .attr('stroke', '#a67c37')
      .attr('stroke-opacity', 0.65)
      .attr('stroke-width', 1.6);

    svg.append('circle')
      .attr('cx', width / 2).attr('cy', height / 2)
      .attr('r', r + 7)
      .attr('fill', 'none')
      .attr('stroke', '#dfc17b')
      .attr('stroke-opacity', 0.55)
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '3,4');

    // Sphère océanique 3D
    svg.append('path')
      .datum({ type: 'Sphere' })
      .attr('d', pathGenerator)
      .attr('fill', 'url(#midnightOceanSphere)')
      .attr('stroke', '#dfc17b')
      .attr('stroke-width', 1.8)
      .attr('filter', 'url(#globeHalo)');
  } else {
    svg.append('rect')
      .attr('width', width).attr('height', height)
      .attr('fill', '#e5d3ae');
  }

  // Méridiens & Parallèles
  svg.append('path')
    .datum(graticule())
    .attr('d', pathGenerator)
    .attr('fill', 'none')
    .attr('stroke', isRegional2D ? '#3b2c1e' : '#dfc17b')
    .attr('stroke-opacity', isRegional2D ? 0.22 : 0.18)
    .attr('stroke-width', 0.65);

  // Ligne équinoxiale
  svg.append('path')
    .datum({
      type: 'LineString',
      coordinates: [[-180, 0], [-90, 0], [0, 0], [90, 0], [180, 0]]
    })
    .attr('d', pathGenerator)
    .attr('fill', 'none')
    .attr('stroke', isRegional2D ? '#8b261d' : '#dfc17b')
    .attr('stroke-opacity', 0.55)
    .attr('stroke-width', 1.1)
    .attr('stroke-dasharray', '5,3');

  // Continents
  if (worldCountriesGeo) {
    svg.append('g')
      .selectAll('path')
      .data(worldCountriesGeo.features)
      .join('path')
      .attr('d', pathGenerator)
      .attr('fill', isRegional2D ? '#cbb182' : 'url(#amberContinents)')
      .attr('stroke', isRegional2D ? '#231912' : '#3a2210')
      .attr('stroke-width', isRegional2D ? 0.9 : 0.6)
      .attr('stroke-linejoin', 'round');
  }

  // Rose des vents en laiton et ivoire
  const rose = svg.append('g').attr('transform', 'translate(68, 372)');
  rose.append('circle').attr('r', 28).attr('fill', '#18110c').attr('fill-opacity', 0.88).attr('stroke', '#dfc17b').attr('stroke-width', 1.4);
  rose.append('circle').attr('r', 22).attr('fill', 'none').attr('stroke', '#a67c37').attr('stroke-width', 0.8);
  rose.append('polygon').attr('points', '0,-31 5,0 0,31 -5,0').attr('fill', '#8b261d');
  rose.append('polygon').attr('points', '-31,0 0,-5 31,0 0,5').attr('fill', '#dfc17b');
  rose.append('text').attr('y', -35).attr('text-anchor', 'middle').attr('font-family', 'Cinzel, serif').attr('font-size', '9.5').attr('font-weight', 'bold').attr('fill', isRegional2D ? '#231912' : '#dfc17b').text('N');

  // Mention calligraphique
  svg.append('text')
    .attr('x', 725).attr('y', 38)
    .attr('text-anchor', 'end')
    .attr('font-family', 'Cormorant Garamond, serif')
    .attr('font-style', 'italic')
    .attr('font-size', '14')
    .attr('fill', isRegional2D ? '#4a3a28' : '#dfc17b')
    .text(isRegional2D ? 'Charta Regionalis · Anno MDLXXIX' : 'Orbis Terrarum · Mare Nocturnum');

  // Sceaux de cire carmin & laiton des escales
  const pinsLayer = svg.append('g');
  visiblePlaces.forEach(p => {
    if (!isRegional2D) {
      const angularDist = d3.geoDistance([p.lon, p.lat], [-globeRotation[0], -globeRotation[1]]);
      if (angularDist > Math.PI / 2 - 0.04) return;
    }

    const coords = projection([p.lon, p.lat]);
    if (!coords) return;
    const [px, py] = coords;
    const isSel = p.id === selectedPlaceId;
    const label = p[lang].title;

    const g = pinsLayer.append('g')
      .attr('class', 'cursor-pointer')
      .attr('transform', `translate(${px.toFixed(1)}, ${py.toFixed(1)})`)
      .on('click', (event) => {
        event.stopPropagation();
        selectPlaceAndOpenManuscript(p.id);
      });

    if (isSel) {
      g.append('circle').attr('r', 17).attr('fill', '#dfc17b').attr('class', 'pin-halo');
    }
    g.append('circle')
      .attr('r', isSel ? 9.5 : 7)
      .attr('fill', isSel ? '#8b261d' : '#18110c')
      .attr('stroke', '#dfc17b')
      .attr('stroke-width', 2);

    g.append('circle').attr('r', 2.5).attr('fill', '#f7efe0');

    const tagW = Math.min(156, Math.max(90, label.length * 6.8 + 20));
    const tag = g.append('g').attr('transform', `translate(0, ${isSel ? -18 : -15})`);
    tag.append('rect')
      .attr('x', -tagW / 2).attr('y', -15)
      .attr('width', tagW).attr('height', 18)
      .attr('rx', 9)
      .attr('fill', isSel ? '#8b261d' : '#f7efe0')
      .attr('fill-opacity', 0.96)
      .attr('stroke', isSel ? '#dfc17b' : '#231912')
      .attr('stroke-width', 1.1);
    tag.append('text')
      .attr('y', -3.5)
      .attr('text-anchor', 'middle')
      .attr('font-family', 'Plus Jakarta Sans, sans-serif')
      .attr('font-size', '9')
      .attr('font-weight', '700')
      .attr('fill', isSel ? '#f7efe0' : '#231912')
      .text(label.length > 22 ? label.slice(0, 21) + '…' : label);
  });
}

function updateMapModeChrome() {
  const t = UI_STRINGS[lang];
  const badge = document.getElementById('mapModeBadge');
  const title = document.getElementById('uiMapTitle');
  const hint = document.getElementById('uiMapHint');
  const backBtn = document.getElementById('backToGlobeBtn');
  const toggleBtn = document.getElementById('toggleRegionalBtn');

  if (isRegional2D) {
    if (badge) badge.textContent = lang === 'fr' ? 'Feuillet 2D' : '2D Leaf';
    if (title) title.textContent = t.mapTitle2D;
    if (hint) hint.textContent = t.mapHint2D;
    if (backBtn) backBtn.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = t.toggle3D;
  } else {
    if (badge) badge.textContent = lang === 'fr' ? 'Globe 3D' : '3D Globe';
    if (title) title.textContent = t.mapTitleGlobe;
    if (hint) hint.textContent = t.mapHintGlobe;
    if (backBtn) backBtn.classList.add('hidden');
    if (toggleBtn) toggleBtn.textContent = t.toggle2D;
  }
}

function flyGlobeToPlace(place, switchTo2DAfter = false) {
  globeAutoSpin = false;
  const startRot = [...globeRotation];
  const targetRot = [-place.lon, -place.lat, 0];
  const interp = d3.interpolate(startRot, targetRot);
  const duration = 650;
  const startTime = performance.now();

  function step(now) {
    const u = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - u, 3);
    globeRotation = interp(eased);
    renderAtlasMap();
    if (u < 1) {
      requestAnimationFrame(step);
    } else if (switchTo2DAfter) {
      isRegional2D = true;
      globeZoomFactor = 1.0;
      updateMapModeChrome();
      renderAtlasMap();
    }
  }
  requestAnimationFrame(step);
}

function switchToGlobeMode() {
  isRegional2D = false;
  globeZoomFactor = 1.0;
  updateMapModeChrome();
  renderAtlasMap();
}

function toggleRegional2DView() {
  if (isRegional2D) {
    switchToGlobeMode();
  } else {
    isRegional2D = true;
    globeZoomFactor = 1.0;
    updateMapModeChrome();
    renderAtlasMap();
  }
}

function adjustAtlasZoom(factor) {
  globeZoomFactor = Math.max(0.75, Math.min(4.2, globeZoomFactor * factor));
  if (!isRegional2D && globeZoomFactor >= 2.15) {
    isRegional2D = true;
    globeZoomFactor = 1.0;
    updateMapModeChrome();
  }
  renderAtlasMap();
}

function setupAtlasGestures() {
  const viewport = document.getElementById('atlasViewport');
  if (!viewport) return;

  viewport.addEventListener('pointerdown', (e) => {
    globeAutoSpin = false;
    isPointerDownOnAtlas = true;
    pointerLastPos = [e.clientX, e.clientY];
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDownOnAtlas) return;
    const dx = e.clientX - pointerLastPos[0];
    const dy = e.clientY - pointerLastPos[1];
    pointerLastPos = [e.clientX, e.clientY];

    if (!isRegional2D) {
      const sens = 0.35 / globeZoomFactor;
      globeRotation[0] = (globeRotation[0] + dx * sens) % 360;
      globeRotation[1] = Math.max(-75, Math.min(75, globeRotation[1] - dy * sens));
      renderAtlasMap();
    }
  });

  window.addEventListener('pointerup', () => {
    isPointerDownOnAtlas = false;
  });

  viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    globeAutoSpin = false;
    if (e.deltaY < 0) {
      adjustAtlasZoom(1.16);
    } else {
      if (isRegional2D && globeZoomFactor <= 0.85) {
        switchToGlobeMode();
      } else {
        adjustAtlasZoom(0.86);
      }
    }
  }, { passive: false });

  setInterval(() => {
    if (globeAutoSpin && !isRegional2D && !isPointerDownOnAtlas) {
      globeRotation[0] = (globeRotation[0] + 0.15) % 360;
      renderAtlasMap();
    }
  }, 45);
}

/* ==========================================================================
   6. SCÈNE VISUELLE NETTE (SANS PARTICULES) & GALERIE GOOGLE DRIVE
   ========================================================================== */
function toggleCinemaMotion() {
  cinemaMotionEnabled = !cinemaMotionEnabled;
  const img = document.getElementById('storyMainPhoto');
  const btn = document.getElementById('cinemaMotionBtn');
  if (img) img.classList.toggle('ken-burns-motion', cinemaMotionEnabled);
  if (btn) {
    btn.textContent = cinemaMotionEnabled
      ? (lang === 'fr' ? '🎬 Mouvement doux' : '🎬 Gentle Motion')
      : (lang === 'fr' ? '⏸️ Image fixe' : '⏸️ Still Frame');
  }
}

function toggleSlideshowAuto() {
  const btn = document.getElementById('slideshowBtn');
  const place = getCurrentPlace();
  if (!place.shots || place.shots.length <= 1) return;

  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    if (btn) btn.textContent = lang === 'fr' ? '▶ Séquence' : '▶ Sequence';
  } else {
    slideshowTimer = setInterval(() => {
      activeShotIndex = (activeShotIndex + 1) % place.shots.length;
      renderStoryMedia(place);
    }, 4200);
    if (btn) btn.textContent = lang === 'fr' ? '⏹ Stop' : '⏹ Stop';
  }
}

function setImgWithDriveFallback(imgEl, shotObj, fallbackDataUrl) {
  if (!shotObj) {
    imgEl.src = fallbackDataUrl;
    return;
  }
  imgEl.dataset.fallbackStage = '0';
  imgEl.onerror = function () {
    if (this.dataset.fallbackStage === '0') {
      this.dataset.fallbackStage = '1';
      this.src = getDriveThumbUrl(shotObj.driveId, 1400);
    } else {
      this.onerror = null;
      this.src = fallbackDataUrl;
    }
  };
  imgEl.src = getDriveDirectUrl(shotObj.driveId, 1400);
}

function renderStoryMedia(place) {
  const mainImg = document.getElementById('storyMainPhoto');
  const thumbStrip = document.getElementById('storyThumbnailsStrip');
  const shotBadge = document.getElementById('storyShotBadge');
  const slideBtn = document.getElementById('slideshowBtn');
  const fallbackUrl = getArtisticSceneDataUrl(place.id);

  if (customPlaceImages[place.id]) {
    mainImg.onerror = null;
    mainImg.src = customPlaceImages[place.id];
    if (shotBadge) shotBadge.textContent = 'Visuel Studio HD';
    if (thumbStrip) thumbStrip.classList.add('hidden');
    if (slideBtn) slideBtn.classList.add('hidden');
    return;
  }

  const shots = place.shots || [];
  if (shots.length === 0) {
    mainImg.onerror = null;
    mainImg.src = fallbackUrl;
    if (shotBadge) shotBadge.textContent = `${place.code} · Reconstitution d'archive`;
    if (thumbStrip) thumbStrip.classList.add('hidden');
    if (slideBtn) slideBtn.classList.add('hidden');
    return;
  }

  const safeIdx = Math.min(activeShotIndex, shots.length - 1);
  const currentShot = shots[safeIdx];
  setImgWithDriveFallback(mainImg, currentShot, fallbackUrl);

  if (shotBadge) {
    shotBadge.textContent = `${currentShot.code} · ${lang === 'fr' ? currentShot.labelFr : currentShot.labelEn}`;
  }

  if (shots.length > 1 && thumbStrip) {
    thumbStrip.classList.remove('hidden');
    if (slideBtn) slideBtn.classList.remove('hidden');
    thumbStrip.innerHTML = shots.map((s, idx) => {
      const active = idx === safeIdx;
      return `
        <button onclick="selectStoryShot(${idx})"
          class="shrink-0 w-28 rounded-lg overflow-hidden border-2 transition-all text-left bg-[#18110c] ${
            active ? 'border-[#dfc17b] scale-[1.02] shadow-md' : 'border-transparent opacity-75 hover:opacity-100'
          }">
          <img src="${getDriveThumbUrl(s.driveId, 360)}" alt="${s.code}"
            onerror="this.src='${fallbackUrl}'"
            class="w-full h-14 object-cover block" />
          <span class="block px-2 py-1 text-[10px] truncate text-[#f7efe0] font-medium">
            ${s.code}
          </span>
        </button>
      `;
    }).join('');
  } else {
    if (thumbStrip) thumbStrip.classList.add('hidden');
    if (slideBtn) slideBtn.classList.add('hidden');
  }
}

function selectStoryShot(idx) {
  activeShotIndex = idx;
  renderStoryMedia(getCurrentPlace());
}

/* ==========================================================================
   7. SÉLECTION D'UNE ESCALE & RENDU DU MANUSCRIT DOUBLE PAGE
   ========================================================================== */
function selectPlace(placeId, triggerFlyTo = true) {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
  selectedPlaceId = placeId;
  activeShotIndex = 0;
  customPuzzlePhotoUrl = null;
  const place = getCurrentPlace();

  if (triggerFlyTo) {
    flyGlobeToPlace(place, false);
  } else {
    renderAtlasMap();
  }

  renderQuickPlaceCards();
  renderEditorialDirectory();
  renderActivePlaceDossier();
}

function selectPlaceAndOpenManuscript(placeId) {
  selectPlace(placeId, true);
  switchDossierTab('story');
  const target = document.getElementById('manuscriptSection');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

function switchDossierTab(tab) {
  activeDossierTab = tab;
  ['story', 'games', 'quiz', 'sheet'].forEach(t => {
    const panel = document.getElementById('panel' + t.charAt(0).toUpperCase() + t.slice(1));
    const btn = document.getElementById('tabBtn' + t.charAt(0).toUpperCase() + t.slice(1));
    if (!panel || !btn) return;
    if (t === tab) {
      panel.classList.remove('hidden');
      btn.className = 'brass-tab-active px-5 py-2.5 rounded-xl text-xs sm:text-sm font-engraved font-bold transition-all shrink-0';
    } else {
      panel.classList.add('hidden');
      btn.className = 'brass-tab px-5 py-2.5 rounded-xl text-xs sm:text-sm font-engraved font-bold transition-all shrink-0';
    }
  });
}

function renderActivePlaceDossier() {
  const place = getCurrentPlace();
  const data = place[lang];

  const mapBadge = document.getElementById('mapActiveBadge');
  if (mapBadge) mapBadge.textContent = `📍 ${data.title} · ${data.coordsText}`;

  const interludeTitle = document.getElementById('interludeActiveTitle');
  if (interludeTitle) {
    interludeTitle.textContent = lang === 'fr'
      ? `Manuscrit ouvert : ${place.code} · ${data.title} (${data.eraBadge})`
      : `Open Manuscript: ${place.code} · ${data.title} (${data.eraBadge})`;
  }

  document.getElementById('dossierCode').textContent = place.code;
  document.getElementById('dossierEraBadge').textContent = data.eraBadge;
  document.getElementById('dossierCollection').textContent = data.collection;
  document.getElementById('dossierUnesco').textContent = place.unesco;
  document.getElementById('dossierTitle').textContent = data.title;
  document.getElementById('dossierLocation').textContent = data.location;
  document.getElementById('dossierEra').textContent = data.era;
  document.getElementById('dossierCoords').textContent = data.coordsText;

  updateDossierHeartUI();

  document.getElementById('storyQuestion').textContent = data.centralQuestion;
  document.getElementById('storyPlateTitle').textContent = data.plateTitle;
  document.getElementById('storyPlateSource').textContent = data.plateSource;
  document.getElementById('storyNarrative').textContent = data.narrative;
  document.getElementById('storyAtmosphere').textContent = data.atmosphere;
  document.getElementById('storyQuoteText').textContent = `« ${data.quote.text} »`;
  document.getElementById('storyQuoteAuthor').textContent = data.quote.author;
  document.getElementById('storyQuoteSource').textContent = data.quote.source;
  document.getElementById('storyQuoteYear').textContent = data.quote.year;
  document.getElementById('storyContext').textContent = data.context;

  renderStoryMedia(place);
  renderQuizPanel(place);
  preparePuzzleImageAndStart();
  renderWorksheetAndLibrary(place);
}

/* ==========================================================================
   8. PUZZLES 2D & 3D
   ========================================================================== */
function updatePuzzleSubjectCaptions() {
  const place = getCurrentPlace();
  const data = place[lang];
  const cap = document.getElementById('puzzleSubjectCaption');
  const badge = document.getElementById('puzzleSubjectBadge');
  if (!cap || !badge) return;

  if (puzzleIs3D) {
    cap.textContent = data.puzzle3dCaption;
    badge.textContent = lang === 'fr' ? 'Sculpture 3D' : '3D Relief';
  } else {
    cap.textContent = data.puzzle2dCaption;
    badge.textContent = lang === 'fr' ? 'Carte d’Origine' : 'Original Map';
  }
}

function preparePuzzleImageAndStart() {
  const place = getCurrentPlace();
  updatePuzzleSubjectCaptions();
  const hintImg = document.getElementById('puzzleHintImg');

  if (customPuzzlePhotoUrl) {
    activePuzzleImageSrc = customPuzzlePhotoUrl;
    if (hintImg) hintImg.src = activePuzzleImageSrc;
    shuffleAndStartPuzzle();
    return;
  }

  const targetDriveId = puzzleIs3D
    ? (customPlaceImages[place.id] ? null : place.relief3dDriveId)
    : place.map2dDriveId;

  const fallbackUrl = puzzleIs3D
    ? (customPlaceImages[place.id] || getArtisticSceneDataUrl(place.id))
    : getAntiqueMapPlateDataUrl(place.id);

  if (targetDriveId) {
    const testImg = new Image();
    testImg.crossOrigin = 'anonymous';
    testImg.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = 960;
        c.height = 600;
        c.getContext('2d').drawImage(testImg, 0, 0, 960, 600);
        activePuzzleImageSrc = c.toDataURL('image/jpeg', 0.92);
      } catch (err) {
        activePuzzleImageSrc = fallbackUrl;
      }
      if (hintImg) hintImg.src = activePuzzleImageSrc;
      shuffleAndStartPuzzle();
    };
    testImg.onerror = () => {
      activePuzzleImageSrc = fallbackUrl;
      if (hintImg) hintImg.src = activePuzzleImageSrc;
      shuffleAndStartPuzzle();
    };
    testImg.src = getDriveDirectUrl(targetDriveId, 1000);
  } else {
    activePuzzleImageSrc = fallbackUrl;
    if (hintImg) hintImg.src = activePuzzleImageSrc;
    shuffleAndStartPuzzle();
  }
}

function loadCustomPuzzlePhoto(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    customPuzzlePhotoUrl = e.target.result;
    activePuzzleImageSrc = customPuzzlePhotoUrl;
    const hintImg = document.getElementById('puzzleHintImg');
    if (hintImg) hintImg.src = activePuzzleImageSrc;
    shuffleAndStartPuzzle();
    showToast(lang === 'fr' ? 'Votre photo a été découpée en fragments !' : 'Your photo has been cut into fragments!');
  };
  reader.readAsDataURL(file);
}

function setPuzzleDifficulty(n) {
  puzzleGridSize = n;
  [3, 4, 5].forEach(sz => {
    const btn = document.getElementById('diffBtn' + sz);
    if (!btn) return;
    btn.className = sz === n
      ? 'px-3 py-1.5 rounded-full text-xs font-bold bg-[#231912] text-[#f7efe0] transition-all'
      : 'px-3 py-1.5 rounded-full text-xs font-bold bg-[#f7efe0] text-[#231912] border border-[#231912]/15 transition-all';
  });
  shuffleAndStartPuzzle();
}

function setPuzzle3DMode(enable3D) {
  puzzleIs3D = enable3D;
  const board = document.getElementById('puzzleBoard');
  const tiltBox = document.getElementById('puzzle3dTiltControls');
  const b2 = document.getElementById('mode2dBtn');
  const b3 = document.getElementById('mode3dBtn');

  if (board) {
    board.classList.toggle('puzzle-surface-3d', puzzleIs3D);
    board.classList.toggle('puzzle-surface-2d', !puzzleIs3D);
    board.classList.toggle('torn-parchment-edge', !puzzleIs3D);
    if (puzzleIs3D) {
      update3DTiltAngle();
    } else {
      board.style.transform = '';
    }
  }
  if (tiltBox) tiltBox.classList.toggle('hidden', !puzzleIs3D);

  if (b2 && b3) {
    b2.className = !puzzleIs3D
      ? 'px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#231912] text-[#f7efe0] transition-all'
      : 'px-3.5 py-1.5 rounded-full text-xs font-bold text-[#574739] hover:text-[#231912] transition-all';
    b3.className = puzzleIs3D
      ? 'px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#231912] text-[#f7efe0] transition-all'
      : 'px-3.5 py-1.5 rounded-full text-xs font-bold text-[#574739] hover:text-[#231912] transition-all';
  }
  preparePuzzleImageAndStart();
}

function update3DTiltAngle() {
  if (!puzzleIs3D) return;
  const board = document.getElementById('puzzleBoard');
  const rx = document.getElementById('tiltSliderX').value;
  const rz = document.getElementById('tiltSliderZ').value;
  if (board) {
    board.style.transform = `rotateX(${rx}deg) rotateZ(${rz}deg) scale(0.92)`;
  }
}

function togglePuzzleHint() {
  const box = document.getElementById('puzzleHintBox');
  if (box) box.classList.toggle('hidden');
}

function shuffleAndStartPuzzle() {
  const total = puzzleGridSize * puzzleGridSize;
  puzzleOrder = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [puzzleOrder[i], puzzleOrder[j]] = [puzzleOrder[j], puzzleOrder[i]];
  }
  if (puzzleOrder.every((val, idx) => val === idx)) {
    [puzzleOrder[0], puzzleOrder[1]] = [puzzleOrder[1], puzzleOrder[0]];
  }

  selectedTileIdx = null;
  puzzleMoves = 0;
  puzzleSeconds = 0;
  document.getElementById('puzzleWinBanner').classList.add('hidden');

  clearInterval(puzzleTimerInterval);
  puzzleTimerInterval = setInterval(() => {
    puzzleSeconds++;
    const mins = String(Math.floor(puzzleSeconds / 60)).padStart(2, '0');
    const secs = String(puzzleSeconds % 60).padStart(2, '0');
    const badge = document.getElementById('puzzleTimerBadge');
    if (badge) badge.textContent = `⏱️ ${mins}:${secs}`;
  }, 1000);

  renderPuzzleBoard();
}

function renderPuzzleBoard() {
  const board = document.getElementById('puzzleBoard');
  const movesBadge = document.getElementById('puzzleMovesBadge');
  if (!board) return;

  if (movesBadge) {
    movesBadge.textContent = lang === 'fr' ? `Coups : ${puzzleMoves}` : `Moves: ${puzzleMoves}`;
  }

  const n = puzzleGridSize;
  board.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${n}, 1fr)`;
  board.style.gap = puzzleIs3D ? '5px' : '2px';
  board.style.padding = puzzleIs3D ? '8px' : '4px';

  board.innerHTML = puzzleOrder.map((pieceId, slotIdx) => {
    const origRow = Math.floor(pieceId / n);
    const origCol = pieceId % n;
    const posX = n > 1 ? (origCol / (n - 1)) * 100 : 0;
    const posY = n > 1 ? (origRow / (n - 1)) * 100 : 0;
    const isSel = selectedTileIdx === slotIdx;

    return `
      <div onclick="handlePuzzleTileTap(${slotIdx})"
        class="puzzle-tile ${puzzleIs3D ? 'rounded-md' : 'rounded-xs'} ${isSel ? 'puzzle-tile-active' : ''}"
        style="
          background-image: url('${activePuzzleImageSrc}');
          background-size: ${n * 100}% ${n * 100}%;
          background-position: ${posX}% ${posY}%;
        ">
        <span class="absolute bottom-1 right-1 text-[10px] font-bold bg-[#231912]/85 text-[#f7efe0] px-1.5 py-0.2 rounded-full pointer-events-none">
          ${pieceId + 1}
        </span>
      </div>
    `;
  }).join('');
}

function handlePuzzleTileTap(slotIdx) {
  if (selectedTileIdx === null) {
    selectedTileIdx = slotIdx;
    renderPuzzleBoard();
    return;
  }
  if (selectedTileIdx === slotIdx) {
    selectedTileIdx = null;
    renderPuzzleBoard();
    return;
  }

  [puzzleOrder[selectedTileIdx], puzzleOrder[slotIdx]] = [puzzleOrder[slotIdx], puzzleOrder[selectedTileIdx]];
  selectedTileIdx = null;
  puzzleMoves++;
  renderPuzzleBoard();

  if (puzzleOrder.every((val, idx) => val === idx)) {
    clearInterval(puzzleTimerInterval);
    const place = getCurrentPlace();
    const total = puzzleGridSize * puzzleGridSize;
    const winBanner = document.getElementById('puzzleWinBanner');
    const winText = document.getElementById('puzzleWinText');
    winText.textContent = lang === 'fr'
      ? `Magnifique ! ${place.fr.title} (${total} fragments · ${puzzleIs3D ? 'Relief 3D' : 'Carte 2D'}) reconstitué en ${puzzleMoves} coups !`
      : `Splendid! ${place.en.title} (${total} fragments · ${puzzleIs3D ? '3D Relief' : '2D Map'}) restored in ${puzzleMoves} moves!`;
    winBanner.classList.remove('hidden');
  }
}

function sharePuzzleWin() {
  const place = getCurrentPlace();
  const total = puzzleGridSize * puzzleGridSize;
  const msg = lang === 'fr'
    ? `🧩 Reconstitution PLACE & ERA : ${place.fr.title} (${total} fragments) en ${puzzleMoves} coups !\nExplorer l'atlas : https://placeandera.com`
    : `🧩 PLACE & ERA Restored: ${place.en.title} (${total} fragments) in ${puzzleMoves} moves!\nExplore at https://placeandera.com`;
  copyTextToClipboard(msg, lang === 'fr' ? 'Score copié dans le presse-papiers !' : 'Score copied to clipboard!');
}

/* ==========================================================================
   9. QUIZ, FICHE IMPRIMABLE, MÉDAILLONS ÉPOQUES & RÉPERTOIRE
   ========================================================================== */
function renderQuizPanel(place) {
  const data = place[lang];
  const container = document.getElementById('quizQuestionsContainer');
  const scoreBadge = document.getElementById('quizScoreBadge');
  if (!container) return;

  if (!quizAnswers[place.id]) quizAnswers[place.id] = {};
  const userAns = quizAnswers[place.id];

  let score = 0;
  data.quiz.forEach((item, idx) => {
    if (userAns[idx] === item.answer) score++;
  });
  if (scoreBadge) scoreBadge.textContent = `Score : ${score} / ${data.quiz.length}`;

  container.innerHTML = data.quiz.map((item, qIdx) => {
    const chosen = userAns[qIdx];
    const answered = chosen !== undefined;

    return `
      <div class="bg-[#e2cfa9]/70 border border-[#a67c37]/30 p-5 rounded-2xl space-y-3">
        <p class="font-display font-bold text-base sm:text-lg text-[#231912]">
          ${qIdx + 1}. ${item.q}
        </p>
        <div class="space-y-2">
          ${item.options.map((opt, optIdx) => {
            let cls = 'bg-[#f7efe0] border-[#231912]/15 text-[#231912] hover:border-[#8b261d]';
            if (answered) {
              if (optIdx === item.answer) {
                cls = 'bg-[#231912] text-[#f7efe0] border-[#dfc17b] font-semibold';
              } else if (optIdx === chosen) {
                cls = 'bg-[#8b261d] text-[#f7efe0] border-[#8b261d]';
              } else {
                cls = 'bg-[#f7efe0]/60 text-[#786858] border-[#231912]/10';
              }
            }
            return `
              <button onclick="answerQuizQuestion('${place.id}', ${qIdx}, ${optIdx})"
                class="w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${cls}">
                <span class="font-bold mr-1.5">${String.fromCharCode(65 + optIdx)}.</span> ${opt}
              </button>
            `;
          }).join('')}
        </div>
        ${answered ? `
          <div class="pt-2.5 border-t border-[#231912]/12 text-xs text-[#3d3024]">
            <strong class="${chosen === item.answer ? 'text-[#231912]' : 'text-[#8b261d]'}">
              ${chosen === item.answer ? (lang === 'fr' ? '✓ Exact :' : '✓ Correct:') : (lang === 'fr' ? '✗ Réponse :' : '✗ Answer:')}
            </strong>
            ${item.explanation}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

function answerQuizQuestion(placeId, qIdx, optIdx) {
  if (!quizAnswers[placeId]) quizAnswers[placeId] = {};
  quizAnswers[placeId][qIdx] = optIdx;
  renderQuizPanel(getCurrentPlace());
}

function resetCurrentQuiz() {
  quizAnswers[getCurrentPlace().id] = {};
  renderQuizPanel(getCurrentPlace());
}

function shareQuizResult() {
  const place = getCurrentPlace();
  const data = place[lang];
  const userAns = quizAnswers[place.id] || {};
  let score = 0;
  data.quiz.forEach((item, idx) => {
    if (userAns[idx] === item.answer) score++;
  });
  const msg = lang === 'fr'
    ? `🧭 Défi PLACE & ERA · ${data.title} : ${score}/${data.quiz.length} !\nExplorer l'atlas : https://placeandera.com`
    : `🧭 PLACE & ERA Challenge · ${data.title}: ${score}/${data.quiz.length}!\nExplore at https://placeandera.com`;
  copyTextToClipboard(msg, lang === 'fr' ? 'Résultat copié !' : 'Result copied!');
}

function renderWorksheetAndLibrary(place) {
  const data = place[lang];
  const labelsList = document.getElementById('worksheetPreviewLabels');
  const promptsList = document.getElementById('worksheetPreviewPrompts');
  if (labelsList) labelsList.innerHTML = data.worksheet.labels.map(l => `<li>${l}</li>`).join('');
  if (promptsList) promptsList.innerHTML = data.worksheet.prompts.map(p => `<li>${p}</li>`).join('');

  const libContainer = document.getElementById('curatedResourcesList');
  if (libContainer) {
    libContainer.innerHTML = data.resources.map(res => `
      <div class="bg-[#e2cfa9]/70 border border-[#a67c37]/30 p-4 rounded-2xl flex flex-col justify-between gap-2">
        <div>
          <span class="text-[10px] uppercase tracking-wider font-bold text-[#8b261d]">${res.type}</span>
          <h4 class="font-display font-bold text-base text-[#231912] mt-0.5">${res.title}</h4>
          <p class="text-xs text-[#574739] mt-1 leading-relaxed">${res.note}</p>
        </div>
        <div class="pt-2 border-t border-[#231912]/10 flex items-center justify-between text-[11px] text-[#6e5d4f]">
          <span>PLACE & ERA · ${place.code}</span>
          <span class="font-bold text-[#8b261d]">${lang === 'fr' ? 'Suggestion' : 'Curated'}</span>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('printTitle').textContent = `${place.code} · ${data.title}`;
  document.getElementById('printMeta').textContent = `${data.location} · ${data.era} · ${data.coordsText}`;
  document.getElementById('printQuestion').textContent = `« ${data.centralQuestion} »`;
  const printImg = document.getElementById('printImageSlot');
  if (printImg) printImg.src = customPlaceImages[place.id] || getArtisticSceneDataUrl(place.id);
  document.getElementById('printCalloutLines').innerHTML = data.worksheet.labels.map(l => `<div>${l}</div>`).join('');
  document.getElementById('printGeoPrompt').innerHTML = `
    <div><strong>•</strong> ${data.worksheet.geoPrompt}</div>
    <div style="margin-top: 4px;">__________________________________________________________________________</div>
  `;
  document.getElementById('printPromptsSlot').innerHTML = data.worksheet.prompts.map((pr, idx) => `
    <div style="margin-bottom: 6px;">
      <strong>${idx + 1}.</strong> ${pr}<br/>
      <span style="color:#666;">__________________________________________________________________________</span>
    </div>
  `).join('');
}

function renderQuickPlaceCards() {
  const grid = document.getElementById('quickPlaceCards');
  const countBadge = document.getElementById('uiFilteredCount');
  if (!grid) return;

  const visible = getFilteredPlaces();
  if (countBadge) {
    countBadge.textContent = lang === 'fr' ? `${visible.length} Escales` : `${visible.length} Stops`;
  }

  if (visible.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-xs text-[#cbbca4] py-4">${
      lang === 'fr' ? 'Aucune escale ne combine cette époque et cette collection.' : 'No stops match both this era and collection.'
    }</p>`;
    return;
  }

  grid.innerHTML = visible.map(p => {
    const isSel = p.id === selectedPlaceId;
    const data = p[lang];
    return `
      <button onclick="selectPlaceAndOpenManuscript('${p.id}')"
        class="text-left p-3 rounded-2xl transition-all ${
          isSel
            ? 'ivory-pill-active shadow-lg scale-[1.02]'
            : 'brass-label-plaque hover:border-[#dfc17b]'
        }">
        <div class="flex items-center justify-between gap-1 text-[10px] uppercase tracking-wider ${isSel ? 'text-[#681a12]' : 'text-[#dfc17b]'} font-bold">
          <span>${p.code}</span>
          <span class="truncate">${data.eraBadge}</span>
        </div>
        <div class="font-display font-bold text-sm truncate mt-1 ${isSel ? 'text-[#160f09]' : 'text-[#f7efe0]'}">${data.title}</div>
        <div class="text-[11px] truncate mt-0.5 ${isSel ? 'text-[#2b1d14]' : 'text-[#cbbca4]'}">${data.location}</div>
      </button>
    `;
  }).join('');
}

function renderEditorialDirectory() {
  const grid = document.getElementById('editorialDirectoryGrid');
  if (!grid) return;

  grid.innerHTML = PLACES.map(p => {
    const data = p[lang];
    const hv = heartVotes[p.id] || { count: p.baseHearts, voted: false };
    const fallbackUrl = customPlaceImages[p.id] || getArtisticSceneDataUrl(p.id);
    const thumbSrc = customPlaceImages[p.id]
      ? customPlaceImages[p.id]
      : (p.shots && p.shots[0] ? getDriveThumbUrl(p.shots[0].driveId, 700) : fallbackUrl);

    return `
      <article class="bg-[#f7efe0] text-[#231912] border-2 border-[#a67c37]/60 hover:border-[#dfc17b] rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between transition-all">
        <div>
          <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer relative h-48 bg-[#18110c] overflow-hidden">
            <img src="${thumbSrc}" alt="${data.title}" onerror="this.src='${fallbackUrl}'"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#18110c]/90 via-transparent to-transparent"></div>
            <span class="absolute top-3 left-3 bg-[#18110c]/85 backdrop-blur-xs border border-[#dfc17b]/50 text-[#dfc17b] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              ${p.code} · ${data.eraBadge}
            </span>
            <div class="absolute bottom-3 left-3.5 right-3.5 text-[#f7efe0]">
              <h3 class="font-engraved font-bold text-lg sm:text-xl leading-tight">${data.title}</h3>
              <p class="text-[11px] text-[#dfd0b2]">${data.location}</p>
            </div>
          </div>

          <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer p-4 space-y-1.5">
            <span class="text-[10px] uppercase tracking-wider font-bold text-[#8b261d]">${data.collection}</span>
            <p class="font-editorial italic text-base text-[#2b2017] line-clamp-2 leading-snug">
              « ${data.centralQuestion} »
            </p>
          </div>
        </div>

        <div class="px-4 py-3 bg-[#e2cfa9]/75 border-t border-[#6e4e1e]/20 flex items-center justify-between">
          <button onclick="selectPlaceAndOpenManuscript('${p.id}')"
            class="text-xs font-engraved font-bold text-[#8b261d] hover:text-[#231912] transition-colors">
            ${lang === 'fr' ? 'Ouvrir le manuscrit →' : 'Open Manuscript →'}
          </button>

          <button onclick="toggleHeartVote('${p.id}')"
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b261d]/40 text-xs font-bold transition-all ${
              hv.voted ? 'bg-[#8b261d] text-[#f7efe0]' : 'bg-[#f7efe0] text-[#8b261d] hover:bg-[#8b261d] hover:text-[#f7efe0]'
            }">
            <span>${hv.voted ? '♥' : '♡'}</span>
            <span>${hv.count}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderFilterPills() {
  const eraBar = document.getElementById('eraPillsBar');
  if (eraBar) {
    const eras = UI_STRINGS[lang].eras;
    eraBar.innerHTML = ['all', 'neolithic', 'medieval', 'renaissance'].map(k => {
      const active = activeEra === k;
      return `
        <button onclick="filterByEra('${k}')"
          class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
            active ? 'ivory-pill-active' : 'ivory-pill'
          }">
          ${eras[k]}
        </button>
      `;
    }).join('');
  }

  const colBar = document.getElementById('collectionPillsBar');
  if (colBar) {
    const themes = UI_STRINGS[lang].themes;
    colBar.innerHTML = ['all', 'prowess', 'daily', 'civilizations'].map(k => {
      const active = activeTheme === k;
      return `
        <button onclick="filterByTheme('${k}')"
          class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
            active ? 'ivory-pill-active' : 'ivory-pill'
          }">
          ${themes[k]}
        </button>
      `;
    }).join('');
  }
}

function filterByEra(eraKey) {
  activeEra = eraKey;
  renderFilterPills();
  renderQuickPlaceCards();
  renderAtlasMap();
}

function filterByTheme(themeKey) {
  activeTheme = themeKey;
  renderFilterPills();
  renderQuickPlaceCards();
  renderAtlasMap();
}

function renderHeroQuickPrompts() {
  const bar = document.getElementById('heroQuickPrompts');
  if (!bar) return;
  const promptIds = ['villa-deste', 'rani-ki-vav', 'skara-brae'];
  bar.innerHTML = promptIds.map(pid => {
    const p = PLACES.find(x => x.id === pid);
    return `
      <button onclick="triggerSampleQuestion('${p.id}')"
        class="px-3 py-1 rounded-full bg-[#e2cfa9]/90 hover:bg-[#8b261d] hover:text-[#f7efe0] border border-[#6e4e1e]/35 text-[11px] font-semibold text-[#231912] transition-colors">
        ${p[lang].sampleQuestion}
      </button>
    `;
  }).join('');
}

function triggerSampleQuestion(placeId) {
  const place = PLACES.find(p => p.id === placeId);
  if (!place) return;
  document.getElementById('questionSearchInput').value = place[lang].sampleQuestion;
  selectPlaceAndOpenManuscript(placeId);
}

function normalizeStr(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function handleQuestionSearch(val) {
  if (!val || val.trim().length < 3) return;
  const tokens = normalizeStr(val).split(/[^a-z0-9]+/).filter(w => w.length >= 3);
  if (tokens.length === 0) return;

  let best = null;
  let bestScore = 0;
  PLACES.forEach(p => {
    const hay = normalizeStr([p.keywords, p.fr.title, p.fr.narrative, p.en.title, p.en.narrative].join(' '));
    let sc = 0;
    tokens.forEach(t => { if (hay.includes(t)) sc += 2; });
    if (sc > bestScore) { bestScore = sc; best = p; }
  });
  if (best && bestScore >= 2 && best.id !== selectedPlaceId) {
    selectPlace(best.id, true);
  }
}

function executeBestMatchSearch() {
  const val = document.getElementById('questionSearchInput').value.trim();
  if (!val) return;
  handleQuestionSearch(val);
  const target = document.getElementById('manuscriptSection');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

function setLanguage(newLang) {
  lang = newLang;
  document.documentElement.lang = lang;

  const btnFr = document.getElementById('langBtnFr');
  const btnEn = document.getElementById('langBtnEn');
  btnFr.className = lang === 'fr'
    ? 'px-3 py-1 rounded-full text-xs font-bold bg-[#dfc17b] text-[#160f09] transition-all'
    : 'px-3 py-1 rounded-full text-xs font-bold text-[#f7efe0] hover:text-[#dfc17b] transition-all';
  btnEn.className = lang === 'en'
    ? 'px-3 py-1 rounded-full text-xs font-bold bg-[#dfc17b] text-[#160f09] transition-all'
    : 'px-3 py-1 rounded-full text-xs font-bold text-[#f7efe0] hover:text-[#dfc17b] transition-all';

  const t = UI_STRINGS[lang];
  document.getElementById('uiHeaderSubtitle').textContent = t.headerSubtitle;
  document.getElementById('uiNavGlobeText').textContent = t.navGlobeText;
  document.getElementById('uiNavManuscriptText').textContent = t.navManuscriptText;
  document.getElementById('uiNavGazetteText').textContent = t.navGazetteText;
  document.getElementById('uiKicker').textContent = t.kicker;
  document.getElementById('uiTagline').textContent = t.tagline;
  document.getElementById('uiHeroSearchLabel').textContent = t.heroSearchLabel;
  document.getElementById('questionSearchInput').placeholder = t.searchPlaceholder;
  document.getElementById('uiSearchBtn').textContent = t.searchBtn;
  document.getElementById('uiErasLabel').textContent = t.erasLabel.replace(/\s*:$/, '');
  document.getElementById('uiCollectionsLabel').textContent = t.collectionsLabel.replace(/\s*:$/, '');
  document.getElementById('uiMapKicker').textContent = t.mapKicker;
  document.getElementById('uiStopsLabel').textContent = t.stopsLabel;
  document.getElementById('uiClickStopHint').textContent = t.clickStopHint;
  document.getElementById('uiInterludeKicker').textContent = t.interludeKicker;
  document.getElementById('uiInterludeBtn').textContent = t.interludeBtn;
  document.getElementById('uiHeartLabel').textContent = t.heartLabel;
  document.getElementById('uiTabStory').textContent = t.tabStory;
  document.getElementById('uiTabGames').textContent = t.tabGames;
  document.getElementById('uiTabQuiz').textContent = t.tabQuiz;
  document.getElementById('uiTabSheet').textContent = t.tabSheet;
  document.getElementById('uiInquiryLabel').textContent = t.inquiryLabel;
  document.getElementById('uiPlayWithPlateBtn').textContent = t.playWithPlate;
  document.getElementById('uiAtmosphereTitle').textContent = t.atmosphereTitle;
  document.getElementById('uiQuoteBadge').textContent = t.quoteBadge;
  document.getElementById('uiSecretTitle').textContent = t.secretTitle;
  document.getElementById('uiGoGamesBtn').textContent = t.goGamesBtn;
  document.getElementById('uiStartQuizBtn').textContent = t.startQuizBtn;
  document.getElementById('uiQuizKicker').textContent = t.quizKicker;
  document.getElementById('uiQuizHeading').textContent = t.quizHeading;
  document.getElementById('uiQuizResetBtn').textContent = t.quizReset;
  document.getElementById('uiShareQuizTitle').textContent = t.shareQuizTitle;
  document.getElementById('uiShareQuizDesc').textContent = t.shareQuizDesc;
  document.getElementById('uiShareQuizBtn').textContent = t.shareQuizBtn;
  document.getElementById('uiGamesKicker').textContent = t.gamesKicker;
  document.getElementById('uiGamesHeading').textContent = t.gamesHeading;
  document.getElementById('uiMode2dLabel').textContent = t.mode2dLabel;
  document.getElementById('uiMode3dLabel').textContent = t.mode3dLabel;
  document.getElementById('uiDifficultyLabel').textContent = t.difficultyLabel;
  document.getElementById('uiHintBtn').textContent = t.hintBtn;
  document.getElementById('uiShuffleBtn').textContent = t.shuffleBtn;
  document.getElementById('uiPuzzleInstructions').textContent = t.puzzleInstructions;
  document.getElementById('uiSharePuzzleBtn').textContent = t.sharePuzzleBtn;
  document.getElementById('uiWorksheetKicker').textContent = t.worksheetKicker;
  document.getElementById('uiWorksheetTitle').textContent = t.worksheetTitle;
  document.getElementById('uiWorksheetDesc').textContent = t.worksheetDesc;
  document.getElementById('uiPrintWorksheetBtn').textContent = t.printBtn;
  document.getElementById('uiBlankLabelsTitle').textContent = t.blankLabelsTitle;
  document.getElementById('uiDiscussionPreviewTitle').textContent = t.discussionPreviewTitle;
  document.getElementById('uiLibraryKicker').textContent = t.libraryKicker;
  document.getElementById('uiLibraryTitle').textContent = t.libraryTitle;
  document.getElementById('uiAffiliateNote').textContent = t.affiliateNote;
  document.getElementById('uiGazetteKicker').textContent = t.gazetteKicker;
  document.getElementById('uiGazetteTitle').textContent = t.gazetteTitle;
  document.getElementById('uiGazetteDesc').textContent = t.gazetteDesc;
  document.getElementById('gazetteEmailInput').placeholder = t.gazettePlaceholder;
  document.getElementById('uiGazetteBtn').textContent = t.gazetteBtn;
  document.getElementById('uiDirKicker').textContent = t.dirKicker;
  document.getElementById('uiDirTitle').textContent = t.dirTitle;
  document.getElementById('uiDirDesc').textContent = t.dirDesc;

  updateMapModeChrome();
  renderFilterPills();
  renderHeroQuickPrompts();
  renderQuickPlaceCards();
  renderEditorialDirectory();
  renderAtlasMap();
  renderActivePlaceDossier();
}

/* ==========================================================================
   10. INITIALISATION AU CHARGEMENT
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  initHeartVotes();
  checkSecretAtelierTriggers();
  setupAtlasGestures();
  setLanguage('fr');
  selectPlace('villa-deste', false);
  loadWorldAtlasData();
});
