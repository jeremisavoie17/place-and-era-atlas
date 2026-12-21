/* ==========================================================================
   BASE DE DONNÉES : ESCALES, ÉPOQUES, COLLECTIONS & TEXTES FR/EN
   ========================================================================== */
const PLACES = [
  {
    id: 'villa-deste',
    subjectCode: 'EP-01',
    year: 1550,
    code: 'N°1',
    lat: 41.9639,
    lon: 12.7962,
    unesco: 'UNESCO 1025',
    themeKey: 'prowess',
    secondaryThemes: ["daily"],
    eraKey: 'renaissance',
    baseHearts: 64,
    keywords: 'eau fontaine pompe gravite tivoli italie renaissance orgue hydraulique pression tunnel aniene water fountain pump gravity organ',
    map2dDriveId: 'media/sujets/EP-01/EP01-15-carte-topographique-geographique-ancienn.jpg',
    relief3dDriveId: null,
    shots: [
      { driveId: 'media/sujets/EP-01/EP01-01-cette-medaille-bronze-commemore-cardinal.jpg', code: 'Tivoli · Relief', labelFr: 'Le versant escarpé de Tivoli (1550)', labelEn: 'Steep Slope of Tivoli (1550)' },
      { driveId: 'media/sujets/EP-01/EP01-15-carte-topographique-geographique-ancienn.jpg', code: 'Carte · 1579', labelFr: "Carte ancienne d'Italie (Ortelius, 1579)", labelEn: 'Antique Map of Italy (Ortelius, 1579)' },
      { driveId: 'media/sujets/EP-01/EP01-04-cardinal-commanditaire-contemple-relief.jpg', code: 'Le Cardinal', labelFr: 'Hippolyte II d’Este face au relief abrupt', labelEn: 'Cardinal Ippolito II Facing the Slope' },
      { driveId: 'media/sujets/EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg', code: 'Cento Fontane', labelFr: "L'Allée des Cent Fontaines", labelEn: 'Alley of a Hundred Fountains' },
      { driveId: 'media/sujets/EP-01/EP01-17-architecte-pirro-ligorio-examine-topogra.jpg', code: 'Gravité · Sans pompe', labelFr: 'Grands jets alimentés par la seule gravité', labelEn: 'Grand Jets Powered by Gravity Alone' },
      { driveId: 'media/sujets/EP-01/EP01-29-portrait-grave-michel-montaigne-visiteur.jpg', code: 'Montaigne · 1581', labelFr: 'Michel de Montaigne à Tivoli (1581)', labelEn: 'Michel de Montaigne in Tivoli (1581)' }
    ],
    fr: {
      collection: 'Grandes prouesses humaines',
      eraBadge: 'Renaissance · XVIᵉ s.',
      title: "Villa d'Este",
      location: 'Tivoli, Latium · Italie',
      era: 'Renaissance · v. 1550–1572',
      coordsText: '41° 57′ 47″ N, 12° 47′ 46″ E',
      sampleQuestion: 'Fontaines sans pompe ?',
      centralQuestion: 'Comment faire jaillir, chanter et tonner des centaines de fontaines monumentales sur une colline escarpée sans aucune pompe mécanique ?',
      plateTitle: 'Les jardins suspendus de Tivoli · Récit visuel',
      plateSource: 'Archives visuelles PLACE & ERA · Tivoli, Italie',
      puzzle2dCaption: "Carte d'origine d'Italie (1579) à reconstituer",
      puzzle3dCaption: 'Les jets & cascades de Tivoli en relief 3D',
      narrative: "En 1550, à Tivoli, comment faire jaillir cinq cents fontaines sans une seule pompe électrique ni moteur ? À la tombée du jour sur les hauteurs de Tivoli, l'air brûlant de la campagne romaine cède soudain place à une fraîcheur saisissante. Sous l'ombre dense des grands cyprès, le murmure de cinq cents filets d'eau se mêle au grondement sourd d'une cascade qui fait vibrer la pierre sous les pas. En 1550, le cardinal Hippolyte II d'Este rêvait d'un palais où l'eau ne serait pas un simple décor, mais une présence vivante, musicale et presque magique.",
      atmosphere: 'Imaginez les promeneurs du XVIe siècle gravissant ces escaliers de travertin humides : à chaque palier, une brume fine rafraîchit le visage, la lumière dorée traverse les arcs liquides et, soudain, un orgue de pierre se met à jouer seul au milieu du jardin, porté par le souffle invisible de l’eau.',
      quote: {
        text: "Je n'avais pas vu ailleurs cela : un grand réservoir où l'eau tombe avec un tel bruit qu'on croit entendre des coups de canon, et tout auprès un orgue qui joue de lui-même par la seule force de l'eau et du vent qu'elle chasse.",
        author: 'Michel de Montaigne',
        source: 'Journal de voyage en Italie',
        year: 'Avril 1581'
      },
      context: 'Pour accomplir ce prodige sans aucun moteur, Pirro Ligorio et Tommaso Chiruchi firent percer un tunnel souterrain de 600 mètres à travers la roche afin de dévier la rivière Aniene. Le dénivelé naturel de 50 mètres transforme le poids même de l’eau en une pression silencieuse et éternelle.',
      quiz: [
        { q: "Quelle force naturelle fait jaillir les 500 fontaines de la Villa d'Este ?", options: ['Des pompes à vapeur cachées', 'La gravité et la pente naturelle de la colline', 'Des moulins à vent sur les toits'], answer: 1, explanation: 'Le dénivelé de 50 mètres entre le réservoir supérieur et les terrasses basses crée la pression nécessaire sans moteur.' },
        { q: "Comment l'eau de la rivière Aniene arrive-t-elle jusqu'au sommet du jardin ?", options: ['Par un tunnel souterrain de 600 mètres percé dans la roche', "Par des porteurs d'eau", 'Par la pluie uniquement'], answer: 0, explanation: 'Un conduit souterrain de 600 mètres dévie une partie de la rivière Aniene jusqu’au bassin supérieur.' },
        { q: 'Quel prodige musical a émerveillé Michel de Montaigne en 1581 ?', options: ['Un clavecin en marbre', "La Fontaine de l'Orgue jouant grâce à l'eau et l'air comprimé", 'Une cloche de bronze'], answer: 1, explanation: "La chute d'eau comprime l'air dans une chambre souterraine et fait chanter les tuyaux de l'orgue hydraulique." }
      ],
      worksheet: {
        labels: [
          'Indice 1 : Le tunnel souterrain de ______ mètres qui capte la rivière Aniene.',
          'Indice 2 : Le dénivelé naturel de ____ mètres qui donne sa force aux jets.',
          "Indice 3 : La Fontaine de l'__________ qui produit de la musique grâce à l'eau."
        ],
        geoPrompt: "Repère l'Italie sur le globe et la carte régionale. Quelle grande ville antique se trouve juste à l'ouest de Tivoli ?",
        prompts: [
          'Décris les sensations (sons, fraîcheur, lumière) que l’on ressent en se promenant sous les cyprès de Tivoli.',
          'Pourquoi l’eau jaillit-elle avec plus de puissance tout en bas des terrasses qu’au sommet ?',
          'Si tu devais concevoir un jardin sans électricité aujourd’hui, quelle force naturelle utiliserais-tu ?'
        ]
      },
      resources: [
        { type: 'Récit & Gravures', title: "Les Jardins d'Eau de la Renaissance Italienne", note: "Plonger dans l'art des fontaines, grottes fraîches et théâtres hydrauliques." },
        { type: 'Expérience Curieuse', title: 'Vases communicants & Siphons à la maison', note: "Observer comment la hauteur d'eau crée un jet naturel sans pompe." }
      ]
    },
    en: {
      collection: 'Great Human Feats',
      eraBadge: 'Renaissance · 16th c.',
      title: "Villa d'Este",
      location: 'Tivoli, Lazio · Italy',
      era: 'Renaissance · c. 1550–1572',
      coordsText: '41° 57′ 47″ N, 12° 47′ 46″ E',
      sampleQuestion: 'Fountains without pumps?',
      centralQuestion: 'How can hundreds of monumental fountains shoot, sing, and thunder across a steep hillside without a single mechanical pump?',
      plateTitle: 'Hanging Water Gardens of Tivoli · Visual Story',
      plateSource: 'PLACE & ERA Visual Archives · Tivoli, Italy',
      puzzle2dCaption: 'Original 1579 Antique Map of Italy to reassemble',
      puzzle3dCaption: 'Cascading fountains of Tivoli sculpted in 3D relief',
      narrative: "As dusk settles over the hills of Tivoli, the dry heat of the Roman countryside gives way to a sudden, enveloping coolness. Beneath tall, dark cypresses, the whisper of five hundred water jets blends with the deep thunder of a cascade vibrating beneath your feet. In 1550, Cardinal Ippolito II d'Este envisioned a villa where water would be a living, musical presence.",
      atmosphere: 'Picture 16th-century visitors climbing damp travertine stairs: at every terrace, cool mist brushes their faces, golden light pierces liquid arches, and suddenly a stone organ begins playing on its own, driven by the invisible breath of falling water.',
      quote: {
        text: 'I had never seen the like elsewhere: a great reservoir where water falls with such a roar one thinks of cannon fire, and beside it an organ that plays by itself through the sheer force of water and displaced air.',
        author: 'Michel de Montaigne',
        source: 'Travel Journal in Italy',
        year: 'April 1581'
      },
      context: 'To achieve this wonder without engines, Pirro Ligorio and Tommaso Chiruchi bored a 600-meter tunnel straight through rock to divert the Aniene River. A natural 50-meter elevation drop turns gravity itself into silent, eternal water pressure.',
      quiz: [
        { q: "What natural force powers the 500 fountains of Villa d'Este?", options: ['Hidden steam pumps', 'Gravity and the steep hillside slope', 'Rooftop windmills'], answer: 1, explanation: 'The 50-meter drop between the upper reservoir and lower terraces generates natural hydrostatic pressure.' },
        { q: 'How does water from the Aniene River reach the top of the garden?', options: ['Through a 600-meter rock-cut tunnel', 'By horse-drawn carts', 'From rainwater barrels'], answer: 0, explanation: 'A 600-meter underground conduit diverts river water directly into the upper reservoir.' },
        { q: 'What musical marvel amazed Michel de Montaigne in 1581?', options: ['A marble harpsichord', 'The Water Organ playing automatically via falling water and air', 'A bronze bell'], answer: 1, explanation: 'Falling water compresses air in an underground chamber to sound real organ pipes.' }
      ],
      worksheet: {
        labels: [
          'Clue 1: The ______-meter underground tunnel diverting the Aniene River.',
          'Clue 2: The ____-meter natural elevation drop powering the water jets.',
          'Clue 3: The Water ____________ that plays music using compressed air.'
        ],
        geoPrompt: 'Find Italy on the globe and regional map. Which ancient capital city lies just west of Tivoli?',
        prompts: [
          "Describe the sights, sounds, and cool mist a visitor experiences walking beneath Tivoli's cypresses.",
          'Why do water jets leap higher at the bottom of the terraces than at the top?',
          'If you designed a garden without electricity today, what natural force would you harness?'
        ]
      },
      resources: [
        { type: 'Illustrated Story', title: 'Renaissance Water Gardens of Italy', note: 'Exploring fountains, cool grottoes, and hydraulic wonders.' },
        { type: 'Curious Experiment', title: 'Tabletop Siphons & Gravity Fountains', note: 'See how water height creates natural pressure without pumps.' }
      ]
    }
  },
  {
    id: 'skara-brae',
    subjectCode: 'S-14',
    year: -3100,
    code: 'N°2',
    lat: 59.0486,
    lon: -3.3417,
    unesco: 'UNESCO 514',
    themeKey: 'daily',
    secondaryThemes: ["daily", "forgotten"],
    eraKey: 'neolithic',
    baseHearts: 58,
    keywords: 'skara brae ecosse orcades neolithique maison pierre sans bois mobilier tempete foyer stone house fire neolithic',
    map2dDriveId: 'media/sujets/S-14/S14-01-vue-schematique-implantation-generale-vi.jpg',
    relief3dDriveId: null,
    shots: [
      { driveId: 'media/sujets/S-14/S14-01-vue-schematique-implantation-generale-vi.jpg', code: 'Baie de Skaill', labelFr: 'Le village de pierre face aux vents des Orcades', labelEn: 'Stone Village Facing the Orkney Gales' }
    ],
    fr: {
      collection: 'Vie quotidienne à travers les siècles',
      eraBadge: 'Néolithique · v. 3180 av. J.-C.',
      title: 'Skara Brae',
      location: 'Archipel des Orcades · Écosse',
      era: 'Néolithique · v. 3180–2500 av. J.-C.',
      coordsText: '59° 02′ 55″ N, 3° 20′ 35″ O',
      sampleQuestion: 'Village sous les dunes ?',
      centralQuestion: "À quoi ressemblait l'intimité d'un foyer humain il y a cinq mille ans, lorsque les tempêtes de l'Atlantique balayaient une île sans arbres ?",
      plateTitle: 'Les demeures semi-enterrées de la baie de Skaill · Orcades',
      plateSource: 'Archives visuelles PLACE & ERA · Écosse',
      puzzle2dCaption: 'Carte marine ancienne des îles Orcades & baie de Skaill',
      puzzle3dCaption: 'Intérieur en pierre & foyer de Skara Brae en relief 3D',
      narrative: "Au-dehors, les vagues glacées de l'Atlantique Nord frappent la baie de Skaill et le vent siffle sans relâche sur la lande rase. Mais dès que l'on franchit le couloir bas et couvert menant au cœur de la maison, le tumulte s'éteint : une lueur orangée danse au centre de la pièce, l'odeur chaude de la tourbe qui se consume emplit l'air, et les parois de pierre gardent précieusement la chaleur du foyer.",
      atmosphere: 'Pendant près de cinq millénaires, une épaisse dune de sable a protégé ce village comme une capsule temporelle. En poussant la porte, on découvre une vie étonnamment organisée : un dressoir de pierre dressé face à l’entrée pour exposer les objets précieux, deux lits douillets bordés de dalles et des bassins étanches creusés à même le sol.',
      quote: {
        text: 'Lorsque la grande tempête de 1850 arracha le gazon de la dune de Skerrabra, nous découvrîmes des chambres intactes où les lits, les étagères et les foyers de pierre semblaient attendre le retour de leurs habitants.',
        author: 'William Watt of Skaill',
        source: 'Carnets de fouilles de la baie de Skaill, Orcades',
        year: '1850–1868'
      },
      context: 'Plus ancien que Stonehenge et les pyramides de Gizeh, Skara Brae montre comment une communauté ingénieuse a transformé le grès local en mobilier durable et enfoui ses maisons sous des buttes isolantes pour transformer un climat hostile en refuge chaleureux.',
      quiz: [
        { q: "Quel événement naturel a révélé Skara Brae en 1850 après 5 000 ans d'oubli ?", options: ['Une tempête hivernale qui a arraché la dune de sable', 'Une éruption volcanique', "Le creusement d'un canal"], answer: 0, explanation: 'Les vents violents de 1850 ont dégagé les murs intacts préservés sous le sable de la baie de Skaill.' },
        { q: 'Pourquoi les lits, étagères et coffres sont-ils entièrement faits en pierre ?', options: ["Parce qu'il n'y avait presque pas d'arbres sur les îles Orcades", "Parce que le bois coûtait trop cher à importer d'Égypte", 'Pour résister aux tremblements de terre'], answer: 0, explanation: 'Les habitants ont utilisé le grès local qui se débite naturellement en dalles régulières.' },
        { q: 'Comment les voisins se rendaient-ils visite sans affronter le vent glacial ?', options: ['Par des couloirs de pierre couverts reliant les maisons', 'En barque souterraine', 'Par des ponts suspendus'], answer: 0, explanation: 'Tout le village était relié par des passages bas et abrités des intempéries.' }
      ],
      worksheet: {
        labels: [
          "Indice 1 : Le ______________ en dalles de grès placé face à l'entrée.",
          'Indice 2 : Le __________ central où brûlait la tourbe pour éclairer et chauffer.',
          "Indice 3 : Les passages ____________ qui reliaient les maisons à l'abri du vent."
        ],
        geoPrompt: "Repère l'archipel des Orcades tout au nord de l'Écosse, battu par l'océan Atlantique.",
        prompts: [
          'Imagine une soirée d’hiver à Skara Brae autour du foyer : quels sons et quelles odeurs perçois-tu ?',
          'Pourquoi le mobilier en pierre nous permet-il aujourd’hui de comprendre la vie quotidienne du Néolithique ?',
          'Quelles astuces les bâtisseurs ont-ils trouvées pour garder la chaleur sans chauffage moderne ?'
        ]
      },
      resources: [
        { type: 'Voyage dans le Temps', title: 'Il y a 5 000 ans : la vie quotidienne au Néolithique', note: "Découvrir l'artisanat, la poterie et les villages des premières îles du Nord." },
        { type: 'Observation', title: "Comparer l'habitat d'hier et d'aujourd'hui", note: "Repérer les éléments essentiels d'une maison confortable." }
      ]
    },
    en: {
      collection: 'Daily Life Across the Centuries',
      eraBadge: 'Neolithic · c. 3180 BCE',
      title: 'Skara Brae',
      location: 'Orkney Archipelago · Scotland',
      era: 'Neolithic · c. 3180–2500 BCE',
      coordsText: '59° 02′ 55″ N, 3° 20′ 35″ W',
      sampleQuestion: 'Village buried under dunes?',
      centralQuestion: 'What did the warmth and intimacy of home feel like five thousand years ago when North Atlantic gales swept across a treeless island?',
      plateTitle: 'Earth-Sheltered Dwellings of the Bay of Skaill · Orkney',
      plateSource: 'PLACE & ERA Visual Archives · Scotland',
      puzzle2dCaption: 'Antique nautical chart of the Orkney Islands & Bay of Skaill',
      puzzle3dCaption: 'Stone hearth & chamber of Skara Brae in 3D relief',
      narrative: "Outside, icy North Atlantic rollers crash onto the Bay of Skaill while wind howls across bare moorland. Yet the moment you duck through the low, roofed stone passage into the heart of the house, the roar fades: an amber glow dances at the center of the room, the warm scent of burning peat fills the air, and thick stone walls hold the hearth's heat.",
      atmosphere: 'For nearly five millennia, a deep sand dune sealed this village like a time capsule. Stepping inside reveals an astonishingly thoughtful home: a tiered stone dresser facing the doorway, two cozy stone-framed beds, and watertight floor tanks.',
      quote: {
        text: "When the great storm of 1850 stripped the turf from the sandhill of Skerrabra, we uncovered intact chambers where stone beds, dressers, and hearths seemed to await their owners' return.",
        author: 'William Watt of Skaill',
        source: 'Excavation Notebooks of the Bay of Skaill, Orkney',
        year: '1850–1868'
      },
      context: 'Older than Stonehenge and the Pyramids of Giza, Skara Brae shows how an inventive community split local sandstone into crisp furniture and nestled their homes into insulating earth mounds.',
      quiz: [
        { q: 'What natural event uncovered Skara Brae in 1850 after 5,000 years?', options: ['A fierce winter storm that stripped away the sand dune', 'A volcanic eruption', 'Digging a railway tunnel'], answer: 0, explanation: 'The 1850 storm peeled back the turf and sand that had preserved the village for millennia.' },
        { q: 'Why are the beds, shelves, and boxes made entirely of stone?', options: ['Timber was scarce on the windswept Orkney islands', 'Stone was lighter than wood', 'To keep out desert sand'], answer: 0, explanation: 'Builders split local sandstone into flat slabs to craft durable indoor furniture.' },
        { q: 'How did villagers visit neighbors without braving freezing gales?', options: ['Through roofed stone passageways linking the homes', 'By underground boats', 'Across rope bridges'], answer: 0, explanation: 'Covered stone alleys connected the dwellings beneath the insulating mound.' }
      ],
      worksheet: {
        labels: [
          'Clue 1: The tiered sandstone ______________ facing the doorway.',
          'Clue 2: The central square __________ where peat burned for warmth and light.',
          'Clue 3: The roofed stone ____________ linking neighboring houses.'
        ],
        geoPrompt: 'Find the Orkney Archipelago off northern Scotland, where the Atlantic meets the North Sea.',
        prompts: [
          'Imagine a winter evening inside Skara Brae beside the hearth: what sounds and scents surround you?',
          'Why is stone furniture such a remarkable window into Neolithic family life?',
          'How did builders trap warmth inside their homes without modern insulation?'
        ]
      },
      resources: [
        { type: 'Time Travel', title: '5,000 Years Ago: Inside Neolithic Villages', note: 'Exploring early island life, pottery, and community.' },
        { type: 'Observation', title: 'Comparing Ancient & Modern Homes', note: 'What makes a dwelling cozy, safe, and welcoming?' }
      ]
    }
  },
  {
    id: 'rani-ki-vav',
    subjectCode: 'EP-02',
    year: 1063,
    code: 'N°3',
    lat: 23.8589,
    lon: 72.1017,
    unesco: 'UNESCO 922',
    themeKey: 'prowess',
    secondaryThemes: ["myths", "daily"],
    eraKey: 'medieval',
    baseHearts: 51,
    keywords: 'puits souterrain mousson inde gujarat patan escalier sculpture rani ki vav stepwell underground water',
    map2dDriveId: 'media/sujets/EP-02/EP02-01-carte-historique-detaillee-province-guze.jpg',
    relief3dDriveId: null,
    shots: [],
    fr: {
      collection: 'Grandes prouesses humaines',
      eraBadge: 'Inde Solanki · XIᵉ s.',
      title: 'Rani-ki-Vav (Le Puits de la Reine)',
      location: 'Patan, Gujarat · Inde',
      era: 'Dynastie Solanki · XIe siècle',
      coordsText: '23° 51′ 32″ N, 72° 06′ 06″ E',
      sampleQuestion: 'Temple souterrain en Inde ?',
      centralQuestion: "Pourquoi creuser et sculpter un sanctuaire inversé sur sept niveaux sous la terre plutôt que d'ériger une tour vers le ciel ?",
      plateTitle: 'Les galeries souterraines sculptées de Patan · Gujarat',
      plateSource: 'Archives architecturales PLACE & ERA · Patan, Inde',
      puzzle2dCaption: 'Carte ancienne du Gujarat & fleuve Sarasvati',
      puzzle3dCaption: 'Les sept paliers souterrains de Patan en relief 3D',
      narrative: "Sous le soleil éclatant des plaines du Gujarat, la chaleur semble faire trembler l'horizon. Mais dès que l'on franchit les premières marches de Rani-ki-Vav, la lumière se fait douce, bleutée, et l'air baisse de plusieurs degrés. À chaque palier descendu vers les profondeurs, le silence s'épaissit et des centaines de visages sculptés dans le grès ocre émergent de la pénombre.",
      atmosphere: "Au XIe siècle, ce puits à degrés n'était pas seulement une réserve vitale d'eau de mousson : c'était un lieu de rencontre frais, paisible et sacré où l'écho des pas et le tintement des cruches accompagnaient la descente vers le miroir d'eau calme tout au fond du puits.",
      quote: {
        text: 'À Patan, la reine Udayamati fit bâtir un puits à degrés qui surpasse en splendeur le Sahasralinga : les eaux y sont fraîches comme le nectar et ses galeries peuplées de dieux semblent soutenir la terre elle-même.',
        author: 'Merutunga Acharya',
        source: 'Prabandha-Chintamani',
        year: '1304'
      },
      context: "Long de 64 mètres et profond de 27 mètres, cet édifice souterrain en sept paliers protège l'eau de l'évaporation tout en utilisant ses colonnades sculptées pour retenir la poussée des terres environnantes.",
      quiz: [
        { q: 'Pourquoi Rani-ki-Vav est-il creusé profondément sous la surface ?', options: ["Pour garder l'eau fraîche à l'ombre et éviter l'évaporation", 'Pour se cacher des orages', 'Pour extraire du fer'], answer: 0, explanation: "Dans le climat chaud du Gujarat, l'ombre souterraine préserve l'eau précieuse de la mousson." },
        { q: "Combien de niveaux d'escaliers et de galeries descendent vers l'eau ?", options: ['Deux niveaux', 'Sept niveaux sculptés', 'Un seul grand toboggan'], answer: 1, explanation: "Sept paliers permettent d'accéder facilement à l'eau quel que soit son niveau selon la saison." },
        { q: "Qui a fait édifier ce chef-d'œuvre au XIe siècle ?", options: ['La reine Udayamati', 'Alexandre le Grand', "L'empereur Hadrien"], answer: 0, explanation: 'La reine Udayamati le commanda vers 1063 en mémoire du roi Bhima Ier.' }
      ],
      worksheet: {
        labels: [
          'Indice 1 : Un monument souterrain long de ____ mètres et profond de ____ mètres.',
          'Indice 2 : Les ____ paliers de galeries ornées de plus de 500 sculptures.',
          "Indice 3 : L'eau de la ____________ conservée au frais sous la terre."
        ],
        geoPrompt: "Localise l'État du Gujarat à l'ouest de l'Inde, près du tropique du Cancer.",
        prompts: [
          "Décris le contraste entre la chaleur de la plaine en surface et l'ambiance au fond des galeries.",
          'Comment les escaliers en paliers facilitent-ils la vie des habitants lorsque le niveau de l’eau monte ou baisse ?',
          'Pourquoi les sculptures sont-elles restées si nettes pendant près de mille ans ?'
        ]
      },
      resources: [
        { type: 'Atlas & Récits', title: "Les Puits à Degrés et Merveilles de l'Inde", note: "Explorer l'architecture de l'eau et de l'ombre au Gujarat." },
        { type: 'Carnet de Croquis', title: 'Motifs géométriques et frises sculptées', note: 'Observer la symétrie des galeries souterraines.' }
      ]
    },
    en: {
      collection: 'Great Human Feats',
      eraBadge: 'Solanki India · 11th c.',
      title: "Rani-ki-Vav (The Queen's Stepwell)",
      location: 'Patan, Gujarat · India',
      era: 'Solanki Dynasty · 11th Century',
      coordsText: '23° 51′ 32″ N, 72° 06′ 06″ E',
      sampleQuestion: 'Underground temple in India?',
      centralQuestion: 'Why excavate and sculpt an inverted sanctuary seven levels beneath the earth instead of raising a tower toward the sky?',
      plateTitle: 'Subterranean Sculpted Galleries of Patan · Gujarat',
      plateSource: 'PLACE & ERA Visual Archives · Patan, India',
      puzzle2dCaption: 'Antique map fragment of Gujarat & Sarasvati River',
      puzzle3dCaption: 'Seven subterranean gallery tiers in 3D relief',
      narrative: 'Under the blazing sun of the Gujarat plains, heat shimmers across the horizon. Yet the moment you step down into Rani-ki-Vav, daylight softens to a cool twilight and the air drops by several degrees. With every descending terrace, silence deepens and hundreds of figures carved in warm sandstone emerge from the shadows.',
      atmosphere: 'In the 11th century, this stepwell was far more than a vital monsoon reservoir: it was a tranquil, shaded gathering place where echoing footsteps and the chime of water jars accompanied visitors down to the still mirror of water below.',
      quote: {
        text: 'At Patan, Queen Udayamati built a stepwell surpassing the Sahasralinga in splendor: its waters are cool as nectar, and its galleries crowded with deities seem to hold up the earth itself.',
        author: 'Merutunga Acharya',
        source: 'Prabandha-Chintamani',
        year: '1304'
      },
      context: 'Measuring 64 meters long and 27 meters deep, this seven-tiered subterranean monument shields water from evaporation while its pillared pavilions brace the surrounding earth.',
      quiz: [
        { q: 'Why was Rani-ki-Vav carved deep below ground level?', options: ['To keep monsoon water cool in the shade and prevent evaporation', 'To hide from thunderstorms', 'To mine iron ore'], answer: 0, explanation: 'In semi-arid Gujarat, shaded underground chambers protect precious water from heat.' },
        { q: 'How many stepped levels descend toward the water shaft?', options: ['Two levels', 'Seven sculpted levels', 'One steep slide'], answer: 1, explanation: 'Seven levels allow easy access to water regardless of seasonal water-table shifts.' },
        { q: 'Who commissioned this masterpiece in the 11th century?', options: ['Queen Udayamati', 'Alexander the Great', 'Emperor Hadrian'], answer: 0, explanation: 'Queen Udayamati commissioned it around 1063 in memory of King Bhima I.' }
      ],
      worksheet: {
        labels: [
          'Clue 1: A subterranean monument ____ meters long and ____ meters deep.',
          'Clue 2: The ____ gallery levels adorned with over 500 sculptures.',
          'Clue 3: Seasonal ____________ water kept cool below the surface.'
        ],
        geoPrompt: 'Find Gujarat in western India, right along the Tropic of Cancer.',
        prompts: [
          'Contrast the bright heat above ground with the cool, quiet atmosphere inside the galleries.',
          'How do stepped landings help villagers reach water whether the water level is high or low?',
          'Why did the carvings remain so crisp for nearly a thousand years?'
        ]
      },
      resources: [
        { type: 'Atlas & Stories', title: 'Stepwells & Water Palaces of India', note: 'Discovering subterranean architecture and monsoon wisdom.' },
        { type: 'Sketchbook', title: 'Symmetry & Stone Reliefs of Patan', note: 'Observe repeating architectural patterns.' }
      ]
    }
  },
  {
    id: 'nan-madol',
    subjectCode: 'S-04',
    year: 1280,
    code: 'N°4',
    lat: 6.8444,
    lon: 158.3356,
    unesco: 'UNESCO 1503',
    themeKey: 'prowess',
    secondaryThemes: ["forgotten", "prowess"],
    eraKey: 'medieval',
    baseHearts: 49,
    keywords: 'nan madol pacifique micronesie pohnpei basalte ilots venise lagons pierre megalithe pacific basalt islands',
    map2dDriveId: 'media/sujets/S-04/S04-01-schema-topographique-illustrant-implanta.jpg',
    relief3dDriveId: null,
    shots: [],
    fr: {
      collection: 'Grandes prouesses humaines',
      eraBadge: 'Dynastie Saudeleur · XIIIᵉ s.',
      title: 'Nan Madol',
      location: 'Île de Pohnpei · Micronésie',
      era: 'Dynastie Saudeleur · v. 1200–1500',
      coordsText: '6° 50′ 41″ N, 158° 20′ 06″ E',
      sampleQuestion: 'Cité de basalte sur lagon ?',
      centralQuestion: 'Comment une société insulaire isolée au milieu du Pacifique a-t-elle érigé 92 îlots artificiels avec des colonnes de basalte pesant des dizaines de tonnes ?',
      plateTitle: 'Les enceintes de basalte noir sur le récif de Pohnpei',
      plateSource: 'Archives visuelles PLACE & ERA · Micronésie',
      puzzle2dCaption: 'Carte marine ancienne du récif de Pohnpei & canaux',
      puzzle3dCaption: 'Les murailles de basalte de Nan Douwas en relief 3D',
      narrative: "À marée haute, les pirogues glissent silencieusement entre d'immenses murailles de pierre sombre qui semblent surgir directement des eaux turquoise du lagon. Le clapotis régulier des vagues contre le récif corallien et le bruissement de la mangrove accompagnent la découverte de Nan Madol, cité cérémonielle posée entre terre et océan.",
      atmosphere: 'Nul mortier ne lie ces immenses prismes de basalte empilés comme des troncs d’arbres géants : seule la gravité, l’équilibre parfait des pierres et la patience de générations entières ont permis de dresser cette « Venise du Pacifique » au bout du monde.',
      quote: {
        text: 'Ces murailles cyclopéennes dressées au milieu des flots sont faites de prismes de basalte empilés comme des bûches de bois géantes ; aucune tradition locale ne mentionne de machines, seulement la patience de générations entières.',
        author: 'Johann Stanislaus Kubary',
        source: 'Die Ruinen von Nanmatal auf der Insel Ponape',
        year: '1874'
      },
      context: "Les colonnes volcaniques, certaines pesant jusqu'à 50 tonnes, ont été acheminées sur plus de 25 kilomètres depuis l'autre versant de l'île sur des radeaux portés par la marée.",
      quiz: [
        { q: 'Pourquoi surnomme-t-on Nan Madol la « Venise du Pacifique » ?', options: ['Ses 92 îlots artificiels sont séparés par des canaux marins', 'Elle est située en Méditerranée', 'Ses toits sont en verre'], answer: 0, explanation: 'Un réseau de canaux navigables relie les 92 plateformes bâties sur le récif.' },
        { q: 'Quelle roche volcanique forme les murailles empilées en rondins ?', options: ['Des prismes naturels de basalte', 'De la craie blanche', 'Du grès rose'], answer: 0, explanation: 'Les colonnes hexagonales de basalte s’emboîtent en couches croisées sans mortier.' },
        { q: 'Comment ces pierres géantes ont-elles atteint le récif ?', options: ['Transportées sur des radeaux en profitant des marées', 'Par chemin de fer', 'Par dirigeable'], answer: 0, explanation: 'Les bâtisseurs utilisaient la flottabilité des radeaux à marée haute le long du lagon.' }
      ],
      worksheet: {
        labels: [
          'Indice 1 : ____ îlots artificiels construits sur le récif corallien.',
          'Indice 2 : Des prismes de ____________ empilés en rondins sans mortier.',
          'Indice 3 : Des ____________ marins navigables à marée haute.'
        ],
        geoPrompt: "Trouve l'île de Pohnpei dans l'océan Pacifique (Micronésie), juste au nord de l'Équateur.",
        prompts: [
          'Imagine la traversée en pirogue entre les hautes murailles de basalte noir de Nan Douwas.',
          'Comment la marée haute aidait-elle à déplacer et déposer des blocs de plusieurs tonnes ?',
          'Pourquoi la forme naturelle à six faces du basalte est-elle si pratique pour bâtir sans ciment ?'
        ]
      },
      resources: [
        { type: 'Exploration Océanienne', title: 'Les Grands Bâtisseurs du Pacifique', note: 'Découvrir les savoirs maritimes et architecturaux de Micronésie.' },
        { type: "Défi d'Équilibre", title: 'Empiler sans colle ni mortier', note: 'Tester comment le poids et le croisement stabilisent un mur.' }
      ]
    },
    en: {
      collection: 'Great Human Feats',
      eraBadge: 'Saudeleur Dynasty · 13th c.',
      title: 'Nan Madol',
      location: 'Pohnpei Island · Micronesia',
      era: 'Saudeleur Dynasty · c. 1200–1500',
      coordsText: '6° 50′ 41″ N, 158° 20′ 06″ E',
      sampleQuestion: 'Basalt city on a lagoon?',
      centralQuestion: 'How did an isolated Pacific island society raise 92 artificial islets using columnar basalt logs weighing tens of tons?',
      plateTitle: 'Black Basalt Enclosures on the Reef of Pohnpei',
      plateSource: 'PLACE & ERA Visual Archives · Micronesia',
      puzzle2dCaption: "Antique nautical chart of Pohnpei's reef & canals",
      puzzle3dCaption: 'Black basalt enclosures of Nan Douwas in 3D relief',
      narrative: 'At high tide, canoes glide silently between towering walls of dark stone rising straight from turquoise lagoon waters. The gentle lap of waves against the coral reef and the rustle of coastal mangroves set the rhythm of Nan Madol, a ceremonial city suspended between land and ocean.',
      atmosphere: "Not a drop of mortar binds these massive basalt prisms stacked like giant timber logs—only gravity, careful balance, and the patient teamwork of generations raised this 'Venice of the Pacific.'",
      quote: {
        text: 'These cyclopean walls rising amid the waves are built of basalt prisms stacked like giant wooden logs; local tradition speaks of no engines, only the patience of whole generations.',
        author: 'Johann Stanislaus Kubary',
        source: 'Die Ruinen von Nanmatal auf der Insel Ponape',
        year: '1874'
      },
      context: 'Quarried over 25 kilometers away across the volcanic island, stones weighing up to 50 tons were floated along the reef on rafts timed with the tides.',
      quiz: [
        { q: "Why is Nan Madol called the 'Venice of the Pacific'?", options: ['Its 92 artificial islets are linked by tidal canals', 'It sits in the Mediterranean', 'Its roofs are made of glass'], answer: 0, explanation: 'Canals separate the 92 stone platforms built over the shallow reef.' },
        { q: 'What volcanic stone forms the log-like walls?', options: ['Natural columnar basalt prisms', 'White chalk', 'Pink sandstone'], answer: 0, explanation: 'Hexagonal basalt columns stack in alternating courses with zero mortar.' },
        { q: 'How did massive stones reach the reef?', options: ['Floated on rafts using tidal buoyancy', 'By steam train', 'By airship'], answer: 0, explanation: 'Builders used rafts along the lagoon at high tide to transport heavy basalt logs.' }
      ],
      worksheet: {
        labels: [
          'Clue 1: ____ artificial islets constructed over the coral reef.',
          'Clue 2: Columnar ____________ logs cross-stacked without mortar.',
          'Clue 3: Tidal ____________ connecting the royal enclosures.'
        ],
        geoPrompt: 'Locate Pohnpei Island in the western Pacific Ocean (Micronesia), just north of the Equator.',
        prompts: [
          'Picture paddling a canoe between the towering black basalt walls of Nan Douwas.',
          'How did high tide help workers float and position multi-ton stones?',
          'Why do naturally flat-sided basalt prisms stack so well without mortar?'
        ]
      },
      resources: [
        { type: 'Oceanic Exploration', title: 'Master Builders & Navigators of the Pacific', note: 'Discovering Micronesian architecture and sea craft.' },
        { type: 'Balance Challenge', title: 'Mortar-Free Stacking Experiment', note: 'See how alternating layers create stability.' }
      ]
    }
  },
  {
    id: 'ani',
    subjectCode: 'S-03',
    year: 1001,
    code: 'N°5',
    lat: 40.5075,
    lon: 43.5728,
    unesco: 'UNESCO 1518',
    themeKey: 'civilizations',
    secondaryThemes: ["forgotten", "resources", "myths"],
    eraKey: 'medieval',
    baseHearts: 45,
    keywords: 'ani turquie armenie route de la soie cathedrale arcs brises gothique trdat tuf silk road pointed arches',
    map2dDriveId: 'media/sujets/S-03/S03-08-artisans-travaillent-echafaudage-bois-or.jpg',
    relief3dDriveId: null,
    shots: [],
    fr: {
      collection: 'Civilisations',
      eraBadge: 'Arménie Bagratide · Xᵉ–XIᵉ s.',
      title: "Les Ruines d'Ani",
      location: 'Province de Kars · Turquie',
      era: 'Apogée Bagratide · Xe–XIe siècles',
      coordsText: '40° 30′ 27″ N, 43° 34′ 22″ E',
      sampleQuestion: 'Cité silencieuse de la Soie ?',
      centralQuestion: "Comment une métropole de plus de cent mille habitants sur la Route de la Soie a-t-elle pu devenir une cité silencieuse au bord d'une gorge ?",
      plateTitle: "Les remparts de tuf rouge et la cathédrale sur le plateau d'Ani",
      plateSource: "Archives visuelles PLACE & ERA · Hauts plateaux d'Anatolie",
      puzzle2dCaption: "Carte ancienne des caravanes d'Anatolie & Caucase",
      puzzle3dCaption: "Les arcs brisés de la cathédrale d'Ani en relief 3D",
      narrative: "Sur ce vaste plateau balayé par le vent des hautes terres, seules les hautes herbes dorées ondulent désormais entre les coupoles de pierre rose et ocre. Pourtant, autour de l'an mil, les rues d'Ani résonnaient des langues des marchands venus de Byzance, de Perse et d'Asie centrale, chargés de soieries, d'épices et de manuscrits enluminés.",
      atmosphere: "En pénétrant dans la grande cathédrale achevée en 1001, le regard est aussitôt aspiré vers le haut par l'élancement vertigineux de ses arcs brisés : l'architecte Trdat venait d'inventer, avec un siècle d'avance, la grâce lumineuse de l'art gothique.",
      quote: {
        text: "L'architecte Trdat, homme sage et habile entre tous, éleva à Ani une cathédrale d'une hauteur prodigieuse, aux voûtes audacieuses et aux piliers élancés, qui fit l'admiration de tous les peuples.",
        author: 'Stépanos Taronetsi (Asoghik)',
        source: 'Histoire universelle, Livre III',
        year: 'v. 1004'
      },
      context: 'Défendue par des falaises abruptes et des remparts doubles en tuf volcanique, la « ville aux mille et une églises » fut abandonnée progressivement après les invasions, le déplacement des routes caravanières et le séisme de 1319.',
      quiz: [
        { q: "Quelle audace architecturale l'architecte Trdat a-t-il réalisée à Ani dès 1001 ?", options: ['Des arcs brisés et piliers élancés annonçant le style gothique', 'Un toit en verre', 'Une pyramide de bois'], answer: 0, explanation: "La cathédrale d'Ani maîtrise les arcs brisés plus d'un siècle avant les cathédrales d'Europe occidentale." },
        { q: "Quelle grande route commerciale faisait la richesse d'Ani ?", options: ['La Route de la Soie', "La route de l'Ambre baltique", 'Le canal de Suez'], answer: 0, explanation: 'Ani était une étape incontournable des caravanes entre Orient et Occident.' },
        { q: 'Quelle pierre volcanique donne à Ani ses teintes chaudes rouges et noires ?', options: ['Le tuf volcanique', 'Le marbre bleu', 'Le granit blanc'], answer: 0, explanation: 'Le tuf des hauts plateaux se sculpte avec finesse et offre des couleurs variées.' }
      ],
      worksheet: {
        labels: [
          'Indice 1 : Les ________ brisés de la cathédrale achevée en 1001.',
          "Indice 2 : L'architecte __________ qui a conçu ses voûtes audacieuses.",
          'Indice 3 : La Route de la ________ qui traversait cette métropole.'
        ],
        geoPrompt: "Repère Ani à l'extrême est de la Turquie, au bord de la gorge frontalière avec l'Arménie.",
        prompts: [
          "Imagine l'animation d'Ani en l'an 1000 comparée au silence du plateau aujourd'hui.",
          'Pourquoi les arcs brisés permettent-ils de bâtir plus haut et plus léger que les arcs ronds ?',
          'Quels trésors transportaient les caravanes sur la Route de la Soie ?'
        ]
      },
      resources: [
        { type: 'Atlas des Caravanes', title: 'Villes et Trésors de la Route de la Soie', note: "Suivre les marchands et bâtisseurs entre Byzance et l'Asie." },
        { type: 'Atelier Dessin', title: 'Tracer un arc en plein cintre et un arc brisé', note: 'Comprendre la géométrie des voûtes.' }
      ]
    },
    en: {
      collection: 'Civilizations',
      eraBadge: 'Bagratid Armenia · 10th–11th c.',
      title: 'The Ruins of Ani',
      location: 'Kars Province · Turkey',
      era: 'Bagratid Golden Age · 10th–11th C.',
      coordsText: '40° 30′ 27″ N, 43° 34′ 22″ E',
      sampleQuestion: 'Silent Silk Road city?',
      centralQuestion: 'How did a Silk Road metropolis of over a hundred thousand people become a silent city perched beside a highland gorge?',
      plateTitle: 'Red Tuff Ramparts & Cathedral on the Plateau of Ani',
      plateSource: 'PLACE & ERA Visual Archives · Anatolian Highlands',
      puzzle2dCaption: 'Antique caravan map of Anatolia & the Akhourian Gorge',
      puzzle3dCaption: 'Pointed arches of Ani Cathedral in 3D relief',
      narrative: "Across this wide highland plateau swept by mountain winds, tall golden grasses now ripple between domes of rose and ochre stone. Yet around the year 1000, Ani's streets buzzed with merchants from Byzantium, Persia, and Central Asia trading silks, spices, and illuminated manuscripts.",
      atmosphere: 'Stepping inside the great cathedral completed in 1001, your eyes are drawn upward by soaring pointed arches: master architect Trdat had anticipated the airy grace of European Gothic architecture by more than a century.',
      quote: {
        text: 'The architect Trdat, wise and skillful above all men, raised in Ani a cathedral of prodigious height, with daring vaults and slender piers that drew the admiration of all peoples.',
        author: 'Stepanos Taronetsi (Asoghik)',
        source: 'Universal History, Book III',
        year: 'c. 1004'
      },
      context: "Guarded by sheer gorges and double walls of volcanic tuff, the 'City of a Thousand and One Churches' gradually emptied following invasions, shifting trade routes, and the 1319 earthquake.",
      quiz: [
        { q: 'What architectural breakthrough did Trdat achieve at Ani in 1001 CE?', options: ['Pointed arches and clustered piers anticipating Gothic style', 'A glass dome', 'A wooden pyramid'], answer: 0, explanation: 'Ani Cathedral mastered pointed arches over a century before Western European cathedrals.' },
        { q: 'Which famous trade network enriched Ani?', options: ['The Silk Road', 'The Baltic Amber Road', 'The Erie Canal'], answer: 0, explanation: 'Ani thrived at a major Silk Road crossroads between East and West.' },
        { q: 'What local stone gives Ani its warm red and black hues?', options: ['Volcanic tuff', 'Blue marble', 'White chalk'], answer: 0, explanation: 'Highland volcanic tuff is easy to carve and rich in natural mineral colors.' }
      ],
      worksheet: {
        labels: [
          'Clue 1: Pointed ____________ inside the cathedral completed in 1001.',
          'Clue 2: Master architect __________ who engineered its daring vaults.',
          'Clue 3: The ________ Road trade route passing through the city.'
        ],
        geoPrompt: 'Find Ani in eastern Turkey, overlooking the gorge bordering Armenia.',
        prompts: [
          'Contrast the bustling streets of Ani in 1000 CE with the quiet plateau today.',
          'Why do pointed arches carry weight higher and lighter than round arches?',
          'What goods and stories traveled along the Silk Road?'
        ]
      },
      resources: [
        { type: 'Caravan Atlas', title: 'Cities & Crossroads of the Silk Road', note: 'Following travelers between Byzantium and Central Asia.' },
        { type: 'Geometry Sketch', title: 'Drawing Round vs. Pointed Arches', note: 'Explore how arch shape directs stone weight.' }
      ]
    }
  },
  {
    id: 'cahokia',
    subjectCode: 'S-05',
    year: 1150,
    code: 'N°6',
    lat: 38.6551,
    lon: -90.0618,
    unesco: 'UNESCO 198',
    themeKey: 'civilizations',
    secondaryThemes: ["forgotten", "resources"],
    eraKey: 'medieval',
    baseHearts: 47,
    keywords: 'cahokia amerique mississippi pyramide terre tertre monks mound illinois paniers soleil earth pyramid',
    map2dDriveId: 'media/sujets/S-05/S05-01-extraction-manuelle-terre-edification-te.jpg',
    relief3dDriveId: null,
    shots: [],
    fr: {
      collection: 'Civilisations',
      eraBadge: 'Ère mississippienne · XIᵉ–XIIᵉ s.',
      title: 'Les Tertres de Cahokia',
      location: 'Illinois · États-Unis',
      era: 'Civilisation du Mississippi · v. 1050–1350',
      coordsText: '38° 39′ 14″ N, 90° 03′ 43″ O',
      sampleQuestion: 'Pyramide de terre géante ?',
      centralQuestion: 'Comment une cité nord-américaine sans roue ni bêtes de somme a-t-elle érigé une pyramide de terre plus vaste à sa base que celle de Khéops ?',
      plateTitle: 'Le Tertre des Moines (Monks Mound) & la grande esplanade du Mississippi',
      plateSource: 'Archives visuelles PLACE & ERA · Vallée du Mississippi',
      puzzle2dCaption: 'Carte ancienne de la vallée du Mississippi',
      puzzle3dCaption: 'Les quatre terrasses de Monks Mound en relief 3D',
      narrative: "Au lever du soleil sur la grande plaine du Mississippi, les premiers rayons frappent le sommet d'une colline monumentale à quatre terrasses d'où s'élève la fumée des feux cérémoniels. Au XIIe siècle, Cahokia rassemblait près de vingt mille habitants autour de places vibrantes, de marchés fluviaux et d'un grand cercle de poteaux de cèdre alignés sur les saisons.",
      atmosphere: 'Sans aucune roue ni animal de trait, des milliers de femmes et d’hommes ont façonné cette montagne sacrée panier après panier, tissant dans la terre même une mémoire collective tournée vers le soleil et le fleuve.',
      quote: {
        text: "À la vue de cette stupéfiante pyramide de terre s'élevant au-dessus de la plaine du Mississippi, je fus frappé d'étonnement : aucune main-d'œuvre ordinaire n'aurait pu ériger un tel monument sans une cité populeuse et ordonnée.",
        author: 'Henry Marie Brackenridge',
        source: 'Views of Louisiana (Lettre à Thomas Jefferson)',
        year: '1814'
      },
      context: "Plus de 600 000 mètres cubes de terre ont été assemblés en alternant des couches drainantes de sable et des strates d'argile imperméable pour stabiliser cet édifice haut de 30 mètres.",
      quiz: [
        { q: 'Comment les 600 000 m³ de terre de Monks Mound ont-ils été transportés ?', options: ["Dans des paniers tressés portés à dos d'homme", 'Par des chariots à roues', 'Par des chevaux'], answer: 0, explanation: 'Les bâtisseurs ont transporté la terre panier par panier à la force des bras.' },
        { q: "Pourquoi alterner des couches de sable et des couches d'argile à l'intérieur du tertre ?", options: ["Pour drainer l'eau de pluie et garder la colline stable", 'Pour cacher des trésors', 'Pour refroidir le sol'], answer: 0, explanation: "Cette ingénierie des sols évite que l'humidité du Mississippi ne fasse glisser l'édifice." },
        { q: 'À quoi servait le grand cercle de poteaux en bois (Woodhenge) ?', options: ['À observer les levers du soleil et les saisons', 'À attacher des bateaux', 'À sécher le linge'], answer: 0, explanation: "C'était un calendrier solaire marquant les équinoxes et les solstices." }
      ],
      worksheet: {
        labels: [
          'Indice 1 : Une pyramide de terre à ____ terrasses haute de 30 mètres.',
          'Indice 2 : 600 000 m³ transportés dans des ____________ tressés.',
          "Indice 3 : L'alternance de strates d'__________ et de sable drainant."
        ],
        geoPrompt: 'Repère la vallée du Mississippi en Illinois, juste en face de Saint-Louis.',
        prompts: [
          'Imagine la vue depuis le sommet de Monks Mound au lever du soleil sur la cité de Cahokia.',
          "Pourquoi l'organisation collective était-elle essentielle pour bâtir un tel monument sans machines ?",
          'Comment les peuples anciens suivaient-ils le calendrier des saisons grâce au soleil ?'
        ]
      },
      resources: [
        { type: 'Histoire des Amériques', title: 'Cahokia et les Cités des Bâtisseurs de Tertres', note: 'Découvrir la civilisation du Mississippi et son urbanisme.' },
        { type: 'Observation Nature', title: "Suivre l'ombre du soleil au fil de la journée", note: 'Fabriquer un petit cadran solaire avec un bâton.' }
      ]
    },
    en: {
      collection: 'Civilizations',
      eraBadge: 'Mississippian · 11th–12th c.',
      title: 'Cahokia Mounds',
      location: 'Illinois · United States',
      era: 'Mississippian Culture · c. 1050–1350',
      coordsText: '38° 39′ 14″ N, 90° 03′ 43″ W',
      sampleQuestion: 'Giant earthen pyramid?',
      centralQuestion: 'How did a North American city without wheels or draft animals build an earthen pyramid with a larger base than the Great Pyramid of Giza?',
      plateTitle: 'Monks Mound & the Grand Plaza of the Mississippi',
      plateSource: 'PLACE & ERA Visual Archives · Mississippi Valley',
      puzzle2dCaption: 'Antique map of the Mississippi River valley',
      puzzle3dCaption: 'Four terraces of Monks Mound in 3D relief',
      narrative: 'At sunrise over the wide Mississippi floodplain, first light strikes the summit of a four-terraced monumental hill where ceremonial hearth smoke rises into the morning air. In the 12th century, Cahokia was home to nearly twenty thousand people gathered around lively plazas, river markets, and a great circle of cedar posts aligned with the sun.',
      atmosphere: 'Without wheels or draft animals, thousands of people shaped this sacred earthen mountain basket by basket, weaving a shared monument between river and sky.',
      quote: {
        text: 'When I reached the foot of the principal mound, I was struck with a degree of astonishment not unlike that which is experienced in contemplating the Egyptian pyramids.',
        author: 'Henry Marie Brackenridge',
        source: 'Views of Louisiana (Letter to Thomas Jefferson)',
        year: '1814'
      },
      context: 'More than 600,000 cubic meters of earth were layered with sandy drainage strata and impermeable clay caps to stabilize the 30-meter-tall structure.',
      quiz: [
        { q: 'How were the 600,000 cubic meters of earth for Monks Mound moved?', options: ['In woven baskets carried by hand', 'By wheeled wagons', 'By pack horses'], answer: 0, explanation: 'Builders carried basketloads of earth by hand from nearby borrow pits.' },
        { q: 'Why alternate sand and clay layers inside the mound?', options: ['To drain rainwater and keep the earthen hill stable', 'To hide gold coins', 'To freeze the soil'], answer: 0, explanation: 'Layered soil engineering prevents rainwater from causing the mound to slump.' },
        { q: 'What was the great circle of wooden posts (Woodhenge) used for?', options: ['Tracking sunrises, equinoxes, and seasons', 'Tying up canoes', 'Drying fishing nets'], answer: 0, explanation: 'It served as a solar horizon calendar for planting and ceremonies.' }
      ],
      worksheet: {
        labels: [
          'Clue 1: A ____-terraced earthen pyramid rising 30 meters high.',
          'Clue 2: 600,000 cubic meters carried in woven ____________.',
          'Clue 3: Alternating strata of impermeable ________ and draining sand.'
        ],
        geoPrompt: 'Find the Mississippi River valley in southwestern Illinois, across from St. Louis.',
        prompts: [
          "Picture standing atop Monks Mound at sunrise looking out over Cahokia's plazas.",
          'Why was community cooperation essential to raise such a monument without machines?',
          'How did ancient peoples track the seasons using sunrise alignments?'
        ]
      },
      resources: [
        { type: 'Americas History', title: 'Cahokia & the Mound Builders', note: 'Exploring Mississippian cities and solar astronomy.' },
        { type: 'Outdoor Activity', title: 'Tracking Shadows Like Woodhenge', note: 'Observe how sunrise angles shift across the seasons.' }
      ]
    }
  }
];

/* ==========================================================================
   TRADUCTIONS DE L'INTERFACE (FR / EN)
   ========================================================================== */
const UI_STRINGS = {
  fr: {
    headerSubtitle: 'Un lieu · Une époque · Une trace',
    navGlobeText: 'Globe & Époques',
    navManuscriptText: 'Manuscrit',
    navGazetteText: 'La Gazette',
    kicker: 'Atlas Ancien · Manuscrits · Curiosité',
    tagline: "Feuilletez les traces laissées par le temps et explorez les lieux où le génie humain a façonné le monde.",
    heroSearchLabel: 'Posez une question ou cherchez un lieu',
    searchPlaceholder: 'Posez une question ou cherchez un lieu…',
    searchBtn: 'Explorer',
    erasLabel: 'Époques',
    eras: {
      all: 'Toutes les époques',
      neolithic: 'Néolithique & Antiquité',
      medieval: 'Moyen Âge (Xe–XVe s.)',
      renaissance: 'Renaissance (XVIe s.)'
    },
    collectionsLabel: 'Collections',
    themes: {
      all: 'Toutes',
      prowess: 'Grandes prouesses humaines',
      daily: 'Vie quotidienne à travers les siècles',
      civilizations: 'Civilisations'
    },
    mapKicker: "Acte I · Cartographie d'Archive",
    mapTitleGlobe: 'Atlas Historique Mondial',
    mapTitle2D: 'Feuillet Régional Déchiré',
    mapHintGlobe: 'Faites pivoter la sphère, filtrez par époque ou cliquez sur un sceau pour ouvrir son manuscrit',
    mapHint2D: 'Explorez la contrée · Cliquez « Globe 3D » pour revenir à la sphère',
    toggle2D: '\u{1F5FA}\uFE0F Carte 2D',
    toggle3D: '\u{1F310} Globe 3D',
    stopsLabel: 'Escales filtrées',
    clickStopHint: 'Cliquez pour ouvrir le manuscrit',
    interludeKicker: "Cahier d'Exploration · Ouverture du Manuscrit",
    interludeBtn: 'Lire la chronique ci-dessous \u2193',
    heartLabel: 'Soutenir',
    tabStory: 'Récit',
    tabGames: 'Puzzle',
    tabQuiz: 'Quiz',
    tabSheet: 'Fiche PDF 1 Page',
    inquiryLabel: "L'Énigme du Lieu",
    playWithPlate: '\u{1F9E9} Reconstituer la carte \u2192',
    atmosphereTitle: 'Atmosphère & trace vivante',
    quoteBadge: '\u275D Témoignage d’Époque',
    secretTitle: "L'empreinte du génie humain",
    goGamesBtn: "\u{1F9E9} Carte d'origine 2D & Relief 3D \u2192",
    startQuizBtn: '\u{1F9E0} Relever le défi Quiz \u2192',
    quizKicker: 'Validation des Découvertes · Curiosité',
    quizHeading: "Défi d'Exploration",
    quizReset: 'Recommencer',
    shareQuizTitle: "Partager ce défi avec d'autres explorateurs",
    shareQuizDesc: 'Copiez votre score et le lien direct vers cette escale.',
    shareQuizBtn: '\u{1F4E4} Copier le résultat',
    gamesKicker: "Atelier d'Observation",
    gamesHeading: 'Puzzle des Sc\u00e8nes',
    mode2dLabel: "\u{1F4DC} 2D · Carte d'origine",
    mode3dLabel: '\u{1F9CA} 3D · Monument en relief',
    difficultyLabel: 'Nombre de fragments :',
    hintBtn: '\u{1F441}\uFE0F Modèle',
    shuffleBtn: 'Mélanger',
    puzzleInstructions: 'Touchez un premier fragment puis un second pour les permuter et reconstituer le document complet.',
    sharePuzzleBtn: '\u{1F4E4} Partager ce score',
    worksheetKicker: "Carnet d'Exploration Hors-Écran",
    worksheetTitle: "Fiche d'Activité Imprimable (1 Page)",
    worksheetDesc: 'Comprend la planche du lieu, un repérage cartographique et des pistes de discussion.',
    printBtn: '\u{1F5A8}\uFE0F Imprimer / PDF 1 page',
    blankLabelsTitle: "1. Indices d'observation à compléter :",
    discussionPreviewTitle: '2. Pistes de curiosité & discussion :',
    libraryKicker: 'Sélection Éditoriale · Livres, Atlas & Maquettes',
    libraryTitle: 'Pour prolonger le voyage',
    affiliateNote: 'Sélection curatée',
    gazetteKicker: 'La Gazette PLACE & ERA · Courrier des Archives',
    gazetteTitle: 'Recevez les prochaines escales et chroniques illustrées',
    gazetteDesc: "Une dépêche gratuite par semaine : nouveaux récits vidéo et repères d’époque vérifiés.",
    gazettePlaceholder: 'Votre adresse courriel…',
    gazetteBtn: "Sceller",
    dirKicker: 'Répertoire des Chroniques & Votes du Public',
    dirTitle: "Toutes les Escales de l'Atlas",
    dirDesc: 'Soutenez avec un cœur (\u2665) les lieux qui vous fascinent le plus : vos votes guident nos prochaines productions documentaires.'
  },
  en: {
    headerSubtitle: 'One Place · One Era · One Trace',
    navGlobeText: 'Globe & Eras',
    navManuscriptText: 'Manuscript',
    navGazetteText: 'The Gazette',
    kicker: 'Antique Atlas · Manuscripts · Curiosity',
    tagline: "Turn the pages of time and explore the places where human ingenuity shaped the world.",
    heroSearchLabel: 'Ask a question or search a place',
    searchPlaceholder: 'Ask a question or search a place…',
    searchBtn: 'Explore',
    erasLabel: 'Eras',
    eras: {
      all: 'All Eras',
      neolithic: 'Neolithic & Antiquity',
      medieval: 'Middle Ages (10th–15th C.)',
      renaissance: 'Renaissance (16th C.)'
    },
    collectionsLabel: 'Collections',
    themes: {
      all: 'All',
      prowess: 'Great Human Feats',
      daily: 'Daily Life Across the Centuries',
      civilizations: 'Civilizations'
    },
    mapKicker: 'Act I · Archival Cartography',
    mapTitleGlobe: 'Antique Terrestrial Sphere',
    mapTitle2D: 'Torn Regional Map Leaf',
    mapHintGlobe: 'Spin the sphere, filter by era, or click a wax seal to open its manuscript',
    mapHint2D: "Explore the region · Click '3D Globe' to return to the sphere",
    toggle2D: '\u{1F5FA}\uFE0F 2D Map',
    toggle3D: '\u{1F310} 3D Globe',
    stopsLabel: 'Filtered Stops',
    clickStopHint: 'Click to open manuscript',
    interludeKicker: "Explorer's Notebook · Opening the Manuscript",
    interludeBtn: 'Read the chronicle below \u2193',
    heartLabel: 'Support',
    tabStory: 'Story',
    tabGames: 'Puzzle',
    tabQuiz: 'Quiz',
    tabSheet: '1-Page PDF Sheet',
    inquiryLabel: 'Central Mystery',
    playWithPlate: '\u{1F9E9} Reassemble map \u2192',
    atmosphereTitle: 'Atmosphere & Living Trace',
    quoteBadge: '\u275D Primary Source Testimony',
    secretTitle: 'The Mark of Human Ingenuity',
    goGamesBtn: '\u{1F9E9} Original 2D Map & 3D Relief \u2192',
    startQuizBtn: '\u{1F9E0} Take the Quiz Challenge \u2192',
    quizKicker: 'Discovery Check · Curiosity',
    quizHeading: 'Explorer Challenge',
    quizReset: 'Reset',
    shareQuizTitle: 'Share this challenge with fellow explorers',
    shareQuizDesc: 'Copy your score and a direct link to this stop.',
    shareQuizBtn: '\u{1F4E4} Copy Result',
    gamesKicker: 'Observation Workshop',
    gamesHeading: 'Scene Puzzle',
    mode2dLabel: '\u{1F4DC} 2D · Original Map',
    mode3dLabel: '\u{1F9CA} 3D · Monument Relief',
    difficultyLabel: 'Number of fragments:',
    hintBtn: '\u{1F441}\uFE0F Guide',
    shuffleBtn: 'Shuffle',
    puzzleInstructions: 'Tap a first fragment then a second to swap them and restore the complete document.',
    sharePuzzleBtn: '\u{1F4E4} Share Score',
    worksheetKicker: 'Screen-Free Explorer Sheet',
    worksheetTitle: 'Printable 1-Page Activity Sheet',
    worksheetDesc: 'Includes the site plate, geographic locator, and curiosity discussion prompts.',
    printBtn: '\u{1F5A8}\uFE0F Print / Save 1-Page PDF',
    blankLabelsTitle: '1. Observation clues to complete:',
    discussionPreviewTitle: '2. Curiosity & discussion prompts:',
    libraryKicker: 'Curated Editorial Picks · Books, Atlases & Models',
    libraryTitle: 'Extend the Journey',
    affiliateNote: 'Curated picks',
    gazetteKicker: 'The PLACE & ERA Gazette · Archival Dispatch',
    gazetteTitle: 'Receive Upcoming Expeditions & Illustrated Chronicles',
    gazetteDesc: 'Get a weekly illustrated historical chronicle, period landmarks, and documentary discoveries straight to your inbox.',
    gazettePlaceholder: 'Your email address…',
    gazetteBtn: 'Seal',
    dirKicker: 'Chronicle Directory & Audience Votes',
    dirTitle: 'All Atlas Expeditions',
    dirDesc: 'Support your favorite places with a heart (\u2665): your votes help shape our upcoming documentary episodes.'
  }
};
