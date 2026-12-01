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
  }
  selectedPlaceId = placeId;
  activeShotIndex = 0;
  customPuzzlePhotoUrl = null;
  const place = getCurrentPlace();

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

let puzzlePitch = 46;
let puzzleSpin = -24;
let draggedPuzzleIdx = null;
let orbitDragActive = false;
let orbitLastX = 0;
let orbitLastY = 0;

function ensure3DOrbitControls() {
  const board = document.getElementById('puzzleBoard');
  if (!board || document.getElementById('puzzle3dOrbitBar')) return;
  const stage = board.parentElement;
  stage.addEventListener('contextmenu', (e) => { if (puzzleIs3D) e.preventDefault(); });
  stage.addEventListener('pointerdown', (e) => {
    if (!puzzleIs3D) return;
    if (e.button === 2 || e.target === stage || e.target === board) {
      orbitDragActive = true;
      orbitLastX = e.clientX;
      orbitLastY = e.clientY;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (!orbitDragActive || !puzzleIs3D) return;
    const dx = e.clientX - orbitLastX;
    const dy = e.clientY - orbitLastY;
    orbitLastX = e.clientX;
    orbitLastY = e.clientY;
    puzzleSpin += dx * 0.65;
    puzzlePitch = Math.max(18, Math.min(64, puzzlePitch - dy * 0.35));
    sync3DSlidersAndApply();
  });
  window.addEventListener('pointerup', () => { orbitDragActive = false; });

  const bar = document.createElement('div');
  bar.id = 'puzzle3dOrbitBar';
  bar.className = 'hidden mt-3 px-3 py-2 rounded bg-[#23170e] text-[#f7efe0] border border-[#c79a46]/60 flex flex-wrap items-center justify-between gap-2 text-xs';
  bar.innerHTML = `
    <div class="flex items-center gap-1.5">
      <button type="button" onclick="rotate3DPuzzle360(-45)" class="px-2.5 py-1 rounded-xs bg-[#38281c] border border-[#c79a46]/50 hover:border-[#dfc17b] font-bold">\u21ba -45\u00b0</button>
      <button type="button" onclick="reset3DPuzzleView()" class="px-2.5 py-1 rounded-xs bg-[#38281c] border border-[#c79a46]/50 hover:border-[#dfc17b] font-bold">Face 0\u00b0</button>
      <button type="button" onclick="rotate3DPuzzle360(45)" class="px-2.5 py-1 rounded-xs bg-[#38281c] border border-[#c79a46]/50 hover:border-[#dfc17b] font-bold">\u21bb +45\u00b0</button>
    </div>
    <div class="flex items-center gap-2">
      <span class="text-[#dfc17b] font-bold">Orbite 360\u00b0 :</span>
      <input id="orbitSpin360" type="range" min="-180" max="180" value="-24" oninput="puzzleSpin=Number(this.value); sync3DSlidersAndApply();" class="w-28 accent-[#dfc17b]" />
      <span id="orbitAngleBadge" class="font-mono text-[11px] text-[#dfc17b] w-10 text-right">336\u00b0</span>
    </div>
  `;
  stage.insertAdjacentElement('afterend', bar);
}

function sync3DSlidersAndApply() {
  const rxEl = document.getElementById('tiltSliderX');
  const rzEl = document.getElementById('tiltSliderZ');
  const orbEl = document.getElementById('orbitSpin360');
  const badge = document.getElementById('orbitAngleBadge');
  const norm = ((Math.round(puzzleSpin) % 360) + 360) % 360;
  const wrapped = norm > 180 ? norm - 360 : norm;
  if (rxEl) { rxEl.min = '18'; rxEl.max = '64'; rxEl.value = String(Math.round(puzzlePitch)); }
  if (rzEl) { rzEl.min = '-180'; rzEl.max = '180'; rzEl.value = String(wrapped); }
  if (orbEl) orbEl.value = String(wrapped);
  if (badge) badge.textContent = norm + '\u00b0';
  const board = document.getElementById('puzzleBoard');
  if (board && puzzleIs3D) {
    board.parentElement.classList.add('puzzle-3d-shell');
    board.classList.add('puzzle-3d-cube-stage');
    board.style.transform = `rotateX(${puzzlePitch}deg) rotateZ(${puzzleSpin}deg) scale(0.84)`;
  }
}

function setPuzzleDifficulty(n) {
  puzzleGridSize = n;
  [3, 4, 5].forEach(sz => {
    const btn = document.getElementById('diffBtn' + sz);
    if (!btn) return;
    btn.className = sz === n
      ? 'px-2.5 py-1 rounded-xs font-bold bg-[#231912] text-[#f7efe0] transition-all'
      : 'px-2.5 py-1 rounded-xs font-bold bg-[#f7efe0] text-[#231912] border border-[#6e4e22]/35 transition-all';
  });
  shuffleAndStartPuzzle();
}

function setPuzzle3DMode(enable3D) {
  puzzleIs3D = enable3D;
  ensure3DOrbitControls();
  const board = document.getElementById('puzzleBoard');
  const tiltBox = document.getElementById('puzzle3dTiltControls');
  const orbitBar = document.getElementById('puzzle3dOrbitBar');
  const b2 = document.getElementById('mode2dBtn');
  const b3 = document.getElementById('mode3dBtn');

  if (board) {
    board.classList.toggle('puzzle-surface-3d', puzzleIs3D);
    board.classList.toggle('puzzle-3d-cube-stage', puzzleIs3D);
    board.classList.toggle('puzzle-surface-2d', !puzzleIs3D);
    board.classList.toggle('torn-parchment-edge', !puzzleIs3D);
    board.parentElement.classList.toggle('puzzle-3d-shell', puzzleIs3D);
    if (!puzzleIs3D) board.style.transform = '';
  }
  if (tiltBox) tiltBox.classList.toggle('hidden', !puzzleIs3D);
  if (orbitBar) orbitBar.classList.toggle('hidden', !puzzleIs3D);

  if (b2 && b3) {
    b2.className = !puzzleIs3D
      ? 'px-3.5 py-1.5 rounded text-xs font-bold bg-[#231912] text-[#f7efe0] transition-all'
      : 'px-3.5 py-1.5 rounded text-xs font-bold text-[#574739] border border-[#6e4e22]/40 transition-all';
    b3.className = puzzleIs3D
      ? 'px-3.5 py-1.5 rounded text-xs font-bold bg-[#231912] text-[#f7efe0] transition-all'
      : 'px-3.5 py-1.5 rounded text-xs font-bold text-[#574739] border border-[#6e4e22]/40 transition-all';
  }
  preparePuzzleImageAndStart();
}

function update3DTiltAngle() {
  if (!puzzleIs3D) return;
  const rxEl = document.getElementById('tiltSliderX');
  const rzEl = document.getElementById('tiltSliderZ');
  if (rxEl) puzzlePitch = Number(rxEl.value);
  if (rzEl) puzzleSpin = Number(rzEl.value);
  sync3DSlidersAndApply();
}

function rotate3DPuzzle360(delta) {
  puzzleSpin += delta;
  sync3DSlidersAndApply();
}

function reset3DPuzzleView() {
  puzzlePitch = 46;
  puzzleSpin = 0;
  sync3DSlidersAndApply();
}

function togglePuzzleHint() {
  const box = document.getElementById('puzzleHintBox');
  if (box) box.classList.toggle('hidden');
}

function shuffleAndStartPuzzle() {
  ensure3DOrbitControls();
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
  draggedPuzzleIdx = null;
  puzzleMoves = 0;
  puzzleSeconds = 0;
  const winB = document.getElementById('puzzleWinBanner');
  if (winB) winB.classList.add('hidden');

  clearInterval(puzzleTimerInterval);
  puzzleTimerInterval = setInterval(() => {
    puzzleSeconds++;
    const mins = String(Math.floor(puzzleSeconds / 60)).padStart(2, '0');
    const secs = String(puzzleSeconds % 60).padStart(2, '0');
    const badge = document.getElementById('puzzleTimerBadge');
    if (badge) badge.textContent = mins + ':' + secs;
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

  if (puzzleOrder.every((val, idx) => val === idx)) {
    clearInterval(puzzleTimerInterval);
    const place = getCurrentPlace();
    const total = puzzleGridSize * puzzleGridSize;
    const winBanner = document.getElementById('puzzleWinBanner');
    const winText = document.getElementById('puzzleWinText');
    if (winText && winBanner) {
      winText.textContent = lang === 'fr'
        ? `Magnifique ! ${place.fr.title} (${total} fragments \u00b7 ${puzzleIs3D ? 'Maquette 3D' : 'Carte 2D'}) reconstitu\u00e9 en ${puzzleMoves} coups !`
        : `Splendid! ${place.en.title} (${total} fragments \u00b7 ${puzzleIs3D ? '3D Model' : '2D Map'}) restored in ${puzzleMoves} moves!`;
      winBanner.classList.remove('hidden');
    }
  }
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
  board.style.gap = puzzleIs3D ? '7px' : '2px';
  board.style.padding = puzzleIs3D ? '12px' : '4px';

  board.innerHTML = puzzleOrder.map((pieceId, slotIdx) => {
    const origRow = Math.floor(pieceId / n);
    const origCol = pieceId % n;
    const posX = n > 1 ? (origCol / (n - 1)) * 100 : 0;
    const posY = n > 1 ? (origRow / (n - 1)) * 100 : 0;
    const isSel = selectedTileIdx === slotIdx;
    const isRightSpot = pieceId === slotIdx;
    const bh = isRightSpot ? 9 : 22;
    const walls = puzzleIs3D
      ? '<span class="p3d-wall p3d-n"></span><span class="p3d-wall p3d-s"></span><span class="p3d-wall p3d-w"></span><span class="p3d-wall p3d-e"></span>'
      : '';

    return `
      <div draggable="true"
        ondragstart="draggedPuzzleIdx = ${slotIdx};"
        ondragover="event.preventDefault(); this.classList.add('puzzle-piece-drag-over');"
        ondragleave="this.classList.remove('puzzle-piece-drag-over');"
        ondrop="event.preventDefault(); this.classList.remove('puzzle-piece-drag-over'); swapPuzzleSlots(draggedPuzzleIdx, ${slotIdx});"
        onclick="handlePuzzleTileTap(${slotIdx})"
        class="puzzle-tile ${puzzleIs3D ? 'rounded-xs puzzle-piece-3d' : 'rounded-xs'} ${isSel ? 'puzzle-tile-active' : ''} ${isRightSpot ? 'puzzle-piece-locked' : ''}"
        style="
          background-image: url('${activePuzzleImageSrc}');
          background-size: ${n * 100}% ${n * 100}%;
          background-position: ${posX}% ${posY}%;
          ${puzzleIs3D ? `--bh:${bh}px; transform: translateZ(${bh}px);` : ''}
        ">
        ${walls}
        <span class="absolute bottom-1 right-1 text-[10px] font-bold ${isRightSpot ? 'bg-[#8b261d] text-[#dfc17b]' : 'bg-[#241b15]/80 text-[#fbf7ef]'} px-1.5 py-0.5 rounded-full pointer-events-none">
          ${pieceId + 1}
        </span>
      </div>
    `;
  }).join('');

  if (puzzleIs3D) sync3DSlidersAndApply();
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
  swapPuzzleSlots(selectedTileIdx, slotIdx);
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
   9. QUIZ, FICHE IMPRIMABLE, FILTRES ÉPOQUES & RÉPERTOIRE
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
      <div class="bg-[#eadec8]/70 border border-[#9e7330]/25 p-5 rounded-2xl space-y-3">
        <p class="font-display font-bold text-base sm:text-lg text-[#241b15]">
          ${qIdx + 1}. ${item.q}
        </p>
        <div class="space-y-2">
          ${item.options.map((opt, optIdx) => {
            let cls = 'bg-[#fbf7ef] border-[#241b15]/15 text-[#241b15] hover:border-[#8b2e24]';
            if (answered) {
              if (optIdx === item.answer) {
                cls = 'bg-[#241b15] text-[#fbf7ef] border-[#241b15] font-semibold';
              } else if (optIdx === chosen) {
                cls = 'bg-[#8b2e24] text-[#fbf7ef] border-[#8b2e24]';
              } else {
                cls = 'bg-[#fbf7ef]/60 text-[#786858] border-[#241b15]/10';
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
          <div class="pt-2.5 border-t border-[#241b15]/12 text-xs text-[#3d3229]">
            <strong class="${chosen === item.answer ? 'text-[#241b15]' : 'text-[#8b2e24]'}">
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
      <div class="bg-[#eadec8]/70 border border-[#9e7330]/25 p-4 rounded-2xl flex flex-col justify-between gap-2">
        <div>
          <span class="text-[10px] uppercase tracking-wider font-bold text-[#9e7330]">${res.type}</span>
          <h4 class="font-display font-bold text-base text-[#241b15] mt-0.5">${res.title}</h4>
          <p class="text-xs text-[#5c4e41] mt-1 leading-relaxed">${res.note}</p>
        </div>
        <div class="pt-2 border-t border-[#241b15]/10 flex items-center justify-between text-[11px] text-[#786858]">
          <span>PLACE & ERA · ${place.code}</span>
          <span class="font-bold text-[#8b2e24]">${lang === 'fr' ? 'Suggestion' : 'Curated'}</span>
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
          <div class="font-engraved font-bold text-base text-[#fbf4e4] truncate">${data.title}</div>
          <div class="font-editorial italic text-sm text-[#cbbca4] truncate">${data.location}</div>
        </div>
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
              <h3 class="font-engraved font-bold text-lg sm:text-xl leading-tight">${data.title}</h3>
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

function renderFilterPills() {
  const eraMeta = {
    all: {
      roman: 'I \u2013 III',
      spanFr: '3180 av. J.-C. \u2013 XVIe s.',
      spanEn: '3180 BCE \u2013 16th C.',
      descFr: "Parcourir l'ensemble des manuscrits et rep\u00e8res g\u00e9ographiques de l'atlas.",
      descEn: 'Browse all manuscripts and geographic landmarks across the atlas.'
    },
    neolithic: {
      roman: lang === 'fr' ? '\u00c8RE I' : 'ERA I',
      spanFr: 'v. 3200 \u2013 2500 av. J.-C.',
      spanEn: 'c. 3200 \u2013 2500 BCE',
      descFr: 'Premiers foyers de pierre, \u00eeles battues par les vents et m\u00e9moire sous les dunes.',
      descEn: 'Early stone hearths, windswept islands, and memory sealed beneath the dunes.'
    },
    medieval: {
      roman: lang === 'fr' ? '\u00c8RE II' : 'ERA II',
      spanFr: 'Xe \u2013 XVe si\u00e8cle',
      spanEn: '10th \u2013 15th Century',
      descFr: 'Cit\u00e9s caravani\u00e8res, sanctuaires souterrains, lagons de basalte et tertres sacr\u00e9s.',
      descEn: 'Caravan capitals, subterranean sanctuaries, basalt lagoons, and sacred mounds.'
    },
    renaissance: {
      roman: lang === 'fr' ? '\u00c8RE III' : 'ERA III',
      spanFr: 'XVIe si\u00e8cle',
      spanEn: '16th Century',
      descFr: 'G\u00e9nie hydraulique, jardins suspendus et renaissance des savoirs antiques.',
      descEn: 'Hydraulic engineering, hanging gardens, and classical rebirth.'
    }
  };
  const eraBar = document.getElementById('eraPillsBar');
  if (eraBar) {
    const eras = UI_STRINGS[lang].eras;
    eraBar.innerHTML = ['all', 'neolithic', 'medieval', 'renaissance'].map(k => {
      const active = activeEra === k;
      const m = eraMeta[k];
      const count = k === 'all' ? PLACES.length : PLACES.filter(p => p.eraKey === k).length;
      const countLabel = lang === 'fr' ? `${count} escale${count > 1 ? 's' : ''}` : `${count} stop${count > 1 ? 's' : ''}`;
      return `
        <button onclick="filterByEra('${k}')"
          class="text-left p-5 flex flex-col justify-between gap-3 ${active ? 'archival-card-active' : 'archival-card'}">
          <div class="space-y-1.5 w-full">
            <div class="flex items-center justify-between text-[10px] font-engraved uppercase tracking-[0.2em]">
              <span class="text-[#dfc17b] font-bold">${m.roman}</span>
              <span class="px-2 py-0.5 rounded-xs ${active ? 'bg-[#8b261d] text-[#fbf4e4]' : 'bg-white/5 text-[#cbbca4]'}">${countLabel}</span>
            </div>
            <h3 class="font-engraved font-bold text-lg text-[#fbf4e4] leading-snug">${eras[k]}</h3>
            <p class="font-editorial italic text-sm text-[#dfc17b]/90">${lang === 'fr' ? m.spanFr : m.spanEn}</p>
          </div>
          <p class="font-editorial text-[15px] leading-relaxed text-[#d2c3aa]">${lang === 'fr' ? m.descFr : m.descEn}</p>
        </button>
      `;
    }).join('');
  }
  const colMeta = {
    all: {
      tagFr: 'CATALOGUE COMPLET',
      tagEn: 'FULL CATALOGUE',
      descFr: 'Toutes les collections r\u00e9unies pour explorer librement le globe.',
      descEn: 'All curatorial collections combined for open exploration.'
    },
    prowess: {
      tagFr: 'COLLECTION I',
      tagEn: 'COLLECTION I',
      descFr: "D\u00e9fier la gravit\u00e9, la roche ou l'oc\u00e9an sans aucun moteur moderne.",
      descEn: 'Defying gravity, stone, and ocean tides without modern engines.'
    },
    daily: {
      tagFr: 'COLLECTION II',
      tagEn: 'COLLECTION II',
      descFr: "Entrer dans l'intimit\u00e9 des demeures, des foyers et des vies d'autrefois.",
      descEn: 'Stepping inside ancient dwellings, hearths, and daily lives.'
    },
    civilizations: {
      tagFr: 'COLLECTION III',
      tagEn: 'COLLECTION III',
      descFr: 'M\u00e9tropoles disparues, carrefours marchands et grands centres c\u00e9r\u00e9moniels.',
      descEn: 'Lost metropolises, trade crossroads, and monumental ceremonial centers.'
    }
  };
  const colBar = document.getElementById('collectionPillsBar');
  if (colBar) {
    const themes = UI_STRINGS[lang].themes;
    colBar.innerHTML = ['all', 'prowess', 'daily', 'civilizations'].map(k => {
      const active = activeTheme === k;
      const m = colMeta[k];
      const count = k === 'all' ? PLACES.length : PLACES.filter(p => p.themeKey === k).length;
      const countLabel = lang === 'fr' ? `${count} escale${count > 1 ? 's' : ''}` : `${count} stop${count > 1 ? 's' : ''}`;
      return `
        <button onclick="filterByTheme('${k}')"
          class="text-left p-5 flex flex-col justify-between gap-3 ${active ? 'archival-card-active' : 'archival-card'}">
          <div class="space-y-1.5 w-full">
            <div class="flex items-center justify-between text-[10px] font-engraved uppercase tracking-[0.2em]">
              <span class="text-[#dfc17b] font-bold">${lang === 'fr' ? m.tagFr : m.tagEn}</span>
              <span class="px-2 py-0.5 rounded-xs ${active ? 'bg-[#8b261d] text-[#fbf4e4]' : 'bg-white/5 text-[#cbbca4]'}">${countLabel}</span>
            </div>
            <h3 class="font-engraved font-bold text-lg text-[#fbf4e4] leading-snug">${themes[k]}</h3>
          </div>
          <p class="font-editorial text-[15px] leading-relaxed text-[#d2c3aa]">${lang === 'fr' ? m.descFr : m.descEn}</p>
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
  setTxt('uiNavGlobeText', lang === 'fr' ? 'Le Globe' : 'The Globe');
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
  setTxt('uiErasKicker', lang === 'fr' ? 'Rep\u00e8res Chronologiques' : 'Chronological Landmarks');
  setTxt('uiErasLabel', lang === 'fr' ? 'Traverser les \u00c9poques' : 'Journey Through the Eras');
  setTxt('uiErasDesc', lang === 'fr'
    ? 'Choisissez une \u00e8re historique pour filtrer les escales et orienter le globe.'
    : 'Select a historical era to filter the stops and orient the globe.');
  setTxt('uiCollectionsKicker', lang === 'fr' ? "Angles d'Exploration" : 'Curatorial Lenses');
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
  setLanguage('fr');
  selectPlace('villa-deste', false);
  loadWorldAtlasData();
});
