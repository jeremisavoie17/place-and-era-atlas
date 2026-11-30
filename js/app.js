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

  viewport.addEventListener('pointerdown', (e)
