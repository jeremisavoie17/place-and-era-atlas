/* ==========================================================================
   MANUSCRIT : FLÈCHES CHRONOLOGIQUES, SOMMAIRE & STRATES DE SOCIÉTÉ VÉRIFIÉES
   ========================================================================== */
(function () {
  let bookOrderMode = 'chrono'; // 'chrono' | 'collection' | 'code'

  const PLACE_MID_YEARS = {
    'skara-brae': -2900,
    'ani': 1001,
    'rani-ki-vav': 1063,
    'cahokia': 1150,
    'nan-madol': 1280,
    'villa-deste': 1560
  };

  function inferPlaceYear(p) {
    if (PLACE_MID_YEARS[p.id] !== undefined) return PLACE_MID_YEARS[p.id];
    const txt = `${(p.fr || {}).era || ''} ${(p.fr || {}).eraBadge || ''}`;
    const isBC = /av\.\s*J|av\.\s*n|BC/i.test(txt);
    const m = txt.match(/(\d{3,4})/);
    if (m) return isBC ? -parseInt(m[1], 10) : parseInt(m[1], 10);
    if (/xviiie/i.test(txt)) return 1740;
    if (/xviie/i.test(txt)) return 1650;
    if (/xvie/i.test(txt)) return 1550;
    if (/xixe/i.test(txt)) return 1875;
    return 1200;
  }

  // Base documentaire vérifiée par époque & par escale phare
  const ERA_PROFILES = {
    prehistory: {
      eraTitle: 'Néolithique & Âge des Premiers Bâtisseurs (v. 3200 – 2000 av. J.-C.)',
      strata: [
        { role: 'Aînés & Mémoire', detail: 'Ceux qui dépassent 45–50 ans transmettent les calendriers solaires, la taille du silex et les bancs de pêche côtiers ; l’arthrose vertébrale est fréquente dans les sépultures.' },
        { role: 'Travailleurs & Bâtisseurs', detail: 'Toute la communauté extrait les dalles sédimentaires, transporte l’argile d’étanchéité, garde les troupeaux d’ovins/bovins et ramasse les patelles et algues.' },
        { role: 'Femmes enceintes & Mères', detail: 'Accouchement accroupi près du foyer central de tourbe, assisté par les femmes aînées du clan ; mortalité périnatale élevée liée aux infections.' },
        { role: 'Bébés & Enfants', detail: 'Allaitement prolongé (2 à 3 ans, attesté par isotopes osseux) ; les enfants participent très tôt au ramassage des coquillages, des œufs d’oiseaux marins et à l’entretien du feu.' },
        { role: 'Figures de prestige & Égalité', detail: 'Peu d’écarts de richesse dans l’habitat domestique, mais certains lignages contrôlent les objets rituels sculptés (boules de pierre gravées, masses polies).' },
        { role: 'Vulnérables & Disettes', detail: 'Aucune monnaie : la survie dépend du partage communautaire des réserves d’orge et de viande séchée lors des tempêtes hivernales.' }
      ],
      daily: {
        housing: 'Maisons semi-enterrées en dalles de pierre sèche enfouies dans un tertre isolant (midden), lits-coffres en pierre garnis de bruyère et peaux, dressoir central.',
        food: 'Bouillies d’orge nue, mouton et bœuf rôtis ou bouillis aux pierres chauffées, poisson côtier (morue, lieu), oiseaux de mer ; zéro sucre raffiné ni pomme de terre.',
        tools: 'Aucun métal au Néolithique : grattoirs en silex, aiguilles et poinçons en os de mouton, pelles en omoplate de bœuf, poterie rainurée (Grooved Ware).',
        transport: 'Marche à pied sur sentiers côtiers et navigation côtière en embarcations de peaux tendues sur membrure d’os ou de bois flotté.',
        discoveries: 'Imperméabilisation à l’argile, canalisations domestiques sous dalles et alignements solaires solsticiaux.',
        notables: 'Communautés anonymes des Orcades (aucune écriture conservée ; seules parlent l’archéologie et la bio-anthropologie).',
        economy: 'Économie d’autosubsistance insulaire exposée à l’ensablement dunaire, au refroidissement climatique et au manque total de grands arbres.',
        crime: 'Conflits de pâturages ou pillage de réserves hivernales ; traumatismes crâniens occasionnels relevés sur les squelettes régionaux.',
        pleasures: 'Veillées autour de l’âtre de tourbe et d’os brûlés, parures de perles en os et dents de cétacés, pigments d’ocre rouge et jaune.'
      },
      sources: 'Historic Environment Scotland (Skara Brae) · Rapports de fouilles V. Gordon Childe & David Clarke · Musée national d’Écosse.'
    },
    medieval: {
      eraTitle: 'Moyen Âge & Cités Marchandes ou Sacrées (Xe – XIVe siècle)',
      strata: [
        { role: 'Aînés & Anciens', detail: 'Respectés comme témoins des coutumes foncières et maîtres de corporation ; pris en charge par la famille élargie ou les fondations hospitalières religieuses.' },
        { role: 'Travailleurs, Artisans & Paysans', detail: 'Tailleurs de tuf, puisatiers, tisserands et métayers travaillant de l’aube au crépuscule (env. 250 jours ouvrés par an, entrecoupés de fêtes religieuses).' },
        { role: 'Femmes enceintes & Maternité', detail: 'Suivies par des matrones expérimentées ; usage d’amulettes protectrices, bains d’herbes et repos strict de 30 à 40 jours après la naissance quand le revenu le permet.' },
        { role: 'Bébés & Enfants', detail: 'Emmaillotement serré les premiers mois, berceaux de bois, petits jouets en terre cuite ; mise en apprentissage artisanal ou garde du bétail dès 7–9 ans.' },
        { role: 'Riches, Marchands & Seigneurs', detail: 'Contrôlent péages caravaniers, entrepôts de soie/épices ou greniers royaux ; financent cathédrales, puits à degrés et remparts pour affirmer leur lignée.' },
        { role: 'Pauvres, Journaliers & Pèlerins', detail: 'Manœuvres payés à la journée, porteurs d’eau et mendiants dépendant des distributions de pain et de soupe aux portes des monastères ou des temples.' }
      ],
      daily: {
        housing: 'Demeures aristocratiques en pierre de taille sculptée contre maisons paysannes basses en brique crue, bois ou habitations troglodytiques fraîches.',
        food: 'Galettes de blé, millet ou maïs (selon le continent), légumineuses (pois, lentilles), laitages fermentés, gibier ou poisson séché ; épices réservées aux élites.',
        tools: 'Ciseaux et coins de fer forgé, chèvres de levage à cordes de chanvre, métiers à tisser horizontaux, lampes à huile en céramique vernissée.',
        transport: 'Caravanes de chameaux et mulets sur pistes dallées, charrettes à bœufs lentes (25–30 km/jour) ou pirogues monoxyles et cabotage à voile.',
        discoveries: 'Voûtes parasismiques en pierre volcanique, hydraulique souterraine à paliers (stepwells) et urbanisme astronomique.',
        notables: 'Architectes royaux (comme Trdat à Ani ou la reine Udayamati au Gujarat), chroniqueurs et maîtres de guildes.',
        economy: 'Lourdes taxes de passage sur les routes commerciales, sécheresses saisonnières et vulnérabilité aux sièges militaires.',
        crime: 'Brigandage sur les cols caravaniers, rognage des pièces d’or/d’argent, faux poids sur les marchés et contrebande de sel ou de soie.',
        pleasures: 'Conteurs publics sur les places, jeux de dés et d’échecs/chatrang, bains publics (hammams/bassins), processions musicales et banquets de moisson.'
      },
      sources: 'UNESCO World Heritage Dossiers · Chroniques médiévales régionales & rapports archéologiques de terrain.'
    },
    renaissance: {
      eraTitle: 'Renaissance & Premiers Temps Modernes (XVIe – XVIIIe siècle)',
      strata: [
        { role: 'Aînés & Patriarches', detail: 'Détiennent les baux notariés, dirigent l’atelier familial ou siègent aux conseils municipaux ; les veuves d’artisans reprennent parfois légalement l’échoppe.' },
        { role: 'Travailleurs, Terrassiers & Soldats', detail: 'Mineurs perçant le travertin au pic, maçons, blanchisseuses, pêcheurs de morue ou soldats de garnison payés à la solde avec retenue pour le pain et l’habit.' },
        { role: 'Femmes enceintes & Accouchement', detail: 'Usage documenté de la chaise d’accouchement en bois avec la sage-femme assermentée ; bouillons fortifiants au chapon pour les aisées, vin chaud et pain trempé pour le peuple.' },
        { role: 'Bébés & Enfants', detail: 'Mise en nourrice à la campagne fréquente chez les urbains et nobles ; lisières de marche en tissu, toupies, osselets et petites écoles paroissiales ou apprentissage précoce.' },
        { role: 'Élites, Cardinaux & Armateurs', detail: 'Palais ornés de fresques, vaisselle d’étain fin ou de majolique, jardins hydrauliques privés et cour nombreuse de secrétaires, musiciens et intendants.' },
        { role: 'Pauvres, Journaliers & Vagabonds', detail: 'Ouvriers agricoles sans terre dormant sur la paille, exposés aux fièvres paludéennes des plaines et aux flambées subites du prix du grain.' }
      ],
      daily: {
        housing: 'Palais à loggias et cours pavées pour la noblesse ; maisons étroites à étages en pierre locale ou colombages avec foyer ouvert et fenêtres à papier huilé ou petits carreaux pour le peuple.',
        food: 'Pain bis de froment/seigle (base de 60 % des calories), soupes de choux, fèves et pois salés, morue séchée, lard, fromage de brebis et piquette ; viandes rôties et sucre de canne chez les riches.',
        tools: 'Pics de carrier en fer aciéré, niveaux à fil à plomb (archipendule), conduites en terre cuite jointoyées à la chaux grasse, tonneaux cerclés de coudrier, chandelles de suif.',
        transport: 'Mules et chevaux de bât sur chemins escarpés, coches non suspendus sur grands axes, gabares fluviales et navires trois-mâts transatlantiques tributaires des vents.',
        discoveries: 'Hydraulique gravitaire à air comprimé (trompes à eau, orgues hydrauliques), cartographie imprimée sur cuivre et fortifications bastionnées.',
        notables: 'Pirro Ligorio & Tommaso Chiruchi (ingénieurs à Tivoli), Michel de Montaigne (témoin en 1581), ingénieurs du Roi et chroniqueurs coloniaux.',
        economy: 'Endettement massif des grands chantiers princiers, corvées communales, disettes hivernales et inflation liée à l’afflux d’argent américain au XVIe siècle.',
        crime: 'Banditisme endémique dans la campagne romaine et sur les grands chemins, faux-monnayeurs, coupeurs de bourses dans les auberges, charlatans vendant de la fausse thériaque sur les foires.',
        pleasures: 'Promenades fraîches près des fontaines publiques, jeux de paume, de boules et de cartes à la taverne, musique de luth ou de violon populaire et carnavals.'
      },
      sources: 'Michel de Montaigne, Journal de voyage (1581) · Pirro Ligorio, Archives de Tivoli · Archives coloniales & Parcs Canada (Louisbourg).'
    },
    modern: {
      eraTitle: 'Ère Industrielle & Grandes Expéditions (XIXe – début XXe siècle)',
      strata: [
        { role: 'Aînés & Retraités sans pension', detail: 'Avant les retraites généralisées, les anciens travaillent tant que leurs forces le permettent (ramendage de filets, petits métiers) au sein du foyer familial.' },
        { role: 'Travailleurs, Gardiens & Marins', detail: 'Gardiens de phares isolés en mer, chauffeurs de chaudières, ouvriers et équipages polaires soumis à des quarts épuisants dans le froid et l’humidité saline.' },
        { role: 'Femmes enceintes & Familles à terre', detail: 'Dans les ports, les épouses de marins gèrent seules les finances du ménage pendant des mois d’absence, accouchant à domicile avec la sage-femme diplômée.' },
        { role: 'Bébés & Enfants', detail: 'Scolarisation primaire en hausse, mais travail enfantin encore courant dans les conserveries, fermes et mousses embarqués dès 12–13 ans.' },
        { role: 'Armateurs, Ingénieurs & Mécènes', detail: 'Financent les expéditions scientifiques, les compagnies maritimes à vapeur et les grands travaux publics en fonte, acier et maçonnerie.' },
        { role: 'Journaliers des quais & Démunis', detail: 'Dockers embauchés à la criée du matin, logés dans des garnis surpeuplés et premiers touchés lors des naufrages ou fermetures d’usines.' }
      ],
      daily: {
        housing: 'Immeubles de pierre ou brique en ville, maisons basses de granit battues par le vent sur les côtes, postes exigus lambrissés dans les phares et navires.',
        food: 'Pommes de terre, pain, biscuit de mer, conserves métalliques appertisées, pemmican en expédition, café/thé chaud et viande salée.',
        tools: 'Lentilles de Fresnel en verre taillé, lampes à pétrole sous pression, sextants de laiton, chronomètres de marine, appareils photographiques à plaques de verre.',
        transport: 'Chemins de fer à vapeur, paquebots transocéaniques, trois-mâts barques renforcés pour les glaces et canots de sauvetage à avirons.',
        discoveries: 'Optique maritime longue portée, télégraphie sans fil naissante, photographie documentaire en conditions extrêmes.',
        notables: 'Ingénieurs des Ponts et Chaussées (Léonce Reynaud), Ernest Shackleton, Frank Hurley (photographe) et gardiens de mer.',
        economy: 'Coût humain élevé du commerce maritime, précarité des veuves de mer et dépendance au charbon.',
        crime: 'Naufrageurs légendaires ou pillage d’épaves échouées, embaucheurs malhonnêtes (« crimps ») endettant les marins dans les ports, contrefaçons.',
        pleasures: 'Chants de marins au concertina ou banjo, lecture à voix haute des journaux illustrés, parties de dominos/whist et fêtes de retour de campagne.'
      },
      sources: 'Service historique des Phares & Balises · Journaux de bord d’Ernest Shackleton & archives photographiques Royal Geographical Society.'
    }
  };

  function getSortedPlaces() {
    if (typeof PLACES === 'undefined') return [];
    let list = [...PLACES];
    if (bookOrderMode === 'collection' && typeof getFilteredPlaces === 'function') {
      const f = getFilteredPlaces();
      if (f.length) list = [...f];
    }
    if (bookOrderMode === 'chrono') {
      list.sort((a, b) => inferPlaceYear(a) - inferPlaceYear(b));
    }
    return list;
  }

  function getEraBucketForPlace(place) {
    const y = inferPlaceYear(place);
    if (y < -1000) return 'prehistory';
    if (y < 1450) return 'medieval';
    if (y < 1800) return 'renaissance';
    return 'modern';
  }

  function updateBookNavRibbon() {
    const list = getSortedPlaces();
    const idx = Math.max(0, list.findIndex(p => p.id === selectedPlaceId));
    const cur = list[idx] || getCurrentPlace();
    const y = inferPlaceYear(cur);
    const yTxt = y < 0 ? `${Math.abs(y)} av. J.-C.` : `${y}`;
    const seqEl = document.getElementById('bookSeqLabel');
    if (seqEl && cur) {
      seqEl.textContent = `Récit ${idx + 1} / ${list.length} · ${(cur[lang] || cur.fr).title} (${yTxt})`;
    }
    const modeBtn = document.getElementById('bookOrderModeBtn');
    if (modeBtn) {
      modeBtn.textContent = bookOrderMode === 'chrono'
        ? 'Ordre : Chronologique'
        : (bookOrderMode === 'collection' ? 'Ordre : Filtre Actif' : 'Ordre : Numéro');
    }
  }

  window.toggleBookOrderMode = function () {
    bookOrderMode = bookOrderMode === 'chrono' ? 'collection' : (bookOrderMode === 'collection' ? 'code' : 'chrono');
    updateBookNavRibbon();
    renderIndexSpread();
  };

  window.stepBookChronicle = function (delta) {
    const list = getSortedPlaces();
    if (!list.length) return;
    const curIdx = Math.max(0, list.findIndex(p => p.id === selectedPlaceId));
    const next = list[(curIdx + delta + list.length) % list.length];
    selectPlace(next.id, true);
    if (activeDossierTab === 'index') switchDossierTab('story');
    renderStrataSpread();
    updateBookNavRibbon();
  };

  function renderStrataSpread() {
    const left = document.getElementById('strataLeftPage');
    const right = document.getElementById('strataRightPage');
    if (!left || !right) return;

    const place = getCurrentPlace();
    const pData = place[lang] || place.fr;
    const prof = ERA_PROFILES[getEraBucketForPlace(place)];

    left.innerHTML = `
      <div class="border-b border-[#6e4e22]/35 pb-2">
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#8b261d] font-engraved font-bold">Perspectives Humaines Vérifiées</p>
        <h3 class="font-engraved text-xl sm:text-2xl font-bold text-[#1c1108] leading-tight mt-0.5">${pData.title} — ${pData.era}</h3>
        <p class="font-editorial italic text-sm text-[#4a3725] mt-0.5">${prof.eraTitle}</p>
      </div>
      <div class="space-y-2">
        <p class="text-[10px] uppercase tracking-[0.16em] font-engraved font-bold text-[#523922]">Les 6 Strates de la Société à cette époque :</p>
        <div class="space-y-1.5">
          ${prof.strata.map(s => `
            <div class="p-2 rounded-xs bg-[#efe1c2]/65 border border-[#8b6b3e]/30">
              <div class="font-engraved font-bold text-[10.5px] uppercase tracking-wider text-[#8b261d]">${s.role}</div>
              <p class="font-editorial text-[13.5px] leading-snug text-[#1c1108] mt-0.5">${s.detail}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const rows = [
      ['🏛️ Architecture & Maisons', prof.daily.housing],
      ['🍞 Alimentation réelle', prof.daily.food],
      ['⚒️ Matériel & Outils', prof.daily.tools],
      ['⛵ Moyens de transport', prof.daily.transport],
      ['⚙️ Découvertes & Savoirs', prof.daily.discoveries],
      ['👤 Personnes marquantes', prof.daily.notables],
      ['⚖️ Difficultés économiques', prof.daily.economy],
      ['🗡️ Crimes & Arnaques d’époque', prof.daily.crime],
      ['🎶 Plaisirs du quotidien', prof.daily.pleasures]
    ];

    right.innerHTML = `
      <div class="border-b border-[#6e4e22]/35 pb-2 flex items-center justify-between gap-2">
        <div>
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#523922] font-engraved font-bold">Vie Matérielle, Crises & Quotidien</p>
          <h3 class="font-engraved text-lg sm:text-xl font-bold text-[#1c1108]">Réalités du Terrain (${pData.location})</h3>
        </div>
        <button type="button" onclick="switchDossierTab('story')" class="px-2.5 py-1 rounded-xs bg-[#231912] text-[#fbf4e4] font-engraved text-[9.5px] uppercase tracking-wider cursor-pointer shrink-0">← Retour au Récit</button>
      </div>
      <div class="space-y-1.5">
        ${rows.map(([k, v]) => `
          <div class="border-b border-[#6e4e22]/20 pb-1">
            <span class="font-engraved font-bold text-[10px] uppercase tracking-wider text-[#8b261d]">${k} :</span>
            <span class="font-editorial text-[13.5px] leading-snug text-[#1c1108]"> ${v}</span>
          </div>
        `).join('')}
      </div>
      <div class="pt-1 text-[11px] font-editorial italic text-[#4a3725]">
        <strong>Sources vérifiées :</strong> ${prof.sources}
      </div>
    `;
  }

  function renderIndexSpread() {
    const left = document.getElementById('indexLeftPage');
    const right = document.getElementById('indexRightPage');
    if (!left || !right) return;

    const sorted = getSortedPlaces();
    const half = Math.ceil(sorted.length / 2);
    const colA = sorted.slice(0, half);
    const colB = sorted.slice(half);

    const renderList = (arr) => arr.map(p => {
      const d = p[lang] || p.fr;
      const isCur = p.id === selectedPlaceId;
      return `<button type="button" onclick="selectPlace('${p.id}', true); switchDossierTab('story');" class="w-full text-left p-2.5 rounded-xs border transition-all flex items-center justify-between gap-2 cursor-pointer ${isCur ? 'bg-[#8b261d] text-[#fbf4e4] border-[#8b261d]' : 'bg-[#efe1c2]/60 hover:bg-[#e5d2aa] text-[#1c1108] border-[#8b6b3e]/35'}">
        <div class="min-w-0">
          <div class="font-engraved font-bold text-xs truncate">${p.code} · ${d.title}</div>
          <div class="font-editorial italic text-xs ${isCur ? 'text-[#f5ead2]' : 'text-[#4a3725]'} truncate">${d.location} — ${d.era}</div>
        </div>
        <span class="font-engraved text-[10px] shrink-0">Lire ›</span>
      </button>`;
    }).join('');

    left.innerHTML = `
      <div class="border-b border-[#6e4e22]/35 pb-2">
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#8b261d] font-engraved font-bold">Table des Matières du Manuscrit</p>
        <h3 class="font-engraved text-2xl font-bold text-[#1c1108]">Sommaire des Chroniques (${sorted.length})</h3>
        <p class="font-editorial italic text-sm text-[#4a3725] mt-0.5">Cliquez sur un chapitre pour ouvrir directement sa double-page.</p>
      </div>
      <div class="space-y-2">${renderList(colA)}</div>
    `;

    const bankCount = typeof BANQUE_SUJETS !== 'undefined' ? BANQUE_SUJETS.length : 87;
    right.innerHTML = `
      <div class="border-b border-[#6e4e22]/35 pb-2 flex items-center justify-between">
        <div>
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#523922] font-engraved font-bold">Suite du Catalogue</p>
          <h3 class="font-engraved text-xl font-bold text-[#1c1108]">Chapitres & Répertoire (${bankCount} sujets)</h3>
        </div>
        <button type="button" onclick="toggleBookOrderMode()" class="px-2.5 py-1 rounded-xs bg-[#231912] text-[#fbf4e4] font-engraved text-[9.5px] uppercase tracking-wider cursor-pointer">Trier</button>
      </div>
      <div class="space-y-2">${renderList(colB)}</div>
      <div class="p-3 rounded-xs bg-[#231912] text-[#f7efe0] space-y-1.5 mt-2">
        <div class="font-engraved text-[10.5px] uppercase tracking-wider text-[#dfc17b] font-bold">Explorer les ${bankCount} sujets de l'Atelier</div>
        <p class="font-editorial italic text-xs text-[#e8dcc8]">Utilisez la Serrure des Siècles en haut ou descendez au Répertoire complet pour voter pour les prochains manuscrits.</p>
        <a href="#gazetteSection" class="inline-block font-engraved text-[10px] uppercase tracking-wider text-[#dfc17b] underline">↓ Voir tout le répertoire (${bankCount})</a>
      </div>
    `;
  }

  // Étendre switchDossierTab pour gérer 'strata' et 'index'
  window.switchDossierTab = function (tab) {
    activeDossierTab = tab;
    ['story', 'games', 'quiz', 'sheet', 'strata', 'index'].forEach(t => {
      const panel = document.getElementById('panel' + t.charAt(0).toUpperCase() + t.slice(1));
      const btn = document.getElementById('tabBtn' + t.charAt(0).toUpperCase() + t.slice(1));
      if (panel) panel.classList.toggle('hidden', t !== tab);
      if (btn) btn.className = (t === tab ? 'brass-tab-active' : 'brass-tab') + ' transition-all shrink-0';
    });
    if (tab === 'strata') renderStrataSpread();
    if (tab === 'index') renderIndexSpread();
    updateBookNavRibbon();
  };

  const _origRenderDossier = window.renderActivePlaceDossier;
  window.renderActivePlaceDossier = function () {
    if (_origRenderDossier) _origRenderDossier();
    updateBookNavRibbon();
    if (activeDossierTab === 'strata') renderStrataSpread();
    if (activeDossierTab === 'index') renderIndexSpread();
  };

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      updateBookNavRibbon();
      renderStrataSpread();
      renderIndexSpread();
    }, 220);
  });
  setTimeout(() => {
    updateBookNavRibbon();
    renderStrataSpread();
    renderIndexSpread();
  }, 350);
})();