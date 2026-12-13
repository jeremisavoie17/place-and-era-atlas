/* PLACE & ERA ? TRAVERSER LES EPOQUES EN CARTES VERTICALES 9:16 & 6 PILIERS DE VIE MATERIELLE */
window.PE_CUSTOM_ERAS_AMBIANCE = true;
(function () {
  var activeIdx = 3; // Renaissance / Acadie par defaut ou cliquable
  var ERAS = [
    {
      key: "prehistory",
      year: -2600,
      spanFr: "9500 \u2013 1100 av. J.-C.",
      spanEn: "9500 \u2013 1100 BCE",
      nameFr: "Pr\u00e9histoire & \u00c2ge du Bronze",
      nameEn: "Prehistory & Bronze Age",
      regionBadgeFr: "Orcades \u00b7 Mi\u2019kma\u2019ki \u00b7 Indus",
      regionBadgeEn: "Orkney \u00b7 Mi\u2019kma\u2019ki \u00b7 Indus",
      tagFr: "Premiers foyers de pierre, barrages de p\u00eache et cit\u00e9s de brique",
      tagEn: "Stone hearths, woven river weirs, and Bronze Age cities",
      poster: "media/sujets/S-14/S14-07-interieur-habite-skara-brae-autour-foyer.jpg",
      imgs: [
        "media/sujets/S-14/S14-07-interieur-habite-skara-brae-autour-foyer.jpg",
        "media/sujets/S-77/S77-08-famille-harappeenne-fraicheur-cour-briqu.jpg",
        "media/sujets/S-73/S73-04-atelier-palatial-age-bronze-pesee-exacte.jpg"
      ],
      introFr: "Avant le fer forg\u00e9 et la monnaie frapp\u00e9e, les soci\u00e9t\u00e9s humaines ma\u00eetrisent d\u00e9j\u00e0 leur environnement : maisons semi-enterr\u00e9es des Orcades, barrages \u00e0 saumon mill\u00e9naires sur la Miramichi et cit\u00e9s drain\u00e9es de l\u2019Indus.",
      introEn: "Long before iron or coinage, communities engineered resilient worlds\u2014semi-subterranean Orkney homes, millennia-old Mi\u2019kmaq fish weirs, and brick-drained Indus cities.",
      pillarsFr: [
        ["1. Table & Alimentation", "Galettes d\u2019orge sur pierre chaude, saumon et anguille fum\u00e9s, coquillages (patelles), gibier et cuisson par pierres br\u00fblantes plong\u00e9es dans des r\u00e9cipients."],
        ["2. Foyer, Chauffage & \u00c9clairage", "Foyer central carr? bord\u00e9 de dalles aliment\u00e9 \u00e0 la tourbe, aux algues s\u00e9ch\u00e9es ou au bois flott\u00e9 ; lampes en pierre creus\u00e9e \u00e0 graisse animale."],
        ["3. Chasse, P\u00eache & R\u00e9colte", "Barrages de pieux tress\u00e9s dans les rivi\u00e8res, fo\u00ebnes en os, lignes lest\u00e9es en pierre, cueillette saisonni\u00e8re et premiers troupeaux d\u2019orge et moutons."],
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
      key: "antiquity",
      year: 50,
      spanFr: "1100 av. J.-C. \u2013 500",
      spanEn: "1100 BCE \u2013 500 CE",
      nameFr: "Antiquit\u00e9",
      nameEn: "Antiquity",
      regionBadgeFr: "M\u00e9diterran\u00e9e \u00b7 Gaule \u00b7 Orient",
      regionBadgeEn: "Mediterranean \u00b7 Gaul \u00b7 Near East",
      tagFr: "Aqueducs gravitaires, voies dall\u00e9es et ateliers civiques",
      tagEn: "Gravity aqueducts, paved highways, and civic workshops",
      poster: "media/sujets/S-11/S11-05-comptoir-rue-chaud-thermopolium-pompei-7.jpg",
      imgs: [
        "media/sujets/S-11/S11-05-comptoir-rue-chaud-thermopolium-pompei-7.jpg",
        "media/sujets/S-61/S61-08-halte-repas-auberge-route-romaine-caupon.jpg",
        "media/sujets/S-51/S51-08-halte-pelerins-oliviers-delphes-galettes.jpg"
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
      key: "medieval",
      year: 1200,
      spanFr: "500 \u2013 1450",
      spanEn: "500 \u2013 1450",
      nameFr: "Moyen \u00c2ge & Mondes Anciens",
      nameEn: "Middle Ages & Global Worlds",
      regionBadgeFr: "Am\u00e9riques \u00b7 Inde \u00b7 Eurasie",
      regionBadgeEn: "Americas \u00b7 India \u00b7 Eurasia",
      tagFr: "Maisons-longues, cit\u00e9s autochtones, puits sculpt\u00e9s et routes de la soie",
      tagEn: "Longhouses, Indigenous metropolises, stepwells, and Silk Roads",
      poster: "media/sujets/S-05/S05-07-foyer-domestique-cahokia-mouture-mais-ni.jpg",
      imgs: [
        "media/sujets/S-05/S05-07-foyer-domestique-cahokia-mouture-mais-ni.jpg",
        "media/sujets/S-59/S59-03-atelier-maitres-verriers-chartres-v-1215.jpg",
        "media/sujets/S-03/S03-08-marchands-soie-persans-armeniens-voute-c.jpg"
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
    {
      key: "earlymodern",
      year: 1710,
      spanFr: "1450 \u2013 1780",
      spanEn: "1450 \u2013 1780",
      nameFr: "Renaissance, Acadie & Temps Modernes",
      nameEn: "Renaissance, Acadia & Early Modern Era",
      regionBadgeFr: "Acadie \u00b7 Nouvelle-France \u00b7 Europe",
      regionBadgeEn: "Acadia \u00b7 New France \u00b7 Europe",
      tagFr: "Aboiteaux de Grand-Pr\u00e9, portages d\u2019\u00e9corce, forges et g\u00e9nie hydraulique",
      tagEn: "Acadian aboiteaux, birchbark portages, ironworks, and gravity gardens",
      poster: "media/sujets/S-82/S82-10-generations-reunies-aboiteaux-acadiens-g.jpg",
      imgs: [
        "media/sujets/S-82/S82-10-generations-reunies-aboiteaux-acadiens-g.jpg",
        "media/sujets/S-86/S86-09-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "media/sujets/EP-01/EP01-12-port-fluvial-ponte-lucano-aniene-metiers.jpg"
      ],
      introFr: "Sur la baie de Fundy, le Wolastoq et le Saint-Laurent, alliances autochtones, digues \u00e0 aboiteaux, havres baleiniers basques et premi\u00e8res forges fa\u00e7onnent un mode de vie r\u00e9silient face aux hivers et aux mar\u00e9es.",
      introEn: "Along the Bay of Fundy, the Wolastoq, and the St. Lawrence, Indigenous alliances, tidal aboiteaux dykes, Basque whaling stations, and charcoal ironworks shaped resilient winter societies.",
      pillarsFr: [
        ["1. Table & Alimentation", "Pain de bl\u00e9 des terres gagn\u00e9es sur la mer, soupe aux pois et lard sal\u00e9, morue s\u00e9ch\u00e9e, pommes d\u2019Acadie, sucre d\u2019\u00e9rable et tisane d\u2019annedda contre le scorbut."],
        ["2. Foyer, Chauffage & \u00c9clairage", "\u00c2tre ouvert avec cr\u00e9maill\u00e8re en fer forg\u00e9, puis premiers po\u00eales en fonte coul\u00e9s aux Forges du Saint-Maurice (1738) ; chandelles de suif et huile de baleine de Red Bay."],
        ["3. Chasse, P\u00eache & R\u00e9colte", "P\u00eache sur les vigneaux, r\u00e9colte du foin sal\u00e9 des marais, chasse hivernale en raquettes de fr\u00eane et babiche, chasse baleini\u00e8re en chaloupe txalupa."],
        ["4. Outils, Ing\u00e9nierie & Transport", "Pelle \u00e0 ferrer acadienne, clapet d\u2019aboiteau en bois chevill\u00e9, canot d\u2019\u00e9corce scell\u00e9 \u00e0 la gomme d\u2019\u00e9pinette, sangle frontale de portage et charrette \u00e0 b\u0153ufs."],
        ["5. V\u00eatements & Strates sociales", "\u00c9toffe du pays (laine foul\u00e9e et lin domestique), sabots de bois dans la glaise, capots de laine, ceintures fl\u00e9ch\u00e9es et artisanat aux piquants de porc-\u00e9pic."],
        ["6. Rep\u00e8res anti-anachronisme", "Aucune lampe au k\u00e9ros\u00e8ne, aucun moteur ni pompe sur les fontaines ou marais, aucune scie circulaire ni clou tr\u00e9fil\u00e9 industriel."]
      ],
      pillarsEn: [
        ["1. Food & Table", "Dykeland wheat bread, pea soup with salt pork, dried cod, Acadian orchard apples, maple sugar, and scurvy-curing annedda cedar tea."],
        ["2. Hearth, Heating & Light", "Open stone hearths with wrought-iron trammels, early Saint-Maurice cast-iron stoves (1738), tallow candles, and Red Bay whale-oil lamps."],
        ["3. Hunting, Fishing & Harvest", "Salt-marsh haying, cod drying on wooden flakes, winter snowshoe tracking, and Basque txalupa whaling."],
        ["4. Tools, Engineering & Transport", "Iron-shod dyking spades, wooden clapper-valve sluices (aboiteaux), spruce-gummed birchbark canoes, leather tumplines, and oxcarts."],
        ["5. Garments & Social Fabric", "Homespun wool and linen, wooden clogs on tidal mud, finger-woven sashes, and dyed porcupine-quillwork."],
        ["6. Anti-Anachronism Guardrails", "No kerosene lamps, no motorized pumps, no circular-sawn lumber, and no modern wire nails."]
      ]
    },
    {
      key: "modern",
      year: 1867,
      spanFr: "1780 \u2013 XXe si\u00e8cle",
      spanEn: "1780 \u2013 20th Century",
      nameFr: "\u00c8re Pr?industrielle & Confins Modernes",
      nameEn: "Industrial & Polar Frontiers",
      regionBadgeFr: "Prairies \u00b7 Haida Gwaii \u00b7 Atlantique",
      regionBadgeEn: "Prairies \u00b7 Haida Gwaii \u00b7 Atlantic",
      tagFr: "Grandes maisons ha\u00efdas, charrettes m\u00e9tisses, puits profonds et phares en mer",
      tagEn: "Haida cedar houses, M\u00e9tis river lots, deep brine wells, and rock lighthouses",
      poster: "media/sujets/S-06/S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
      imgs: [
        "media/sujets/S-06/S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "media/sujets/S-84/S84-10-famille-sauniers-zigong-devant-halle-eva.jpg",
        "media/sujets/S-16/S16-05-frank-hurley-triant-soudant-boites-fer.jpg"
      ],
      introFr: "Des lots riverains m\u00e9tis de Batoche et des grandes demeures de c\u00e8dre de Haida Gwaii jusqu\u2019aux forages de bambou de mille m\u00e8tres \u00e0 Zigong et aux phares battus par l\u2019oc\u00e9an.",
      introEn: "From M\u00e9tis river lots at Batoche and monumental Haida cedar houses to kilometer-deep bamboo wells in Zigong and wave-swept Atlantic lighthouses.",
      pillarsFr: [
        ["1. Table & Alimentation", "Bannock cuite \u00e0 la po\u00eale et pemmican dans les Prairies, huile d\u2019eulakane et saumon cuit en coffre de c\u00e8dre sur la C\u00f4te Nord-Ouest, rations polaires scell\u00e9es."],
        ["2. Foyer, Chauffage & \u00c9clairage", "Po\u00eales en fonte dans les maisons pi\u00e8ce sur pi\u00e8ce blanchies \u00e0 la chaux, lampes \u00e0 p\u00e9trole, optique de Fresnel des phares et br\u00fbleurs de gaz naturel sur bambou."],
        ["3. Chasse, P\u00eache & R\u00e9colte", "Convois saisonniers dans la prairie, grandes p\u00eaches hauturi\u00e8res, commerce transcontinental en canots de ma\u00eetre de onze m\u00e8tres."],
        ["4. Outils, Ing\u00e9nierie & Transport", "Charrette de la rivi\u00e8re Rouge 100 % bois et cuir cru sans fer, coins d\u2019if pour fendre le c\u00e8dre g\u00e9ant, tr\u00e9pans \u00e0 percussion, rail et vapeur."],
        ["5. V\u00eatements & Strates sociales", "Broderies florales m\u00e9tisses en perles, capes tiss\u00e9es d\u2019\u00e9corce de c\u00e8dre jaune, cir\u00e9s de gardiens de phare et familles d\u2019artisans."],
        ["6. Rep\u00e8res anti-anachronisme", "Aucun boulon ni cercle de fer sur une charrette de la rivi\u00e8re Rouge, aucune peinture acrylique vive sur les m\u00e2ts anciens de SGang Gwaay."]
      ],
      pillarsEn: [
        ["1. Food & Table", "Skillet bannock and pemmican on the Prairies, eulachon grease and bentwood-box stews on Haida Gwaii, and soldered polar rations."],
        ["2. Hearth, Heating & Light", "Cast-iron stoves inside lime-washed log homes, oil lamps, Fresnel lighthouse lenses, and bamboo-piped natural gas burners."],
        ["3. Hunting, Fishing & Harvest", "Prairie cart brigades, offshore cod fleets, and 36-foot freighter canoes over Grand Portage."],
        ["4. Tools, Engineering & Transport", "Iron-free wooden Red River carts bound in rawhide, yew wedges splitting giant red cedar, cable-tool percussion rigs, and early steam."],
        ["5. Garments & Social Fabric", "M\u00e9tis floral beadwork, woven yellow-cedar bark cloaks, keepers\u2019 oilskins, and salt-boiling crews."],
        ["6. Anti-Anachronism Guardrails", "Zero iron tires or bolts on a Red River cart, and zero glossy acrylic paint on 19th-century SGang Gwaay poles."]
      ]
    }
  ];

  window.peSelectAmbianceEra = function (idx) {
    activeIdx = idx;
    window.peRenderErasAmbiance();
  };

  window.peJumpEraToGlobe = function (idx) {
    var era = ERAS[idx];
    if (!era) return;
    var g = document.getElementById("globeSection");
    if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
    if (typeof window.applyTypedYear === "function") window.applyTypedYear(era.year);
  };

  window.peRenderErasAmbiance = function () {
    var mount = document.getElementById("eraPillsBar");
    if (!mount) return;
    var isEn = (typeof lang !== "undefined" && lang === "en");
    var kEl = document.getElementById("uiErasKicker");
    var lEl = document.getElementById("uiErasLabel");
    var dEl = document.getElementById("uiErasDesc");
    if (kEl) kEl.textContent = isEn ? "Chronological Landmarks \u00b7 Material Life Codex" : "Rep\u00e8res Chronologiques \u00b7 Codex de Vie Mat\u00e9rielle";
    if (lEl) lEl.textContent = isEn ? "Journey Through the Eras" : "Traverser les \u00c9poques";
    if (dEl) dEl.textContent = isEn
      ? "Choose a vertical era card below to explore its food, hearth & heating, hunting, tools, garments, and anti-anachronism markers."
      : "Choisissez une carte verticale d\u2019\u00e9poque pour explorer son alimentation, son chauffage, sa chasse, ses outils et ses rep\u00e8res v\u00e9rifi\u00e9s.";

    mount.className = "space-y-8";

    // Grille de 5 cartes verticales 9:16 identiques au langage visuel de Nos Derniers Episodes (.pe-vcard)
    var cardsHtml = '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">' + ERAS.map(function (item, idx) {
      var isAct = (idx === activeIdx);
      return (
        '<article onclick="peSelectAmbianceEra(' + idx + ')" class="pe-vcard cursor-pointer group ' + (isAct ? 'pe-era-card-active' : 'opacity-90 hover:opacity-100') + '">' +
          '<img src="' + item.poster + '" alt="' + (isEn ? item.nameEn : item.nameFr) + '" loading="lazy" class="pe-vmedia" />' +
          '<div class="pe-vshade"></div>' +
          '<div class="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-1.5 z-10">' +
            '<span class="px-2 py-0.5 rounded bg-[#0e0906]/88 border border-[#dfc17b]/45 font-engraved text-[9px] uppercase tracking-wider text-[#f3dfb6] truncate">' +
              (isEn ? item.spanEn : item.spanFr) +
            '</span>' +
            (isAct ? '<span class="px-2 py-0.5 rounded bg-[#8b261d] border border-[#fde68a] font-engraved text-[8.5px] font-bold uppercase text-[#fbf4e4]">Ouvert</span>' : '') +
          '</div>' +
          '<div class="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 space-y-1.5 z-10 text-left">' +
            '<p class="font-engraved text-[9.5px] uppercase tracking-[0.16em] text-[#dfc17b] truncate">' + (isEn ? item.regionBadgeEn : item.regionBadgeFr) + '</p>' +
            '<h3 class="font-engraved font-bold text-sm sm:text-base text-[#fbf4e4] leading-snug">' + (isEn ? item.nameEn : item.nameFr) + '</h3>' +
            '<p class="font-editorial italic text-xs text-[#dfd0b5] line-clamp-2 leading-snug">' + (isEn ? item.tagEn : item.tagFr) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join("") + '</div>';

    var cur = ERAS[activeIdx] || ERAS[3];
    var pillars = isEn ? cur.pillarsEn : cur.pillarsFr;

    var thumbsHtml = cur.imgs.map(function (src) {
      return (
        '<div class="relative aspect-[16/10] rounded-lg overflow-hidden border border-[#dfc17b]/35 bg-[#090604]">' +
          '<img src="' + src + '" alt="" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />' +
        '</div>'
      );
    }).join("");

    var pillarsHtml = pillars.map(function (pair, pIdx) {
      var isGuard = (pIdx === 5);
      return (
        '<div class="p-4 rounded-xl border space-y-1.5 ' + (isGuard ? 'bg-[#22110d]/92 border-[#e08b6b]/45' : 'bg-[#170f0a]/92 border-[#dfc17b]/25') + '">' +
          '<div class="font-engraved text-[10.5px] font-bold uppercase tracking-[0.18em] ' + (isGuard ? 'text-[#f8b49a]' : 'text-[#dfc17b]') + '">' + pair[0] + '</div>' +
          '<p class="font-editorial text-[15px] text-[#efe3ce] leading-snug">' + pair[1] + '</p>' +
        '</div>'
      );
    }).join("");

    var detailHtml = (
      '<div class="rounded-2xl bg-[#0e0906]/95 border border-[#dfc17b]/45 p-5 sm:p-8 shadow-2xl space-y-6">' +
        '<div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#dfc17b]/25 pb-4">' +
          '<div class="space-y-1">' +
            '<span class="font-engraved text-[11px] uppercase tracking-[0.24em] text-[#dfc17b]">' + (isEn ? cur.spanEn : cur.spanFr) + ' \u00b7 ' + (isEn ? cur.regionBadgeEn : cur.regionBadgeFr) + '</span>' +
            '<h3 class="font-engraved text-2xl sm:text-3xl font-bold text-[#fbf4e4]">' + (isEn ? cur.nameEn : cur.nameFr) + '</h3>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2.5">' +
            '<a href="#interactiveQuizSection" class="px-4 py-2 rounded-lg bg-[#8b261d] border border-[#dfc17b]/60 font-engraved text-[10.5px] font-bold uppercase tracking-wider text-[#fbf4e4] hover:bg-[#6e1c15]">' +
              (isEn ? 'Test Observations in Quiz \u203a' : 'Tester ces rep\u00e8res au Quiz \u203a') +
            '</a>' +
            '<button type="button" onclick="peJumpEraToGlobe(' + activeIdx + ')" class="px-4 py-2 rounded-lg bg-[#1d130b] border border-[#dfc17b]/55 font-engraved text-[10.5px] font-bold uppercase tracking-wider text-[#f6e0b3] hover:bg-[#2c1d11] cursor-pointer">' +
              '\u2191 ' + (isEn ? 'See on Atlas' : 'Voir sur l\u2019Atlas') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<p class="font-editorial text-lg sm:text-xl text-[#efe3ce] leading-relaxed">' + (isEn ? cur.introEn : cur.introFr) + '</p>' +
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">' + thumbsHtml + '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">' + pillarsHtml + '</div>' +
      '</div>'
    );

    mount.innerHTML = cardsHtml + detailHtml;
  };

  function boot() {
    window.peRenderErasAmbiance();
    window.renderTraverserCodexSection = window.peRenderErasAmbiance;
    var origSetLang = window.setLanguage;
    if (typeof origSetLang === "function" && !origSetLang._peErasV2) {
      var wrapped = function (l) {
        origSetLang(l);
        setTimeout(window.peRenderErasAmbiance, 25);
      };
      wrapped._peErasV2 = true;
      window.setLanguage = wrapped;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 60); });
  } else {
    setTimeout(boot, 60);
  }
})();
;(function(){function m(){var h=document.querySelector('.pe-hearth-backdrop');if(!h||h.querySelector('video'))return;var v=document.createElement('video');v.src='https://pub-42029c87415541e0b48a89ccfd2fa475.r2.dev/ambiance/hearth-candle-loop.mp4';v.autoplay=true;v.loop=true;v.muted=true;v.playsInline=true;v.setAttribute('aria-hidden','true');v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.32;transform:scale(1.08);pointer-events:none;filter:brightness(0.65) contrast(1.08);';h.insertBefore(v,h.firstChild);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',m);else m();setTimeout(m,700);})();
