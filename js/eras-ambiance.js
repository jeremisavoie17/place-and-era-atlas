/* PLACE & ERA - TRAVERSER LES EPOQUES EN CARTES VERTICALES 9:16 & 6 PILIERS DE VIE MATERIELLE */
window.PE_CUSTOM_ERAS_AMBIANCE = true;
(function () {
  var activeIdx = 0, eraEpPage = 0; // Renaissance / Acadie par defaut ou cliquable
  var ERAS = [
    {
      key: "prehistory", yMin: -10000, yMax: -1100,
      year: -2600,
      spanFr: "9500 \u2013 1100 av. J.-C.",
      spanEn: "9500 \u2013 1100 BCE",
      nameFr: "Pr\u00e9histoire & \u00c2ge du Bronze",
      nameEn: "Prehistory & Bronze Age",
      regionBadgeFr: "Orcades \u00b7 M\u00e9sopotamie \u00b7 Indus",
      regionBadgeEn: "Orkney \u00b7 Mesopotamia \u00b7 Indus",
      tagFr: "Premiers foyers de pierre, barrages de p\u00eache et cit\u00e9s de brique",
      tagEn: "Stone hearths, woven river weirs, and Bronze Age cities",
      poster: "media/sujets/S-14/S14-09-interieur-habitation-neolithique-revele.jpg",
      imgs: [
        "media/sujets/S-14/S14-09-interieur-habitation-neolithique-revele.jpg",
        "media/sujets/S-77/S77-03-vue-aerienne-mohenjo-daro-illustrant-urb.jpg",
        "media/sujets/S-73/S73-01-port-ougarit-dockers-scribes-gerent-comm.jpg"
      ],
      introFr: "Avant le fer forg\u00e9 et la monnaie frapp\u00e9e, les soci\u00e9t\u00e9s humaines ma\u00eetrisent d\u00e9j\u00e0 leur environnement : maisons semi-enterr\u00e9es des Orcades, premi\u00e8res cit\u00e9s d\u2019argile de M\u00e9sopotamie et cit\u00e9s drain\u00e9es de l\u2019Indus.",
      introEn: "Long before iron or coinage, communities engineered resilient worlds\u2014semi-subterranean Orkney homes, Mesopotamian cities, and brick-drained Indus cities.",
      pillarsFr: [
        ["1. Table & Alimentation", "Galettes d\u2019orge sur pierre chaude, saumon et anguille fum\u00e9s, coquillages (patelles), gibier et cuisson par pierres br\u00fblantes plong\u00e9es dans des r\u00e9cipients."],
        ["2. Foyer, Chauffage & \u00c9clairage", "Foyer central carr\u00e9 bord\u00e9 de dalles aliment\u00e9 \u00e0 la tourbe, aux algues s\u00e9ch\u00e9es ou au bois flott\u00e9 ; lampes en pierre creus\u00e9e \u00e0 graisse animale."],
        ["3. Chasse, P\u00eache & R\u00e9colte", "Barrages de pieux tress\u00e9s dans les rivi\u00e8res, fo\u00ebnes en os, lignes lest\u00e9es en pierre, cueillette saisonni\u00e8re et premiers champs d’orge et troupeaux de moutons."],
        ["4. Outils, Ing\u00e9nierie & Transport", "Pics en bois de cervid\u00e9, herminettes de pierre polie, silex taill\u00e9, premiers alliages cuivre-\u00e9tain, pirogues et canots d\u2019\u00e9corce ou de peaux."],
        ["5. V\u00eatements & Strates sociales", "Peaux cousues \u00e0 l\u2019aiguille d\u2019os et au tendon, fibres v\u00e9g\u00e9tales tress\u00e9es, parures en os et ocre rouge ; entraide communautaire interg\u00e9n\u00e9rationnelle."],
        ["6. Rep\u00e8res anti-anachronisme", "Aucun outil en fer ou acier, aucune chemin\u00e9e ma\u00e7onn\u00e9e en brique, aucune vitre aux ouvertures ni roue cercl\u00e9e de m\u00e9tal."]
      ],
      pillarsEn: [
        ["1. Food & Table", "Flatbread of hulled barley, smoked salmon and eel, coastal shellfish, and stews boiled with fire-heated stones."],
        ["2. Hearth, Heating & Light", "Central stone-curbed hearth burning peat, dried seaweed, or driftwood; hollowed stone lamps fueled by animal fat."],
        ["3. Hunting, Fishing & Harvest", "Woven river fish weirs, bone leisters, stone-weighted lines, seasonal gathering, and early pastoral herds."],
        ["4. Tools, Engineering & Transport", "Antler picks, polished stone adzes, knapped flint, early bronze weights, skin boats, and bark canoes."],
        ["5. Garments & Social Fabric", "Bone-stitched hides, sinew thread, woven plant fibers, and bone pins within tight-knit clan households."],
        ["6. Anti-Anachronism Guardrails", "No iron or steel tools, no brick chimneys, no window glass, and no metal-rimmed wheels."]
      ]
    },
    {
      key: "antiquity", yMin: -1099, yMax: 499,
      year: 50,
      spanFr: "1100 av. J.-C. \u2013 500",
      spanEn: "1100 BCE \u2013 500 CE",
      nameFr: "Antiquit\u00e9 & Mondes Classiques",
      nameEn: "Antiquity & Classical Worlds",
      regionBadgeFr: "M\u00e9diterran\u00e9e \u00b7 Asie \u00b7 Proche-Orient",
      regionBadgeEn: "Mediterranean \u00b7 Asia \u00b7 Near East",
      tagFr: "Aqueducs gravitaires, voies dall\u00e9es et ateliers civiques",
      tagEn: "Gravity aqueducts, paved highways, and civic workshops",
      poster: "media/sujets/S-11/S11-02-rue-commercante-animee-pompei-ses-passag.jpg",
      imgs: [
        "media/sujets/S-11/S11-02-rue-commercante-animee-pompei-ses-passag.jpg",
        "media/sujets/S-61/S61-04-vue-voie-romaine-achevee-artere-vitale.jpg",
        "media/sujets/S-51/S51-05-temple-apollon-son-parvis-sacrificiel-se.jpg"
      ],
      introFr: "La route dall\u00e9e, le port fluvial et l\u2019aqueduc \u00e0 pente millim\u00e9tr\u00e9e relient les cit\u00e9s. La vie quotidienne bat autour des comptoirs chauds de rue, des fours \u00e0 pain et des sanctuaires.",
      introEn: "Paved roads, river ports, and precision-graded aqueducts connected distant cities, centering daily life on street counters, bakeries, and sanctuaries.",
      pillarsFr: [
        ["1. Table & Alimentation", "Pain d\u2019\u00e9peautre ou de froment, bouillie de lentilles et pois chiches, olives, fromage, poisson ferment\u00e9 (garum) et vin coup\u00e9 d\u2019eau (sans tomate ni pomme de terre)."],
        ["2. Foyer, Chauffage & \u00c9clairage", "Braseros de bronze au charbon de bois, hypocaustes sous plancher dans les thermes, lampes \u00e0 huile d\u2019olive en terre cuite."],
        ["3. Chasse, P\u00eache & R\u00e9colte", "Verger d\u2019oliviers et vignes en terrasses, madragues et filets c\u00f4tiers lest\u00e9s de plomb, moisson \u00e0 la faucille de fer."],
        ["4. Outils, Ing\u00e9nierie & Transport", "Chorbate et fil \u00e0 plomb d\u2019arpenteur, mortier hydraulique de pouzzolane, grues \u00e0 cage d\u2019\u00e9cureuil, chariots \u00e0 b\u0153ufs et navires \u00e0 amphores."],
        ["5. V\u00eatements & Strates sociales", "Tuniques de lin et manteaux de laine non teinte pour les artisans et esclaves ; toges bord\u00e9es, magistrats, p\u00e8lerins et marchands au long cours."],
        ["6. Rep\u00e8res anti-anachronisme", "Aucun \u00e9trier sur les chevaux, aucune tomate/ma\u00efs/pomme de terre dans les plats, aucune pompe motoris\u00e9e sur les aqueducs."]
      ],
      pillarsEn: [
        ["1. Food & Table", "Spelt or wheat loaves, lentil and chickpea stews, olives, cheese, garum fish sauce, and watered wine (no New World tomatoes or potatoes)."],
        ["2. Hearth, Heating & Light", "Charcoal bronze braziers, underfloor bath hypocausts, and terracotta olive-oil lamps."],
        ["3. Hunting, Fishing & Harvest", "Terraced olive groves, iron sickles, lead-weighted coastal nets, and stone grain mills."],
        ["4. Tools, Engineering & Transport", "Plumb-line chorobs, waterproof pozzolanic mortar, treadwheel cranes, oxcarts, and amphora merchantmen."],
        ["5. Garments & Social Fabric", "Undyed wool and linen tunics for laborers alongside civic magistrates, artisans, and caravan traders."],
        ["6. Anti-Anachronism Guardrails", "No horse stirrups, no New World crops on plates, and zero mechanical pumps on gravity aqueducts."]
      ]
    },
    {
      key: "medieval", yMin: 500, yMax: 1449,
      year: 1200,
      spanFr: "500 \u2013 1450",
      spanEn: "500 \u2013 1450",
      nameFr: "Moyen \u00c2ge & Cit\u00e9s Anciennes",
      nameEn: "Middle Ages & Ancient Cities",
      regionBadgeFr: "Am\u00e9riques \u00b7 Inde \u00b7 Eurasie",
      regionBadgeEn: "Americas \u00b7 India \u00b7 Eurasia",
      tagFr: "Maisons-longues, cit\u00e9s autochtones, puits sculpt\u00e9s et routes de la soie",
      tagEn: "Longhouses, Indigenous metropolises, stepwells, and Silk Roads",
      poster: "media/sujets/S-05/S05-05-cite-cahokia-son-grand-tertre-central.jpg",
      imgs: [
        "media/sujets/S-05/S05-05-cite-cahokia-son-grand-tertre-central.jpg",
        "media/sujets/S-59/S59-07-fideles-traversent-labyrinthe-cathedrale.jpg",
        "media/sujets/S-03/S03-06-cite-ani-s-etale-son-plateau.jpg"
      ],
      introFr: "Simultan\u00e9ment sur tous les continents : cit\u00e9s agricoles autochtones (Cahokia, Wendake), chasse au bison des Plaines, qarmaq et qulliq dans l\u2019Arctique, palais d\u2019eau en Inde et chantiers gothiques.",
      introEn: "Across continents simultaneously: Indigenous cities at Cahokia and Wendake, Plains buffalo jumps, Arctic qulliq stone lamps, Indian stepwells, and Gothic vaults.",
      pillarsFr: [
        ["1. Table & Alimentation", "En Am\u00e9rique du Nord : sagamit\u00e9 des Trois S\u0153urs (ma\u00efs, courge, haricot) et pemmican de bison ; en Eurasie : pain bis de seigle, potages de raves, millet et \u00e9pices."],
        ["2. Foyer, Chauffage & \u00c9clairage", "Foyers jumel\u00e9s sous l\u2019\u00e9vent d\u2019\u00e9corce des maisons-longues, lampe qulliq \u00e0 huile de phoque dans l\u2019Arctique, grands \u00e2tres de pierre et chandelles de suif."],
        ["3. Chasse, P\u00eache & R\u00e9colte", "Couloirs de cairns guidant les bisons \u00e0 pied, culture sur buttes sans charrue, assolement triennal et moulins hydrauliques."],
        ["4. Outils, Ing\u00e9nierie & Transport", "Bas fourneau de fer des marais (L\u2019Anse aux Meadows), automates hydrauliques d\u2019Al-Jazari, arcs-boutants, pirogues, travois \u00e0 chiens et caravanes."],
        ["5. V\u00eatements & Strates sociales", "Parkas amauti en peau de caribou, capes de fibres v\u00e9g\u00e9tales ou lainages teints \u00e0 la garance ; m\u00e8res de clan, compagnons b\u00e2tisseurs et marchands."],
        ["6. Rep\u00e8res anti-anachronisme", "Aucun cheval ni fusil dans les Plaines avant 1700, aucun casque viking \u00e0 cornes, aucun feu de bois dans un iglou."]
      ],
      pillarsEn: [
        ["1. Food & Table", "In North America: Three Sisters sagamite (corn, beans, squash) and bison pemmican; in Eurasia: rye bread, root pottages, and millet."],
        ["2. Hearth, Heating & Light", "Shared longhouse floor hearths, soapstone seal-oil qulliq lamps in the Arctic, open stone hearths, and tallow candles."],
        ["3. Hunting, Fishing & Harvest", "Pedestrian bison drive lanes, plow-free mound farming, three-field crop rotation, and watermills."],
        ["4. Tools, Engineering & Transport", "Bog-iron bloomeries, Al-Jazari\u2019s water automata, flying buttresses, dog travois, outrigger canoes, and camel caravans."],
        ["5. Garments & Social Fabric", "Caribou-skin amauti parkas, cedar-bark capes, and madder-dyed wool across clan elders, masons, and caravan merchants."],
        ["6. Anti-Anachronism Guardrails", "No horses or firearms on the Plains before 1700, no horned Viking helmets, and no wood fires inside igloos."]
      ]
    },
    {key:"earlymodern",yMin:1450,yMax:1779,year:1550,spanFr:"1450 \u2013 1780",spanEn:"1450 \u2013 1780",nameFr:"Renaissance & Premi\u00e8res Travers\u00e9es",
nameEn:"Renaissance & Global Voyages",regionBadgeFr:"Europe \u00b7 Tombouctou \u00b7 Andes & Mexique",regionBadgeEn:"Europe \u00b7 Timbuktu \u00b7 Andes",
tagFr:"Imprimerie, jardins hydrauliques, manuscrits du d\u00e9sert et cit\u00e9s lacustres",tagEn:"Printing presses, gravity gardens, desert libraries",
poster:"media/sujets/EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg",
imgs:["media/sujets/EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg","media/sujets/S-102/S102-01-maitre-imprimeur-son-apprenti-inspectent.jpg",
"media/sujets/S-112/S112-03-damier-luxuriant-jardins-chinampas-borde.jpg"],introFr:"De l\u2019atelier de Gutenberg et des fontaines gravitaires de Tivoli "
+"aux manuscrits de Tombouctou et aux chinampas de Tenochtitlan, savoirs techniques et routes maritimes relient les continents.",
introEn:"From Gutenberg\u2019s press and Tivoli\u2019s gravity fountains to Timbuktu\u2019s libraries and Tenochtitlan\u2019s chinampas, craftsmanship "
+"and ocean routes linked every continent.",pillarsFr:[["1. Table & Alimentation","Pain de froment, \u00e9pices maritimes, ma\u00efs et cacao, salaisons."],
["2. Foyer, Chauffage & \u00c9clairage","Chemin\u00e9es ma\u00e7onn\u00e9es, po\u00eales de fa\u00efence, chandelles de cire ou de suif."],
["3. Chasse, P\u00eache & R\u00e9colte","Jardins flottants chinampas, terrasses andines et grandes p\u00eaches de l\u2019Atlantique Nord."],
["4. Outils, Ing\u00e9nierie & Transport","Presse \u00e0 vis en plomb-\u00e9tain, hydraulique sans pompe, ponts de corde incas et astrolabes."],
["5. V\u00eatements & Strates sociales","Draps et velours des cit\u00e9s marchandes, coton teint \u00e0 l\u2019indigo, tissages d\u2019agave."],
["6. Rep\u00e8res anti-anachronisme","Aucune machine \u00e0 vapeur, aucune lampe au k\u00e9ros\u00e8ne ni pompe motoris\u00e9e sur les fontaines."]],
pillarsEn:[["1. Food & Table","Wheat loaves, maritime spices, Mesoamerican maize and cacao, and salted fish."],["2. Hearth, Heating & Light",
"Masonry fireplaces, glazed tile stoves, and beeswax candles."],["3. Hunting, Fishing & Harvest","Chinampa gardens, Andean terraces, and ocean fleets."],
["4. Tools, Engineering & Transport","Movable-type screw presses, gravity waterworks, Inca rope bridges, and astrolabes."],["5. Garments & Social Fabric",
"Merchant woolens, indigo-dyed cotton robes in Timbuktu, and woven agave cloaks."],["6. Anti-Anachronism Guardrails","No steam engines, no kerosene lamps,"
+" and zero motorized fountain pumps."]]},
{key:"modern",yMin:1780,yMax:(new Date).getFullYear(),year:1865,spanFr:"1780 \u2013 XXe si\u00e8cle",spanEn:"1780 \u2013 20th Century",
nameFr:"\u00c8re Industrielle & Mondes Modernes",nameEn:"Industrial Era & Modern Worlds",
regionBadgeFr:"Europe \u00b7 Asie \u00b7 Am\u00e9riques & P\u00f4les",regionBadgeEn:"Europe \u00b7 Asia \u00b7 Americas & Poles",
tagFr:"Vapeur, grands ouvrages civils, forages profonds, phares en mer et exp\u00e9ditions polaires",tagEn:"Steam works, deep wells, and polar voyages",
poster:"media/sujets/S-06/S06-03-gardien-entretient-minutieusement-prisme.jpg",
imgs:["media/sujets/S-113/S113-07-inauguration-crossness-avril-1865-cathed.jpg","media/sujets/S-84/S84-06-famille-artisans-participe-taches-evapor.jpg",
"media/sujets/S-06/S06-03-gardien-entretient-minutieusement-prisme.jpg"],introFr:"Des pompes \u00e0 vapeur de Londres aux forages de bambou de Zigong, "
+"phares en mer et navires polaires, l\u2019ing\u00e9nierie relie les confins du globe.",introEn:"From London\u2019s steam pumping halls and Zigong\u2019s "
+"deep bamboo wells to rock lighthouses and polar ships, engineering reshaped cities and frontiers.",pillarsFr:[["1. Table & Alimentation","Conserves "
+"en fer-blanc, pain urbain, sel \u00e9vapor\u00e9 au gaz et rations polaires."],["2. Foyer, Chauffage & \u00c9clairage","Po\u00eales en fonte, charbon, "
+"lampes \u00e0 p\u00e9trole et lentilles de Fresnel."],["3. Chasse, P\u00eache & R\u00e9colte","Flottes hauturi\u00e8res, moissons m\u00e9canis\u00e9es "
+"et convois ferroviaires."],["4. Outils, Ing\u00e9nierie & Transport","Machines \u00e0 vapeur, pipelines de bambou, ponts-chevalets et plaques sur verre."],
["5. V\u00eatements & Strates sociales","Ouvriers des fonderies, artisans sauniers, gardiens en cir\u00e9 huil\u00e9 et marins polaires."],
["6. Rep\u00e8res anti-anachronisme","Aucun plastique moderne, aucun \u00e9clairage LED ou n\u00e9on ni soudure \u00e9lectrique au XIXe si\u00e8cle."]],
pillarsEn:[["1. Food & Table","Soldered tin rations, urban bakeries, natural-gas evaporated salt, and polar provisions."],["2. Hearth, Heating & Light",
"Cast-iron coal stoves, kerosene lamps, and Fresnel lighthouse optics."],["3. Hunting, Fishing & Harvest","Offshore fleets, mechanized harvests, rail."],
["4. Tools, Engineering & Transport","Beam steam engines, bamboo pipelines, timber trestle bridges, and wet-plate cameras."],["5. Garments & Social Fabric",
"Foundry crews, salt-boiling guilds, oilskin lighthouse keepers, and wool-clad explorers."],["6. Anti-Anachronism Guardrails","Zero modern plastics, "
+"zero LED lighting, and no electric arc welding in the 1800s."]]}];
  window.peSelectAmbianceEra = function (idx) { activeIdx = idx; eraEpPage = 0; window.peRenderErasAmbiance(); };
window.peStepEraEpisodes = function (d) { eraEpPage += d; window.peRenderErasAmbiance(); };
window.peRenderErasAmbiance = function () { var mount = document.getElementById("eraPillsBar"); if (!mount) return;
  var isEn = (typeof lang !== "undefined" && lang === "en"), g = function (i) { return document.getElementById(i); };
  if (g("uiErasKicker")) g("uiErasKicker").textContent = isEn ? "Chronological Landmarks \u00b7 Material Life Codex"
    : "Rep\u00e8res Chronologiques \u00b7 Codex de Vie Mat\u00e9rielle";
  if (g("uiErasLabel")) g("uiErasLabel").textContent = isEn ? "Journey Through the Eras" : "Traverser les \u00c9poques";
  if (g("uiErasDesc")) g("uiErasDesc").textContent = isEn ? "Choose an era to explore daily life and browse its video chronicles."
    : "Choisissez une \u00e9poque pour explorer sa vie quotidienne et parcourir ses r\u00e9cits vid\u00e9o."; mount.className = "space-y-8";
  var cardsHtml = '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">' + ERAS.map(function (it, idx) {
    var on = (idx === activeIdx), b = on ? '<span class="px-2 py-0.5 rounded bg-[#8b261d] border border-[#fde68a] font-engraved '
      + 'text-[8.5px] font-bold uppercase text-[#fbf4e4]">' + (isEn ? "Open" : "Ouvert") + '</span>' : '';
    return '<article onclick="peSelectAmbianceEra(' + idx + ')" class="pe-vcard cursor-pointer group ' + (on ? 'pe-era-card-active'
      : 'opacity-90 hover:opacity-100') + '"><img src="' + it.poster + '" alt="' + (isEn ? it.nameEn : it.nameFr) + '" loading="lazy"'
      + ' class="pe-vmedia" /><div class="pe-vshade"></div><div class="absolute inset-x-0 top-0 p-3 flex items-center justify-between'
      + ' gap-1.5 z-10"><span class="px-2 py-0.5 rounded bg-[#0e0906]/88 border border-[#dfc17b]/45 font-engraved text-[9px] uppercase'
      + ' tracking-wider text-[#f6e0b3]">' + (isEn ? it.spanEn : it.spanFr) + '</span>' + b + '</div><div class="absolute inset-x-0'
      + ' bottom-0 p-3.5 sm:p-4 space-y-1.5 z-10 text-left"><p class="font-engraved text-[9.5px] uppercase tracking-[0.16em] text-[#dfc17b]'
      + ' truncate">' + (isEn ? it.regionBadgeEn : it.regionBadgeFr) + '</p><h3 class="font-engraved font-bold text-sm sm:text-base'
      + ' text-[#fbf4e4] leading-snug">' + (isEn ? it.nameEn : it.nameFr) + '</h3><p class="font-editorial italic text-xs text-[#dfd0b5]'
      + ' line-clamp-2 leading-snug">' + (isEn ? it.tagEn : it.tagFr) + '</p></div></article>'; }).join("") + '</div>';
  var cur = ERAS[activeIdx] || ERAS[0], pillars = isEn ? cur.pillarsEn : cur.pillarsFr, thumbs = cur.imgs.map(function (s) {
    return '<div class="relative aspect-[16/10] rounded-lg overflow-hidden border border-[#dfc17b]/35 bg-[#090604]"><img src="' + s
      + '" alt="" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" /></div>'; }).join("");
  var pHtml = pillars.map(function (pr, pi) { var gd = (pi === 5); return '<div class="p-4 rounded-xl border space-y-1.5 '
    + (gd ? 'bg-[#22110d]/92 border-[#e08b6b]/45' : 'bg-[#170f0a]/92 border-[#dfc17b]/25') + '"><div class="font-engraved text-[10.5px] '
    + 'font-bold uppercase tracking-[0.18em] ' + (gd ? 'text-[#f8b49a]' : 'text-[#dfc17b]') + '">' + pr[0] + '</div><p class="font-editorial'
    + ' text-[15px] text-[#efe3ce] leading-snug">' + pr[1] + '</p></div>'; }).join(""), allE = window.PE_LATEST_EPISODES || [], list = [];
  allE.forEach(function (ep, i) { if (ep.year >= cur.yMin && ep.year <= cur.yMax) list.push({ ep: ep, idx: i }); });
  list.sort(function (a, b) { return a.ep.year - b.ep.year; }); var rail = '';
  if (list.length && typeof window.peBuildEpisodeCardHtml === 'function') { var PS = 4, tp = Math.max(1, Math.ceil(list.length / PS));
    if (eraEpPage >= tp) eraEpPage = 0; if (eraEpPage < 0) eraEpPage = tp - 1; var st = eraEpPage * PS, sl = list.slice(st, st + PS);
    var ind = (st + 1) + '\u2013' + Math.min(list.length, st + PS) + ' / ' + list.length; rail = '<div class="pt-5 border-t border-[#dfc17b]/25'
      + ' space-y-4"><div class="flex flex-wrap items-center justify-between gap-3"><h4 class="font-engraved text-sm sm:text-base font-bold'
      + ' uppercase tracking-[0.18em] text-[#f6e0b3]">' + (isEn ? 'Chronicles from This Era' : 'R\u00e9cits de cette \u00e9poque') + ' ('
      + list.length + ')</h4><div class="pe-ep-nav-bar" style="margin:0"><button type="button" onclick="peStepEraEpisodes(-1)" class="pe-ep-arrow">'
      + '\u2039</button><span class="pe-ep-page-ind">' + ind + '</span><button type="button" onclick="peStepEraEpisodes(1)" class="pe-ep-arrow">'
      + '\u203a</button></div></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">'
      + sl.map(function (x) { return window.peBuildEpisodeCardHtml(x.ep, x.idx, isEn); }).join('') + '</div></div>'; }
  mount.innerHTML = cardsHtml + '<div class="rounded-2xl bg-[#0e0906]/95 border border-[#dfc17b]/45 p-5 sm:p-8 shadow-2xl space-y-6">'
    + '<div class="border-b border-[#dfc17b]/25 pb-4 space-y-1"><span class="font-engraved text-[11px] uppercase tracking-[0.24em] text-[#dfc17b]">'
    + (isEn ? cur.spanEn : cur.spanFr) + ' \u00b7 ' + (isEn ? cur.regionBadgeEn : cur.regionBadgeFr) + '</span><h3 class="font-engraved text-2xl'
    + ' sm:text-3xl font-bold text-[#fbf4e4]">' + (isEn ? cur.nameEn : cur.nameFr) + '</h3></div><p class="font-editorial text-lg sm:text-xl'
    + ' text-[#efe3ce] leading-relaxed">' + (isEn ? cur.introEn : cur.introFr) + '</p><div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">'
    + thumbs + '</div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">' + pHtml + '</div>' + rail + '</div>'; };
function boot() { window.peRenderErasAmbiance(); window.renderTraverserCodexSection = window.peRenderErasAmbiance; var o = window.setLanguage;
  if (typeof o === "function" && !o._peV3) { var w = function (l) { o(l); setTimeout(window.peRenderErasAmbiance, 25); }; w._peV3 = true; window.setLanguage = w; } }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 140); }); else setTimeout(boot, 140);
setTimeout(boot, 460); })();