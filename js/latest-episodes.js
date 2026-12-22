/* PLACE & ERA - CINEMATHEQUE VERTICALE R2 ADAPTATIVE (116 EPISODES) */
(function(){
var R2='https://pub-42029c87415541e0b48a89ccfd2fa475.r2.dev/episodes/',MS='media/sujets/',kbTimer=null,showAll=false;
var EPS=[
  {
    "id": "EP-01",
    "slug": "villa-deste",
    "year": 1550,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Renaissance · XVIᵉ s.",
    "badgeEn": "Renaissance · 16th c.",
    "placeFr": "Tivoli",
    "placeEn": "Tivoli, near Rome",
    "titleFr": "Villa d'Este",
    "titleEn": "Villa d’Este: A Hundred Fountains Without a Single Pump",
    "descFr": "À Tivoli en 1550, Pirro Ligorio capte l'Aniene en amont pour nourrir cinq cents fontaines par la seule gravité.",
    "descEn": "In 1550s Tivoli, Pirro Ligorio channeled the Aniene River underground to power five hundred fountains and a water organ by gravity alone.",
    "poster": "EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg",
    "slides": [
      "EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg",
      "EP-01/EP01-04-cardinal-commanditaire-contemple-relief.jpg",
      "EP-01/EP01-01-cette-medaille-bronze-commemore-cardinal.jpg"
    ]
  },
  {
    "id": "S-105",
    "slug": "grands-chantiers-navals",
    "year": 1865,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Nouveau-Brunswick · v. 1850–1880",
    "badgeEn": "New Brunswick Coasts and Estuaries, c. 1850–1880",
    "placeFr": "Miramichi",
    "placeEn": "Miramichi, Chaleur Bay & Saint John, New Brunswick",
    "titleFr": "Les grands chantiers navals en bois du Nouveau-Brunswick",
    "titleEn": "The Grand Wooden Shipyards of New Brunswick",
    "descFr": "Au XIXe siècle, des grèves de la baie des Chaleurs et de la Miramichi jusqu’à Saint-Jean, charpentiers, scieurs de long et calfats transforment le pin blanc, l’épinette et les courbes de mélèze en grands trois-mâts…",
    "descEn": "In the 19th century, from the shores of Chaleur Bay and the Miramichi down to Saint John, carpenters, pit sawyers, and caulkers transformed white pine, spruce, and natural larch knees into magnificent three-masted…",
    "poster": "S-105/S105-08-grand-trois-mats-carre-bois-nouveau.jpg",
    "slides": [
      "S-105/S105-08-grand-trois-mats-carre-bois-nouveau.jpg",
      "S-105/S105-03-estuaire-forestier-nouveau-brunswick-185.jpg",
      "S-105/S105-04-maitre-architecte-naval-saint-jean-verif.jpg"
    ]
  },
  {
    "id": "S-99",
    "slug": "ile-sainte-croix",
    "year": 1604,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Acadie · 1604–1607",
    "badgeEn": "French Bay (Fundy) and Annapolis Basin, 1604–1607",
    "placeFr": "Port-Royal / Île Sainte-Croix",
    "placeEn": "Port-Royal / Saint Croix Island, Acadia",
    "titleFr": "Île Sainte-Croix et l’Habitation de Port-Royal",
    "titleEn": "Saint Croix Island and the Port-Royal Habitation",
    "descFr": "Après l’hiver de 1604 sur l’île Sainte-Croix, les charpentiers réassemblent l’Habitation de Port-Royal autour d’une cour abritée, du moulin à eau de Poutrincourt, de l’Ordre de Bon Temps et de l’alliance vitale…",
    "descEn": "Following the winter of 1604 on Saint Croix Island, carpenters reassembled the Port-Royal Habitation around a sheltered courtyard, featuring Poutrincourt's watermill, the Order of Good Cheer, and a vital alliance…",
    "poster": "S-99/S99-07-instruments-navigation-cartographie-xvii.jpg",
    "slides": [
      "S-99/S99-07-instruments-navigation-cartographie-xvii.jpg",
      "S-99/S99-01-rencontre-entre-colons-europeens-chefs-a.jpg"
    ]
  },
  {
    "id": "S-100",
    "slug": "isthme-chignectou-fort",
    "year": 1755,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Acadie & Chignectou · 1755",
    "badgeEn": "Acadia & Chignecto · 1755",
    "placeFr": "Fort Beauséjour, Isthme de Chignectou",
    "placeEn": "Fort Beausejour, Chignecto Isthmus",
    "titleFr": "Fort Beauséjour et le Grand Dérangement (1755)",
    "titleEn": "Fort Beausejour & the Great Upheaval (1755)",
    "descFr": "En juin 1755, sur l’isthme stratégique de Chignectou reliant le Nouveau-Brunswick actuel à la Nouvelle-Écosse, la chute du fort de Beauséjour précipite la déportation des familles acadiennes.",
    "descEn": "In June 1755, along the marshy Chignecto Isthmus linking present-day New Brunswick and Nova Scotia, the fall of Fort Beausejour triggered the Acadian Deportation.",
    "poster": "S-100/S100-01-construction-structure-bois-colons-acadi.jpg",
    "slides": [
      "S-100/S100-01-construction-structure-bois-colons-acadi.jpg",
      "S-100/S100-04-vue-aerienne-vastes-marais-tantramar-mon.jpg",
      "S-100/S100-02-chantier-fortification-militaire-pose-ma.jpg"
    ]
  },
  {
    "id": "S-101",
    "slug": "grande-paix-montreal",
    "year": 1701,
    "dur": "01:28",
    "hasEn": 0,
    "badgeFr": "Montréal · 4 août 1701",
    "badgeEn": "Montreal · August 4, 1701",
    "placeFr": "Pointe-à-Callière, Montréal",
    "placeEn": "Pointe-a-Calliere, Montreal",
    "titleFr": "La Grande Paix de Montréal (1701) et le chef Kondiaronk",
    "titleEn": "The Great Peace of Montreal (1701) & Chief Kondiaronk",
    "descFr": "À l’été 1701, mille trois cents délégués de trente-neuf nations autochtones convergent en canot d’écorce vers Montréal pour sceller, par colliers de wampum et totems peints, une paix continentale historique.",
    "descEn": "In summer 1701, 1,300 envoys from 39 Indigenous nations converged by birchbark canoe on Montreal to seal a landmark diplomatic peace with wampum belts and clan totems.",
    "poster": "S-101/S101-05-colliers-wampum-coquillage-blanc-violet.jpg",
    "slides": [
      "S-101/S101-05-colliers-wampum-coquillage-blanc-violet.jpg",
      "S-101/S101-01-construction-grande-enceinte-diplomatiqu.jpg",
      "S-101/S101-02-4-aout-1701-montreal-presentation-collie.jpg"
    ]
  },
  {
    "id": "S-106",
    "slug": "ecluses-taillees-main",
    "year": 1828,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Haut-Canada · 1826–1832",
    "badgeEn": "Upper Canada · 1826–1832",
    "placeFr": "Jones Falls & Ottawa, Canal Rideau",
    "placeEn": "Jones Falls & Ottawa, Rideau Canal",
    "titleFr": "Les écluses taillées à la main du Canal Rideau",
    "titleEn": "Hand-Cut Stone Locks of the Rideau Canal",
    "descFr": "Entre 1826 et 1832, des milliers d’artisans canadiens-français, écossais et irlandais dressent quarante-sept écluses en pierre de taille et des portes en chêne actionnées à la manivelle sur deux cent deux kilomètres.",
    "descEn": "Between 1826 and 1832, thousands of French-Canadian, Scottish, and Irish builders carved forty-seven stone locks and hand-cranked oak gates across 202 kilometers.",
    "poster": "S-106/S106-04-echelle-decluses-pierre-taillee-achevee.jpg",
    "slides": [
      "S-106/S106-04-echelle-decluses-pierre-taillee-achevee.jpg",
      "S-106/S106-06-rapides-rocheux-foret-boreale-marecageus.jpg",
      "S-106/S106-07-lieutenant-colonel-john-by-ses-arpenteur.jpg"
    ]
  },
  {
    "id": "S-107",
    "slug": "buxton-terminus-nord",
    "year": 1854,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Canada-Ouest · 1849–1865",
    "badgeEn": "Canada West · 1849–1865",
    "placeFr": "North Buxton, Ontario",
    "placeEn": "North Buxton & Detroit River, Ontario",
    "titleFr": "Buxton et le terminus nord du Chemin de fer clandestin",
    "titleEn": "Buxton & the Northern Terminus of the Underground Railroad",
    "descFr": "Après la traversée nocturne en barque vers la rive libre du Canada, les familles affranchies bâtissent à Buxton leurs propres fermes de cinquante acres et une école réputée au son de la cloche de la Liberté.",
    "descEn": "Crossing the river border by night into Canada, freedom-seeking families built thriving 50-acre homesteads, a sawmill, and a renowned school around the Buxton Liberty Bell.",
    "poster": "S-107/S107-07-cloche-liberte-bronze-buxton-1850-sonnan.jpg",
    "slides": [
      "S-107/S107-07-cloche-liberte-bronze-buxton-1850-sonnan.jpg",
      "S-107/S107-03-rive-canadienne-riviere-detroit-brume-la.jpg",
      "S-107/S107-04-traversee-clandestine-nuit-barque-bois-l.jpg"
    ]
  },
  {
    "id": "S-108",
    "slug": "ponts-chevalets-geants",
    "year": 1884,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Rocheuses & Selkirk · 1881–1885",
    "badgeEn": "Selkirk Mountains · 1881–1885",
    "placeFr": "Col Rogers, Colombie-Britannique",
    "placeEn": "Rogers Pass, British Columbia",
    "titleFr": "Les ponts-chevalets géants du col Rogers et des Rocheuses",
    "titleEn": "Giant Timber Trestles of Rogers Pass & the Rockies",
    "descFr": "Pour franchir les gorges alpines de Colombie-Britannique, des milliers de mineurs du Guangdong et de charpentiers canadiens assemblent des ponts-chevalets en sapin Douglas hauts de vingt-cinq étages et des abris paravalanches.",
    "descEn": "To span deep British Columbia gorges, Chinese miners from Guangdong and Canadian bridgewrights framed towering 25-story Douglas-fir trestles and heavy timber snowsheds.",
    "poster": "S-108/S108-08-novembre-1885-locomotive-vapeur-4-4.jpg",
    "slides": [
      "S-108/S108-08-novembre-1885-locomotive-vapeur-4-4.jpg",
      "S-108/S108-04-gorge-alpine-sauvage-forets-geantes-sapi.jpg",
      "S-108/S108-05-larpenteur-albert-bowman-rogers-ses-guid.jpg"
    ]
  },
  {
    "id": "S-109",
    "slug": "grosse-ile-quai",
    "year": 1905,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Portes Atlantiques · 1847–1935",
    "badgeEn": "Atlantic Gateways · 1847–1935",
    "placeFr": "Grosse-Île & Quai 21 d’Halifax",
    "placeEn": "Grosse-Ile & Pier 21, Halifax",
    "titleFr": "Grosse-Île et le Quai 21 d’Halifax · Les portes de l’Atlantique",
    "titleEn": "Grosse-Ile & Pier 21 Halifax: Gateways of the Atlantic",
    "descFr": "Des voiliers en quarantaine devant Grosse-Île sur le Saint-Laurent jusqu’aux paquebots accostant directement face aux trains du Quai 21 d’Halifax, des millions de familles entament ici leur vie nord-américaine.",
    "descEn": "From St. Lawrence sailing-ship quarantine at Grosse-Ile to ocean liners docking beside colonist trains at Halifax's Pier 21, millions stepped ashore here.",
    "poster": "S-109/S109-02-grand-paquebot-transatlantique-accoste-q.jpg",
    "slides": [
      "S-109/S109-02-grand-paquebot-transatlantique-accoste-q.jpg",
      "S-109/S109-03-estuaire-saint-laurent-1847-grands-voili.jpg",
      "S-109/S109-04-medecin-surintendant-frederick-montizamb.jpg"
    ]
  },
  {
    "id": "S-102",
    "slug": "atelier-gutenberg-mayence",
    "year": 1455,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Rhénanie · v. 1450–1455",
    "badgeEn": "Mainz, Rhineland · c. 1455",
    "placeFr": "Mayence",
    "placeEn": "Mainz, Germany",
    "titleFr": "L’atelier de Gutenberg à Mayence",
    "titleEn": "Gutenberg’s Printing Workshop in Mainz",
    "descFr": "Vers 1450 à Mayence, Johannes Gutenberg combine le moule à main en alliage de plomb-étain-antimoine, l’encre grasse à l’huile de lin et la presse à vis en chêne pour multiplier les livres en Europe.",
    "descEn": "Around 1450 in Mainz, Johannes Gutenberg united his adjustable hand type-mold, linseed-oil ink, and an oak screw press to print the 42-line Bible.",
    "poster": "S-102/S102-01-maitre-imprimeur-son-apprenti-inspectent.jpg",
    "slides": [
      "S-102/S102-01-maitre-imprimeur-son-apprenti-inspectent.jpg",
      "S-102/S102-02-typographe-assemble-minutieusement-carac.jpg",
      "S-102/S102-03-imprimeur-actionne-levier-presse-bois-ma.jpg"
    ]
  },
  {
    "id": "S-103",
    "slug": "tombouctou-bibliotheques-sankore",
    "year": 1520,
    "dur": "01:25",
    "hasEn": 0,
    "badgeFr": "Boucle du Niger · XVe–XVIe s.",
    "badgeEn": "Niger Bend · 15th–16th c.",
    "placeFr": "Sankoré & Djingareyber, Tombouctou",
    "placeEn": "Sankore & Djingareyber, Timbuktu",
    "titleFr": "Les manuscrits et bibliothèques du désert de Tombouctou",
    "titleEn": "Desert Manuscripts & Libraries of Timbuktu",
    "descFr": "Au carrefour des caravanes transsahariennes et du fleuve Niger, copistes, astronomes et juristes de Tombouctou composent et relient en cuir des centaines de milliers de manuscrits scientifiques et littéraires.",
    "descEn": "At the crossroads of Saharan caravans and the Niger River, Timbuktu's scholars, calligraphers, and astronomers copied and bound hundreds of thousands of manuscripts.",
    "poster": "S-103/S103-04-scribe-applique-redige-textes-precieux-f.jpg",
    "slides": [
      "S-103/S103-04-scribe-applique-redige-textes-precieux-f.jpg",
      "S-103/S103-05-animation-marchande-autour-monuments-ter.jpg",
      "S-103/S103-01-preparation-arrimage-marchandises-blocs.jpg"
    ]
  },
  {
    "id": "S-104",
    "slug": "pont-inca-corde",
    "year": 1480,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Andes incas · XVe s.–présent",
    "badgeEn": "Inca Andes · 15th c.–present",
    "placeFr": "Gorge de l’Apurímac, Cusco",
    "placeEn": "Apurimac Canyon, Cusco",
    "titleFr": "Q’eswachaka · Le dernier pont de corde inca",
    "titleEn": "Q’eswachaka: The Last Woven Inca Rope Bridge",
    "descFr": "Au-dessus du vertigineux canyon de l’Apurímac, quatre communautés quechuas tressent à la main des kilomètres d’herbe sauvage q’oya pour renouveler en trois jours un pont suspendu inca sans un seul clou de métal.",
    "descEn": "High above the Apurimac Canyon, four Quechua communities hand-twist wild grass fibers to rebuild a 28-meter Inca suspension bridge in three days without a single nail.",
    "poster": "S-104/S104-03-pont-suspendu-inca-grosses-cordes-herbe.jpg",
    "slides": [
      "S-104/S104-03-pont-suspendu-inca-grosses-cordes-herbe.jpg",
      "S-104/S104-01-maitres-batisseurs-nouent-tendent-cables.jpg",
      "S-104/S104-04-artisans-battent-preparent-longues-fibre.jpg"
    ]
  },
  {
    "id": "S-112",
    "slug": "tenochtitlan-jardins-flottants",
    "year": 1485,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Monde mexica · XVe s.–1519",
    "badgeEn": "Mexica World · 15th c.–1519",
    "placeFr": "Tenochtitlan & Xochimilco",
    "placeEn": "Tenochtitlan & Xochimilco, Mexico",
    "titleFr": "Tenochtitlan · Les jardins chinampas et la grande digue",
    "titleEn": "Tenochtitlan: Chinampa Gardens & the Great Dike",
    "descFr": "Au cœur du lac Texcoco protégé par la digue de seize kilomètres de Nezahualcóyotl, les agronomes mexicas ancrent par des saules vivants des milliers d’îlots fertiles nourrissant deux cent mille habitants sans roue ni bête de trait.",
    "descEn": "Protected by Nezahualcoyotl's 16-kilometer dike, Mexica farmers rooted fertile chinampa garden plots to the shallow lakebed with living willow trees.",
    "poster": "S-112/S112-03-damier-luxuriant-jardins-chinampas-borde.jpg",
    "slides": [
      "S-112/S112-03-damier-luxuriant-jardins-chinampas-borde.jpg",
      "S-112/S112-04-eaux-peu-profondes-roselieres-lac-texcoc.jpg",
      "S-112/S112-05-lingenieur-poete-nezahualcoyotl-maitres.jpg"
    ]
  },
  {
    "id": "S-113",
    "slug": "londres-1858-grande",
    "year": 1858,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Londres victorien · 1858–1865",
    "badgeEn": "Victorian London · 1858–1865",
    "placeFr": "Quais de la Tamise & Crossness, Londres",
    "placeEn": "Thames Embankment & Crossness, London",
    "titleFr": "Londres 1858 · La Grande Puanteur et les voûtes de Bazalgette",
    "titleEn": "London 1858: The Great Stink & Bazalgette’s Brick Vaults",
    "descFr": "Après l’été irrespirable de 1858, l’ingénieur Joseph Bazalgette fait maçonner trois cent dix-huit millions de briques en galeries ovoïdes au ciment Portland sous les nouveaux quais de la Tamise jusqu’aux pompes à vapeur de Crossness.",
    "descEn": "Following the Great Stink of 1858, engineer Joseph Bazalgette laid 318 million bricks in self-scouring ovoid tunnels leading to Crossness's giant steam beam engines.",
    "poster": "S-113/S113-07-inauguration-crossness-avril-1865-cathed.jpg",
    "slides": [
      "S-113/S113-07-inauguration-crossness-avril-1865-cathed.jpg",
      "S-113/S113-04-ete-caniculaire-1858-londres-berges-vase.jpg",
      "S-113/S113-01-lingenieur-chef-joseph-bazalgette-presen.jpg"
    ]
  },
  {
    "id": "S-56",
    "slug": "pyramides-egypte",
    "year": -2560,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Ancien Empire · v. 2560 av. J.-C.",
    "badgeEn": "Old Kingdom Egypt · c. 2560 BCE",
    "placeFr": "Plateau et port de crue de Gizeh",
    "placeEn": "Giza Plateau & Nile Harbor, Egypt",
    "titleFr": "Pyramides d’Égypte · Le port de crue et le chantier de Gizeh",
    "titleEn": "Pyramids of Giza: The Nile Harbor & Builders’ City",
    "descFr": "Pendant la crue annuelle du Nil, les barques décrites dans le journal du scribe Merer livrent au pied de Gizeh le calcaire blanc de Tourah que des équipes salariées halent sur traîneaux de bois mouillés sans roue ni poulie.",
    "descEn": "During the annual Nile flood, cedar barges documented in Inspector Merer's papyrus delivered white Tura limestone hauled on wet wooden sledges by skilled work crews.",
    "poster": "S-56/S56-06-grande-pyramide-gizeh-achevee-2550-av.jpg",
    "slides": [
      "S-56/S56-06-grande-pyramide-gizeh-achevee-2550-av.jpg",
      "S-56/S56-01-administrateurs-scribes-supervisent-logi.jpg",
      "S-56/S56-02-scribes-ouvriers-organisent-dechargement.jpg"
    ]
  },
  {
    "id": "S-110",
    "slug": "ur-babylone-calame",
    "year": -1750,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Mésopotamie · v. 1750 av. J.-C.",
    "badgeEn": "Mesopotamia · c. 1750 BCE",
    "placeFr": "Ur & Babylone",
    "placeEn": "Ur & Babylon, Euphrates Plain",
    "titleFr": "Ur et Babylone · Le calame, l’argile et les premières lois",
    "titleEn": "Ur & Babylon: Reed Stylus, Clay & Early Law",
    "descFr": "Entre le Tigre et l’Euphrate, les scribes impriment les coins du cunéiforme au calame de roseau dans l’argile humide avant que les 282 lois d’Hammurabi ne soient gravées dans le basalte noir.",
    "descEn": "Across Mesopotamia's alluvial plains, scribes pressed bevel-cut reeds into wet clay tablets and carved Hammurabi's 282 laws onto a black basalt stele.",
    "poster": "S-110/S110-07-stele-basalte-noir-code-dhammurabi-dress.jpg",
    "slides": [
      "S-110/S110-07-stele-basalte-noir-code-dhammurabi-dress.jpg",
      "S-110/S110-02-plaine-alluviale-leuphrate-2050-av-j.jpg",
      "S-110/S110-03-roi-hammurabi-babylone-v-1750-av.jpg"
    ]
  },
  {
    "id": "S-111",
    "slug": "athenes-kleroterion-machine",
    "year": -390,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Athènes classique · IVe s. av. J.-C.",
    "badgeEn": "Classical Athens · 4th c. BCE",
    "placeFr": "Agora d’Athènes",
    "placeEn": "Agora of Athens, Greece",
    "titleFr": "Athènes · Le Kleroterion, la machine en marbre de la démocratie",
    "titleEn": "Athens: The Kleroterion Marble Democracy Machine",
    "descFr": "Chaque matin sur l’Agora d’Athènes, les citoyens glissent leur plaquette dans les fentes en marbre du kleroterion, où la chute aléatoire de billes blanches et noires désigne les jurés sans corruption possible.",
    "descEn": "Each morning on the Athenian Agora, citizens inserted bronze tickets into the slotted marble kleroterion, where falling white and black balls selected jurors incorruptibly.",
    "poster": "S-111/S111-06-tirage-sort-public-devant-kleroterion-ma.jpg",
    "slides": [
      "S-111/S111-06-tirage-sort-public-devant-kleroterion-ma.jpg",
      "S-111/S111-01-lagora-dathenes-laube-ive-siecle-av.jpg",
      "S-111/S111-02-citoyens-atheniens-toutes-conditions-pre.jpg"
    ]
  },
  {
    "id": "S-82",
    "slug": "grand-pre",
    "year": 1710,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Acadie · XVIIᵉ–XVIIIᵉ s.",
    "badgeEn": "Acadia · 17th–18th c.",
    "placeFr": "Grand-Pré",
    "placeEn": "Grand-Pré, Nova Scotia",
    "titleFr": "Les aboiteaux acadiens de Grand-Pré",
    "titleEn": "Acadian Aboiteaux of Grand-Pré",
    "descFr": "Dans la baie de Fundy, les marées montent de plus de douze mètres deux fois par jour. Pour gagner des terres fertiles sur l’océan, les Acadiens dressent des digues d’argile percées d’un conduit en bois à clapet battant : l’aboiteau.",
    "descEn": "In the Bay of Fundy, Acadian settlers engineered earthen dykes and wooden clapper valves that drained salt marshes at low tide while holding back giant ocean tides.",
    "poster": "S-82/S82-04-ecoulement-controle-eau-douce-aboiteau-b.jpg",
    "slides": [
      "S-82/S82-04-ecoulement-controle-eau-douce-aboiteau-b.jpg",
      "S-82/S82-01-acheminement-materiaux-charrettes-barque.jpg",
      "S-82/S82-05-installation-minutieuse-ponceau-bois-mot.jpg"
    ]
  },
  {
    "id": "EP-02",
    "slug": "rani-ki-vav",
    "year": 1063,
    "dur": "01:20",
    "hasEn": 1,
    "badgeFr": "Inde · XIe siècle",
    "badgeEn": "India · 11th Century",
    "placeFr": "Patan, Gujarat",
    "placeEn": "Patan, Gujarat · India",
    "titleFr": "Rani-ki-Vav : le palais d’eau à sept étages sous terre",
    "titleEn": "Rani-ki-Vav: The Seven-Story Underground Water Palace",
    "descFr": "Au Gujarat au XIe siècle, la reine Udayamati fait creuser un puits à degrés monumental de 27 mètres de profondeur dont les galeries sculptées offrent ombre et fraîcheur toute l’année.",
    "descEn": "In 11th-century Gujarat, Queen Udayamati commissioned a 27-meter subterranean stepwell whose carved galleries sheltered cool water year-round.",
    "poster": "EP-02/EP02-10-puits-degres-rani-ki-vav-toute.jpg",
    "slides": [
      "EP-02/EP02-10-puits-degres-rani-ki-vav-toute.jpg",
      "EP-02/EP02-11-commanditaires-architectes-discutant-pla.jpg",
      "EP-02/EP02-12-reine-commanditaire-inspectant-avancemen.jpg"
    ]
  },
  {
    "id": "PE-RB-001",
    "slug": "red-bay",
    "year": 1565,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Labrador basque · XVIᵉ s.",
    "badgeEn": "Labrador · 16th Century",
    "placeFr": "Red Bay et Saddle Island",
    "placeEn": "Red Bay & Saddle Island",
    "titleFr": "Red Bay · La lumière en baril",
    "titleEn": "Red Bay: Whale Oil Across the Atlantic",
    "descFr": "Chaque été vers quinze cent soixante-cinq, des centaines de marins basques traversent l'Atlantique Nord sur leurs galions pour chasser la baleine boréale dans le détroit de Belle-Isle.",
    "descEn": "Every summer around 1565, Basque mariners crossed the North Atlantic to render whale oil in stone ovens along the icy Strait of Belle Isle.",
    "poster": "PE-RB-001/PERB001-07-station-baleiniere-basque-red-bay-ou.jpg",
    "slides": [
      "PE-RB-001/PERB001-07-station-baleiniere-basque-red-bay-ou.jpg",
      "PE-RB-001/PERB001-01-armateur-basque-son-scribe-comptabilisen.jpg",
      "PE-RB-001/PERB001-08-tonnelier-basque-ajuste-cercles-baril-ch.jpg"
    ]
  },
  {
    "id": "S-86",
    "slug": "louisbourg",
    "year": 1740,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Île Royale · Hiver 1740",
    "badgeEn": "Cape Breton · Winter 1740",
    "placeFr": "Louisbourg",
    "placeEn": "Fortress of Louisbourg",
    "titleFr": "La forteresse de Louisbourg en hiver",
    "titleEn": "Fortress of Louisbourg in Winter",
    "descFr": "Vers dix-sept cent quarante, sur l'Île Royale au Cap-Breton, la banquise referme le port de Louisbourg pendant des mois, isolant pêcheurs, marchands et soldats des Compagnies franches.",
    "descEn": "Facing Atlantic blizzards and sea ice, the fortified port of Louisbourg sustained garrison soldiers, shipwrights, and families behind monumental stone ramparts.",
    "poster": "S-86/S86-05-sentinelle-francaise-faction-remparts-lo.jpg",
    "slides": [
      "S-86/S86-05-sentinelle-francaise-faction-remparts-lo.jpg",
      "S-86/S86-01-charpentiers-marine-travaillant-bois-ext.jpg",
      "S-86/S86-06-boulangers-roi-enfournant-pain-quotidien.jpg"
    ]
  },
  {
    "id": "S-03",
    "slug": "ani",
    "year": 1001,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "Arménie Bagratide · Xᵉ–XIᵉ s.",
    "badgeEn": "Armenia · 10th–11th c.",
    "placeFr": "Ani",
    "placeEn": "Ani, Akhurian Gorge",
    "titleFr": "Ani",
    "titleEn": "Ani: City of a Thousand Churches on the Silk Road",
    "descFr": "Au tournant de l'an mil, sur un plateau volcanique défendu par les gorges de l'Akhourian, les rois bagratides d'Arménie font d'Ani un carrefour caravanier rivalisant avec Constantinople et Bagdad.",
    "descEn": "At the turn of the year 1000, Bagratid rulers and architect Trdat raised seismic-resistant volcanic tuff vaults and double ramparts above a deep frontier canyon.",
    "poster": "S-03/S03-06-cite-ani-s-etale-son-plateau.jpg",
    "slides": [
      "S-03/S03-06-cite-ani-s-etale-son-plateau.jpg",
      "S-03/S03-08-artisans-travaillent-echafaudage-bois-or.jpg",
      "S-03/S03-01-extraction-tuf-volcanique-carrieres-proc.jpg"
    ]
  },
  {
    "id": "S-05",
    "slug": "cahokia",
    "year": 1150,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Ère mississippienne · XIᵉ–XIIᵉ s.",
    "badgeEn": "Mississippian Era · 11th–12th c.",
    "placeFr": "Cahokia Mounds",
    "placeEn": "Cahokia Mounds, Illinois",
    "titleFr": "Cahokia",
    "titleEn": "Cahokia: Earth Pyramids Larger Than Giza’s Base",
    "descFr": "Au douzième siècle, face à la confluence du Mississippi et du Missouri, Cahokia rassemble jusqu'à vingt mille habitants autour d'immenses esplanades et de cent vingt tertres monumentaux.",
    "descEn": "Without wheels or draft animals, Mississippian builders carried 600,000 cubic meters of engineered clay and sand in woven baskets to raise Monks Mound.",
    "poster": "S-05/S05-05-cite-cahokia-son-grand-tertre-central.jpg",
    "slides": [
      "S-05/S05-05-cite-cahokia-son-grand-tertre-central.jpg",
      "S-05/S05-01-extraction-manuelle-terre-edification-te.jpg",
      "S-05/S05-02-ouvriers-batissant-tertre-ceremoniel-cah.jpg"
    ]
  },
  {
    "id": "S-04",
    "slug": "nan-madol",
    "year": 1280,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Dynastie Saudeleur · XIIIᵉ s.",
    "badgeEn": "Micronesia · 13th c.",
    "placeFr": "Nan Madol",
    "placeEn": "Pohnpei Reef, Pacific",
    "titleFr": "Nan Madol",
    "titleEn": "Nan Madol: A Hundred Basalt Islets Upon a Coral Reef",
    "descFr": "Au large de Pohnpei, entre le douzième et le quinzième siècle, la dynastie Saudeleur érige Nan Madol directement sur un récif corallien parcouru par les marées.",
    "descEn": "Along Pohnpei’s coral reef, Saudeleur builders stacked monumental prismatic basalt columns to raise a lagoon city linked by tidal canals.",
    "poster": "S-04/S04-13-vue-generale-restituant-venise-pacifique.jpg",
    "slides": [
      "S-04/S04-13-vue-generale-restituant-venise-pacifique.jpg",
      "S-04/S04-02-representation-schematique-profil-bathym.jpg",
      "S-04/S04-07-scene-chantier-montrant-transport-materi.jpg"
    ]
  },
  {
    "id": "S-14",
    "slug": "skara-brae",
    "year": -3100,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Néolithique · v. 3180 av. J.-C.",
    "badgeEn": "Scotland · Neolithic",
    "placeFr": "Skara Brae",
    "placeEn": "Bay of Skaill, Orkney",
    "titleFr": "Skara Brae",
    "titleEn": "Skara Brae: Five Thousand Years Sheltered From Northern Gales",
    "descFr": "Aux Orcades, vers trois mille avant notre ère, les familles néolithiques de Skara Brae encastrent leurs maisons de dalles sèches sous un tertre isolant de tourbe et de cendres.",
    "descEn": "Older than the Great Pyramids, this Orkney Neolithic village linked sunken stone homes via roofed passages complete with stone beds and hearths.",
    "poster": "S-14/S14-09-interieur-habitation-neolithique-revele.jpg",
    "slides": [
      "S-14/S14-09-interieur-habitation-neolithique-revele.jpg",
      "S-14/S14-01-vue-schematique-implantation-generale-vi.jpg",
      "S-14/S14-11-sentier-dalles-pierre-serpente-long-habi.jpg"
    ]
  },
  {
    "id": "S-80",
    "slug": "shibam",
    "year": 1532,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Hadramaout · XVIᵉ s.",
    "badgeEn": "Hadramawt · 16th Century",
    "placeFr": "Shibam",
    "placeEn": "Shibam, Yemen",
    "titleFr": "Shibam",
    "titleEn": "Shibam: Mudbrick Skyscrapers of the Desert",
    "descFr": "Au seizième siècle, dans la vallée de l'Hadramaout au Yémen, la cité fortifiée de Shibam élève près de cinq cents maisons-tours pour protéger ses habitants des crues et des raids.",
    "descEn": "In the Hadramawt Valley, master masons raised five hundred seven-story sun-dried mudbrick tower houses sealed with gleaming white lime plaster.",
    "poster": "S-80/S80-04-scene-vie-familiale-quotidienne-interieu.jpg",
    "slides": [
      "S-80/S80-04-scene-vie-familiale-quotidienne-interieu.jpg",
      "S-80/S80-05-fabrication-artisanale-traditionnelle-br.jpg",
      "S-80/S80-06-application-minutieuse-enduit-protecteur.jpg"
    ]
  },
  {
    "id": "S-83",
    "slug": "grand-zimbabwe",
    "year": 1380,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Royaume shona · XIIIᵉ–XVᵉ s.",
    "badgeEn": "Shona Kingdom · 13th–15th c.",
    "placeFr": "Grand Zimbabwe",
    "placeEn": "Great Zimbabwe",
    "titleFr": "Grand Zimbabwe",
    "titleEn": "Great Zimbabwe: Monumental Granite Without Mortar",
    "descFr": "Entre le onzième et le quinzième siècle, Grand Zimbabwe rayonne comme capitale royale et marchande des communautés Shona, reliée aux comptoirs de l'océan Indien.",
    "descEn": "Across southern Africa’s high plateau, Shona stonecutters split and stacked nearly a million granite blocks without a drop of mortar.",
    "poster": "S-83/S83-05-vie-quotidienne-cur-enceinte-royale-entr.jpg",
    "slides": [
      "S-83/S83-05-vie-quotidienne-cur-enceinte-royale-entr.jpg",
      "S-83/S83-01-technique-ancestrale-fissuration-thermiq.jpg",
      "S-83/S83-06-elevation-enceintes-monumentales-pierre.jpg"
    ]
  },
  {
    "id": "S-84",
    "slug": "zigong",
    "year": 1835,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Chine des Qing · 1835",
    "badgeEn": "Qing China · 1835",
    "placeFr": "Zigong",
    "placeEn": "Zigong, Sichuan",
    "titleFr": "Puits de sel et pipelines en bambou de Zigong",
    "titleEn": "Zigong: Thousand-Meter Wells & Bamboo Pipelines",
    "descFr": "En dix-huit cent trente-cinq, à Zigong dans le Sichuan, le puits Shenhai franchit pour la première fois au monde le cap des mille mètres de profondeur sous un derrick de sapin ligaturé.",
    "descEn": "In 1835, Sichuan drillers reached brine and natural gas a kilometer underground using bamboo derricks and sealed bamboo pipelines.",
    "poster": "S-84/S84-06-famille-artisans-participe-taches-evapor.jpg",
    "slides": [
      "S-84/S84-06-famille-artisans-participe-taches-evapor.jpg",
      "S-84/S84-07-marchands-inspectent-production-sel-il-c.jpg",
      "S-84/S84-08-artisans-sichuan-fabriquent-canalisation.jpg"
    ]
  },
  {
    "id": "S-85",
    "slug": "al-jazari",
    "year": 1206,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Anatolie artuqide · 1206",
    "badgeEn": "Artuqid Anatolia · 1206",
    "placeFr": "Diyarbakir (ancienne Amid)",
    "placeEn": "Diyarbakir",
    "titleFr": "L’horloge à éléphant d’Al-Jazari",
    "titleEn": "Al-Jazari’s Elephant Water Clock",
    "descFr": "À Amid, en Haute-Mésopotamie, l'ingénieur Badi al-Zaman al-Jazari conçoit pour la cour artuqide un automate monumental réunissant éléphant indien, dragons chinois et phénix.",
    "descEn": "In 1206, engineer Al-Jazari united Indian, Greek, Egyptian, and Chinese traditions in a self-resetting hydraulic automaton clock.",
    "poster": "S-85/S85-02-horloge-elephant-al-jazari-chef-uvre.jpg",
    "slides": [
      "S-85/S85-02-horloge-elephant-al-jazari-chef-uvre.jpg",
      "S-85/S85-03-imposantes-murailles-fortifiees-diyarbak.jpg",
      "S-85/S85-04-savant-al-jazari-trace-plans-detailles.jpg"
    ]
  },
  {
    "id": "S-06",
    "slug": "phare-tevennec",
    "year": 1875,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Bretagne · 1875–1910",
    "badgeEn": "Brittany · 1875–1910",
    "placeFr": "Îlot de Tévennec",
    "placeEn": "Tévennec Islet, Raz de Sein",
    "titleFr": "Le phare de Tévennec",
    "titleEn": "Tévennec Lighthouse Amid Atlantic Gales",
    "descFr": "Allumé en dix-huit cent soixante-quinze au nord du redoutable raz de Sein, Tévennec se dresse sur un écueil sans arbre ni port où les tempêtes déferlent parfois par-dessus le toit.",
    "descEn": "Perched on a wave-battered reef off Brittany, keepers endured isolation and towering equinox storms to guard one of Europe’s fiercest straits.",
    "poster": "S-06/S06-03-gardien-entretient-minutieusement-prisme.jpg",
    "slides": [
      "S-06/S06-03-gardien-entretient-minutieusement-prisme.jpg",
      "S-06/S06-04-emplacement-isole-hostile-choisi-eriger.jpg",
      "S-06/S06-01-construction-acharnee-fondations-phare-s.jpg"
    ]
  },
  {
    "id": "S-51",
    "slug": "oracle-delphes",
    "year": -480,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Grèce classique · VIᵉ–IVᵉ s. av. J.-C.",
    "badgeEn": "Classical Greece · 6th–4th c. BCE",
    "placeFr": "Sanctuaire d'Apollon à Delphes",
    "placeEn": "Sanctuary of Delphi",
    "titleFr": "Oracle de Delphes",
    "titleEn": "Sanctuary and Oracle of Delphi",
    "descFr": "Du sixième au quatrième siècle avant notre ère, cités rivales, marins et souverains gravissent la Voie Sacrée en lacets de Delphes, considérée comme l'Omphalos, le centre du monde.",
    "descEn": "Clinging to the slopes of Mount Parnassus, Greek architects terraced limestone retaining walls up to Apollo’s temple where the Pythia delivered her prophecies.",
    "poster": "S-51/S51-03-pythie-inspiree-vapeurs-sacrees-rendant.jpg",
    "slides": [
      "S-51/S51-03-pythie-inspiree-vapeurs-sacrees-rendant.jpg",
      "S-51/S51-01-tailleurs-pierre-antiques-assemblant-blo.jpg",
      "S-51/S51-04-artisans-grecs-martelant-offrandes-votiv.jpg"
    ]
  },
  {
    "id": "S-30",
    "slug": "constantinople-1453",
    "year": 1453,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Basculement · Printemps 1453",
    "badgeEn": "Spring 1453",
    "placeFr": "Murailles théodosiennes et Corne d’Or",
    "placeEn": "Theodosian Walls, Constantinople",
    "titleFr": "Chute de Constantinople",
    "titleEn": "1453: The Walls of Constantinople",
    "descFr": "Bâties au cinquième siècle, les murailles théodosiennes alternent calcaire blanc et lits de briques rouges parasismiques sur trois lignes de défense, tandis qu'une lourde chaîne de fer verrouille la Corne d'Or.",
    "descEn": "For a thousand years, triple concentric land walls and harbour chains defended Constantinople until giant bronze siege bombards reshaped warfare in 1453.",
    "poster": "S-30/S30-07-puissantes-murailles-theodosiennes-leurs.jpg",
    "slides": [
      "S-30/S30-07-puissantes-murailles-theodosiennes-leurs.jpg",
      "S-30/S30-01-fabrication-terrain-boulets-pierre-spher.jpg",
      "S-30/S30-02-mise-position-colossale-bombarde-bronze.jpg"
    ]
  },
  {
    "id": "S-01",
    "slug": "craco",
    "year": 1960,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Craco, Basilicate · v. 1960",
    "badgeEn": "Italy",
    "placeFr": "Craco",
    "placeEn": "Craco, Province of Matera, Basilicata, Italy",
    "titleFr": "Craco",
    "titleEn": "Craco",
    "descFr": "Érigé autour d'une tour normande du onzième siècle en Basilicate, Craco domine des collines de blé et d'oliviers mais repose sur des ravines d'argile friable appelées calanchi.",
    "descEn": "Built around an 11th-century Norman tower in Basilicata, Craco overlooks hills of wheat and olive groves, yet rests upon ravines of friable clay known as calanchi.",
    "poster": "S-01/S01-02-intervention-carabiniers-ouvriers-lors-g.jpg",
    "slides": [
      "S-01/S01-02-intervention-carabiniers-ouvriers-lors-g.jpg",
      "S-01/S01-03-geologues-etudiant-terrains-instables-en.jpg",
      "S-01/S01-04-travaux-consolidation-manuelle-structure.jpg"
    ]
  },
  {
    "id": "S-02",
    "slug": "hashima",
    "year": 1962,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Hashima, Nagasaki · v. 1962",
    "badgeEn": "Hashima Island (Nagasaki), Japan, c. 1962",
    "placeFr": "Hashima (Gunkanjima)",
    "placeEn": "Hashima (Gunkanjima), Nagasaki",
    "titleFr": "Hashima",
    "titleEn": "Hashima",
    "descFr": "Suivre un trajet du logement aux lieux de travail et de vie collective à Hashima.",
    "descEn": "Follow a journey from housing to workplaces and communal living spaces on Hashima.",
    "poster": "S-02/S02-02-forteresse-beton-hashima-symbole-expansi.jpg",
    "slides": [
      "S-02/S02-02-forteresse-beton-hashima-symbole-expansi.jpg",
      "S-02/S02-01-mineurs-fond-se-deplacent-installations.jpg",
      "S-02/S02-03-ouvriers-consolident-infrastructures-ile.jpg"
    ]
  },
  {
    "id": "S-07",
    "slug": "centralia",
    "year": 1962,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Pennsylvanie · 1962",
    "badgeEn": "Pennsylvania",
    "placeFr": "Centralia",
    "placeEn": "Centralia, Columbia County, Pennsylvania, United States",
    "titleFr": "Centralia",
    "titleEn": "Centralia",
    "descFr": "Fondée au dix-neuvième siècle en Pennsylvanie sur un immense gisement d'anthracite, Centralia prospère avec deux mille habitants au-dessus d'un labyrinthe de galeries minières abandonnées.",
    "descEn": "Founded in the nineteenth century in Pennsylvania atop a massive anthracite deposit, Centralia once thrived with two thousand residents above a labyrinth of abandoned mining tunnels.",
    "poster": "S-07/S07-01-section-route-61-detruite-chaleur-intens.jpg",
    "slides": [
      "S-07/S07-01-section-route-61-detruite-chaleur-intens.jpg",
      "S-07/S07-02-travail-soutenement-bois-galeries-etroit.jpg",
      "S-07/S07-03-events-ventilation-installes-evacuer-gaz.jpg"
    ]
  },
  {
    "id": "S-08",
    "slug": "oradour-sur-glane",
    "year": 1938,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Limousin, France · v. 1938",
    "badgeEn": "Haute-Vienne, Limousin, France, c. 1938",
    "placeFr": "Haute-Vienne",
    "placeEn": "Haute-Vienne, Limousin",
    "titleFr": "Oradour-sur-Glane",
    "titleEn": "Oradour-sur-Glane",
    "descFr": "Suivre le parcours commémoratif d’Oradour à partir d’archives et de témoignages documentés.",
    "descEn": "Follow the commemorative path of Oradour through archives and documented testimonies.",
    "poster": "S-08/S08-03-vue-oradour-glane-1938-montrant-ses.jpg",
    "slides": [
      "S-08/S08-03-vue-oradour-glane-1938-montrant-ses.jpg",
      "S-08/S08-04-forgeron-faconne-outils-fer-forge-main.jpg",
      "S-08/S08-05-vie-quotidienne-animee-rue-principale-vi.jpg"
    ]
  },
  {
    "id": "S-09",
    "slug": "humberstone",
    "year": 1935,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Atacama, Chili · v. 1935",
    "badgeEn": "Atacama Desert, Chile, c. 1935",
    "placeFr": "Oficina Salitrera Humberstone",
    "placeEn": "Oficina Salitrera Humberstone",
    "titleFr": "Humberstone",
    "titleEn": "Humberstone",
    "descFr": "Suivre un trajet à Humberstone entre logement, lieu de travail et services du village.",
    "descEn": "Follow a journey through Humberstone between housing, workplace, and village services.",
    "poster": "S-09/S09-02-ville-humberstone-centre-nevralgique-ind.jpg",
    "slides": [
      "S-09/S09-02-ville-humberstone-centre-nevralgique-ind.jpg",
      "S-09/S09-03-infrastructures-hydrauliques-reservoirs.jpg",
      "S-09/S09-01-reseau-wagonnets-rails-servant-transport.jpg"
    ]
  },
  {
    "id": "S-10",
    "slug": "kolmanskop",
    "year": 1925,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Namibie · v. 1910-1950",
    "badgeEn": "Namibia",
    "placeFr": "Kolmanskop",
    "placeEn": "Kolmanskop, Namib Desert, near Lüderitz, Namibia",
    "titleFr": "Kolmanskop",
    "titleEn": "Kolmanskop",
    "descFr": "En dix-neuf cent huit, lorsqu'un cheminot ramasse un diamant brut dans le sable près de Lüderitz, des centaines de prospecteurs bâtissent Kolmanskop au cœur du Namib balayé par les vents.",
    "descEn": "In nineteen hundred and eight, when a railway worker picks up a rough diamond in the sand near Lüderitz, hundreds of prospectors build Kolmanskop in the heart of the wind-swept Namib.",
    "poster": "S-10/S10-02-interieurs-rudimentaires-kolmanskop-colo.jpg",
    "slides": [
      "S-10/S10-02-interieurs-rudimentaires-kolmanskop-colo.jpg",
      "S-10/S10-03-dunes-balayees-vent-reg-caillouteux-dese.jpg",
      "S-10/S10-04-avril-1908-luderitz-cheminot-zacharias-l.jpg"
    ]
  },
  {
    "id": "S-11",
    "slug": "pompei",
    "year": 79,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Campagne romaine, Pompéi · Ier siècle de n. è.",
    "badgeEn": "Roman Campania, 1st century CE",
    "placeFr": "Pompéi",
    "placeEn": "Pompeii, Campania, Italy",
    "titleFr": "Pompéi",
    "titleEn": "Pompeii",
    "descFr": "Au premier siècle en Campanie, Pompéi bouillonne d'ateliers, de boulangeries et de comptoirs de rue le long de voies pavées de basalte traversées par de hauts blocs-passages pour piétons.",
    "descEn": "In the first century in Campania, Pompeii bustled with workshops, bakeries, and street-side counters along basalt-paved streets crossed by high pedestrian stepping stones.",
    "poster": "S-11/S11-02-rue-commercante-animee-pompei-ses-passag.jpg",
    "slides": [
      "S-11/S11-02-rue-commercante-animee-pompei-ses-passag.jpg",
      "S-11/S11-04-entretien-canalisations-plomb-sein-caste.jpg",
      "S-11/S11-05-peintres-romains-appliquent-pigments-col.jpg"
    ]
  },
  {
    "id": "S-12",
    "slug": "lignes-nazca",
    "year": 200,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Pérou · v. 200 de n. è.",
    "badgeEn": "Pampa de Jumana, Peru, c. 200 CE",
    "placeFr": "Pampa de Nazca",
    "placeEn": "Nazca Pampa",
    "titleFr": "Les lignes de Nazca",
    "titleEn": "The Nazca Lines",
    "descFr": "Passer d’un détail au sol à la vue aérienne, puis montrer un tracé à l’échelle.",
    "descEn": "Moving from a ground-level detail to an aerial view, then demonstrating scale-based mapping.",
    "poster": "S-12/S12-05-creation-minutieuse-immenses-geoglyphes.jpg",
    "slides": [
      "S-12/S12-05-creation-minutieuse-immenses-geoglyphes.jpg",
      "S-12/S12-06-travail-collectif-degagement-pierres-som.jpg",
      "S-12/S12-07-utilisation-piquets-bois-cordes-assurer.jpg"
    ]
  },
  {
    "id": "S-13",
    "slug": "derinkuyu",
    "year": 780,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Cappadoce · Époque byzantine",
    "badgeEn": "Turkey",
    "placeFr": "Derinkuyu",
    "placeEn": "Derinkuyu, Cappadocia, Nevşehir Province, Turkey",
    "titleFr": "Derinkuyu",
    "titleEn": "Derinkuyu",
    "descFr": "En Cappadoce, sous un plateau de tuf volcanique tendre, les communautés d'époque byzantine agrandissent un labyrinthe de dix-huit niveaux reliés aux maisons du village pour se mettre à l'abri lors des incursions.",
    "descEn": "In Cappadocia, beneath a plateau of soft volcanic tuff, Byzantine-era communities expanded an eighteen-level labyrinth connected to village houses to take shelter during raids.",
    "poster": "S-13/S13-02-habitants-leurs-troupeaux-animent-abords.jpg",
    "slides": [
      "S-13/S13-02-habitants-leurs-troupeaux-animent-abords.jpg",
      "S-13/S13-03-plateau-cappadoce-surface-parseme-ouvert.jpg",
      "S-13/S13-04-mineurs-creusent-tuf-volcanique-aide-pic.jpg"
    ]
  },
  {
    "id": "S-15",
    "slug": "pripyat",
    "year": 1986,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Ukraine · 1986",
    "badgeEn": "Ukraine",
    "placeFr": "Pripyat",
    "placeEn": "Pripyat, Kyiv Oblast / Polesia, Ukraine",
    "titleFr": "Pripyat",
    "titleEn": "Pripyat",
    "descFr": "Fondée en dix-neuf cent soixante-dix en Ukraine au bord de la rivière Pripiat, la jeune cité atomique offre avenues arborées, palais de la culture, piscine et parc d'attractions aux familles d'ingénieurs.",
    "descEn": "Founded in nineteen seventy in Ukraine along the banks of the Prypyat River, the young atomic city offered tree-lined avenues, a palace of culture, a swimming pool, and an amusement park for the families of…",
    "poster": "S-15/S15-01-promenade-paisible-habitants-avenues-arb.jpg",
    "slides": [
      "S-15/S15-01-promenade-paisible-habitants-avenues-arb.jpg",
      "S-15/S15-02-entraineur-donnant-consignes-jeunes-nage.jpg",
      "S-15/S15-03-famille-ukrainienne-partage-repas-tradit.jpg"
    ]
  },
  {
    "id": "S-16",
    "slug": "naufrage-endurance",
    "year": 1915,
    "dur": "01:40",
    "hasEn": 0,
    "badgeFr": "Antarctique · 1914–1916",
    "badgeEn": "Antarctica and South Atlantic, 1914–1916",
    "placeFr": "Mer de Weddell et île de l'Éléphant, Antarctique",
    "placeEn": "Mer de Weddell et île de l'Éléphan",
    "titleFr": "Le naufrage de l'Endurance",
    "titleEn": "The Wreck of the Endurance",
    "descFr": "En janvier dix-neuf cent quinze, le trois-mâts en chêne et pin Endurance est pris au piège des glaces dérivantes de la mer de Weddell, avant d'être broyé par la pression de la banquise dix mois plus tard.",
    "descEn": "In January nineteen hundred and fifteen, the oak and pine three-masted ship Endurance became trapped in the drifting ice of the Weddell Sea, before being crushed by the pressure of the pack ice ten months later.",
    "poster": "S-16/S16-01-janvier-1915-trois-mats-bois-endurance.jpg",
    "slides": [
      "S-16/S16-01-janvier-1915-trois-mats-bois-endurance.jpg",
      "S-16/S16-02-ernest-shackleton-capitaine-frank-worsle.jpg",
      "S-16/S16-03-equipage-endurance-tente-liberer-navire.jpg"
    ]
  },
  {
    "id": "S-17",
    "slug": "bibliotheque-ashurbanipal",
    "year": -650,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Mésopotamie · v. 650 av. n. è.",
    "badgeEn": "Nineveh (Iraq), c. 650 BCE",
    "placeFr": "Palais Nord",
    "placeEn": "North Palace, Kuyunjik",
    "titleFr": "La bibliothèque d'Ashurbanipal",
    "titleEn": "The Library of Ashurbanipal",
    "descFr": "Suivre une tablette de sa fabrication à sa lecture moderne, en montrant ce que révèlent ses traces.",
    "descEn": "Follow a tablet from its creation to its modern reading, revealing what its traces tell us.",
    "poster": "S-17/S17-03-bibliotheque-royale-ashurbanipal-ninive.jpg",
    "slides": [
      "S-17/S17-03-bibliotheque-royale-ashurbanipal-ninive.jpg",
      "S-17/S17-04-souverain-assyrien-consulte-archives-imp.jpg",
      "S-17/S17-01-classement-rigoureux-textes-administrati.jpg"
    ]
  },
  {
    "id": "S-18",
    "slug": "mecanisme-anticythere",
    "year": -120,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Grèce · IIe–Ier siècle av. n. è.",
    "badgeEn": "Aegean Sea / Rhodes, 2nd–1st century BCE",
    "placeFr": "Épave d'Anticythère",
    "placeEn": "Antikythera Shipwreck, southern Peloponnese, Greece",
    "titleFr": "Le mécanisme d'Anticythère",
    "titleEn": "The Antikythera Mechanism",
    "descFr": "Vers cent avant notre ère, dans les ateliers astronomiques de Rhodes ou Syracuse héritiers d'Archimède, des horlogers grecs assemblent un calculateur analogique avant que son navire ne sombre près d'Anticythère.",
    "descEn": "Around one hundred BCE, in the astronomical workshops of Rhodes or Syracuse carrying on the legacy of Archimedes, Greek horologists assembled an analog computer before its ship sank near Antikythera.",
    "poster": "S-18/S18-02-mecanisme-anticythere-assemble-revele-se.jpg",
    "slides": [
      "S-18/S18-02-mecanisme-anticythere-assemble-revele-se.jpg",
      "S-18/S18-03-artisan-grec-grave-minutieusement-cadran.jpg",
      "S-18/S18-04-mecanicien-rhodes-taille-roues-dentees-t.jpg"
    ]
  },
  {
    "id": "S-19",
    "slug": "bagan",
    "year": 1170,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Plaine de Bagan, Myanmar · XIe-XIIIe s. (v. 1170)",
    "badgeEn": "Bagan Plain, Myanmar, 11th–13th centuries (c. 1170)",
    "placeFr": "Boucle de l'Irrawaddy",
    "placeEn": "Irrawaddy Loop, Bagan",
    "titleFr": "Bagan",
    "titleEn": "Bagan",
    "descFr": "Passer d’une vue d’ensemble à deux édifices, puis relier leur plan aux pratiques documentées.",
    "descEn": "Moving from a panoramic overview to two specific buildings, then connecting their floor plans to documented practices.",
    "poster": "S-19/S19-09-brume-matinale-plaine-bagan-revelant-amp.jpg",
    "slides": [
      "S-19/S19-09-brume-matinale-plaine-bagan-revelant-amp.jpg",
      "S-19/S19-01-moines-architectes-etudient-plans-constr.jpg",
      "S-19/S19-02-ouvriers-moines-installant-ornements-ter.jpg"
    ]
  },
  {
    "id": "S-20",
    "slug": "village-tyneham",
    "year": 1943,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Tyneham, Dorset, Angleterre · 1943",
    "badgeEn": "England",
    "placeFr": "Tyneham",
    "placeEn": "Tyneham, Isle of Purbeck, Dorset, England, United Kingdom",
    "titleFr": "Le village de Tyneham",
    "titleEn": "The Village of Tyneham",
    "descFr": "Niché dans un vallon verdoyant du Dorset face à la Manche, Tyneham vit paisiblement depuis des siècles de pêche, d'élevage de moutons et de chaumières en pierre de Purbeck.",
    "descEn": "Nestled in a verdant Dorset valley facing the English Channel, Tyneham lived peacefully for centuries on fishing, sheep farming, and Purbeck stone cottages.",
    "poster": "S-20/S20-02-hauteur-yeux-habitant-decouvrant-village.jpg",
    "slides": [
      "S-20/S20-02-hauteur-yeux-habitant-decouvrant-village.jpg",
      "S-20/S20-10-vallon-c-tier-tyneham-dorset-lete.jpg",
      "S-20/S20-03-vallon-paisible-tyneham-dorset-avant-gue.jpg"
    ]
  },
  {
    "id": "S-21",
    "slug": "revolution-bolchevique",
    "year": 1917,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "Petrograd, Russie · 1917-1920",
    "badgeEn": "Petrograd, Russia, 1917–1920",
    "placeFr": "Petrograd (Usine Poutilov & Smolny)",
    "placeEn": "Petrograd (Usine Poutilov & Smolny",
    "titleFr": "Révolution bolchevique",
    "titleEn": "Bolshevik Revolution",
    "descFr": "Suivre un ouvrier entre usine, soviet et rue sur une carte de Petrograd, puis comparer février et octobre.",
    "descEn": "Follow a worker between the factory, the soviet, and the street on a map of Petrograd, then compare February and October.",
    "poster": "S-21/S21-02-circulation-tramway-electrique-ancien-ru.jpg",
    "slides": [
      "S-21/S21-02-circulation-tramway-electrique-ancien-ru.jpg",
      "S-21/S21-01-transport-marchandises-traineau-hippomob.jpg",
      "S-21/S21-03-atelier-dimprimerie-petrograd-1917-ouvri.jpg"
    ]
  },
  {
    "id": "S-22",
    "slug": "eglises-sous-regime",
    "year": 1932,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "URSS, Moscou & villages russes · 1925-1988",
    "badgeEn": "USSR, 1925-1988",
    "placeFr": "Moscou & villages russes",
    "placeEn": "Moscow & Russian villages",
    "titleFr": "Églises sous le régime soviétique",
    "titleEn": "Churches Under the Soviet Regime",
    "descFr": "Suivre le parcours d’un bâtiment sur trois plans datés et comparer les usages.",
    "descEn": "Trace the history of a building across three dated floor plans and compare its various uses.",
    "poster": "S-22/S22-01-espace-devotion-clandestine-amenage-fide.jpg",
    "slides": [
      "S-22/S22-01-espace-devotion-clandestine-amenage-fide.jpg",
      "S-22/S22-02-collecte-cereales-eglise-orthodoxe-requi.jpg",
      "S-22/S22-03-demontage-cloches-eglise-rurale-russe-re.jpg"
    ]
  },
  {
    "id": "S-23",
    "slug": "mao-petit-livre",
    "year": 1966,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Pékin & provinces, Chine · 1964-1972",
    "badgeEn": "Beijing & Provinces, China, 1964–1972",
    "placeFr": "Imprimeries de Pékin & communes",
    "placeEn": "Beijing Printworks & Communes",
    "titleFr": "Mao et le Petit Livre rouge",
    "titleEn": "Mao and the Little Red Book",
    "descFr": "Suivre un exemplaire de l’impression à la lecture collective, avec comparaison des éditions.",
    "descEn": "Trace a single copy from printing to collective reading, alongside an edition comparison.",
    "poster": "S-23/S23-02-deplacement-quotidien-citoyens-bicyclett.jpg",
    "slides": [
      "S-23/S23-02-deplacement-quotidien-citoyens-bicyclett.jpg",
      "S-23/S23-03-conditionnement-empilement-editions-peti.jpg",
      "S-23/S23-04-composition-manuelle-caracteres-mobiles.jpg"
    ]
  },
  {
    "id": "S-24",
    "slug": "grand-bond-avant",
    "year": 1959,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Henan & Shanxi, Chine · 1958-1961",
    "badgeEn": "Henan & Shanxi, China, 1958-1961",
    "placeFr": "Communes populaires rurales",
    "placeEn": "Rural People's Communes",
    "titleFr": "Grand Bond en avant",
    "titleEn": "Great Leap Forward",
    "descFr": "Suivre le grain du champ aux registres et rendre visibles les écarts entre déclarations et récoltes.",
    "descEn": "Track grain from the fields to the ledgers and reveal the disparities between official reports and actual harvests.",
    "poster": "S-24/S24-04-organisation-collective-travaux-agricole.jpg",
    "slides": [
      "S-24/S24-04-organisation-collective-travaux-agricole.jpg",
      "S-24/S24-05-travaux-communautaires-ruraux-eriger-bar.jpg",
      "S-24/S24-01-mobilisation-paysanne-massive-transporta.jpg"
    ]
  },
  {
    "id": "S-25",
    "slug": "revolution-culturelle-chinoise",
    "year": 1968,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pékin & Campagnes, Chine · 1966-1976",
    "badgeEn": "Beijing, Shanghai & the countryside, 1966-1976",
    "placeFr": "Universités & villages ruraux",
    "placeEn": "Universities & rural villages",
    "titleFr": "Révolution culturelle chinoise",
    "titleEn": "Chinese Cultural Revolution",
    "descFr": "Suivre une école et un objet culturel à travers témoignages et archives datées.",
    "descEn": "Tracing a school and a cultural artifact through personal testimonies and dated archives.",
    "poster": "S-25/S25-03-jeunes-gens-attente-quai-gare-rurale.jpg",
    "slides": [
      "S-25/S25-03-jeunes-gens-attente-quai-gare-rurale.jpg",
      "S-25/S25-04-arrivee-massive-jeunes-instruits-gare-ru.jpg",
      "S-25/S25-01-scene-quai-animee-locomotive-vapeur-tran.jpg"
    ]
  },
  {
    "id": "S-26",
    "slug": "revolution-francaise",
    "year": 1789,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Paris & Versailles, France · 1789-1793",
    "badgeEn": "Versailles & Paris, France, 1789-1793",
    "placeFr": "Salle du Jeu de Paume & Paris",
    "placeEn": "Tennis Court & Paris",
    "titleFr": "Révolution française",
    "titleEn": "French Revolution",
    "descFr": "Partir d’un panier et d’un cahier de doléances puis comparer prix et salaire journalier.",
    "descEn": "Start from a market basket and a list of grievances, then compare prices and daily wages.",
    "poster": "S-26/S26-01-citoyens-delegues-se-rassemblent-1789-de.jpg",
    "slides": [
      "S-26/S26-01-citoyens-delegues-se-rassemblent-1789-de.jpg",
      "S-26/S26-02-1789-paris-patriotes-activent-presse-boi.jpg",
      "S-26/S26-03-revolutionnaires-preparent-proclamations.jpg"
    ]
  },
  {
    "id": "S-27",
    "slug": "revolution-industrielle",
    "year": 1820,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Manchester, Grande-Bretagne · v. 1800-1840",
    "badgeEn": "Manchester & Midlands, Great Britain, c. 1800-1840",
    "placeFr": "Ancoats (Manchester) & canaux",
    "placeEn": "Ancoats (Manchester) & canals",
    "titleFr": "Révolution industrielle",
    "titleEn": "Industrial Revolution",
    "descFr": "Juxtaposer atelier domestique et filature, avec une horloge et une carte des approvisionnements.",
    "descEn": "Contrast the domestic workshop with the spinning mill, featuring a clock and a supply route map.",
    "poster": "S-27/S27-05-paysage-urbain-britannique-dix-neuvieme.jpg",
    "slides": [
      "S-27/S27-05-paysage-urbain-britannique-dix-neuvieme.jpg",
      "S-27/S27-01-canaux-industriels-manchester-assurent-t.jpg",
      "S-27/S27-06-dechargement-matieres-premieres-quais-s.jpg"
    ]
  },
  {
    "id": "S-28",
    "slug": "restauration-meiji",
    "year": 1872,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Tokyo & Tomioka, Japon · v. 1872-1885",
    "badgeEn": "Tokyo, Yokohama & Tomioka, Japan, c. 1872-1885",
    "placeFr": "Gare de Shimbashi & Tomioka",
    "placeEn": "Shimbashi Station & Tomioka",
    "titleFr": "Restauration de Meiji",
    "titleEn": "Meiji Restoration",
    "descFr": "L’école dans le temple. Partir d’une ardoise et du trajet d’une enfant pour montrer comment des locaux existants ont servi aux écoles au début des réformes de Meiji.",
    "descEn": "School in the temple. Starting from a slate and a child's commute to show how existing local facilities were used for schools at the dawn of the Meiji reforms.",
    "poster": "S-28/S28-05-port-yokohama-durant-ere-meiji-temoignan.jpg",
    "slides": [
      "S-28/S28-05-port-yokohama-durant-ere-meiji-temoignan.jpg",
      "S-28/S28-06-filature-soie-tomioka-utilisant-technolo.jpg",
      "S-28/S28-01-chantier-construction-urbaine-utilisant.jpg"
    ]
  },
  {
    "id": "S-29",
    "slug": "revolution-haitienne",
    "year": 1804,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Plaine du Nord, Haïti · 1791-1810",
    "badgeEn": "Northern Plain & Milot, Haiti, 1791-1810",
    "placeFr": "Citadelle Laferrière (900 m)",
    "placeEn": "Citadelle Laferrière (900 m)",
    "titleFr": "Révolution haïtienne",
    "titleEn": "Haitian Revolution",
    "descFr": "Suivre plusieurs acteurs sur une carte des plantations, des ports et des alliances changeantes.",
    "descEn": "Follow multiple actors across a map of plantations, ports, and shifting alliances.",
    "poster": "S-29/S29-04-artillerie-lourde-fer-forge-positionnee.jpg",
    "slides": [
      "S-29/S29-04-artillerie-lourde-fer-forge-positionnee.jpg",
      "S-29/S29-05-rassemblement-population-troupes-proclam.jpg",
      "S-29/S29-06-exploitation-sucrerie-traditionnelle-pie.jpg"
    ]
  },
  {
    "id": "S-31",
    "slug": "mines-or-las",
    "year": 80,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Hispanie romaine · v. 80 de n. è.",
    "badgeEn": "León, Roman Hispania, c. 80 CE",
    "placeFr": "Las Médulas",
    "placeEn": "Las Médulas",
    "titleFr": "Mines d’or de Las Médulas",
    "titleEn": "Las Médulas Gold Mines",
    "descFr": "Remonter l’eau sur une carte puis utiliser une coupe du relief pour expliquer son rôle.",
    "descEn": "Trace the water on a map, then use a relief cross-section to explain its role.",
    "poster": "S-31/S31-03-village-exploitation-s-organise-autour-a.jpg",
    "slides": [
      "S-31/S31-03-village-exploitation-s-organise-autour-a.jpg",
      "S-31/S31-04-controle-topographique-pentes-hydrauliqu.jpg",
      "S-31/S31-05-separation-aurifere-courants-eau-canalis.jpg"
    ]
  },
  {
    "id": "S-32",
    "slug": "mines-argent-potosi",
    "year": 1600,
    "dur": "01:34",
    "hasEn": 0,
    "badgeFr": "Haut-Pérou · v. 1600",
    "badgeEn": "Cerro Rico, Upper Peru (Bolivia), c. 1600",
    "placeFr": "Potosí (4 000 m)",
    "placeEn": "Potosí (4,000 m)",
    "titleFr": "Mines d’argent de Potosí",
    "titleEn": "Silver Mines of Potosí",
    "descFr": "Suivre le minerai, les travailleurs et la monnaie sur une coupe puis une carte commerciale.",
    "descEn": "Follow the ore, the workers, and the currency across a cross-section followed by a trade map.",
    "poster": "S-32/S32-05-paysage-urbain-potosi-marque-ses-infrast.jpg",
    "slides": [
      "S-32/S32-05-paysage-urbain-potosi-marque-ses-infrast.jpg",
      "S-32/S32-01-extraction-artisanale-transport-minerai.jpg",
      "S-32/S32-06-mineur-extrait-minerai-argent-main-galer.jpg"
    ]
  },
  {
    "id": "S-33",
    "slug": "sel-comme-ressource",
    "year": 1750,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Guérande, France · v. 1750",
    "badgeEn": "Guérande, France, c. 1750",
    "placeFr": "Marais de Guérande",
    "placeEn": "Guérande Marshes",
    "titleFr": "Le sel comme ressource stratégique",
    "titleEn": "Salt as a Strategic Resource",
    "descFr": "Mettre un sac de sel à l’échelle d’un ménage puis montrer les frontières fiscales.",
    "descEn": "Scale a bag of salt down to a household level, then reveal the fiscal borders.",
    "poster": "S-33/S33-03-paysage-marais-salants-domine-grenier-se.jpg",
    "slides": [
      "S-33/S33-03-paysage-marais-salants-domine-grenier-se.jpg",
      "S-33/S33-04-recolte-traditionnelle-sel-marais-gueran.jpg"
    ]
  },
  {
    "id": "S-34",
    "slug": "bois-grandes-flottes",
    "year": 1765,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Rochefort, France · v. 1765",
    "badgeEn": "Tronçais & Rochefort, c. 1765",
    "placeFr": "Arsenal de Rochefort",
    "placeEn": "Rochefort Arsenal",
    "titleFr": "Le bois des grandes flottes",
    "titleEn": "The Timber of the Great Fleets",
    "descFr": "Suivre un chêne de la forêt au chantier et comparer des volumes de bois utilisable.",
    "descEn": "Follow an oak from the forest to the shipyard and compare the volumes of usable timber.",
    "poster": "S-34/S34-05-ouvriers-charpentiers-s-activant-autour.jpg",
    "slides": [
      "S-34/S34-05-ouvriers-charpentiers-s-activant-autour.jpg",
      "S-34/S34-06-inspection-rigoureuse-grumes-chene-offic.jpg",
      "S-34/S34-03-debitage-manuel-madriers-chene-grand-pas.jpg"
    ]
  },
  {
    "id": "S-35",
    "slug": "cuivre-etain-age",
    "year": -1320,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "Chypre · v. 1320 av. n. è.",
    "badgeEn": "Cyprus & Uluburun, c. 1320 BCE",
    "placeFr": "Enkomi",
    "placeEn": "Enkomi, Cyprus",
    "titleFr": "Cuivre, étain et âge du bronze",
    "titleEn": "Copper, Tin, and the Bronze Age",
    "descFr": "Décomposer un objet en matières premières et cartographier les origines possibles.",
    "descEn": "Deconstruct an artifact into its raw materials and map their potential origins.",
    "poster": "S-35/S35-02-artisan-faconnant-lame-bronze-aide-pierr.jpg",
    "slides": [
      "S-35/S35-02-artisan-faconnant-lame-bronze-aide-pierr.jpg",
      "S-35/S35-01-preparation-logistique-transport-lingots.jpg",
      "S-35/S35-09-chargement-lingots-cuivre-forme-peau-buf.jpg"
    ]
  },
  {
    "id": "S-36",
    "slug": "fer-societes",
    "year": -1000,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Anatolie · v. 1000 av. n. è.",
    "badgeEn": "Anatolia & Levant, c. 1000 BCE",
    "placeFr": "Hattusa",
    "placeEn": "Hattusa, Anatolia",
    "titleFr": "Le fer et les sociétés",
    "titleEn": "Iron and Societies",
    "descFr": "Comparer deux outils, leurs matières premières et leurs chaînes de fabrication.",
    "descEn": "Compare two tools, their raw materials, and their production processes.",
    "poster": "S-36/S36-03-agriculture-metallurgie-fer-se-developpe.jpg",
    "slides": [
      "S-36/S36-03-agriculture-metallurgie-fer-se-developpe.jpg",
      "S-36/S36-04-reduction-minerai-fer-bas-fourneau-requi.jpg",
      "S-36/S36-05-maintien-temperature-fourneau-s-effectue.jpg"
    ]
  },
  {
    "id": "S-37",
    "slug": "charbon-industrialisation",
    "year": 1785,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Coalbrookdale, Angleterre · v. 1785",
    "badgeEn": "Coalbrookdale, Great Britain, c. 1785",
    "placeFr": "Ironbridge Gorge",
    "placeEn": "Ironbridge Gorge",
    "titleFr": "Charbon et industrialisation",
    "titleEn": "Coal and Industrialization",
    "descFr": "Relier mine, canal et usine sur une carte, puis comparer l’énergie du charbon et du bois.",
    "descEn": "Connect mine, canal, and factory on a map, then compare the energy of coal versus wood.",
    "poster": "S-37/S37-04-ateliers-finition-grues-levage-permetten.jpg",
    "slides": [
      "S-37/S37-04-ateliers-finition-grues-levage-permetten.jpg",
      "S-37/S37-01-ouvriers-coalbrookdale-transportent-char.jpg",
      "S-37/S37-05-activite-intense-autour-fourneaux-mobili.jpg"
    ]
  },
  {
    "id": "S-38",
    "slug": "petrole-monde-moderne",
    "year": 1865,
    "dur": "01:27",
    "hasEn": 0,
    "badgeFr": "Titusville, Pennsylvanie · v. 1865",
    "badgeEn": "Titusville, Pennsylvania, c. 1865",
    "placeFr": "Oil Creek",
    "placeEn": "Oil Creek, Titusville",
    "titleFr": "Pétrole et monde moderne",
    "titleEn": "Oil and the Modern World",
    "descFr": "Suivre les fractions d’un baril par un schéma et situer leurs usages dans le temps.",
    "descEn": "Trace the fractions of a barrel through a diagram and situate their uses over time.",
    "poster": "S-38/S38-08-travailleurs-petrole-pennsylvanie-entour.jpg",
    "slides": [
      "S-38/S38-08-travailleurs-petrole-pennsylvanie-entour.jpg",
      "S-38/S38-01-chantier-extraction-petroliere-titusvill.jpg",
      "S-38/S38-02-assemblage-manuel-derrick-bois-equipe-ou.jpg"
    ]
  },
  {
    "id": "S-39",
    "slug": "guano-perou",
    "year": 1860,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Îles Chincha, Pérou · v. 1860",
    "badgeEn": "Chincha Islands & Callao, Peru, c. 1860",
    "placeFr": "Îles Chincha",
    "placeEn": "Chincha Islands, Peru",
    "titleFr": "Guano du Pérou",
    "titleEn": "Peruvian Guano",
    "descFr": "Suivre un chargement du littoral au champ et comparer son apport fertilisant.",
    "descEn": "Trace a cargo from the coastline to the fields and compare its fertilizing impact.",
    "poster": "S-39/S39-05-goulottes-bois-descendaient-guano-falais.jpg",
    "slides": [
      "S-39/S39-05-goulottes-bois-descendaient-guano-falais.jpg",
      "S-39/S39-01-extraction-chargement-guano-falaises-ile.jpg",
      "S-39/S39-06-ouvriers-extrayaient-pioche-guano-pentes.jpg"
    ]
  },
  {
    "id": "S-40",
    "slug": "commerce-epices",
    "year": 1502,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Calicut, Inde · v. 1500",
    "badgeEn": "Kerala, Moluccas & Venice, c. 1500",
    "placeFr": "Calicut (Kozhikode) & Ternate",
    "placeEn": "Calicut (Kozhikode) & Ternate",
    "titleFr": "Commerce des épices",
    "titleEn": "The Spice Trade",
    "descFr": "Suivre le poivre à travers ports, intermédiaires et cartes saisonnières.",
    "descEn": "Follow black pepper across ports, intermediaries, and seasonal navigation routes.",
    "poster": "S-40/S40-03-negoce-epices-attire-marchands-etrangers.jpg",
    "slides": [
      "S-40/S40-03-negoce-epices-attire-marchands-etrangers.jpg",
      "S-40/S40-04-marchands-locaux-etalent-trient-precieus.jpg",
      "S-40/S40-05-cueillette-minutieuse-poivre-noir-se-fai.jpg"
    ]
  },
  {
    "id": "S-41",
    "slug": "glace-naturelle",
    "year": 1833,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Boston, États-Unis · XIXe siècle",
    "badgeEn": "New England and export markets, 19th century",
    "placeFr": "Boston et étang de Walden",
    "placeEn": "Boston and Walden Pond, Massachusetts, United States",
    "titleFr": "Glace naturelle",
    "titleEn": "Natural Ice",
    "descFr": "Coupe d’une glacière et suivi d’un chargement depuis le lac jusqu’au client.",
    "descEn": "Cross-section of an icehouse followed by tracking a shipment from the lake to the customer.",
    "poster": "S-41/S41-03-glace-importee-est-debarquee-ports-tropi.jpg",
    "slides": [
      "S-41/S41-03-glace-importee-est-debarquee-ports-tropi.jpg",
      "S-41/S41-04-marquage-glace-chevaux-permet-decouper-b.jpg",
      "S-41/S41-05-ouvriers-decoupent-glace-blocs-uniformes.jpg"
    ]
  },
  {
    "id": "S-42",
    "slug": "irrigation-mesopotamie",
    "year": -2100,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Mésopotamie · v. 2100 av. J.-C.",
    "badgeEn": "Sumerian Plain (Ur & Lagash), c. 2100 BCE",
    "placeFr": "Plaine d'Ur et Lagash",
    "placeEn": "Plain of Ur and Lagash",
    "titleFr": "Irrigation en Mésopotamie",
    "titleEn": "Irrigation in Mesopotamia",
    "descFr": "Maquette de canaux et carte du calendrier agricole, avec comparaison des surfaces irriguées.",
    "descEn": "Model of canals and an agricultural calendar map, with a comparison of irrigated areas.",
    "poster": "S-42/S42-03-systeme-irrigation-sumerien-acheve-assur.jpg",
    "slides": [
      "S-42/S42-03-systeme-irrigation-sumerien-acheve-assur.jpg",
      "S-42/S42-04-scribe-sumerien-supervise-travaux-irriga.jpg",
      "S-42/S42-05-ouvriers-sumeriens-consolidant-berges-ca.jpg"
    ]
  },
  {
    "id": "S-43",
    "slug": "ressources-sur-rapa",
    "year": 1430,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Rapa Nui · v. 1450",
    "badgeEn": "Rapa Nui (Easter Island), c. 1450",
    "placeFr": "Rano Raraku & littoral",
    "placeEn": "Rano Raraku & coastline",
    "titleFr": "Ressources sur Rapa Nui",
    "titleEn": "Resources on Rapa Nui",
    "descFr": "Montrer un jardin de pierres, cartographier les sols et rapprocher plusieurs indices environnementaux.",
    "descEn": "Showcase a stone garden, map the soils, and bring together multiple environmental clues.",
    "poster": "S-43/S43-04-habitants-cultivent-leurs-terres-protege.jpg",
    "slides": [
      "S-43/S43-04-habitants-cultivent-leurs-terres-protege.jpg",
      "S-43/S43-01-sculpteur-artisan-rapa-nui-presente-ses.jpg",
      "S-43/S43-05-communaute-s-affaire-preparation-repas-c.jpg"
    ]
  },
  {
    "id": "S-44",
    "slug": "odyssee-voyage-ulysse",
    "year": -800,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Mer Ionienne & Ithaque · v. 1200-750 av. J.-C.",
    "badgeEn": "Ionian Sea & Ithaca, c. 1200-750 BC",
    "placeFr": "Ithaque & mer Ionienne",
    "placeEn": "Ithaca & Ionian Sea",
    "titleFr": "Odyssée et voyage d’Ulysse",
    "titleEn": "Odyssey and Voyage of Ulysses",
    "descFr": "Faire alterner épisodes racontés, carte à repères attestés et exercice de navigation par les vents.",
    "descEn": "Alternating narrated episodes, map with verified landmarks, and wind-based navigation exercises.",
    "poster": "S-44/S44-01-navire-mycenien-bois-cedre-naviguant-cot.jpg",
    "slides": [
      "S-44/S44-01-navire-mycenien-bois-cedre-naviguant-cot.jpg",
      "S-44/S44-02-amarrage-galere-mycenienne-cote-rocheuse.jpg",
      "S-44/S44-03-galere-antique-manuvree-rameurs-long-fal.jpg"
    ]
  },
  {
    "id": "S-45",
    "slug": "guerre-troie",
    "year": -1220,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Citadelle de Troie (Hisarlik) · v. 1250-1180 av. J.-C.",
    "badgeEn": "Hisarlik (Troy VI-VIIa), c. 1250-1180 BCE",
    "placeFr": "Citadelle de Troie (Hisarlik)",
    "placeEn": "Citadel of Troy (Hisarlik)",
    "titleFr": "Guerre de Troie",
    "titleEn": "Trojan War",
    "descFr": "Superposer les couches du site et faire lire un passage de l’épopée.",
    "descEn": "Superimpose the strata of the site and present a reading of an epic passage.",
    "poster": "S-45/S45-01-vue-generale-imposantes-fortifications-p.jpg",
    "slides": [
      "S-45/S45-01-vue-generale-imposantes-fortifications-p.jpg",
      "S-45/S45-05-ane-bat-chemine-chemin-pave-menant.jpg",
      "S-45/S45-06-bateaux-bois-sont-echoues-plage-pied.jpg"
    ]
  },
  {
    "id": "S-46",
    "slug": "minotaure-palais-cnossos",
    "year": -1550,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Cnossos, Crète minoenne · v. 1600-1450 av. J.-C.",
    "badgeEn": "Knossos, Minoan Crete, c. 1600-1450 BC",
    "placeFr": "Palais de Cnossos",
    "placeEn": "Palace of Knossos",
    "titleFr": "Minotaure et palais de Cnossos",
    "titleEn": "Minotaur and the Palace of Knossos",
    "descFr": "Comparer le plan de Cnossos, un objet figurant un taureau et un plan imaginaire étiqueté.",
    "descEn": "Compare the plan of Knossos, an artifact depicting a bull, and an annotated imaginary floor plan.",
    "poster": "S-46/S46-01-majestueux-palais-cnossos-crete-minoenne.jpg",
    "slides": [
      "S-46/S46-01-majestueux-palais-cnossos-crete-minoenne.jpg",
      "S-46/S46-02-superbes-escaliers-interieurs-palais-cno.jpg",
      "S-46/S46-03-detail-architecture-minoenne-cnossos-mon.jpg"
    ]
  },
  {
    "id": "S-47",
    "slug": "atlantide",
    "year": -360,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Athènes & Théra · 360 av. J.-C. & Âge du Bronze",
    "badgeEn": "Athens (360 BCE) & Thera",
    "placeFr": "Académie & caldeira de Théra",
    "placeEn": "Academy & Caldera of Thera",
    "titleFr": "Atlantide",
    "titleEn": "Atlantis",
    "descFr": "Distinguer le monde du dialogue et une carte de contexte grecque, puis lire un court passage.",
    "descEn": "Distinguish the world of the dialogue from a Greek context map, then read a short passage.",
    "poster": "S-47/S47-03-galeres-antiques-naviguant-baie-santorin.jpg",
    "slides": [
      "S-47/S47-03-galeres-antiques-naviguant-baie-santorin.jpg",
      "S-47/S47-04-architecte-antique-consultant-plans-geom.jpg",
      "S-47/S47-01-chantier-naval-antique-ou-ouvriers-assem.jpg"
    ]
  },
  {
    "id": "S-48",
    "slug": "douze-travaux-heracles",
    "year": -550,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Argolide & Olympie · v. 1250-450 av. J.-C.",
    "badgeEn": "Argolis & Olympia, Greece, c. 1250-450 BCE",
    "placeFr": "Tirynthe",
    "placeEn": "Tiryns, Nemea & Olympia",
    "titleFr": "Douze travaux d’Héraclès",
    "titleEn": "The Twelve Labors of Heracles",
    "descFr": "Associer une sélection de travaux à des objets figurés, puis comparer les variantes.",
    "descEn": "Pairing a selection of labors with figurative objects, then comparing the variations.",
    "poster": "S-48/S48-08-potier-decore-habilement-amphore-figures.jpg",
    "slides": [
      "S-48/S48-08-potier-decore-habilement-amphore-figures.jpg",
      "S-48/S48-01-tailleurs-pierre-s-activent-couloir-murs.jpg",
      "S-48/S48-02-chantier-antique-anime-montre-taille-blo.jpg"
    ]
  },
  {
    "id": "S-49",
    "slug": "mont-olympe-dieux",
    "year": -420,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Massif de l'Olympe & Dion · v. 700-350 av. J.-C.",
    "badgeEn": "Olympus Massif & Dion, Greece, c. 700-350 BCE",
    "placeFr": "Mont Olympe & sanctuaire de Dion",
    "placeEn": "Mount Olympus & Sanctuary of Dion",
    "titleFr": "Mont Olympe et dieux grecs",
    "titleEn": "Mount Olympus and the Greek Gods",
    "descFr": "Passer d’un relief réel à une scène mythique puis situer un sanctuaire attesté.",
    "descEn": "Transitioning from a real geographical landscape to a mythical scene, and subsequently locating a documented sanctuary.",
    "poster": "S-49/S49-06-stands-offrandes-poteries-disposes-dalle.jpg",
    "slides": [
      "S-49/S49-06-stands-offrandes-poteries-disposes-dalle.jpg",
      "S-49/S49-01-sculpteurs-faconnent-statue-divine-abri.jpg",
      "S-49/S49-02-transport-pose-blocs-calcaire-animent-ch.jpg"
    ]
  },
  {
    "id": "S-50",
    "slug": "hades-monde-souterrain",
    "year": -400,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Achéron (Épire) & Athènes · v. 500-300 av. J.-C.",
    "badgeEn": "Acheron (Epirus) & Athens, c. 500–300 BC",
    "placeFr": "Fleuve Achéron & Nekromanteion",
    "placeEn": "Acheron River & Nekromanteion",
    "titleFr": "Hadès et monde souterrain",
    "titleEn": "Hades and the Underworld",
    "descFr": "Comparer une scène textuelle, un vase et un rite documenté.",
    "descEn": "Compare a textual scene, a vase painting, and a documented ritual.",
    "poster": "S-50/S50-10-crypte-souterraine-nekromanteion-lieu-ri.jpg",
    "slides": [
      "S-50/S50-10-crypte-souterraine-nekromanteion-lieu-ri.jpg",
      "S-50/S50-01-construction-nekromanteion-rives-acheron.jpg",
      "S-50/S50-02-transport-fluvial-materiaux-site-sanctua.jpg"
    ]
  },
  {
    "id": "S-52",
    "slug": "promethee-feu",
    "year": -440,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Athènes (Céramique) & Caucase · v. 600-400 av. J.-C.",
    "badgeEn": "Caucasus & Athens (Ceramics), c. 600-400 BCE",
    "placeFr": "Fours et fonderies d'Athènes",
    "placeEn": "Furnaces and Foundries of Athens",
    "titleFr": "Prométhée et le feu",
    "titleEn": "Prometheus and Fire",
    "descFr": "Comparer des versions et montrer les usages matériels du feu par trois objets.",
    "descEn": "Compare accounts and demonstrate the material uses of fire through three objects.",
    "poster": "S-52/S52-03-potiers-grecs-rangent-amphores-terre-cui.jpg",
    "slides": [
      "S-52/S52-03-potiers-grecs-rangent-amphores-terre-cui.jpg",
      "S-52/S52-01-artisan-grec-utilisant-tige-ferule-trans.jpg",
      "S-52/S52-04-ouvriers-antiques-activant-soufflets-cui.jpg"
    ]
  },
  {
    "id": "S-53",
    "slug": "dedale-icare",
    "year": -450,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Cnossos & mer Icarienne · v. 1500-450 av. J.-C.",
    "badgeEn": "Crete & Icarian Sea, c. 1500–450 BC",
    "placeFr": "Cnossos & falaises d'Ikaria",
    "placeEn": "Knossos & Cliffs of Ikaria",
    "titleFr": "Dédale et Icare",
    "titleEn": "Daedalus and Icarus",
    "descFr": "Illustrer le vol comme scène mythique, puis relier l’itinéraire au relief et aux vents réels.",
    "descEn": "Illustrate flight as a mythical scene, then connect the itinerary to real terrain and winds.",
    "poster": "S-53/S53-03-assemblage-final-prend-forme-alors-que.jpg",
    "slides": [
      "S-53/S53-03-assemblage-final-prend-forme-alors-que.jpg",
      "S-53/S53-04-maitre-artisan-mesure-assemble-premiers.jpg",
      "S-53/S53-01-artisan-prepare-elements-bois-roseau-nec.jpg"
    ]
  },
  {
    "id": "S-54",
    "slug": "persephone-saisons",
    "year": -460,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Éleusis, Attique · v. 600-350 av. J.-C.",
    "badgeEn": "Eleusis & Attica, Greece, c. 600–350 BCE",
    "placeFr": "Sanctuaire d'Éleusis & plaine Rarienne",
    "placeEn": "Sanctuaire d'Éleusis & plaine Rari",
    "titleFr": "Perséphone et les saisons",
    "titleEn": "Persephone and the Seasons",
    "descFr": "Le tiers de Perséphone. Partir d’une grenade, comparer le tiers de l’année dans l’Hymne à Déméter à la moitié chez Ovide, puis revenir aux vestiges d’Éleusis.",
    "descEn": "Persephone's third. Starting from a pomegranate, compare the third of the year in the Homeric Hymn to Demeter with the half in Ovid, then return to the ruins of Eleusis.",
    "poster": "S-54/S54-01-kernos-cultuel-terre-cuite-silos-grains.jpg",
    "slides": [
      "S-54/S54-01-kernos-cultuel-terre-cuite-silos-grains.jpg",
      "S-54/S54-02-moisson-ble-pied-ploutonion-sanctuaire-e.jpg",
      "S-54/S54-03-taille-blocs-marbre-levage-colonnes-edif.jpg"
    ]
  },
  {
    "id": "S-55",
    "slug": "jason-toison-or",
    "year": -600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Thessalie & Colchide · v. 1300-500 av. J.-C.",
    "badgeEn": "Thessaly, Bosporus & Colchis (Georgia), c. 1300-500 BCE",
    "placeFr": "Golfe de Pagases & rivières de Colchide",
    "placeEn": "Golfe de Pagases & rivières de Col",
    "titleFr": "Jason et Toison d’or",
    "titleEn": "Jason and the Golden Fleece",
    "descFr": "Comparer carte des routes maritimes et trajet raconté, avec légendes distinctes.",
    "descEn": "Compare the map of maritime routes with the narrated journey, featuring distinct legends.",
    "poster": "S-55/S55-05-orpailleurs-utilisent-toisons-mouton-cap.jpg",
    "slides": [
      "S-55/S55-05-orpailleurs-utilisent-toisons-mouton-cap.jpg",
      "S-55/S55-06-technique-ancestrale-recuperation-or-imm.jpg",
      "S-55/S55-01-construction-navale-artisanale-littoral.jpg"
    ]
  },
  {
    "id": "S-57",
    "slug": "aqueducs-romains",
    "year": 50,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Nîmes, Gaule · Ier siècle apr. J.-C.",
    "badgeEn": "Nîmes, Roman Imperial Era",
    "placeFr": "Aqueduc de Nîmes et Pont du Gard",
    "placeEn": "Nîmes Aqueduct and Pont du Gard, Occitanie, France",
    "titleFr": "Aqueducs romains",
    "titleEn": "Roman Aqueducts",
    "descFr": "Au premier siècle de notre ère, l'aqueduc de Nîmes achemine chaque jour trente-cinq mille mètres cubes d'eau de source avec seulement douze mètres de dénivelé total d'un bout à l'autre du parcours.",
    "descEn": "In the first century AD, the Nîmes aqueduct transported thirty-five thousand cubic meters of spring water daily with a total elevation drop of only twelve meters from one end of the route to the other.",
    "poster": "S-57/S57-06-bassin-distribution-repartit-eau-aqueduc.jpg",
    "slides": [
      "S-57/S57-06-bassin-distribution-repartit-eau-aqueduc.jpg",
      "S-57/S57-01-ingenieurs-romains-ou-libratores-utilise.jpg",
      "S-57/S57-07-technicien-romain-ajuste-son-niveau-eau.jpg"
    ]
  },
  {
    "id": "S-58",
    "slug": "terrasses-agricoles-incas",
    "year": 1450,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Andes, Pérou · Époque Inca",
    "badgeEn": "Peruvian Andes, Incan era with earlier developments depending on the site",
    "placeFr": "Pisac et Moray",
    "placeEn": "Pisac and Moray, Sacred Valley of the Incas, Cusco Region, Peru",
    "titleFr": "Terrasses agricoles incas",
    "titleEn": "Incan Agricultural Terraces",
    "descFr": "Au quinzième siècle dans la Vallée Sacrée des Andes, à plus de trois mille mètres d'altitude, les pentes abruptes et les gelées nocturnes menacent chaque récolte.",
    "descEn": "In the 15th century in the Sacred Valley of the Andes, at over three thousand meters of altitude, steep slopes and nocturnal frosts threatened every harvest.",
    "poster": "S-58/S58-05-devant-greniers-ventiles-etat-qullqas-co.jpg",
    "slides": [
      "S-58/S58-05-devant-greniers-ventiles-etat-qullqas-co.jpg",
      "S-58/S58-01-chantier-terrasse-inca-anden-vallee-sacr.jpg",
      "S-58/S58-06-terrasses-salines-maras-vallee-sacree-re.jpg"
    ]
  },
  {
    "id": "S-59",
    "slug": "cathedrales-medievales",
    "year": 1220,
    "dur": "01:27",
    "hasEn": 0,
    "badgeFr": "Chartres · Moyen Âge central",
    "badgeEn": "Chartres, High Middle Ages",
    "placeFr": "Cathédrale Notre-Dame de Chartres, Eure-et-Loir, France",
    "placeEn": "Cathédrale Notre-Dame de Chartres",
    "titleFr": "Cathédrales médiévales",
    "titleEn": "Medieval Cathedrals",
    "descFr": "Après l'incendie de onze cent quatre-vingt-quatorze, maîtres d'œuvre, charpentiers et bourgeois de Chartres rebâtissent en trente ans une nef monumentale financée par les foires aux blés de Beauce et les métiers.",
    "descEn": "Following the fire of eleven hundred and ninety-four, master builders, carpenters, and burghers of Chartres rebuilt a monumental nave in thirty years, funded by the grain fairs of Beauce and the trade guilds.",
    "poster": "S-59/S59-07-fideles-traversent-labyrinthe-cathedrale.jpg",
    "slides": [
      "S-59/S59-07-fideles-traversent-labyrinthe-cathedrale.jpg",
      "S-59/S59-08-maitre-uvre-presente-avancees-vitraux-co.jpg",
      "S-59/S59-09-maitre-uvre-prepare-traces-geometriques.jpg"
    ]
  },
  {
    "id": "S-60",
    "slug": "statues-rapa-nui",
    "year": 1350,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Rapa Nui · Période précoloniale",
    "badgeEn": "Rapa Nui, pre-contact period",
    "placeFr": "Rano Raraku et ahu d'Anakena",
    "placeEn": "Rano Raraku and Anakena ahu, Easter Island (Rapa Nui), Chile",
    "titleFr": "Statues de Rapa Nui",
    "titleEn": "Statues of Rapa Nui",
    "descFr": "Entre le treizième et le seizième siècle sur l'île volcanique la plus isolée du Pacifique, les clans sculptent dans le tuf du cratère Rano Raraku les visages protecteurs de leurs ancêtres, les moai.",
    "descEn": "Between the thirteenth and sixteenth centuries on the most isolated volcanic island in the Pacific, clans carved the protective faces of their ancestors, the moai, from the tuff of the Rano Raraku crater.",
    "poster": "S-60/S60-06-chefs-clans-communaute-se-rassemblent-de.jpg",
    "slides": [
      "S-60/S60-06-chefs-clans-communaute-se-rassemblent-de.jpg",
      "S-60/S60-01-sculpteur-faconne-outil-pierre-taillee-i.jpg",
      "S-60/S60-02-maitres-sculpteurs-extraient-moai-flancs.jpg"
    ]
  },
  {
    "id": "S-61",
    "slug": "routes-romaines",
    "year": -312,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Italie romaine · République et Empire",
    "badgeEn": "Italy and the Roman World, Republic and Empire",
    "placeFr": "Via Appia",
    "placeEn": "Via Appia, from Rome to Brindisi, Italy",
    "titleFr": "Routes romaines",
    "titleEn": "Roman Roads",
    "descFr": "Dès le quatrième siècle avant notre ère avec la Via Appia, Rome tisse un réseau de quatre-vingt mille kilomètres de grandes voies pavées reliant provinces, ports et garnisons.",
    "descEn": "Beginning in the fourth century BCE with the Via Appia, Rome wove a network of eighty thousand kilometers of grand paved highways connecting provinces, ports, and garrisons.",
    "poster": "S-61/S61-04-vue-voie-romaine-achevee-artere-vitale.jpg",
    "slides": [
      "S-61/S61-04-vue-voie-romaine-achevee-artere-vitale.jpg",
      "S-61/S61-05-arpenteurs-militaires-romains-utilisant.jpg",
      "S-61/S61-01-chantier-construction-voie-romaine-montr.jpg"
    ]
  },
  {
    "id": "S-62",
    "slug": "polders-neerlandais",
    "year": 1612,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pays-Bas · Époque moderne",
    "badgeEn": "Netherlands, Early Modern to Contemporary Era",
    "placeFr": "Beemster et polders du Zuiderzee",
    "placeEn": "Beemster and Zuiderzee Polders, North Holland, Netherlands",
    "titleFr": "Polders néerlandais",
    "titleEn": "Dutch Polders",
    "descFr": "Au Siècle d'or, dans le Beemster et le Schermer en Hollande-Septentrionale, ingénieurs comme Jan Adriaanszoon Leeghwater transforment des mers intérieures menaçantes en damiers agricoles fertiles.",
    "descEn": "During the Golden Age, in the Beemster and Schermer regions of North Holland, engineers such as Jan Adriaanszoon Leeghwater transformed menacing inland seas into fertile agricultural checkerboards.",
    "poster": "S-62/S62-04-reseau-geometrique-canaux-parcelles-asse.jpg",
    "slides": [
      "S-62/S62-04-reseau-geometrique-canaux-parcelles-asse.jpg",
      "S-62/S62-05-ingenieurs-commanditaires-neerlandais-pl.jpg",
      "S-62/S62-06-batterie-moulins-vent-exhaure-releve-eau.jpg"
    ]
  },
  {
    "id": "S-63",
    "slug": "qanats-persans",
    "year": -525,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Plateau iranien · Longue durée historique",
    "badgeEn": "Iranian Plateau, long historical duration",
    "placeFr": "Qanat de Gonabad et région de Yazd, plateau iranien, Iran",
    "placeEn": "Qanat de Gonabad et région de Yazd",
    "titleFr": "Qanats persans",
    "titleEn": "Persian Qanats",
    "descFr": "Depuis trois mille ans sur le plateau aride d'Iran, la chaleur évapore aussitôt l'eau en surface tandis que les nappes phréatiques dorment au pied des montagnes lointaines.",
    "descEn": "For three thousand years on the arid plateau of Iran, surface heat instantly evaporates water while groundwater tables lie dormant at the foot of distant mountains.",
    "poster": "S-63/S63-03-meunerie-souterraine-actionnee-puissance.jpg",
    "slides": [
      "S-63/S63-03-meunerie-souterraine-actionnee-puissance.jpg",
      "S-63/S63-01-extraction-deblais-puisatiers-persans-ai.jpg",
      "S-63/S63-04-pose-minutieuse-anneaux-ovales-terre-cui.jpg"
    ]
  },
  {
    "id": "S-64",
    "slug": "alimentation",
    "year": 75,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Rome impériale & Europe occidentale · Ier s. et XVIIIe s.",
    "badgeEn": "Imperial Rome (1st c.) & Western European Towns (18th c.)",
    "placeFr": "Boulangeries de Pompéi & cuisines médiévales",
    "placeEn": "Boulangeries de Pompéi & cuisines ",
    "titleFr": "Alimentation",
    "titleEn": "Diet & Sustenance",
    "descFr": "Comparer le panier alimentaire quotidien d'un foyer populaire de la Rome antique et d'un artisan européen du XVIIIe siècle en part réelle du revenu journalier.",
    "descEn": "Comparing the daily food basket of an ancient Roman working-class family and an 18th-century European artisan as a real share of daily income.",
    "poster": "S-64/S64-01-boulangerie-medievale-artisans-faconnent.jpg",
    "slides": [
      "S-64/S64-01-boulangerie-medievale-artisans-faconnent.jpg",
      "S-64/S64-02-cuisines-seigneuriales-s-activent-autour.jpg",
      "S-64/S64-03-rome-antique-boulangeries-quartier-prepa.jpg"
    ]
  },
  {
    "id": "S-65",
    "slug": "chauffage",
    "year": 1320,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Europe du Nord · Moyen Âge et XIXe siècle",
    "badgeEn": "Northern Europe, Middle Ages and 19th Century",
    "placeFr": "Maisons à colombages d'Allemagne et d'Angleterre, Moyen Âge et XIXe siècle",
    "placeEn": "Maisons à colombages d'Allemagne e",
    "titleFr": "Chauffage",
    "titleEn": "Heating",
    "descFr": "Suivre bois, foyer et fumée en coupe puis comparer chaleur utile et ventilation.",
    "descEn": "Trace wood, hearth, and smoke in cross-section, then compare useful heat and ventilation.",
    "poster": "S-65/S65-02-poele-ceramique-ou-kachelofen-permet-dif.jpg",
    "slides": [
      "S-65/S65-02-poele-ceramique-ou-kachelofen-permet-dif.jpg",
      "S-65/S65-03-corvee-bois-hivernale-foret-alimenter-fo.jpg",
      "S-65/S65-04-comparaison-technique-entre-foyer-ouvert.jpg"
    ]
  },
  {
    "id": "S-66",
    "slug": "eclairage",
    "year": 1765,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Méditerranée antique & Paris · v. 1765",
    "badgeEn": "Ancient Mediterranean & Paris (c. 1765)",
    "placeFr": "Ateliers antiques & rues de Paris 1765",
    "placeEn": "Ateliers antiques & rues de Paris ",
    "titleFr": "Éclairage",
    "titleEn": "Lighting",
    "descFr": "Comparer la zone éclairée par lampe à huile et éclairage au gaz pour un même usage.",
    "descEn": "Compare the area illuminated by an oil lamp versus gas lighting for the same usage.",
    "poster": "S-66/S66-02-lanterne-rue-fer-forge-vitrage-installee.jpg",
    "slides": [
      "S-66/S66-02-lanterne-rue-fer-forge-vitrage-installee.jpg",
      "S-66/S66-03-potier-antique-faconne-lampes-huile-terr.jpg",
      "S-66/S66-04-coulage-cire-fondue-moules-bois-producti.jpg"
    ]
  },
  {
    "id": "S-67",
    "slug": "hygiene",
    "year": 120,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Ostie romaine & Europe · v. 120 et v. 1650",
    "badgeEn": "Roman Ostia (c. 120) & Europe (c. 1650)",
    "placeFr": "Thermes d'Ostie & lavoirs",
    "placeEn": "Baths of Ostia & washhouses",
    "titleFr": "Hygiène",
    "titleEn": "Hygiene",
    "descFr": "Suivre le même geste en deux lieux, comparer accès et distance de portage.",
    "descEn": "Observe the same action in two different locations, and compare water access and carrying distance.",
    "poster": "S-67/S67-02-sol-hypocauste-romain-pilettes-briques-c.jpg",
    "slides": [
      "S-67/S67-02-sol-hypocauste-romain-pilettes-briques-c.jpg",
      "S-67/S67-10-fonctionnement-dun-hypocauste-romain-ier.jpg",
      "S-67/S67-03-salle-tiede-tepidarium-voutes-enduites-b.jpg"
    ]
  },
  {
    "id": "S-68",
    "slug": "agriculture",
    "year": -1400,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Nil & Beauce · v. 1400 av. n. è. et v. 1350",
    "badgeEn": "Nile (c. 1400 BCE) & Beauce (c. 1350)",
    "placeFr": "Vallée du Nil & plaines d'Europe",
    "placeEn": "Nile Valley & European Plains",
    "titleFr": "Agriculture",
    "titleEn": "Agriculture",
    "descFr": "Mettre deux parcelles à l’échelle et comparer le calendrier des travaux.",
    "descEn": "Scale two plots and compare the labor calendar.",
    "poster": "S-68/S68-01-paysage-dassolement-triennal-europe-1750.jpg",
    "slides": [
      "S-68/S68-01-paysage-dassolement-triennal-europe-1750.jpg",
      "S-68/S68-02-crue-fertile-nil-deposant-limon-noir.jpg",
      "S-68/S68-03-laboureur-legypte-antique-guidant-araire.jpg"
    ]
  },
  {
    "id": "S-69",
    "slug": "enfance-education",
    "year": 1825,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "France rurale et urbaine · v. 1800-1850",
    "badgeEn": "Rural and urban France, c. 1800-1850",
    "placeFr": "Petites écoles & ateliers",
    "placeEn": "Small schools & workshops",
    "titleFr": "Enfance et éducation",
    "titleEn": "Childhood and Education",
    "descFr": "Comparer deux emplois du temps à partir de registres et de cahiers.",
    "descEn": "Compare two daily schedules based on registers and notebooks.",
    "poster": "S-69/S69-01-jeune-apprenti-menuisier-apprenant-rabot.jpg",
    "slides": [
      "S-69/S69-01-jeune-apprenti-menuisier-apprenant-rabot.jpg",
      "S-69/S69-02-matin-dautomne-1820-enfants-sabots-bois.jpg",
      "S-69/S69-03-maitre-ecole-taillant-plume-oie-canif.jpg"
    ]
  },
  {
    "id": "S-70",
    "slug": "voyages-deplacements",
    "year": 150,
    "dur": "01:25",
    "hasEn": 0,
    "badgeFr": "Voies romaines & France · v. 150 - 1780",
    "badgeEn": "Roman roads (c. 150) & France (c. 1780)",
    "placeFr": "Relais mansio & relais de poste",
    "placeEn": "Roman mansio & post-chaise relay",
    "titleFr": "Voyages et déplacements",
    "titleEn": "Travel and Journeys",
    "descFr": "Comparer deux trajets, arrêts compris, sur une carte assortie d’une frise.",
    "descEn": "Compare two journeys, including stops, using a map paired with a timeline.",
    "poster": "S-70/S70-02-route-royale-empierree-bordee-dormes-bor.jpg",
    "slides": [
      "S-70/S70-02-route-royale-empierree-bordee-dormes-bor.jpg",
      "S-70/S70-03-borne-milliaire-romaine-pierre-bord-voie.jpg"
    ]
  },
  {
    "id": "S-71",
    "slug": "mesure-temps",
    "year": 1410,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Europe · XIVe-XVIIe siècle",
    "badgeEn": "Europe, 14th–17th Century",
    "placeFr": "Monastères",
    "placeEn": "Monasteries, belfries & workshops",
    "titleFr": "Mesure du temps",
    "titleEn": "Measurement of Time",
    "descFr": "Faire comparer cadran solaire, heure locale et horaire ferroviaire.",
    "descEn": "Compare the sundial, local time, and railway timetables.",
    "poster": "S-71/S71-02-moine-consulte-cadran-solaire-monastere.jpg",
    "slides": [
      "S-71/S71-02-moine-consulte-cadran-solaire-monastere.jpg",
      "S-71/S71-03-travail-minutieux-moines-horlogers-utili.jpg",
      "S-71/S71-01-moine-faconne-manuellement-engrenages-fe.jpg"
    ]
  },
  {
    "id": "S-72",
    "slug": "conservation-aliments",
    "year": 1760,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Atlantique Nord · Époque moderne",
    "badgeEn": "North Atlantic, Modern Era and 20th Century",
    "placeFr": "Bancs de Terre-Neuve et ports de Bretagne / Normandie, Canada / France",
    "placeEn": "Bancs de Terre-Neuve et ports de B",
    "titleFr": "Conservation des aliments",
    "titleEn": "Food Preservation",
    "descFr": "Suivre le poisson du débarquement à la table dans deux filières, salage et froid.",
    "descEn": "Following the fish from landing to table through two methods: salting and refrigeration.",
    "poster": "S-72/S72-02-debarquement-controle-cargaison-morue-sa.jpg",
    "slides": [
      "S-72/S72-02-debarquement-controle-cargaison-morue-sa.jpg",
      "S-72/S72-03-nettoyage-habillage-immediat-morue-pont.jpg",
      "S-72/S72-04-technique-traditionnelle-salage-vert-poi.jpg"
    ]
  },
  {
    "id": "S-73",
    "slug": "effondrement-age-bronze",
    "year": -1180,
    "dur": "01:28",
    "hasEn": 0,
    "badgeFr": "Méditerranée orientale · v. 1200 av. J.-C.",
    "badgeEn": "Eastern Mediterranean, around 1200 BCE",
    "placeFr": "Ougarit",
    "placeEn": "Ugarit, Mycenae and Hattusa, Eastern Mediterranean",
    "titleFr": "Effondrement de l’âge du bronze",
    "titleEn": "Late Bronze Age Collapse",
    "descFr": "Avant la crise, palais mycéniens, cités levantines comme Ougarit, empire hittite et Égypte dépendent d'un réseau maritime fragile mariant le cuivre de Chypre à l'étain venu d'Asie centrale.",
    "descEn": "Before the crisis, Mycenaean palaces, Levantine cities such as Ugarit, the Hittite Empire, and Egypt depended on a fragile maritime network combining Cypriot copper with tin from Central Asia.",
    "poster": "S-73/S73-01-port-ougarit-dockers-scribes-gerent-comm.jpg",
    "slides": [
      "S-73/S73-01-port-ougarit-dockers-scribes-gerent-comm.jpg",
      "S-73/S73-03-atelier-fonderie-artisans-pesent-metaux.jpg",
      "S-73/S73-04-effondrement-mur-cyclopeen-lors-seismes.jpg"
    ]
  },
  {
    "id": "S-74",
    "slug": "mayas",
    "year": 680,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Basses terres mayas · v. IIIe–IXe siècle",
    "badgeEn": "Lowland Maya, Classic–Postclassic transition",
    "placeFr": "Tikal et Calakmul",
    "placeEn": "Tikal and Calakmul, Petén Basin, Guatemala / Mexico",
    "titleFr": "Mayas",
    "titleEn": "Maya",
    "descFr": "À l'époque classique, entre le troisième et le neuvième siècle dans le Petén, le sol calcaire poreux absorbe aussitôt la pluie, laissant des dizaines de milliers d'habitants sans cours d'eau pendant cinq mois.",
    "descEn": "During the Classic period, between the third and ninth centuries in Petén, the porous limestone soil immediately absorbed rainfall, leaving tens of thousands of inhabitants without running water for five months.",
    "poster": "S-74/S74-04-esplanade-monumentale-stuc-rouge-tikal-c.jpg",
    "slides": [
      "S-74/S74-04-esplanade-monumentale-stuc-rouge-tikal-c.jpg",
      "S-74/S74-01-ouvriers-mayas-extrayant-blocs-calcaire.jpg",
      "S-74/S74-05-production-artisanale-chaux-calcination.jpg"
    ]
  },
  {
    "id": "S-75",
    "slug": "angkor",
    "year": 1130,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Angkor · v. IXe–XIIIe siècle",
    "badgeEn": "Cambodia, Angkorian period and subsequent transformations",
    "placeFr": "Angkor",
    "placeEn": "Angkor, Siem Reap Province, Cambodia",
    "titleFr": "Angkor",
    "titleEn": "Angkor",
    "descFr": "Entre le neuvième et le treizième siècle au nord du lac Tonlé Sap, les ingénieurs khmers transforment toute la plaine forestière en une immense machine hydraulique de canaux et de digues.",
    "descEn": "Between the ninth and thirteenth centuries, north of the Tonle Sap Lake, Khmer engineers transformed the entire forested plain into a vast hydraulic machine of canals and dikes.",
    "poster": "S-75/S75-07-temple-angkor-wat-xiie-siecle-entoure.jpg",
    "slides": [
      "S-75/S75-07-temple-angkor-wat-xiie-siecle-entoure.jpg",
      "S-75/S75-01-extraction-taille-gres-carrieres-monts-k.jpg",
      "S-75/S75-08-artisans-khmers-pratiquant-fonte-bronze.jpg"
    ]
  },
  {
    "id": "S-76",
    "slug": "vikings-groenland",
    "year": 1160,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Groenland médiéval · v. Xe–XIVe siècle",
    "badgeEn": "Southern Greenland, from the Middle Ages to the end of the Norse settlements",
    "placeFr": "Eystribyggð (Brattahlíð et Garðar), sud du Groenland",
    "placeEn": "Eystribyggð (Brattahlíð et Garðar)",
    "titleFr": "Vikings du Groenland",
    "titleEn": "Greenlandic Vikings",
    "descFr": "Fondés vers neuf cent quatre-vingt-cinq au fond des fjords abrités du sud du Groenland, les établissements nordiques prospèrent grâce aux pâturages d'été et au commerce très lucratif de l'ivoire de morse vers…",
    "descEn": "Founded around 985 at the head of the sheltered fjords of southern Greenland, the Norse settlements flourished thanks to summer pastures and the highly lucrative trade of walrus ivory with Europe.",
    "poster": "S-76/S76-05-fermiere-nordique-s-occupe-betail-etable.jpg",
    "slides": [
      "S-76/S76-05-fermiere-nordique-s-occupe-betail-etable.jpg",
      "S-76/S76-01-construction-habitation-traditionnelle-m.jpg",
      "S-76/S76-02-commerce-ivoire-morse-ressource-precieus.jpg"
    ]
  },
  {
    "id": "S-77",
    "slug": "civilisation-indus",
    "year": -2500,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Vallée de l'Indus · IIIe–IIe millénaire av. n. è.",
    "badgeEn": "Pakistan and Northwestern India, 3rd–2nd Millennia BCE",
    "placeFr": "Mohenjo-daro et Harappa",
    "placeEn": "Mohenjo-daro and Harappa, Indus River Basin, Pakistan",
    "titleFr": "Civilisation de l’Indus",
    "titleEn": "Indus Valley Civilization",
    "descFr": "Vers deux mille cinq cents avant notre ère, dans la vallée de l'Indus, les cités harappéennes s'organisent sur un plan quadrillé bâti en briques cuites de proportions strictement standardisées.",
    "descEn": "Around 2500 BCE, in the Indus Valley, Harappan cities were organized on a grid plan built with fired bricks of strictly standardized proportions.",
    "poster": "S-77/S77-03-vue-aerienne-mohenjo-daro-illustrant-urb.jpg",
    "slides": [
      "S-77/S77-03-vue-aerienne-mohenjo-daro-illustrant-urb.jpg",
      "S-77/S77-05-bassin-portuaire-lothal-centre-nevralgiq.jpg",
      "S-77/S77-06-gestion-stocks-cereales-grenier-mohenjo.jpg"
    ]
  },
  {
    "id": "S-78",
    "slug": "nabateens",
    "year": -50,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pétra et pays nabatéen · Antiquité",
    "badgeEn": "Petra and Caravan Routes, Antiquity",
    "placeFr": "Pétra",
    "placeEn": "Petra, Shara Mountains, Jordan",
    "titleFr": "Nabatéens",
    "titleEn": "Nabataeans",
    "descFr": "Entre le premier siècle avant notre ère et le premier siècle après, Pétra contrôle les caravanes d'encens et de myrrhe d'Arabie au milieu de gorges arides menacées par de brutales crues éclair.",
    "descEn": "Between the first century BCE and the first century CE, Petra controlled the incense and myrrh caravans from Arabia amidst arid gorges threatened by sudden flash floods.",
    "poster": "S-78/S78-03-vue-generale-petra-epoque-nabateenne-mon.jpg",
    "slides": [
      "S-78/S78-03-vue-generale-petra-epoque-nabateenne-mon.jpg",
      "S-78/S78-04-hydrauliciens-nabateens-posant-canalisat.jpg",
      "S-78/S78-05-ingenieurs-nabateens-inspectant-barrage.jpg"
    ]
  },
  {
    "id": "S-79",
    "slug": "gobekli-tepe",
    "year": -9500,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Anatolie · v. 9500 av. J.-C.",
    "badgeEn": "Southeastern Anatolia, Pre-Pottery Neolithic",
    "placeFr": "Göbekli Tepe",
    "placeEn": "Göbekli Tepe, near Şanlıurfa, southeastern Turkey",
    "titleFr": "Göbekli Tepe",
    "titleEn": "Göbekli Tepe",
    "descFr": "Au dixième millénaire avant notre ère, sur une crête calcaire de Haute-Mésopotamie dominant la plaine d'Harran, des groupes nomades se réunissent pour bâtir les enceintes circulaires de Göbekli Tepe.",
    "descEn": "In the tenth millennium BCE, on a limestone ridge in Upper Mesopotamia overlooking the Harran plain, nomadic groups gathered to build the circular enclosures of Göbekli Tepe.",
    "poster": "S-79/S79-05-reunion-rituelle-sein-sanctuaire-neolith.jpg",
    "slides": [
      "S-79/S79-05-reunion-rituelle-sein-sanctuaire-neolith.jpg",
      "S-79/S79-01-extraction-piliers-monolithiques-calcair.jpg",
      "S-79/S79-02-transport-manuel-pilier-monolithique-enc.jpg"
    ]
  },
  {
    "id": "S-81",
    "slug": "pueblo-bonito",
    "year": 1050,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Nouveau-Mexique · v. 1050",
    "badgeEn": "Chaco Canyon, New Mexico, c. 850–1250 for the cultural center",
    "placeFr": "Pueblo Bonito",
    "placeEn": "Pueblo Bonito",
    "titleFr": "Pueblo Bonito",
    "titleEn": "Pueblo Bonito",
    "descFr": "Entre huit cent cinquante et onze cent cinquante, dans un canyon aride du Nouveau-Mexique, les Ancêtres des Pueblos construisent Pueblo Bonito en demi-cercle orienté avec précision sur la course du soleil.",
    "descEn": "Between eight hundred and fifty and eleven fifty, in an arid canyon in New Mexico, the Ancestral Puebloans built Pueblo Bonito in a semicircle precisely oriented to the path of the sun.",
    "poster": "S-81/S81-03-grand-complexe-hemicycle-pueblo-bonito-s.jpg",
    "slides": [
      "S-81/S81-03-grand-complexe-hemicycle-pueblo-bonito-s.jpg",
      "S-81/S81-01-macons-ancestraux-erigeant-murs-gres-pue.jpg",
      "S-81/S81-02-transport-manuel-poutres-pin-ponderosa-e.jpg"
    ]
  },
  {
    "id": "S-87",
    "slug": "metepenagiag-barrages-saumon",
    "year": 1500,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Miramichi, Canada · v. 1500",
    "badgeEn": "Miramichi Valley (Mi'kma'ki), New Brunswick, c. 500 BCE–16th century",
    "placeFr": "Metepenagiag (Red Bank)",
    "placeEn": "Metepenagiag (Red Bank), Miramichi River, New Brunswick, Canada",
    "titleFr": "Metepenagiag et les barrages à saumon mi'kmaq",
    "titleEn": "Metepenagiag and Mi'kmaq Salmon Weirs",
    "descFr": "Ouvrir au ras de l'eau à la jonction des deux bras de la Miramichi, suivre l'entonnoir du barrage en pieux jusqu'aux claies de fumage et à l'intérieur du wigwam d'écorce.",
    "descEn": "Open at the water's edge at the junction of the two branches of the Miramichi, follow the funnel of the stake weir to the smoking racks and inside the bark wigwam.",
    "poster": "S-87/S87-06-fabrication-artisanale-outils-peche-trad.jpg",
    "slides": [
      "S-87/S87-06-fabrication-artisanale-outils-peche-trad.jpg",
      "S-87/S87-01-territoire-ancestral-metepenagiag-vallee.jpg",
      "S-87/S87-07-paysage-automnal-vallee-miramichi-revela.jpg"
    ]
  },
  {
    "id": "S-88",
    "slug": "portages-ecorce-wolastoq",
    "year": 1602,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Wolastoq, Canada · v. 1600",
    "badgeEn": "Wolastoq (Saint John) River Basin, New Brunswick, c. 1500–1650",
    "placeFr": "Grand-Sault (Malabeam) et vallée du Wolastoq, Nouveau-Brunswick, Canada",
    "placeEn": "Grand-Sault (Malabeam) et vallée d",
    "titleFr": "Les portages d'écorce du Wolastoq",
    "titleEn": "The Birch Bark Portage Routes of the Wolastoq",
    "descFr": "Partir de la récolte printanière de l'écorce de bouleau blanc, suivre la couture aux racines d'épinette, puis accompagner une famille franchissant le grand portage de Grand-Sault.",
    "descEn": "Begin with the spring harvesting of white birch bark, follow the spruce root stitching, and then accompany a family crossing the grand portage at Grand Falls.",
    "poster": "S-88/S88-01-construction-collective-canot-ecorce-bou.jpg",
    "slides": [
      "S-88/S88-01-construction-collective-canot-ecorce-bou.jpg",
      "S-88/S88-02-outillage-traditionnel-comprend-poincons.jpg"
    ]
  },
  {
    "id": "S-89",
    "slug": "anse-meadows-forge",
    "year": 1021,
    "dur": "01:16",
    "hasEn": 0,
    "badgeFr": "Terre-Neuve · v. 1021",
    "badgeEn": "Northern tip of Newfoundland, Strait of Belle Isle, circa 1021",
    "placeFr": "L'Anse aux Meadows",
    "placeEn": "L'Anse aux Meadows, Great Northern Peninsula, Newfoundland and Labrador, Canada",
    "titleFr": "L'Anse aux Meadows · La forge de tourbe",
    "titleEn": "L'Anse aux Meadows · The Peat Forge",
    "descFr": "Partir d'un rivet de fer rouillé et d'une noix de caryer retrouvés dans la tourbe, reconstruire les maisons de mottes herbeuses, puis montrer la coulée du fer des marais.",
    "descEn": "Starting from a rusted iron rivet and a butternut found in the peat, reconstruct the sod houses, and then demonstrate the smelting of bog iron.",
    "poster": "S-89/S89-09-village-tourbe-reconstitue-anse-meadows.jpg",
    "slides": [
      "S-89/S89-09-village-tourbe-reconstitue-anse-meadows.jpg",
      "S-89/S89-10-artisans-faconnant-main-embarcation-bois.jpg",
      "S-89/S89-01-construction-entretien-bateaux-bois-riva.jpg"
    ]
  },
  {
    "id": "S-90",
    "slug": "maisons-longues-wendat",
    "year": 1515,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Wendake (Ontario/Québec) · v. 1450–1600",
    "badgeEn": "Wendake (Huronia) and St. Lawrence Valley, Ontario / Quebec, c. 1450–1600",
    "placeFr": "Wendake (entre le lac Simcoe et la baie Georgienne), Ontario, Canada",
    "placeEn": "Wendake (entre le lac Simcoe et la",
    "titleFr": "Maisons-longues wendat et agronomie des Trois Sœurs",
    "titleEn": "Wendat Longhouses and Three Sisters Agronomy",
    "descFr": "Franchir la triple palissade de pieux, traverser l'allée centrale enfumée d'une maison-longue de trente-cinq mètres, puis sortir dans les champs de buttes des Trois Sœurs.",
    "descEn": "Pass through the triple wooden stake palisade, walk down the smoky central aisle of a thirty-five-meter longhouse, and emerge into the mound fields of the Three Sisters.",
    "poster": "S-90/S90-03-village-fortifie-wendat-bord-cours-eau.jpg",
    "slides": [
      "S-90/S90-03-village-fortifie-wendat-bord-cours-eau.jpg",
      "S-90/S90-01-construction-collective-maison-longue-re.jpg",
      "S-90/S90-04-vue-ensemble-village-wendat-ceinture-pal.jpg"
    ]
  },
  {
    "id": "S-91",
    "slug": "habitation-quebec-face",
    "year": 1608,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Québec · 1608–1635",
    "badgeEn": "Quebec, St. Lawrence River Valley, 1608–1635",
    "placeFr": "Place-Royale",
    "placeEn": "Place-Royale, Lower Town of Quebec, Quebec, Canada",
    "titleFr": "L'Habitation de Québec face au premier hiver",
    "titleEn": "The Habitation of Quebec Facing Its First Winter",
    "descFr": "Ouvrir sur la planche gravée par Champlain en 1613, entrer dans la cour fermée sous la tempête de janvier, puis suivre la préparation de la décoction salvatrice d'annedda.",
    "descEn": "Open on the engraved plate by Champlain in 1613, enter the enclosed courtyard under the January storm, then follow the preparation of the life-saving decoction of annedda.",
    "poster": "S-91/S91-06-habitation-quebec-affrontant-son-premier.jpg",
    "slides": [
      "S-91/S91-06-habitation-quebec-affrontant-son-premier.jpg",
      "S-91/S91-01-fondateurs-etudient-plans-habitation-que.jpg",
      "S-91/S91-02-habitation-quebec-construction-illustran.jpg"
    ]
  },
  {
    "id": "S-92",
    "slug": "forges-saint-maurice",
    "year": 1738,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Vallée du Saint-Maurice · v. 1738–1760",
    "badgeEn": "Saint-Maurice River Valley, near Trois-Rivières, New France, c. 1738–1760",
    "placeFr": "Forges du Saint-Maurice",
    "placeEn": "Saint-Maurice Ironworks, Trois-Rivières, Quebec, Canada",
    "titleFr": "Les Forges du Saint-Maurice",
    "titleEn": "Saint-Maurice Ironworks",
    "descFr": "Suivre le minerai ramassé dans les marécages et le bois coupé en forêt jusqu'à la roue hydraulique abritée, puis assister à la coulée nocturne d'un poêle en fonte dans le sable.",
    "descEn": "Follow the ore gathered from the swamps and the wood cut in the forest to the sheltered waterwheel, then witness the nighttime casting of a cast-iron stove in the sand.",
    "poster": "S-92/S92-04-coulee-fer-fusion-fondeurs-moules-sable.jpg",
    "slides": [
      "S-92/S92-04-coulee-fer-fusion-fondeurs-moules-sable.jpg",
      "S-92/S92-05-inspection-minutieuse-minerai-marais-mai.jpg",
      "S-92/S92-06-activite-intense-autour-haut-fourneau-pi.jpg"
    ]
  },
  {
    "id": "S-93",
    "slug": "grand-portage-canots",
    "year": 1795,
    "dur": "01:35",
    "hasEn": 0,
    "badgeFr": "Lac Supérieur · v. 1785–1820",
    "badgeEn": "Northwest shore of Lake Superior and Canadian Shield, c. 1785–1820",
    "placeFr": "Grand Portage / rivière Pigeon",
    "placeEn": "Grand Portage / Pigeon River, northwest coast of Lake Superior, Ontario border",
    "titleFr": "Grand Portage et les canots de maître",
    "titleEn": "Grand Portage and the Montreal Canoes",
    "descFr": "Peser un ballot standard de quatre-vingt-dix livres, le charger dans un canot de maître de trente-six pieds, puis gravir à pied les quatorze kilomètres escarpés du Grand Portage.",
    "descEn": "Weigh a standard ninety-pound bale, load it into a thirty-six-foot Montreal canoe, and then hike the fourteen steep kilometers of the Grand Portage.",
    "poster": "S-93/S93-03-poste-traite-s-anime-echange-fourrures.jpg",
    "slides": [
      "S-93/S93-03-poste-traite-s-anime-echange-fourrures.jpg",
      "S-93/S93-01-voyageurs-transportent-canot-maitre-char.jpg",
      "S-93/S93-04-artisans-appliquent-resine-coutures-cano.jpg"
    ]
  },
  {
    "id": "S-94",
    "slug": "head-smashed-in",
    "year": 1400,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Piémont des Rocheuses, Alberta · v. 1200–1700",
    "badgeEn": "Rocky Mountain Foothills (Porcupine Hills), Alberta, c. 1200–1700 (pre-contact/pre-horse period)",
    "placeFr": "Head-Smashed-In Buffalo Jump",
    "placeEn": "Head-Smashed-In Buffalo Jump, near Fort Macleod, Alberta, Canada",
    "titleFr": "Head-Smashed-In Buffalo Jump",
    "titleEn": "Head-Smashed-In Buffalo Jump",
    "descFr": "Partir du bassin de pâturage à l'aube, suivre les coureurs à pied le long des couloirs de cairns jusqu'à la rupture invisible de la falaise, puis descendre au camp de fabrication du pemmican.",
    "descEn": "Departing from the grazing basin at dawn, following runners on foot along the cairn corridors to the invisible break of the cliff, and then descending to the pemmican-making camp.",
    "poster": "S-94/S94-04-moment-crucial-chasse-ou-troupeau-est.jpg",
    "slides": [
      "S-94/S94-04-moment-crucial-chasse-ou-troupeau-est.jpg",
      "S-94/S94-05-eclaireurs-autochtones-scrutent-horizon.jpg",
      "S-94/S94-01-familles-autochtones-transportent-leurs.jpg"
    ]
  },
  {
    "id": "S-95",
    "slug": "aisinai-pi-falaises",
    "year": 1250,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Rivière Milk, Alberta · v. 1000–1750",
    "badgeEn": "Milk River Valley (Writing-on-Stone), Southern Alberta, c. 1000–1750",
    "placeFr": "Áísínai'pi (Writing-on-Stone)",
    "placeEn": "Áísínai'pi (Writing-on-Stone), Milk River Valley, Alberta, Canada",
    "titleFr": "Áísínai'pi · Les falaises gravées Niitsitapi",
    "titleEn": "Áísínai'pi · The Engraved Cliffs of the Niitsitapi",
    "descFr": "Suivre le méandre encaissé bordé de cheminées de fée face aux collines Sweetgrass, puis approcher à quelques centimètres du grès tendre où la pointe d'os trace un grand bouclier sacré.",
    "descEn": "Follow the deeply entrenched meander bordered by hoodoos facing the Sweetgrass Hills, then approach within centimeters of the soft sandstone where a bone point traces a large sacred shield.",
    "poster": "S-95/S95-03-site-sacre-aisinai-pi-abritant-campement.jpg",
    "slides": [
      "S-95/S95-03-site-sacre-aisinai-pi-abritant-campement.jpg",
      "S-95/S95-04-campement-chasseurs-niitsitapi-s-install.jpg",
      "S-95/S95-05-anciens-guerriers-niitsitapi-se-rassembl.jpg"
    ]
  },
  {
    "id": "S-96",
    "slug": "batoche-charrettes-riviere",
    "year": 1885,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Rivière Saskatchewan Sud, Saskatchewan · v. 1875–1885",
    "badgeEn": "South Saskatchewan River Valley, Saskatchewan, c. 1875–1885",
    "placeFr": "Batoche",
    "placeEn": "Batoche, South Saskatchewan River, Saskatchewan, Canada",
    "titleFr": "Batoche et les charrettes de la rivière Rouge",
    "titleEn": "Batoche and the Red River Carts",
    "descFr": "Partir de la rive de la Saskatchewan Sud pour lire l'alignement des lots riverains, entrer dans une maison en rondins blanchis à la chaux, puis démonter une roue en bois et cuir cru.",
    "descEn": "Set out from the banks of the South Saskatchewan to read the alignment of the river lots, enter a whitewashed log home, then dismantle a wood and rawhide wheel.",
    "poster": "S-96/S96-05-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
    "slides": [
      "S-96/S96-05-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
      "S-96/S96-01-convoi-charrettes-riviere-rouge-tirees-b.jpg"
    ]
  },
  {
    "id": "S-97",
    "slug": "sgang-gwaay-grandes",
    "year": 1790,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Haida Gwaii, Colombie-Britannique · v. 1750–1850",
    "badgeEn": "Anthony Island (SGang Gwaay), Haida Gwaii archipelago, British Columbia, c. 1750–1850",
    "placeFr": "SGang Gwaay (Ninstints)",
    "placeEn": "SGang Gwaay (Ninstints), southern Haida Gwaii, British Columbia, Canada",
    "titleFr": "SGang Gwaay · Grandes maisons de cèdre haïdas",
    "titleEn": "SGang Gwaay · Haida Monumental Cedar Houses",
    "descFr": "Arriver en pirogue de cèdre monoxyle dans l'anse abritée, longer la rangée monumentale de mâts et de pignons face à la mer, puis entrer autour du foyer encaissé un soir d'hiver.",
    "descEn": "Arriving by dugout cedar canoe in the sheltered cove, walking past the monumental row of poles and gable fronts facing the sea, and gathering around the sunken hearth on a winter evening.",
    "poster": "S-97/S97-02-village-haida-traditionnel-sgang-gwaay-s.jpg",
    "slides": [
      "S-97/S97-02-village-haida-traditionnel-sgang-gwaay-s.jpg",
      "S-97/S97-03-artisan-haida-faconnant-mat-totemique-ce.jpg",
      "S-97/S97-04-travail-bois-cedre-artisans-haidas-creat.jpg"
    ]
  },
  {
    "id": "S-98",
    "slug": "igloolik-qarmaq-iglou",
    "year": 1580,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Bassin de Foxe, Nunavut · v. 1300–1800",
    "badgeEn": "Igloolik Island, Foxe Basin, Nunavut, c. 1300–1800",
    "placeFr": "Igloolik",
    "placeEn": "Igloolik, Foxe Basin, Nunavut, Canada",
    "titleFr": "Igloolik · Qarmaq, iglou et flamme du qulliq",
    "titleEn": "Igloolik · Qarmaq, Igloo, and the Flame of the Qulliq",
    "descFr": "Passer de la nuit polaire balayée par le blizzard à la lueur dorée du qulliq à l'intérieur d'un qarmaq à charpente de baleine et d'un iglou de chasse, en suivant le flux de chaleur.",
    "descEn": "Moving from the blizzard-swept polar night to the golden glow of the qulliq inside a whalebone-framed qarmaq and a hunting igloo, following the flow of heat.",
    "poster": "S-98/S98-05-durant-mois-plus-froids-communautes-inui.jpg",
    "slides": [
      "S-98/S98-05-durant-mois-plus-froids-communautes-inui.jpg",
      "S-98/S98-02-construction-abri-neige-compacte-exige-s.jpg",
      "S-98/S98-03-preparation-traineau-bois-ligature-artis.jpg"
    ]
  }
];
window.PE_LATEST_EPISODES=EPS;
function isEn(){return typeof lang!=='undefined'&&lang==='en';}
function fmtYr(y,en){return y<0?(Math.abs(y)+(en?' BCE':' av. J.-C.')):String(y);}
function epFile(ep,en){return ep.slug+'/film-'+(en&&ep.hasEn?'en':'fr')+'.mp4?v=20261219192142';}
function byId(id){return document.getElementById(id);}
function syncHeaders(){
  var epS=byId('latestEpisodesSection'),qzS=byId('interactiveQuizSection');
  if(epS&&qzS&&epS.parentNode===qzS.parentNode&&(qzS.compareDocumentPosition(epS)&4))qzS.parentNode.insertBefore(epS,qzS);
  var nE=byId('uiNavEpText'),nQ=byId('uiNavQuizText');
  if(nE&&nQ){var aE=nE.closest('a'),aQ=nQ.closest('a');if(aE&&aQ&&aE.parentNode===aQ.parentNode&&(aQ.compareDocumentPosition(aE)&4))aQ.parentNode.insertBefore(aE,aQ);}
  var en=isEn(),m={
    uiNavEpText:en?'Episodes':'\u00c9pisodes',uiNavQuizText:'Quiz',
    uiEpKicker:en?'New Video Releases \u00b7 Vertical Cinematheque':'Nouveaut\u00e9s Vid\u00e9o \u00b7 Cin\u00e9math\u00e8que Verticale',
    uiEpTitle:en?'Our Latest Episodes':'Nos Derniers \u00c9pisodes',
    uiEpDesc:en?'Discover our latest historical capsules and immerse yourself directly in the atmosphere of the era.':'D\u00e9couvrez nos derni\u00e8res capsules historiques et plongez directement dans l\u2019ambiance d\u2019\u00e9poque.',
    uiQuizKicker:en?'Interactive Period Cards':'Cartes d\u2019\u00c9poque Interactives',
    uiQuizTitle:en?'Challenge Your Historical Landmarks':'D\u00e9fiez Vos Rep\u00e8res Historiques',
    uiQuizDesc:en?'Choose a level, a region, or an era.':'Choisissez un niveau, une r\u00e9gion ou une \u00e9poque.'
  };
  Object.keys(m).forEach(function(k){var el=byId(k);if(el)el.textContent=m[k];});
}
window.peToggleAllEpisodes=function(){
  showAll=!showAll;window.peRenderEpisodes();
  if(!showAll){var s=byId('latestEpisodesSection');if(s)s.scrollIntoView({behavior:'smooth',block:'start'});}
};
window.peRenderEpisodes=function(){
  syncHeaders();
  var host=byId('peEpisodesMount'),en=isEn();if(!host)return;
  var vis=showAll?EPS:EPS.slice(0,4);
  var cards=vis.map(function(ep,i){
    var idx=EPS.indexOf(ep),t=en?ep.titleEn:ep.titleFr,b=en?ep.badgeEn:ep.badgeFr,p=en?ep.placeEn:ep.placeFr,d=en?ep.descEn:ep.descFr;
    return '<article onclick="peOpenEpisode('+idx+')" class="pe-vcard group"><img src="'+MS+ep.poster+'" alt="'+t.replace(/"/g,'&quot;')+'" class="pe-vmedia" loading="lazy" /><div class="pe-vshade"></div><div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10"><span class="px-2.5 py-1 rounded bg-[#140d08]/90 border border-[#dfc17b]/45 font-engraved text-[10px] uppercase tracking-widest text-[#f6e0b3] truncate max-w-[74%]">'+b+'</span><span class="px-2 py-0.5 rounded bg-[#140d08]/85 border border-[#dfc17b]/40 font-engraved text-[10px] font-bold text-[#dfc17b]">'+ep.dur+'</span></div><div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"><div class="w-14 h-14 rounded-full bg-[#140d08]/80 border-2 border-[#dfc17b] flex items-center justify-center text-[#fbf4e4] text-xl shadow-xl group-hover:scale-110 group-hover:bg-[#8b261d] transition-all">\u25b6</div></div><div class="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-2 z-10"><div class="font-engraved text-[11px] uppercase tracking-[0.18em] text-[#dfc17b]">'+p+' \u00b7 '+fmtYr(ep.year,en)+'</div><h3 class="font-editorial text-lg sm:text-xl font-bold text-[#fbf4e4] leading-snug">'+t+'</h3><p class="text-xs text-[#d6c5a9] line-clamp-2">'+d+'</p></div></article>';
  }).join('');
  var btn='';
  if(EPS.length>4){
    var lbl=showAll?(en?'Show 4 featured episodes':'Replier la cin\u00e9math\u00e8que'):(en?'Explore all '+EPS.length+' episodes':'Voir les '+EPS.length+' \u00e9pisodes de la cin\u00e9math\u00e8que');
    btn='<div class="mt-7 flex justify-center"><button type="button" onclick="peToggleAllEpisodes()" class="px-6 py-2.5 rounded bg-[#1b120b] border border-[#dfc17b]/55 font-engraved text-xs uppercase tracking-[0.2em] text-[#f6e0b3] hover:bg-[#2a1c11] hover:border-[#dfc17b] transition-all cursor-pointer shadow-lg">'+lbl+'</button></div>';
  }
  host.innerHTML='<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">'+cards+'</div>'+btn;
};
window.peCloseEpisode=function(){if(kbTimer){clearInterval(kbTimer);kbTimer=null;}var m=byId('peEpModal');if(m)m.remove();};
window.peFitEpVideo=function(v){
  var box=byId('peVpStageBox'),lC=byId('peVpLeftCol'),rC=byId('peVpRightCol');
  if(!v||!box||!v.videoWidth||!v.videoHeight)return;
  var r=v.videoWidth/v.videoHeight;box.style.aspectRatio=v.videoWidth+' / '+v.videoHeight;
  if(r>1.15){
    box.style.maxWidth='100%';v.className='w-full h-full object-contain bg-black';
    if(lC&&rC){lC.className='md:col-span-7 bg-[#070403] flex items-center justify-center p-3 sm:p-5 border-b md:border-b-0 md:border-r border-[#dfc17b]/25';rC.className='md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 text-[#f7efe0]';}
  }else{box.style.maxWidth=r>0.85?'430px':'340px';v.className='w-full h-full '+(r>0.85?'object-contain':'object-cover')+' bg-black';}
};
window.peHandleVideoErr=function(v,i){
  var ep=EPS[i];if(!ep)return;
  if(!v.dataset.alt&&location.protocol==='file:'){v.dataset.alt='1';v.src=R2+epFile(ep,isEn());v.load();v.play().catch(function(){});return;}
  peStartFallbackReel(i);
};
window.peStartFallbackReel=function(i){
  var ep=EPS[i],box=byId('peVpStageBox');if(!ep||!box)return;
  if(kbTimer)clearInterval(kbTimer);var si=0,list=ep.slides||[ep.poster];
  function draw(){box.innerHTML='<img src="'+MS+list[si]+'" class="w-full h-full object-cover pe-kb" alt="" /><div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none"></div><div class="absolute bottom-3 right-3 px-2.5 py-0.5 rounded bg-black/70 border border-[#dfc17b]/40 text-[10px] font-engraved tracking-widest text-[#f6e0b3]">'+(si+1)+' / '+list.length+'</div>';si=(si+1)%list.length;}
  draw();kbTimer=setInterval(draw,4600);
};
window.peOpenEpisode=function(i){
  peCloseEpisode();var ep=EPS[i];if(!ep)return;
  var en=isEn(),src=(location.protocol==='file:'?'../r2-upload/episodes/':R2)+epFile(ep,en);
  var cu=String(ep.code||ep.id||'').toUpperCase(),slugMap=window.PE_ESCALE_SLUGS||{};
  var slug=slugMap[ep.placeId]||slugMap[cu]||slugMap[ep.slug]||ep.slug||'';
  var escHref=slug?('escales/'+slug+'/'+(en?'?lang=en':'')):'#manuscriptSection';
  var bq=(typeof BANQUE_SUJETS!=='undefined'&&Array.isArray(BANQUE_SUJETS))?BANQUE_SUJETS.find(function(s){return String(s.code||'').toUpperCase()===cu||(ep.placeId&&s.linkedPlaceId===ep.placeId);}):null;
  var pl=(typeof PLACES!=='undefined'&&Array.isArray(PLACES))?PLACES.find(function(p){return p.id===ep.placeId||(bq&&p.id===bq.linkedPlaceId);}):null;
  var lat=(bq&&typeof bq.lat==='number')?bq.lat:(pl&&typeof pl.lat==='number'?pl.lat:41.9639);
  var lon=(bq&&typeof bq.lon==='number')?bq.lon:(pl&&typeof pl.lon==='number'?pl.lon:12.7962);
  var earthUrl='https://earth.google.com/web/@'+lat+','+lon+',140a,1100d,35y,0h,45t,0r';
  var qTxt=(en?(bq&&(bq.questionEn||bq.question)):(bq&&bq.question))||(pl&&((en&&pl.en&&pl.en.centralQuestion)||(pl.fr&&pl.fr.centralQuestion)))||'';
  var bodyTxt=(en?(bq&&(bq.approachEn||bq.approach)):(bq&&bq.approach))||(pl&&((en&&pl.en&&pl.en.narrative)||(pl.fr&&pl.fr.narrative)))||(en?ep.descEn:ep.descFr)||'';
  var locTxt=(en?(bq&&(bq.siteEn||bq.site)):(bq&&bq.site))||(en?ep.placeEn:ep.placeFr)||'';
  var wrap=document.createElement('div');
  wrap.id='peEpModal';wrap.className='pe-vmod';wrap.onclick=function(ev){if(ev.target===wrap)peCloseEpisode();};
  wrap.innerHTML='<div class="pe-vstage grid grid-cols-1 md:grid-cols-12">'
    +'<div id="peVpLeftCol" class="md:col-span-6 bg-[#070403] flex flex-col justify-center p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#dfc17b]/25 gap-3">'
    +'<div id="peVpStageBox" class="relative rounded-xl overflow-hidden border border-[#dfc17b]/45 aspect-[16/10] w-full bg-[#120c08]">'
    +'<img src="'+MS+ep.poster+'" alt="'+((en?ep.titleEn:ep.titleFr)||'').replace(/"/g,'"')+'" class="w-full h-full object-cover" />'
    +'</div>'
    +'<div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-engraved uppercase tracking-wider text-[#dfc17b]">'
    +'<span>'+lat.toFixed(4)+'\u00b0, '+lon.toFixed(4)+'\u00b0</span>'
    +'<a href="'+earthUrl+'" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded bg-[#1d140d] border border-[#dfc17b]/55 text-[#f6e0b3] hover:bg-[#8b261d] hover:text-white transition-colors no-underline">'+(en?'Google Earth 3D Flyover \u2197':'Survol Google Earth 3D \u2197')+'</a>'
    +'</div></div>'
    +'<div id="peVpRightCol" class="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5 text-[#f7efe0]">'
    +'<div class="space-y-3.5">'
    +'<div class="flex items-center justify-between gap-2"><span class="px-2.5 py-1 rounded bg-[#26190f] border border-[#dfc17b]/45 font-engraved text-[10.5px] uppercase tracking-widest text-[#dfc17b]">'+(en?ep.badgeEn:ep.badgeFr)+'</span>'
    +'<button type="button" onclick="peCloseEpisode()" aria-label="Fermer" class="w-8 h-8 rounded-full bg-[#22160d] border border-[#dfc17b]/40 text-[#f5ecdc] hover:border-[#dfc17b] cursor-pointer">\u2715</button></div>'
    +'<p class="font-engraved text-xs uppercase tracking-[0.22em] text-[#cbbca4]">'+locTxt+' \u00b7 '+fmtYr(ep.year,en)+'</p>'
    +'<h3 class="font-engraved text-2xl sm:text-3xl font-bold text-[#fbf4e4] leading-snug">'+(en?ep.titleEn:ep.titleFr)+'</h3>'
    +(qTxt?'<blockquote class="border-l-2 border-[#dfc17b] pl-3.5 italic font-editorial text-base text-[#f0dfb8]">'+qTxt+'</blockquote>':'')
    +'<p class="font-editorial text-base sm:text-lg text-[#e4d5bc] leading-relaxed max-h-44 overflow-y-auto atlas-scroll pr-1">'+bodyTxt+'</p>'
    +'</div>'
    +'<div class="pt-3 border-t border-[#dfc17b]/20 flex flex-wrap items-center justify-between gap-2">'+'<button type="button" onclick="peOpenInManuscript('+i+')" class="px-3.5 py-2 rounded bg-[#dfc17b] hover:bg-[#f3d996] text-[#140d08] font-engraved font-bold text-[11px] uppercase tracking-wider cursor-pointer transition-colors">'+(en?'Open in Manuscript':'Feuilleter dans le Manuscrit')+'</button>'
    +'<a href="'+escHref+'" class="px-4 py-2 rounded bg-[#8b261d] border border-[#dfc17b]/60 font-engraved text-xs uppercase tracking-wider text-[#fbf4e4] hover:bg-[#a63025] transition-colors no-underline">'+(en?'Open Full Escale \u2192':'Explorer l\u2019escale compl\u00e8te \u2192')+'</a>'
    +'<button type="button" onclick="pePlayEpisodeFilm('+i+')" class="px-3.5 py-2 rounded bg-[#22160d] border border-[#dfc17b]/45 font-engraved text-[11px] uppercase tracking-wider text-[#f6e0b3] hover:border-[#dfc17b] cursor-pointer">'+(en?'\u25b6 Watch Film ('+ep.dur+')':'\u25b6 Voir le film ('+ep.dur+')')+'</button>'
    +'</div></div></div>';
  document.body.appendChild(wrap);
};
window.pePlayEpisodeFilm=function(i){
  var ep=EPS[i];if(!ep)return;var box=byId('peVpStageBox');if(!box)return;
  var src=(location.protocol==='file:'?'../r2-upload/episodes/':R2)+epFile(ep,isEn());
  box.className='relative rounded-xl overflow-hidden border border-[#dfc17b]/45 bg-[#070403] flex items-center justify-center aspect-[16/10] w-full';
  box.innerHTML='<video src="'+src+'" poster="'+MS+ep.poster+'" controls autoplay playsinline onloadedmetadata="peFitEpVideo(this)" onerror="peHandleVideoErr(this,'+i+')" class="w-full h-full object-contain bg-black"></video>';
};
var origQG=window.peQuizGlobe;
if(typeof origQG==='function'){window.peQuizGlobe=function(id){origQG(id);var g=byId('manuscriptSection');[220,420,680].forEach(function(ms){setTimeout(function(){if(g)g.scrollIntoView({behavior:'smooth',block:'start'});},ms);});};}
document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#langBtnFr,#langBtnEn,#langBtn,[onclick*="setLanguage"],[onclick*="toggleLang"]'))setTimeout(window.peRenderEpisodes,60);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',window.peRenderEpisodes);else window.peRenderEpisodes();
})();
