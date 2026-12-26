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

  ctx.strokeStyle = 'rgba(139, 46, 36, 0.16)';
  ctx.lineWidth = 1;
  for (let a = 0; a < 16; a++) {
    const ang = (a * Math.PI) / 8;
    ctx.beginPath();
    ctx.moveTo(220, 440);
    ctx.lineTo(220 + Math.cos(ang) * 900, 440 + Math.sin(ang) * 900);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(38, 29, 23, 0.18)';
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
  ctx.strokeStyle = '#8b2e24';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(rx, ry, 42, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(rx, ry, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8b2e24';
  ctx.beginPath();
  ctx.moveTo(rx, ry - 52); ctx.lineTo(rx + 10, ry); ctx.lineTo(rx, ry + 52); ctx.lineTo(rx - 10, ry);
  ctx.closePath(); ctx.fill();

  const place = PLACES.find(p => p.id === placeId) || PLACES[0];
  ctx.fillStyle = '#f8eed9';
  ctx.strokeStyle = '#261d17';
  ctx.lineWidth = 2;
  ctx.fillRect(590, 58, 355, 92);
  ctx.strokeRect(590, 58, 355, 92);
  ctx.strokeRect(596, 64, 343, 80);

  ctx.fillStyle = '#8b2e24';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('TABULA ANTIQUA · ANNO MDLXXIX', 615, 92);
  ctx.fillStyle = '#261d17';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(place.fr.title.toUpperCase(), 615, 124);

  ctx.strokeStyle = '#261d17';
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
    ctx.fillStyle = '#8b2e24'; ctx.fillRect(352, 165, 296, 12);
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
  if (!driveId) return '';
  if (/^(media\/|https?:\/\/|\/|data:)/i.test(String(driveId))) return String(driveId);
  return `https://lh3.googleusercontent.com/d/${driveId}=w${width}`;
}

function getDriveThumbUrl(driveId, width = 1400) {
  if (!driveId) return '';
  if (/^(media\/|https?:\/\/|\/|data:)/i.test(String(driveId))) return String(driveId);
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
let globeBaseScale = 195;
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
    ? 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8b2e24] text-xs font-bold transition-all bg-[#8b2e24] text-[#f9f3e6] shadow-sm'
    : 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all bg-[#f9f3e6] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#f9f3e6] shadow-xs';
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
    return `<div class="flex justify-between text-[#f4ebd9]"><span>${idx + 1}. ${p.fr.title}</span><span class="text-[#e5c17b] font-bold">♥ ${c}</span></div>`;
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
   5. GRAND GLOBE TERRESTRE ANCIEN 3D -> FEUILLET RÉGIONAL 2D
   ========================================================================== */
async function loadWorldAtlasData() { return;
  try {
    const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    const topo = await res.json();
    worldCountriesGeo = topojson.feature(topo, topo.objects.countries);
  } catch (e) {
    worldCountriesGeo = null;
  }
  renderAtlasMap();
}

function renderAtlasMap() { return; if (window.__peCustomAtlas && window.renderAtlasMap !== renderAtlasMap) { return window.renderAtlasMap(); }
  const svg = d3.select('#atlasSvg');
  if (svg.empty()) return;
  svg.selectAll('*').remove();

  const width = 760;
  const height = 460;
  const visiblePlaces = getFilteredPlaces();
  const currentPlace = getCurrentPlace();

  const defs = svg.append('defs');

  const sphereGrad = defs.append('radialGradient')
    .attr('id', 'antiqueSphereVellum')
    .attr('cx', '38%').attr('cy', '32%').attr('r', '68%');
  sphereGrad.append('stop').attr('offset', '0%').attr('stop-color', '#f4e7cb');
  sphereGrad.append('stop').attr('offset', '60%').attr('stop-color', '#dec99f');
  sphereGrad.append('stop').attr('offset', '100%').attr('stop-color', '#b3986b');

  const dropShadow = defs.append('filter')
    .attr('id', 'globeShadow')
    .attr('x', '-15%').attr('y', '-15%').attr('width', '130%').attr('height', '130%');
  dropShadow.append('feDropShadow')
    .attr('dx', '0').attr('dy', '10').attr('stdDeviation', '11')
    .attr('flood-color', '#261d17').attr('flood-opacity', '0.32');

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

  const rhumbG = svg.append('g').attr('stroke', '#8b2e24').attr('stroke-opacity', 0.12).attr('stroke-width', 0.7);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    rhumbG.append('line')
      .attr('x1', 110).attr('y1', 360)
      .attr('x2', 110 + Math.cos(a) * 850).attr('y2', 360 + Math.sin(a) * 850);
  }

  if (!isRegional2D) {
    const r = globeBaseScale * globeZoomFactor;
    svg.append('circle')
      .attr('cx', width / 2).attr('cy', height / 2)
      .attr('r', r + 8)
      .attr('fill', 'none')
      .attr('stroke', '#7a5824')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4,2');

    svg.append('path')
      .datum({ type: 'Sphere' })
      .attr('d', pathGenerator)
      .attr('fill', 'url(#antiqueSphereVellum)')
      .attr('stroke', '#261d17')
      .attr('stroke-width', 2)
      .attr('filter', 'url(#globeShadow)');
  } else {
    svg.append('rect')
      .attr('width', width).attr('height', height)
      .attr('fill', '#e5d5b3');
  }

  svg.append('path')
    .datum(graticule())
    .attr('d', pathGenerator)
    .attr('fill', 'none')
    .attr('stroke', '#3b2c1e')
    .attr('stroke-opacity', isRegional2D ? 0.24 : 0.2)
    .attr('stroke-width', 0.65);

  svg.append('path')
    .datum({
      type: 'LineString',
      coordinates: [[-180, 0], [-90, 0], [0, 0], [90, 0], [180, 0]]
    })
    .attr('d', pathGenerator)
    .attr('fill', 'none')
    .attr('stroke', '#8b2e24')
    .attr('stroke-opacity', 0.55)
    .attr('stroke-width', 1.1)
    .attr('stroke-dasharray', '5,3');

  if (worldCountriesGeo) {
    svg.append('g')
      .selectAll('path')
      .data(worldCountriesGeo.features)
      .join('path')
      .attr('d', pathGenerator)
      .attr('fill', '#c8af82')
      .attr('stroke', '#261d17')
      .attr('stroke-width', isRegional2D ? 0.95 : 0.65)
      .attr('stroke-linejoin', 'round');
  }

  const rose = svg.append('g').attr('transform', 'translate(68, 380)');
  rose.append('circle').attr('r', 28).attr('fill', '#f4e7cb').attr('fill-opacity', 0.8).attr('stroke', '#261d17').attr('stroke-width', 1);
  rose.append('circle').attr('r', 22).attr('fill', 'none').attr('stroke', '#8b2e24').attr('stroke-width', 0.7);
  rose.append('polygon').attr('points', '0,-31 5,0 0,31 -5,0').attr('fill', '#8b2e24');
  rose.append('polygon').attr('points', '-31,0 0,-5 31,0 0,5').attr('fill', '#261d17');
  rose.append('text').attr('y', -35).attr('text-anchor', 'middle').attr('font-family', 'Cinzel, serif').attr('font-size', '9').attr('font-weight', 'bold').attr('fill', '#261d17').text('N');

  svg.append('text')
    .attr('x', 715).attr('y', 42)
    .attr('text-anchor', 'end')
    .attr('font-family', 'Cormorant Garamond, serif')
    .attr('font-style', 'italic')
    .attr('font-size', '13')
    .attr('fill', '#4a3a28')
    .text(isRegional2D ? 'Charta Regionalis · Anno MDLXXIX' : 'Orbis Terrarum · Mare Oceanum');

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
      g.append('circle').attr('r', 16).attr('fill', '#8b2e24').attr('class', 'pin-halo');
    }
    g.append('circle')
      .attr('r', isSel ? 9 : 6.5)
      .attr('fill', isSel ? '#8b2e24' : '#261d17')
      .attr('stroke', '#f9f3e6')
      .attr('stroke-width', 2);

    g.append('circle').attr('r', 2.4).attr('fill', '#cfa458');

    const tagW = Math.min(150, Math.max(88, label.length * 6.8 + 20));
    const tag = g.append('g').attr('transform', `translate(0, ${isSel ? -17 : -14})`);
    tag.append('rect')
      .attr('x', -tagW / 2).attr('y', -15)
      .attr('width', tagW).attr('height', 17)
      .attr('rx', 8)
      .attr('fill', isSel ? '#8b2e24' : '#f9f3e6')
      .attr('fill-opacity', 0.96)
      .attr('stroke', '#261d17')
      .attr('stroke-width', 1);
    tag.append('text')
      .attr('y', -4)
      .attr('text-anchor', 'middle')
      .attr('font-family', 'Plus Jakarta Sans, sans-serif')
      .attr('font-size', '9')
      .attr('font-weight', '700')
      .attr('fill', isSel ? '#f9f3e6' : '#261d17')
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

function flyGlobeToPlace() { return;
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
      ? (lang === 'fr' ? '✦ Mouvement doux' : '✦ Gentle Motion')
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
    const sb = document.getElementById('slideshowBtn'); if (sb) sb.textContent = lang === 'fr' ? '\u25b6 S\u00e9quence' : '\u25b6 Sequence';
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
  closeEpisodeVideoPlayer();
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
          class="shrink-0 w-32 rounded-xl overflow-hidden border-2 transition-all text-left bg-[#16110d] ${
            active ? 'border-[#cfa458] scale-[1.02] shadow-md' : 'border-transparent opacity-75 hover:opacity-100'
          }">
          <img src="${getDriveThumbUrl(s.driveId, 360)}" alt="${s.code}"
            onerror="this.src='${fallbackUrl}'"
            class="w-full h-16 object-cover block" />
          <span class="block px-2 py-1 text-[10px] truncate text-[#f9f3e6] font-medium">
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
   7. SÉLECTION D'UNE ESCALE & RENDU DU MANUSCRIT
   ========================================================================== */
function selectPlace(placeId, triggerFlyTo = true) {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    const sb = document.getElementById('slideshowBtn'); if (sb) sb.textContent = lang === 'fr' ? '\u25b6 S\u00e9quence' : '\u25b6 Sequence';
  }
  selectedPlaceId = placeId;
  customPuzzlePhotoUrl = null;
  const place = getCurrentPlace();
  const _fIdx = (place.shots || []).findIndex(s => s.featured);
  activeShotIndex = _fIdx >= 0 ? _fIdx : 0;

  if (triggerFlyTo) {
    flyGlobeToPlace(place, true);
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

function openPhotoLightbox(src, caption) {
  const modal = document.getElementById('bookPhotoLightbox');
  const img = document.getElementById('bookLightboxImg');
  const cap = document.getElementById('bookLightboxCaption');
  if (!modal || !img || !src) return;
  img.src = src;
  if (cap) cap.textContent = caption || '';
  modal.classList.remove('hidden');
}

function closePhotoLightbox() {
  const modal = document.getElementById('bookPhotoLightbox');
  if (modal) modal.classList.add('hidden');
}

function openStoryLightbox() {
  const img = document.getElementById('storyMainPhoto');
  const badge = document.getElementById('storyShotBadge');
  if (img) openPhotoLightbox(img.src, badge ? badge.textContent : '');
}

function openCurrentPuzzleLightbox() {
  const cap = document.getElementById('puzzleSubjectCaption');
  openPhotoLightbox(activePuzzleImageSrc, cap ? cap.textContent : '');
}

function openQuizLightbox() {
  const img = document.getElementById('quizSceneImg');
  const cap = document.getElementById('quizSceneCaption');
  if (img) openPhotoLightbox(img.src, cap ? cap.textContent : '');
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePhotoLightbox();
});

function switchDossierTab(tab) {
  activeDossierTab = tab;
  const stageEl = document.querySelector('#manuscriptSection .real-book-stage');
  if (stageEl) stageEl.setAttribute('data-active-tab', tab);
  ['index', 'story', 'strata', 'games', 'quiz'].forEach(t => {
    const panel = document.getElementById('panel' + t.charAt(0).toUpperCase() + t.slice(1));
    const btn = document.getElementById('tabBtn' + t.charAt(0).toUpperCase() + t.slice(1));
    if (panel) panel.classList.toggle('hidden', t !== tab);
    if (btn) btn.className = (t === tab ? 'brass-tab-active' : 'brass-tab') + ' transition-all shrink-0';
  });
}

function renderActivePlaceDossier() {
  const place = getCurrentPlace();
  const data = place[lang];

  const mapBadge = document.getElementById('mapActiveBadge');
  if (mapBadge) mapBadge.textContent = `✦ ${data.title} · ${data.coordsText}`;

  const interludeTitle = document.getElementById('interludeActiveTitle');
  if (interludeTitle) {
    interludeTitle.textContent = lang === 'fr'
      ? `Manuscrit ouvert : ${place.code} ✦ ${data.title} (${data.eraBadge})`
      : `Open Manuscript: ${place.code} ✦ ${data.title} (${data.eraBadge})`;
  }

  document.getElementById('dossierCode').textContent = place.code;
  document.getElementById('dossierEraBadge').textContent = data.eraBadge;
  document.getElementById('dossierCollection').textContent = data.collection;
  document.getElementById('dossierUnesco').textContent = place.unesco;
  const _dtEl = document.getElementById('dossierTitle');
  _dtEl.textContent = data.title;
  const _tLen = String(data.title || '').length;
  _dtEl.dataset.lenTier = _tLen > 54 ? 'long' : (_tLen > 30 ? 'mid' : 'short'); /* peAdaptiveDossierTitle */
  const _escBtn = document.getElementById('manuscriptEscalePageBtn');
  if (_escBtn && typeof window.peGetEscaleUrl === 'function') {
    const _eu = window.peGetEscaleUrl(place.subjectCode || place.code || place.id);
    if (_eu) {
      _escBtn.href = _eu + (lang === 'en' ? '?lang=en' : '');
      _escBtn.textContent = lang === 'en' ? 'Full Page \u2197' : 'Fiche \u2197';
      _escBtn.classList.remove('hidden');
    } else {
      _escBtn.classList.add('hidden');
    }
  }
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
let activePuzzleShotIdx = 0;
let activePuzzleImgRatio = 1.6;
let puzzleLoadToken = 0;
let lastPuzzlePlaceId = null;
let draggedPuzzleIdx = null;
let activeQuizIdx = 0;
let lastQuizPlaceId = null;

function getEpisodeScenes(place) {
  const shots = (place.shots || []).map(s => ({
    code: s.code,
    label: lang === 'fr' ? s.labelFr : s.labelEn,
    primary: s.r2Url || getDriveDirectUrl(s.driveId, 1200),
    secondary: s.r2Url || getDriveThumbUrl(s.driveId, 1200),
    thumb: s.r2Url || getDriveThumbUrl(s.driveId, 360)
  }));
  if (shots.length > 0) return shots;
  const art = getArtisticSceneDataUrl(place.id);
  const map = getAntiqueMapPlateDataUrl(place.id);
  return [
    { code: place.code, label: place[lang].plateTitle, primary: art, secondary: art, thumb: art },
    { code: 'Carte', label: place[lang].puzzle2dCaption, primary: map, secondary: map, thumb: map }
  ];
}

function updatePuzzleSubjectCaptions() {
  const place = getCurrentPlace();
  const scenes = getEpisodeScenes(place);
  const sc = scenes[Math.min(activePuzzleShotIdx, scenes.length - 1)];
  const cap = document.getElementById('puzzleSubjectCaption');
  if (cap && sc) cap.textContent = sc.label;
}

function selectPuzzleScene(idx) {
  activePuzzleShotIdx = idx;
  customPuzzlePhotoUrl = null;
  preparePuzzleImageAndStart();
}

function preparePuzzleImageAndStart() {
  const place = getCurrentPlace();
  if (lastPuzzlePlaceId !== place.id) {
    lastPuzzlePlaceId = place.id;
    activePuzzleShotIdx = 0;
    activeQuizIdx = 0;
  }
  const scenes = getEpisodeScenes(place);
  const safeIdx = Math.min(activePuzzleShotIdx, scenes.length - 1);
  const chosen = scenes[safeIdx];
  const fallbackArt = getArtisticSceneDataUrl(place.id);
  updatePuzzleSubjectCaptions();

  const strip = document.getElementById('puzzleSceneStrip');
  if (strip) {
    strip.innerHTML = scenes.map((sc, i) => `
      <button type="button" onclick="selectPuzzleScene(${i})"
        class="text-left p-1 rounded-xs border transition-all bg-[#f7eed9] ${i === safeIdx ? 'border-[#8b261d] ring-1 ring-[#8b261d]' : 'border-[#6e4e22]/35 opacity-80 hover:opacity-100'}">
        <img src="${sc.thumb}" alt="${sc.code}" onerror="this.src='${fallbackArt}'" class="w-full h-11 object-cover block" />
      </button>
    `).join('');
  }

  const token = ++puzzleLoadToken;
  const applyLoaded = (src, w, h) => {
    if (token !== puzzleLoadToken) return;
    activePuzzleImageSrc = src;
    activePuzzleImgRatio = (w && h) ? (w / h) : 1.6;
    const hintImg = document.getElementById('puzzleHintImg');
    if (hintImg) hintImg.src = src;
    shuffleAndStartPuzzle();
  };

  const tryLoad = (url, nextFn) => {
    const img = new Image();
    img.onload = () => applyLoaded(url, img.naturalWidth, img.naturalHeight);
    img.onerror = nextFn;
    img.src = url;
  };

  if (customPuzzlePhotoUrl) {
    tryLoad(customPuzzlePhotoUrl, () => applyLoaded(fallbackArt, 1000, 625));
    return;
  }
  tryLoad(chosen.primary, () => {
    tryLoad(chosen.secondary, () => applyLoaded(fallbackArt, 1000, 625));
  });
}

function setPuzzleDifficulty(n) {
  puzzleGridSize = n;
  [3, 4, 5].forEach(sz => {
    const btn = document.getElementById('diffBtn' + sz);
    if (!btn) return;
    btn.className = sz === n
      ? 'px-2.5 py-1 rounded-xs font-bold bg-[#231912] text-[#f7efe0]'
      : 'px-2.5 py-1 rounded-xs font-bold bg-[#f7efe0] text-[#231912] border border-[#6e4e22]/35';
  });
  shuffleAndStartPuzzle();
}

function togglePuzzleHint() {}

function shuffleAndStartPuzzle() {
  const total = puzzleGridSize * puzzleGridSize;
  puzzleOrder = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [puzzleOrder[i], puzzleOrder[j]] = [puzzleOrder[j], puzzleOrder[i]];
  }
  if (puzzleOrder.every((v, i) => v === i)) [puzzleOrder[0], puzzleOrder[1]] = [puzzleOrder[1], puzzleOrder[0]];
  selectedTileIdx = null;
  draggedPuzzleIdx = null;
  puzzleMoves = 0;
  puzzleSeconds = 0;
  const winB = document.getElementById('puzzleWinBanner');
  if (winB) winB.classList.add('hidden');
  clearInterval(puzzleTimerInterval);
  puzzleTimerInterval = setInterval(() => {
    puzzleSeconds++;
    const badge = document.getElementById('puzzleTimerBadge');
    if (badge) badge.textContent = String(Math.floor(puzzleSeconds / 60)).padStart(2, '0') + ':' + String(puzzleSeconds % 60).padStart(2, '0');
  }, 1000);
  renderPuzzleBoard();
}

function swapPuzzleSlots(fromIdx, toIdx) {
  if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
  [puzzleOrder[fromIdx], puzzleOrder[toIdx]] = [puzzleOrder[toIdx], puzzleOrder[fromIdx]];
  selectedTileIdx = null;
  draggedPuzzleIdx = null;
  puzzleMoves++;
  renderPuzzleBoard();
  if (puzzleOrder.every((v, i) => v === i)) {
    clearInterval(puzzleTimerInterval);
    const winB = document.getElementById('puzzleWinBanner');
    const winT = document.getElementById('puzzleWinText');
    if (winB && winT) {
      winT.textContent = lang === 'fr'
        ? `Sc\u00e8ne reconstitu\u00e9e en ${puzzleMoves} coups ! Choisissez une autre sc\u00e8ne \u00e0 gauche.`
        : `Scene restored in ${puzzleMoves} moves! Pick another scene on the left.`;
      winB.classList.remove('hidden');
    }
  }
}

function renderPuzzleBoard() {
  const board = document.getElementById('puzzleBoard');
  const movesBadge = document.getElementById('puzzleMovesBadge');
  if (!board) return;
  if (movesBadge) movesBadge.textContent = (lang === 'fr' ? 'Coups : ' : 'Moves: ') + puzzleMoves;
  const n = puzzleGridSize;
  const boardRatio = 1.6;
  const imgRatio = activePuzzleImgRatio || 1.6;
  const kx = imgRatio < boardRatio ? n : n * (imgRatio / boardRatio);
  const ky = imgRatio < boardRatio ? n * (boardRatio / imgRatio) : n;
  const bgW = (kx * 100).toFixed(3) + '%';
  const bgH = (ky * 100).toFixed(3) + '%';

  board.style.transform = '';
  board.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${n}, 1fr)`;
  board.style.gap = '2px';
  board.style.padding = '3px';
  board.innerHTML = puzzleOrder.map((pieceId, slotIdx) => {
    const r = Math.floor(pieceId / n), c = pieceId % n;
    const px = kx > 1 ? (((kx - n) / 2 + c) / (kx - 1)) * 100 : 50;
    const py = ky > 1 ? (((ky - n) / 2 + r) / (ky - 1)) * 100 : 50;
    const isSel = selectedTileIdx === slotIdx;
    return `<div draggable="true"
      ondragstart="draggedPuzzleIdx=${slotIdx};"
      ondragover="event.preventDefault();this.classList.add('puzzle-piece-drag-over');"
      ondragleave="this.classList.remove('puzzle-piece-drag-over');"
      ondrop="event.preventDefault();this.classList.remove('puzzle-piece-drag-over');swapPuzzleSlots(draggedPuzzleIdx,${slotIdx});"
      onclick="handlePuzzleTileTap(${slotIdx})"
      class="puzzle-tile rounded-xs ${isSel ? 'puzzle-tile-active' : ''}"
      style="background-image:url('${activePuzzleImageSrc}');background-size:${bgW} ${bgH};background-position:${px.toFixed(3)}% ${py.toFixed(3)}%;"></div>`;
  }).join('');
}

function handlePuzzleTileTap(slotIdx) {
  if (selectedTileIdx === null) { selectedTileIdx = slotIdx; renderPuzzleBoard(); return; }
  if (selectedTileIdx === slotIdx) { selectedTileIdx = null; renderPuzzleBoard(); return; }
  swapPuzzleSlots(selectedTileIdx, slotIdx);
}

function goQuizStep(idx) {
  const qLen = getCurrentPlace()[lang].quiz.length;
  activeQuizIdx = Math.max(0, Math.min(qLen - 1, idx));
  renderQuizPanel(getCurrentPlace());
}

function renderQuizPanel(place) {
  if (lastQuizPlaceId !== place.id) { lastQuizPlaceId = place.id; activeQuizIdx = 0; }
  const data = place[lang];
  const container = document.getElementById('quizQuestionsContainer');
  const scoreBadge = document.getElementById('quizScoreBadge');
  if (!container) return;
  if (!quizAnswers[place.id]) quizAnswers[place.id] = {};
  const userAns = quizAnswers[place.id];

  let score = 0;
  data.quiz.forEach((it, i) => { if (userAns[i] === it.answer) score++; });
  if (scoreBadge) scoreBadge.textContent = `Score : ${score} / ${data.quiz.length}`;

  const scenes = getEpisodeScenes(place);
  const sc = scenes[activeQuizIdx % scenes.length];
  const qImg = document.getElementById('quizSceneImg');
  const qCap = document.getElementById('quizSceneCaption');
  if (qImg && sc) {
    qImg.onerror = () => { qImg.onerror = null; qImg.src = getArtisticSceneDataUrl(place.id); };
    qImg.src = sc.secondary;
  }
  if (qCap && sc) qCap.textContent = sc.code + ' \u00b7 ' + sc.label;

  const qIdx = Math.min(activeQuizIdx, data.quiz.length - 1);
  const item = data.quiz[qIdx];
  const chosen = userAns[qIdx];
  const answered = chosen !== undefined;

  container.innerHTML = `
    <div class="flex items-center justify-between border-b border-[#6e4e22]/30 pb-2 text-xs font-engraved font-bold text-[#523922]">
      <span>Question ${qIdx + 1} / ${data.quiz.length}</span>
      <div class="flex items-center gap-1.5">
        <button type="button" onclick="goQuizStep(${qIdx - 1})" ${qIdx === 0 ? 'disabled' : ''} class="px-2.5 py-1 rounded-xs border border-[#6e4e22]/40 disabled:opacity-35">←</button>
        <button type="button" onclick="goQuizStep(${qIdx + 1})" ${qIdx >= data.quiz.length - 1 ? 'disabled' : ''} class="px-2.5 py-1 rounded-xs border border-[#6e4e22]/40 disabled:opacity-35">→</button>
      </div>
    </div>
    <div class="p-4 space-y-3">
      <p class="font-display font-bold text-lg text-[#1c1108] leading-snug">${qIdx + 1}. ${item.q}</p>
      <div class="space-y-2">
        ${item.options.map((opt, optIdx) => {
          let cls = 'bg-[#fbf7ef] border-[#241b15]/20 text-[#241b15] hover:border-[#8b261d]';
          if (answered) {
            if (optIdx === item.answer) cls = 'bg-[#23170e] text-[#dfc17b] border-[#23170e] font-semibold';
            else if (optIdx === chosen) cls = 'bg-[#8b261d] text-[#fbf7ef] border-[#8b261d]';
            else cls = 'bg-[#fbf7ef]/60 text-[#786858] border-[#241b15]/10';
          }
          return `<button type="button" onclick="answerQuizQuestion('${place.id}',${qIdx},${optIdx})"
            class="w-full text-left px-3.5 py-2.5 rounded-xs border text-sm transition-all ${cls}">
            <span class="font-bold mr-1.5">${String.fromCharCode(65 + optIdx)}.</span>${opt}
          </button>`;
        }).join('')}
      </div>
      ${answered ? `
        <div class="pt-2.5 border-t border-[#6e4e22]/25 text-sm font-editorial text-[#22150b] space-y-2">
          <p><strong class="${chosen === item.answer ? 'text-[#23170e]' : 'text-[#8b261d]'}">${chosen === item.answer ? '\u2713 Exact :' : '\u2717 R\u00e9ponse :'}</strong> ${item.explanation}</p>
          ${qIdx < data.quiz.length - 1 ? `<button type="button" onclick="goQuizStep(${qIdx + 1})" class="px-3.5 py-1.5 bg-[#8b261d] text-[#f7efe0] rounded-xs text-xs font-engraved font-bold">Question suivante →</button>` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

function answerQuizQuestion(placeId, qIdx, optIdx) {
  if (!quizAnswers[placeId]) quizAnswers[placeId] = {};
  quizAnswers[placeId][qIdx] = optIdx;
  renderQuizPanel(getCurrentPlace());
}

function resetCurrentQuiz() {
  quizAnswers[getCurrentPlace().id] = {};
  activeQuizIdx = 0;
  renderQuizPanel(getCurrentPlace());
}

function renderWorksheetAndLibrary(place) {
  if (typeof window.renderCuratedCabinet === "function") window.renderCuratedCabinet(place);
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
    grid.innerHTML = `<p class="col-span-full text-center font-editorial italic text-lg text-[#cbbca4] py-6">${
      lang === 'fr'
        ? 'Aucune escale ne combine cette \u00e9poque et cette collection \u2014 cliquez sur \u00ab Toutes \u00bb pour \u00e9largir.'
        : 'No stops match both this era and collection \u2014 click "All" to broaden your view.'
    }</p>`;
    return;
  }
  grid.innerHTML = visible.map(p => {
    const isSel = p.id === selectedPlaceId;
    const data = p[lang];
    const fallbackUrl = customPlaceImages[p.id] || getArtisticSceneDataUrl(p.id);
    const thumbSrc = customPlaceImages[p.id]
      ? customPlaceImages[p.id]
      : (p.shots && p.shots[0] ? getDriveThumbUrl(p.shots[0].driveId, 480) : fallbackUrl);
    return `
      <button onclick="selectPlaceAndOpenManuscript('${p.id}')"
        class="text-left p-3.5 flex items-center gap-4 ${isSel ? 'archival-card-active' : 'archival-card'}">
        <img src="${thumbSrc}" alt="${data.title}" onerror="this.src='${fallbackUrl}'"
          class="w-20 h-20 rounded-xs object-cover shrink-0 border border-[#dfc17b]/35 bg-[#0c0806]" />
        <div class="min-w-0 flex-1 space-y-1">
          <div class="text-[10px] uppercase tracking-[0.16em] text-[#dfc17b] font-engraved font-bold">
            <span>${p.code} \u00b7 ${data.eraBadge}</span>
          </div>
          <div class="font-engraved font-bold text-base text-[#fbf4e4] truncate"✦ ${data.title}</div>
          <div class="font-editorial italic text-sm text-[#cbbca4] truncate">${data.location}</div>
        </div>
      </button>
    `;
  }).join('');
}

function renderEditorialDirectory() {
  const grid = document.getElementById('editorialDirectoryGrid');
  if (!grid) return;

  grid.innerHTML = getFilteredPlaces().map(p => {
    const data = p[lang];
    const hv = heartVotes[p.id] || { count: p.baseHearts, voted: false };
    const fallbackUrl = customPlaceImages[p.id] || getArtisticSceneDataUrl(p.id);
    const thumbSrc = customPlaceImages[p.id]
      ? customPlaceImages[p.id]
      : (p.shots && p.shots[0] ? getDriveThumbUrl(p.shots[0].driveId, 700) : fallbackUrl);

    return `
      <article class="bg-[#fbf7ef] border border-[#9e7330]/35 hover:border-[#8b2e24] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl flex flex-col justify-between transition-all">
        <div>
          <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer relative h-48 bg-[#16110d] overflow-hidden">
            <img src="${thumbSrc}" alt="${data.title}" onerror="this.src='${fallbackUrl}'"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#16110d]/85 via-transparent to-transparent"></div>
            <span class="absolute top-3 left-3 bg-[#16110d]/85 backdrop-blur-xs border border-[#cfa458]/45 text-[#e5c17b] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              ${p.code} · ${data.eraBadge}
            </span>
            <div class="absolute bottom-3 left-3.5 right-3.5 text-[#fbf7ef]">
              <h3 class="font-engraved font-bold text-lg sm:text-xl leading-tight"✦ ${data.title}</h3>
              <p class="text-[11px] text-[#e6dac6]/90">${data.location}</p>
            </div>
          </div>

          <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer p-4 space-y-1.5">
            <span class="text-[10px] uppercase tracking-wider font-bold text-[#8b2e24]">${data.collection}</span>
            <p class="font-editorial italic text-base text-[#2e241d] line-clamp-2 leading-snug">
              « ${data.centralQuestion} »
            </p>
          </div>
        </div>

        <div class="px-4 py-3 bg-[#eadec8]/65 border-t border-[#241b15]/10 flex items-center justify-between">
          <button onclick="selectPlaceAndOpenManuscript('${p.id}')"
            class="text-xs font-bold text-[#8b2e24] hover:text-[#241b15] transition-colors">
            ${lang === 'fr' ? 'Ouvrir le manuscrit →' : 'Open Manuscript →'}
          </button>

          <button onclick="toggleHeartVote('${p.id}')"
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all ${
              hv.voted ? 'bg-[#8b2e24] text-[#fbf7ef]' : 'bg-[#fbf7ef] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#fbf7ef]'
            }">
            <span>${hv.voted ? '♥' : '♡'}</span>
            <span>${hv.count}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function focusStopOnGlobe(placeId) {
  selectedPlaceId = placeId;
  activeShotIndex = 0;
  customPuzzlePhotoUrl = null;
  const place = getCurrentPlace();
  isRegional2D = false;
  updateMapModeChrome();
  flyGlobeToPlace(place, false);
  renderFilterPills();
  renderEditorialDirectory();
  renderActivePlaceDossier();
}

function renderFilterPills() {
  const eraMeta = {
    all: { roman: 'I \u2013 III', spanFr: '3180 av. J.-C. \u2013 XVIe s.', spanEn: '3180 BCE \u2013 16th C.' },
    neolithic: { roman: lang === 'fr' ? '\u00c8RE I' : 'ERA I', spanFr: 'v. 3200 \u2013 2500 av. J.-C.', spanEn: 'c. 3200 \u2013 2500 BCE' },
    medieval: { roman: lang === 'fr' ? '\u00c8RE II' : 'ERA II', spanFr: 'Xe \u2013 XVe si\u00e8cle', spanEn: '10th \u2013 15th Century' },
    renaissance: { roman: lang === 'fr' ? '\u00c8RE III' : 'ERA III', spanFr: 'XVIe si\u00e8cle', spanEn: '16th Century' }
  };
  const eraBar = document.getElementById('eraPillsBar');
  if (eraBar && !window.PE_CUSTOM_ERAS_AMBIANCE) {
    const eras = UI_STRINGS[lang].eras;
    eraBar.innerHTML = ['all', 'neolithic', 'medieval', 'renaissance'].map(k => {
      const active = activeEra === k;
      const m = eraMeta[k];
      const count = k === 'all' ? PLACES.length : PLACES.filter(p => p.eraKey === k).length;
      const countLabel = lang === 'fr' ? `${count} escale${count > 1 ? 's' : ''}` : `${count} stop${count > 1 ? 's' : ''}`;
      return `<button type="button" onclick="filterByEra('${k}')" class="text-left px-4 py-3.5 flex flex-col justify-between gap-1 ${active ? 'era-glass-card-active' : 'era-glass-card'}">
        <div class="flex items-center justify-between text-[9.5px] font-engraved uppercase tracking-[0.2em] w-full">
          <span class="text-[#dfc17b] font-bold">${m.roman}</span>
          <span class="px-2 py-0.5 rounded-xs ${active ? 'bg-[#8b261d] text-[#fbf4e4]' : 'bg-white/10 text-[#d8cbb5]'}">${countLabel}</span>
        </div>
        <h3 class="font-engraved font-bold text-base text-[#fbf4e4] leading-snug mt-0.5">${eras[k]}</h3>
        <p class="font-editorial italic text-sm text-[#dfc17b]/90">${lang === 'fr' ? m.spanFr : m.spanEn}</p>
      </button>`;
    }).join('');
  }

  const colCards = {
    all: { fr: "Tout l'Atlas", en: 'Full Atlas', subFr: 'Toutes les escales', subEn: 'All expeditions' },
    prowess: { fr: 'Grandes Prouesses', en: 'Human Feats', subFr: 'Eau, pierre & gravit\u00e9', subEn: 'Water, stone & gravity' },
    daily: { fr: 'Vie Quotidienne', en: 'Daily Life', subFr: 'Foyers & intimit\u00e9', subEn: 'Hearths & homes' },
    civilizations: { fr: 'Civilisations', en: 'Civilizations', subFr: 'Cit\u00e9s & caravanes', subEn: 'Cities & trade routes' }
  };
  const colBar = document.getElementById('collectionPillsBar');
  if (colBar) {
    colBar.innerHTML = ['all', 'prowess', 'daily', 'civilizations'].map(k => {
      const active = activeTheme === k;
      const c = colCards[k];
      return `<button type="button" onclick="filterByTheme('${k}')" class="text-left p-3 rounded-xs ${active ? 'col-tile-active' : 'col-tile'}">
        <div class="flex items-center justify-between gap-1">
          <span class="font-engraved font-bold text-xs text-[#fbf4e4] leading-tight">${lang === 'fr' ? c.fr : c.en}</span>
          <span class="text-[9px] ${active ? 'text-[#dfc17b]' : 'text-[#dfc17b]/35'}">◆</span>
        </div>
        <p class="font-editorial italic text-xs text-[#cbbca4] mt-0.5 truncate">${lang === 'fr' ? c.subFr : c.subEn}</p>
      </button>`;
    }).join('');
  }

  const stopsStrip = document.getElementById('globeCollectionStops');
  const stopsCount = document.getElementById('globeStopsCount');
  if (stopsStrip) {
    const visible = getFilteredPlaces();
    if (stopsCount) {
      stopsCount.textContent = lang === 'fr' ? `${visible.length} lieu${visible.length > 1 ? 'x' : ''}` : `${visible.length} place${visible.length > 1 ? 's' : ''}`;
    }
    const eraBanner = activeEra !== 'all'
      ? `<div class="flex items-center justify-between px-3 py-1.5 rounded-xs bg-[#8b261d]/25 border border-[#8b261d] text-xs"><span class="font-editorial italic text-[#f5ecdc]">Filtre : ${UI_STRINGS[lang].eras[activeEra]}</span><button type="button" onclick="filterByEra('all')" class="font-engraved text-[10px] text-[#dfc17b] uppercase">Tout voir ×</button></div>`
      : '';
    stopsStrip.innerHTML = eraBanner + visible.map(p => {
      const isSel = p.id === selectedPlaceId;
      const data = p[lang];
      const hasPhoto = (customPlaceImages[p.id]) || (p.shots && p.shots.length > 0);
      const thumbSrc = customPlaceImages[p.id] ? customPlaceImages[p.id] : (hasPhoto ? getDriveThumbUrl(p.shots[0].driveId, 240) : '');
      const visualBox = hasPhoto
        ? `<img src="${thumbSrc}" alt="${data.title}" class="w-12 h-12 rounded-xs object-cover shrink-0 border border-[#dfc17b]/35 bg-[#0c0806]" />`
        : `<div class="w-12 h-12 rounded-xs shrink-0 border border-[#dfc17b]/35 bg-gradient-to-br from-[#261910] to-[#0f0a06] flex items-center justify-center font-engraved font-bold text-xs text-[#dfc17b]">${p.code}</div>`;
      return `<div onclick="focusStopOnGlobe('${p.id}')" class="cursor-pointer p-2.5 rounded-xs flex items-center justify-between gap-3 ${isSel ? 'stop-row-active' : 'stop-row'}">
        <div class="flex items-center gap-3 min-w-0">
          ${visualBox}
          <div class="min-w-0">
            <div class="text-[9.5px] font-engraved uppercase tracking-[0.16em] text-[#dfc17b]">${p.code} · ${data.eraBadge}</div>
            <div class="font-display font-bold text-sm text-[#fbf4e4] truncate"✦ ${data.title}</div>
            <div class="font-editorial italic text-xs text-[#cbbca4] truncate">${data.location}</div>
          </div>
        </div>
        <button type="button" onclick="event.stopPropagation(); selectPlaceAndOpenManuscript('${p.id}')" class="shrink-0 px-2.5 py-1.5 rounded-xs bg-[#261910] hover:bg-[#8b261d] border border-[#dfc17b]/40 text-[10px] font-engraved uppercase tracking-wider text-[#fbf4e4] transition-colors">
          ${lang === 'fr' ? 'Lire \u2193' : 'Read \u2193'}
        </button>
      </div>`;
    }).join('');
  }
}

function filterByEra(eraKey) {
  activeEra = eraKey;
  if (eraKey !== 'all') activeTheme = 'all';
  renderFilterPills();
  renderQuickPlaceCards();
  renderEditorialDirectory();
  renderAtlasMap();
}

function filterByTheme(themeKey) {
  activeTheme = themeKey;
  if (themeKey !== 'all') activeEra = 'all';
  const visible = getFilteredPlaces();
  if (visible.length > 0 && !visible.some(p => p.id === selectedPlaceId)) {
    selectedPlaceId = visible[0].id;
    renderActivePlaceDossier();
  }
  if (visible.length > 0) flyGlobeToPlace(getCurrentPlace(), false);
  renderFilterPills();
  renderQuickPlaceCards();
  renderEditorialDirectory();
  renderAtlasMap();
}

function renderHeroQuickPrompts() {
  const bar = document.getElementById('heroQuickPrompts');
  if (!bar) return;
  const promptIds = ['villa-deste', 'rani-ki-vav', 'skara-brae'];
  const prefix = lang === 'fr' ? 'Pistes :' : 'Try:';
  bar.innerHTML = `<span class="font-engraved text-[10px] uppercase tracking-[0.2em] text-[#dfc17b]/85">${prefix}</span>` +
    promptIds.map(pid => {
      const p = PLACES.find(x => x.id === pid);
      return `<button onclick="triggerSampleQuestion('${p.id}')" class="font-editorial italic text-base sm:text-lg text-[#efe3cc] hover:text-[#dfc17b] underline decoration-[#dfc17b]/40 underline-offset-4 transition-colors">${p[lang].sampleQuestion}</button>`;
    }).join('<span class="text-[#dfc17b]/50">\u00b7</span>');
}

function triggerSampleQuestion(placeId) {
  const place = PLACES.find(p => p.id === placeId);
  if (!place) return;
  const _qsi = document.getElementById('questionSearchInput'); if (_qsi) _qsi.value = place[lang].sampleQuestion;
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
  const _qsi2 = document.getElementById('questionSearchInput'); const val = (_qsi2 ? _qsi2.value : '').trim();
  if (!val) return;
  handleQuestionSearch(val);
  const target = document.getElementById('manuscriptSection');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

function setLanguage(newLang) {
  const _isEnAb = (newLang === 'en');
  const _abHref = _isEnAb ? 'about/?lang=en' : 'about/';
  const _nAb = document.getElementById('uiNavAboutText'), _nAbL = document.getElementById('uiNavAboutLink');
  if (_nAb) _nAb.textContent = _isEnAb ? 'About' : '\u00c0 propos';
  if (_nAbL) _nAbL.setAttribute('href', _abHref);
  const _fAb = document.getElementById('uiFooterAboutText'), _fAbL = document.getElementById('uiFooterAboutLink');
  if (_fAb) _fAb.textContent = _isEnAb ? 'About & Contact' : '\u00c0 propos & Contact';
  if (_fAbL) _fAbL.setAttribute('href', _abHref);
  const _yr=document.getElementById('peFooterYear'); if(_yr)_yr.textContent=String(new Date().getFullYear());
  const _sb=document.getElementById('uiFooterSubBrand'); if(_sb)_sb.textContent=_isEnAb?'Historical Atlas & Documentary Cinematheque':'Atlas Historique & Cin\u00e9math\u00e8que Documentaire';
  const _lg=document.getElementById('uiFooterLegalText'),_lgL=document.getElementById('uiFooterLegalLink');
  if(_lg)_lg.textContent=_isEnAb?'Terms & Privacy':'Conditions & Confidentialit\u00e9'; if(_lgL)_lgL.setAttribute('href',_abHref+'#legal');
  const _ix=document.getElementById('uiFooterIndexTitle'); if(_ix)_ix.textContent=_isEnAb?'Chronological Atlas Directory (145 Stops)':'R\u00e9pertoire Chronologique de l\u2019Atlas (145 Escales)';
  lang = (newLang === 'en') ? 'en' : 'fr';
  try { localStorage.setItem('place_era_lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  const btnFr = document.getElementById('langBtnFr');
  const btnEn = document.getElementById('langBtnEn');
  if (btnFr && btnEn) {
    btnFr.className = lang === 'fr'
      ? 'px-2.5 py-1 rounded-xs font-engraved text-[11px] font-bold bg-[#dfc17b] text-[#140d08] transition-all'
      : 'px-2.5 py-1 rounded-xs font-engraved text-[11px] font-bold text-[#f5ecdc] hover:text-[#dfc17b] transition-all';
    btnEn.className = lang === 'en'
      ? 'px-2.5 py-1 rounded-xs font-engraved text-[11px] font-bold bg-[#dfc17b] text-[#140d08] transition-all'
      : 'px-2.5 py-1 rounded-xs font-engraved text-[11px] font-bold text-[#f5ecdc] hover:text-[#dfc17b] transition-all';
  }
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };
  const t = UI_STRINGS[lang];
  setTxt('uiHeaderSubtitle', t.headerSubtitle);
  setTxt('uiNavGlobeText', 'Globe & Collections');
  setTxt('uiNavErasText', lang === 'fr' ? '\u00c9poques & Collections' : 'Eras & Collections');
  setTxt('uiNavGazetteText', t.navGazetteText);
  setTxt('uiKicker', t.kicker);
  setTxt('uiTagline', t.tagline);
  const searchIn = document.getElementById('questionSearchInput');
  if (searchIn) {
    searchIn.placeholder = lang === 'fr'
      ? 'Chercher un lieu, une civilisation ou une \u00e9nigme\u2026'
      : 'Search a place, civilization, or historical mystery\u2026';
  }
  setTxt('uiSearchBtn', t.searchBtn);
  setTxt('uiErasKicker', lang === 'fr' ? 'Rep\u00e8res Chronologiques \u00b7 Codex de Vie Mat\u00e9rielle' : 'Chronological Landmarks \u00b7 Material Life Codex');
  setTxt('uiErasLabel', lang === 'fr' ? 'Traverser les \u00c9poques' : 'Journey Through the Eras');
  setTxt('uiErasDesc', lang === 'fr'
    ? 'Choisissez une \u00e9poque pour explorer sa vie quotidienne et parcourir ses r\u00e9cits vid\u00e9o.'
    : 'Select a historical era to filter the stops and orient the globe.');
  setTxt('uiCollectionsKicker', lang === 'fr' ? 'Explorer par th\u00e8me :' : 'Explore by theme:');
  setTxt('uiCollectionsLabel', lang === 'fr' ? "Les Collections de l'Atlas" : 'Atlas Collections');
  setTxt('uiCollectionsDesc', lang === 'fr'
    ? 'Trois regards compl\u00e9mentaires sur le g\u00e9nie humain, le quotidien et les cit\u00e9s oubli\u00e9es.'
    : 'Three complementary lenses on human ingenuity, daily life, and forgotten cities.');
  setTxt('uiMapKicker', t.mapKicker);
  setTxt('uiStopsLabel', lang === 'fr' ? 'Escales correspondantes' : 'Matching Expeditions');
  setTxt('uiClickStopHint', t.clickStopHint);
  setTxt('uiInterludeKicker', t.interludeKicker);
  setTxt('uiInterludeBtn', t.interludeBtn);
  setTxt('uiHeartLabel', t.heartLabel);
  setTxt('uiTabStory', t.tabStory);
  setTxt('uiTabGames', t.tabGames);
  setTxt('uiTabQuiz', t.tabQuiz);
  setTxt('uiTabSheet', t.tabSheet);
  setTxt('uiInquiryLabel', t.inquiryLabel);
  setTxt('uiPlayWithPlateBtn', t.playWithPlate);
  setTxt('uiAtmosphereTitle', t.atmosphereTitle);
  setTxt('uiQuoteBadge', t.quoteBadge);
  setTxt('uiSecretTitle', t.secretTitle);
  setTxt('uiGoGamesBtn', t.goGamesBtn);
  setTxt('uiStartQuizBtn', t.startQuizBtn);
  setTxt('uiQuizKicker', t.quizKicker);
  setTxt('uiQuizHeading', t.quizHeading);
  setTxt('uiQuizResetBtn', t.quizReset);
  setTxt('uiShareQuizTitle', t.shareQuizTitle);
  setTxt('uiShareQuizDesc', t.shareQuizDesc);
  setTxt('uiShareQuizBtn', t.shareQuizBtn);
  setTxt('uiGamesKicker', t.gamesKicker);
  setTxt('uiGamesHeading', t.gamesHeading);
  setTxt('uiMode2dLabel', t.mode2dLabel);
  setTxt('uiMode3dLabel', t.mode3dLabel);
  setTxt('uiDifficultyLabel', t.difficultyLabel);
  setTxt('uiHintBtn', t.hintBtn);
  setTxt('uiShuffleBtn', t.shuffleBtn);
  setTxt('uiPuzzleInstructions', t.puzzleInstructions);
  setTxt('uiSharePuzzleBtn', t.sharePuzzleBtn);
  setTxt('uiWorksheetKicker', t.worksheetKicker);
  setTxt('uiWorksheetTitle', t.worksheetTitle);
  setTxt('uiWorksheetDesc', t.worksheetDesc);
  setTxt('uiPrintWorksheetBtn', t.printBtn);
  setTxt('uiBlankLabelsTitle', t.blankLabelsTitle);
  setTxt('uiDiscussionPreviewTitle', t.discussionPreviewTitle);
  setTxt('uiLibraryKicker', t.libraryKicker);
  setTxt('uiLibraryTitle', t.libraryTitle);
  setTxt('uiAffiliateNote', t.affiliateNote);
  setTxt('uiGazetteKicker', t.gazetteKicker);
  setTxt('uiGazetteTitle', t.gazetteTitle);
  setTxt('uiGazetteDesc', t.gazetteDesc);
  const gazIn = document.getElementById('gazetteEmailInput');
  if (gazIn) gazIn.placeholder = t.gazettePlaceholder;
  setTxt('uiGazetteBtn', t.gazetteBtn);
  setTxt('uiDirKicker', t.dirKicker);
  setTxt('uiDirTitle', t.dirTitle);
  setTxt('uiDirDesc', t.dirDesc);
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
  let initL = 'fr';
  try { const qL = new URLSearchParams(location.search).get('lang');
    initL = (qL === 'en' || qL === 'fr') ? qL : (localStorage.getItem('place_era_lang') === 'en' ? 'en' : 'fr'); } catch (e) {}
  setLanguage(initL);
  window.addEventListener('pageshow', () => { try { const sL = localStorage.getItem('place_era_lang');
    if ((sL === 'en' || sL === 'fr') && sL !== lang) setLanguage(sL); } catch (e) {} });
  selectPlace('villa-deste', false);
  loadWorldAtlasData();
});

/* === EPISODE-VIDEO-START === */
const EPISODE_R2_FILMS = {
  'banque-s-98': { fr: 'episodes/igloolik-qarmaq-iglou/film-fr.mp4?v=20261219192142', en: 'episodes/igloolik-qarmaq-iglou/film-fr.mp4?v=20261219192142' },
  'banque-s-97': { fr: 'episodes/sgang-gwaay-grandes/film-fr.mp4?v=20261219192142', en: 'episodes/sgang-gwaay-grandes/film-fr.mp4?v=20261219192142' },
  'banque-s-96': { fr: 'episodes/batoche-charrettes-riviere/film-fr.mp4?v=20261219192142', en: 'episodes/batoche-charrettes-riviere/film-fr.mp4?v=20261219192142' },
  'banque-s-95': { fr: 'episodes/aisinai-pi-falaises/film-fr.mp4?v=20261219192142', en: 'episodes/aisinai-pi-falaises/film-fr.mp4?v=20261219192142' },
  'banque-s-94': { fr: 'episodes/head-smashed-in/film-fr.mp4?v=20261219192142', en: 'episodes/head-smashed-in/film-fr.mp4?v=20261219192142' },
  'banque-s-93': { fr: 'episodes/grand-portage-canots/film-fr.mp4?v=20261219192142', en: 'episodes/grand-portage-canots/film-fr.mp4?v=20261219192142' },
  'banque-s-92': { fr: 'episodes/forges-saint-maurice/film-fr.mp4?v=20261219192142', en: 'episodes/forges-saint-maurice/film-fr.mp4?v=20261219192142' },
  'banque-s-91': { fr: 'episodes/habitation-quebec-face/film-fr.mp4?v=20261219192142', en: 'episodes/habitation-quebec-face/film-fr.mp4?v=20261219192142' },
  'banque-s-90': { fr: 'episodes/maisons-longues-wendat/film-fr.mp4?v=20261219192142', en: 'episodes/maisons-longues-wendat/film-fr.mp4?v=20261219192142' },
  'banque-s-89': { fr: 'episodes/anse-meadows-forge/film-fr.mp4?v=20261219192142', en: 'episodes/anse-meadows-forge/film-fr.mp4?v=20261219192142' },
  'banque-s-88': { fr: 'episodes/portages-ecorce-wolastoq/film-fr.mp4?v=20261219192142', en: 'episodes/portages-ecorce-wolastoq/film-fr.mp4?v=20261219192142' },
  'banque-s-87': { fr: 'episodes/metepenagiag-barrages-saumon/film-fr.mp4?v=20261219192142', en: 'episodes/metepenagiag-barrages-saumon/film-fr.mp4?v=20261219192142' },
  'banque-s-81': { fr: 'episodes/pueblo-bonito/film-fr.mp4?v=20261219192142', en: 'episodes/pueblo-bonito/film-fr.mp4?v=20261219192142' },
  'banque-s-79': { fr: 'episodes/gobekli-tepe/film-fr.mp4?v=20261219192142', en: 'episodes/gobekli-tepe/film-fr.mp4?v=20261219192142' },
  'banque-s-78': { fr: 'episodes/nabateens/film-fr.mp4?v=20261219192142', en: 'episodes/nabateens/film-fr.mp4?v=20261219192142' },
  'banque-s-77': { fr: 'episodes/civilisation-indus/film-fr.mp4?v=20261219192142', en: 'episodes/civilisation-indus/film-fr.mp4?v=20261219192142' },
  'banque-s-76': { fr: 'episodes/vikings-groenland/film-fr.mp4?v=20261219192142', en: 'episodes/vikings-groenland/film-fr.mp4?v=20261219192142' },
  'banque-s-75': { fr: 'episodes/angkor/film-fr.mp4?v=20261219192142', en: 'episodes/angkor/film-fr.mp4?v=20261219192142' },
  'banque-s-74': { fr: 'episodes/mayas/film-fr.mp4?v=20261219192142', en: 'episodes/mayas/film-fr.mp4?v=20261219192142' },
  'banque-s-73': { fr: 'episodes/effondrement-age-bronze/film-fr.mp4?v=20261219192142', en: 'episodes/effondrement-age-bronze/film-fr.mp4?v=20261219192142' },
  'banque-s-72': { fr: 'episodes/conservation-aliments/film-fr.mp4?v=20261219192142', en: 'episodes/conservation-aliments/film-fr.mp4?v=20261219192142' },
  'banque-s-71': { fr: 'episodes/mesure-temps/film-fr.mp4?v=20261219192142', en: 'episodes/mesure-temps/film-fr.mp4?v=20261219192142' },
  'banque-s-70': { fr: 'episodes/voyages-deplacements/film-fr.mp4?v=20261219192142', en: 'episodes/voyages-deplacements/film-fr.mp4?v=20261219192142' },
  'banque-s-69': { fr: 'episodes/enfance-education/film-fr.mp4?v=20261219192142', en: 'episodes/enfance-education/film-fr.mp4?v=20261219192142' },
  'banque-s-68': { fr: 'episodes/agriculture/film-fr.mp4?v=20261219192142', en: 'episodes/agriculture/film-fr.mp4?v=20261219192142' },
  'banque-s-67': { fr: 'episodes/hygiene/film-fr.mp4?v=20261219192142', en: 'episodes/hygiene/film-fr.mp4?v=20261219192142' },
  'banque-s-66': { fr: 'episodes/eclairage/film-fr.mp4?v=20261219192142', en: 'episodes/eclairage/film-fr.mp4?v=20261219192142' },
  'banque-s-65': { fr: 'episodes/chauffage/film-fr.mp4?v=20261219192142', en: 'episodes/chauffage/film-fr.mp4?v=20261219192142' },
  'banque-s-64': { fr: 'episodes/alimentation/film-fr.mp4?v=20261219192142', en: 'episodes/alimentation/film-fr.mp4?v=20261219192142' },
  'banque-s-63': { fr: 'episodes/qanats-persans/film-fr.mp4?v=20261219192142', en: 'episodes/qanats-persans/film-fr.mp4?v=20261219192142' },
  'banque-s-62': { fr: 'episodes/polders-neerlandais/film-fr.mp4?v=20261219192142', en: 'episodes/polders-neerlandais/film-fr.mp4?v=20261219192142' },
  'banque-s-61': { fr: 'episodes/routes-romaines/film-fr.mp4?v=20261219192142', en: 'episodes/routes-romaines/film-fr.mp4?v=20261219192142' },
  'banque-s-60': { fr: 'episodes/statues-rapa-nui/film-fr.mp4?v=20261219192142', en: 'episodes/statues-rapa-nui/film-fr.mp4?v=20261219192142' },
  'banque-s-59': { fr: 'episodes/cathedrales-medievales/film-fr.mp4?v=20261219192142', en: 'episodes/cathedrales-medievales/film-fr.mp4?v=20261219192142' },
  'banque-s-58': { fr: 'episodes/terrasses-agricoles-incas/film-fr.mp4?v=20261219192142', en: 'episodes/terrasses-agricoles-incas/film-fr.mp4?v=20261219192142' },
  'banque-s-57': { fr: 'episodes/aqueducs-romains/film-fr.mp4?v=20261219192142', en: 'episodes/aqueducs-romains/film-fr.mp4?v=20261219192142' },
  'banque-s-55': { fr: 'episodes/jason-toison-or/film-fr.mp4?v=20261219192142', en: 'episodes/jason-toison-or/film-fr.mp4?v=20261219192142' },
  'banque-s-54': { fr: 'episodes/persephone-saisons/film-fr.mp4?v=20261219192142', en: 'episodes/persephone-saisons/film-fr.mp4?v=20261219192142' },
  'banque-s-53': { fr: 'episodes/dedale-icare/film-fr.mp4?v=20261219192142', en: 'episodes/dedale-icare/film-fr.mp4?v=20261219192142' },
  'banque-s-52': { fr: 'episodes/promethee-feu/film-fr.mp4?v=20261219192142', en: 'episodes/promethee-feu/film-fr.mp4?v=20261219192142' },
  'banque-s-50': { fr: 'episodes/hades-monde-souterrain/film-fr.mp4?v=20261219192142', en: 'episodes/hades-monde-souterrain/film-fr.mp4?v=20261219192142' },
  'banque-s-49': { fr: 'episodes/mont-olympe-dieux/film-fr.mp4?v=20261219192142', en: 'episodes/mont-olympe-dieux/film-fr.mp4?v=20261219192142' },
  'banque-s-48': { fr: 'episodes/douze-travaux-heracles/film-fr.mp4?v=20261219192142', en: 'episodes/douze-travaux-heracles/film-fr.mp4?v=20261219192142' },
  'banque-s-47': { fr: 'episodes/atlantide/film-fr.mp4?v=20261219192142', en: 'episodes/atlantide/film-fr.mp4?v=20261219192142' },
  'banque-s-46': { fr: 'episodes/minotaure-palais-cnossos/film-fr.mp4?v=20261219192142', en: 'episodes/minotaure-palais-cnossos/film-fr.mp4?v=20261219192142' },
  'banque-s-45': { fr: 'episodes/guerre-troie/film-fr.mp4?v=20261219192142', en: 'episodes/guerre-troie/film-fr.mp4?v=20261219192142' },
  'banque-s-44': { fr: 'episodes/odyssee-voyage-ulysse/film-fr.mp4?v=20261219192142', en: 'episodes/odyssee-voyage-ulysse/film-fr.mp4?v=20261219192142' },
  'banque-s-43': { fr: 'episodes/ressources-sur-rapa/film-fr.mp4?v=20261219192142', en: 'episodes/ressources-sur-rapa/film-fr.mp4?v=20261219192142' },
  'banque-s-42': { fr: 'episodes/irrigation-mesopotamie/film-fr.mp4?v=20261219192142', en: 'episodes/irrigation-mesopotamie/film-fr.mp4?v=20261219192142' },
  'banque-s-41': { fr: 'episodes/glace-naturelle/film-fr.mp4?v=20261219192142', en: 'episodes/glace-naturelle/film-fr.mp4?v=20261219192142' },
  'banque-s-40': { fr: 'episodes/commerce-epices/film-fr.mp4?v=20261219192142', en: 'episodes/commerce-epices/film-fr.mp4?v=20261219192142' },
  'banque-s-39': { fr: 'episodes/guano-perou/film-fr.mp4?v=20261219192142', en: 'episodes/guano-perou/film-fr.mp4?v=20261219192142' },
  'banque-s-38': { fr: 'episodes/petrole-monde-moderne/film-fr.mp4?v=20261219192142', en: 'episodes/petrole-monde-moderne/film-fr.mp4?v=20261219192142' },
  'banque-s-37': { fr: 'episodes/charbon-industrialisation/film-fr.mp4?v=20261219192142', en: 'episodes/charbon-industrialisation/film-fr.mp4?v=20261219192142' },
  'banque-s-36': { fr: 'episodes/fer-societes/film-fr.mp4?v=20261219192142', en: 'episodes/fer-societes/film-fr.mp4?v=20261219192142' },
  'banque-s-35': { fr: 'episodes/cuivre-etain-age/film-fr.mp4?v=20261219192142', en: 'episodes/cuivre-etain-age/film-fr.mp4?v=20261219192142' },
  'banque-s-34': { fr: 'episodes/bois-grandes-flottes/film-fr.mp4?v=20261219192142', en: 'episodes/bois-grandes-flottes/film-fr.mp4?v=20261219192142' },
  'banque-s-33': { fr: 'episodes/sel-comme-ressource/film-fr.mp4?v=20261219192142', en: 'episodes/sel-comme-ressource/film-fr.mp4?v=20261219192142' },
  'banque-s-32': { fr: 'episodes/mines-argent-potosi/film-fr.mp4?v=20261219192142', en: 'episodes/mines-argent-potosi/film-fr.mp4?v=20261219192142' },
  'banque-s-31': { fr: 'episodes/mines-or-las/film-fr.mp4?v=20261219192142', en: 'episodes/mines-or-las/film-fr.mp4?v=20261219192142' },
  'banque-s-29': { fr: 'episodes/revolution-haitienne/film-fr.mp4?v=20261219192142', en: 'episodes/revolution-haitienne/film-fr.mp4?v=20261219192142' },
  'banque-s-28': { fr: 'episodes/restauration-meiji/film-fr.mp4?v=20261219192142', en: 'episodes/restauration-meiji/film-fr.mp4?v=20261219192142' },
  'banque-s-27': { fr: 'episodes/revolution-industrielle/film-fr.mp4?v=20261219192142', en: 'episodes/revolution-industrielle/film-fr.mp4?v=20261219192142' },
  'banque-s-26': { fr: 'episodes/revolution-francaise/film-fr.mp4?v=20261219192142', en: 'episodes/revolution-francaise/film-fr.mp4?v=20261219192142' },
  'banque-s-25': { fr: 'episodes/revolution-culturelle-chinoise/film-fr.mp4?v=20261219192142', en: 'episodes/revolution-culturelle-chinoise/film-fr.mp4?v=20261219192142' },
  'banque-s-24': { fr: 'episodes/grand-bond-avant/film-fr.mp4?v=20261219192142', en: 'episodes/grand-bond-avant/film-fr.mp4?v=20261219192142' },
  'banque-s-23': { fr: 'episodes/mao-petit-livre/film-fr.mp4?v=20261219192142', en: 'episodes/mao-petit-livre/film-fr.mp4?v=20261219192142' },
  'banque-s-22': { fr: 'episodes/eglises-sous-regime/film-fr.mp4?v=20261219192142', en: 'episodes/eglises-sous-regime/film-fr.mp4?v=20261219192142' },
  'banque-s-21': { fr: 'episodes/revolution-bolchevique/film-fr.mp4?v=20261219192142', en: 'episodes/revolution-bolchevique/film-fr.mp4?v=20261219192142' },
  'banque-s-20': { fr: 'episodes/village-tyneham/film-fr.mp4?v=20261219192142', en: 'episodes/village-tyneham/film-fr.mp4?v=20261219192142' },
  'banque-s-19': { fr: 'episodes/bagan/film-fr.mp4?v=20261219192142', en: 'episodes/bagan/film-fr.mp4?v=20261219192142' },
  'banque-s-18': { fr: 'episodes/mecanisme-anticythere/film-fr.mp4?v=20261219192142', en: 'episodes/mecanisme-anticythere/film-fr.mp4?v=20261219192142' },
  'banque-s-17': { fr: 'episodes/bibliotheque-ashurbanipal/film-fr.mp4?v=20261219192142', en: 'episodes/bibliotheque-ashurbanipal/film-fr.mp4?v=20261219192142' },
  'banque-s-16': { fr: 'episodes/naufrage-endurance/film-fr.mp4?v=20261219192142', en: 'episodes/naufrage-endurance/film-fr.mp4?v=20261219192142' },
  'banque-s-15': { fr: 'episodes/pripyat/film-fr.mp4?v=20261219192142', en: 'episodes/pripyat/film-fr.mp4?v=20261219192142' },
  'banque-s-13': { fr: 'episodes/derinkuyu/film-fr.mp4?v=20261219192142', en: 'episodes/derinkuyu/film-fr.mp4?v=20261219192142' },
  'banque-s-12': { fr: 'episodes/lignes-nazca/film-fr.mp4?v=20261219192142', en: 'episodes/lignes-nazca/film-fr.mp4?v=20261219192142' },
  'banque-s-11': { fr: 'episodes/pompei/film-fr.mp4?v=20261219192142', en: 'episodes/pompei/film-fr.mp4?v=20261219192142' },
  'banque-s-10': { fr: 'episodes/kolmanskop/film-fr.mp4?v=20261219192142', en: 'episodes/kolmanskop/film-fr.mp4?v=20261219192142' },
  'banque-s-09': { fr: 'episodes/humberstone/film-fr.mp4?v=20261219192142', en: 'episodes/humberstone/film-fr.mp4?v=20261219192142' },
  'banque-s-08': { fr: 'episodes/oradour-sur-glane/film-fr.mp4?v=20261219192142', en: 'episodes/oradour-sur-glane/film-fr.mp4?v=20261219192142' },
  'banque-s-07': { fr: 'episodes/centralia/film-fr.mp4?v=20261219192142', en: 'episodes/centralia/film-fr.mp4?v=20261219192142' },
  'banque-s-02': { fr: 'episodes/hashima/film-fr.mp4?v=20261219192142', en: 'episodes/hashima/film-fr.mp4?v=20261219192142' },
  'banque-s-01': { fr: 'episodes/craco/film-fr.mp4?v=20261219192142', en: 'episodes/craco/film-fr.mp4?v=20261219192142' },
  'banque-s-56': { fr: 'episodes/pyramides-egypte/film-fr.mp4?v=20261219192142', en: 'episodes/pyramides-egypte/film-fr.mp4?v=20261219192142' },
  'banque-s-113': { fr: 'episodes/londres-1858-grande/film-fr.mp4?v=20261219192142', en: 'episodes/londres-1858-grande/film-fr.mp4?v=20261219192142' },
  'banque-s-112': { fr: 'episodes/tenochtitlan-jardins-flottants/film-fr.mp4?v=20261219192142', en: 'episodes/tenochtitlan-jardins-flottants/film-fr.mp4?v=20261219192142' },
  'banque-s-104': { fr: 'episodes/pont-inca-corde/film-fr.mp4?v=20261219192142', en: 'episodes/pont-inca-corde/film-fr.mp4?v=20261219192142' },
  'banque-s-103': { fr: 'episodes/tombouctou-bibliotheques-sankore/film-fr.mp4?v=20261219192142', en: 'episodes/tombouctou-bibliotheques-sankore/film-fr.mp4?v=20261219192142' },
  'banque-s-102': { fr: 'episodes/atelier-gutenberg-mayence/film-fr.mp4?v=20261219192142', en: 'episodes/atelier-gutenberg-mayence/film-fr.mp4?v=20261219192142' },
  'banque-s-109': { fr: 'episodes/grosse-ile-quai/film-fr.mp4?v=20261219192142', en: 'episodes/grosse-ile-quai/film-fr.mp4?v=20261219192142' },
  'banque-s-108': { fr: 'episodes/ponts-chevalets-geants/film-fr.mp4?v=20261219192142', en: 'episodes/ponts-chevalets-geants/film-fr.mp4?v=20261219192142' },
  'banque-s-107': { fr: 'episodes/buxton-terminus-nord/film-fr.mp4?v=20261219192142', en: 'episodes/buxton-terminus-nord/film-fr.mp4?v=20261219192142' },
  'banque-s-106': { fr: 'episodes/ecluses-taillees-main/film-fr.mp4?v=20261219192142', en: 'episodes/ecluses-taillees-main/film-fr.mp4?v=20261219192142' },
  'banque-s-101': { fr: 'episodes/grande-paix-montreal/film-fr.mp4?v=20261219192142', en: 'episodes/grande-paix-montreal/film-fr.mp4?v=20261219192142' },
  'banque-s-100': { fr: 'episodes/isthme-chignectou-fort/film-fr.mp4?v=20261219192142', en: 'episodes/isthme-chignectou-fort/film-fr.mp4?v=20261219192142' },
  'banque-s-111': { fr: 'episodes/athenes-kleroterion-machine/film-fr.mp4?v=20261219192142', en: 'episodes/athenes-kleroterion-machine/film-fr.mp4?v=20261219192142' },
  'banque-s-110': { fr: 'episodes/ur-babylone-calame/film-fr.mp4?v=20261219192142', en: 'episodes/ur-babylone-calame/film-fr.mp4?v=20261219192142' },
  'banque-s-99': { fr: 'episodes/ile-sainte-croix/film-fr.mp4?v=20261219192142', en: 'episodes/ile-sainte-croix/film-fr.mp4?v=20261219192142' },
  'banque-s-105': { fr: 'episodes/grands-chantiers-navals/film-fr.mp4?v=20261219192142', en: 'episodes/grands-chantiers-navals/film-fr.mp4?v=20261219192142' },
  'villa-deste': { fr: 'episodes/villa-deste/film-fr.mp4?v=20261219192142', en: 'episodes/villa-deste/film-fr.mp4?v=20261219192142' },
  'grand-pre': { fr: 'episodes/grand-pre/film-fr.mp4?v=20261219192142', en: 'episodes/grand-pre/film-fr.mp4?v=20261219192142' },
  'rani-ki-vav': { fr: 'episodes/rani-ki-vav/film-fr.mp4?v=20261219192142', en: 'episodes/rani-ki-vav/film-en.mp4?v=20261219192142' },
  'red-bay': { fr: 'episodes/red-bay/film-fr.mp4?v=20261219192142', en: 'episodes/red-bay/film-fr.mp4?v=20261219192142' },
  'louisbourg': { fr: 'episodes/louisbourg/film-fr.mp4?v=20261219192142', en: 'episodes/louisbourg/film-fr.mp4?v=20261219192142' },
  'ani': { fr: 'episodes/ani/film-fr.mp4?v=20261219192142', en: 'episodes/ani/film-fr.mp4?v=20261219192142' },
  'cahokia': { fr: 'episodes/cahokia/film-fr.mp4?v=20261219192142', en: 'episodes/cahokia/film-fr.mp4?v=20261219192142' },
  'nan-madol': { fr: 'episodes/nan-madol/film-fr.mp4?v=20261219192142', en: 'episodes/nan-madol/film-fr.mp4?v=20261219192142' },
  'skara-brae': { fr: 'episodes/skara-brae/film-fr.mp4?v=20261219192142', en: 'episodes/skara-brae/film-fr.mp4?v=20261219192142' },
  'shibam': { fr: 'episodes/shibam/film-fr.mp4?v=20261219192142', en: 'episodes/shibam/film-fr.mp4?v=20261219192142' },
  'grand-zimbabwe': { fr: 'episodes/grand-zimbabwe/film-fr.mp4?v=20261219192142', en: 'episodes/grand-zimbabwe/film-fr.mp4?v=20261219192142' },
  'zigong': { fr: 'episodes/zigong/film-fr.mp4?v=20261219192142', en: 'episodes/zigong/film-fr.mp4?v=20261219192142' },
  'al-jazari': { fr: 'episodes/al-jazari/film-fr.mp4?v=20261219192142', en: 'episodes/al-jazari/film-fr.mp4?v=20261219192142' },
  'phare-tevennec': { fr: 'episodes/phare-tevennec/film-fr.mp4?v=20261219192142', en: 'episodes/phare-tevennec/film-fr.mp4?v=20261219192142' },
  'oracle-delphes': { fr: 'episodes/oracle-delphes/film-fr.mp4?v=20261219192142', en: 'episodes/oracle-delphes/film-fr.mp4?v=20261219192142' },
  'constantinople-1453': { fr: 'episodes/constantinople-1453/film-fr.mp4?v=20261219192142', en: 'episodes/constantinople-1453/film-fr.mp4?v=20261219192142' }
};
let isEpisodeVideoPlaying = false;

function getEpisodeFilmUrl(placeId) {
  const base = 'https://pub-42029c87415541e0b48a89ccfd2fa475.r2.dev';
  const entry = EPISODE_R2_FILMS[placeId];
  if (!entry) return null;
  const rel = (lang === 'en' && entry.en) ? entry.en : entry.fr;
  return rel ? (base + '/' + rel) : null;
}

function syncEpisodeWatchButton() {
  const btn = document.getElementById('watchEpisodeBtn');
  if (!btn) return;
  const url = getEpisodeFilmUrl(selectedPlaceId);
  btn.classList.toggle('hidden', !url);
  if (!isEpisodeVideoPlaying) {
    btn.innerHTML = lang === 'fr' ? '▶ Voir le Film' : '▶ Watch Film';
  }
}

function closeEpisodeVideoPlayer() {
  isEpisodeVideoPlaying = false;
  const wrap = document.getElementById('storyVideoWrap');
  const vid = document.getElementById('storyEpisodeVideo');
  if (vid && typeof vid.pause === 'function') { if (typeof vid.pause === 'function') vid.pause(); vid.removeAttribute('src'); vid.load(); }
  if (wrap) wrap.classList.add('hidden');
  syncEpisodeWatchButton();
}

function toggleStoryEpisodeVideo(ev) {
  if (ev) ev.stopPropagation();
  if (isEpisodeVideoPlaying) {
    closeEpisodeVideoPlayer();
    return;
  }
  const url = getEpisodeFilmUrl(selectedPlaceId);
  const wrap = document.getElementById('storyVideoWrap');
  const vid = document.getElementById('storyEpisodeVideo');
  const btn = document.getElementById('watchEpisodeBtn');
  if (!url || !wrap || !vid) return;

  if (typeof slideshowTimer !== 'undefined' && slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
  isEpisodeVideoPlaying = true;
  wrap.classList.remove('hidden');
  if (btn) btn.innerHTML = lang === 'fr' ? '✕ Planches' : '✕ Plates';
  vid.src = url;
  vid.play().catch(() => {});
}
/* === EPISODE-VIDEO-END === */
