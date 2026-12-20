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
    "year": 1850,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Nouveau-Brunswick · v. 1850–1880",
    "badgeEn": "Nouveau-Brunswick · v. 1850–1880",
    "placeFr": "Miramichi",
    "placeEn": "Miramichi",
    "titleFr": "Les grands chantiers navals en bois du Nouveau-Brunswick",
    "titleEn": "Les grands chantiers navals en bois du Nouveau-Brunswick",
    "descFr": "Au XIXe siècle, des grèves de la baie des Chaleurs et de la Miramichi jusqu’à Saint-Jean, charpentiers, scieurs de long et calfats transforment le pin blanc, l’épinette et les courbes de mélèze en grands trois-",
    "descEn": "Au XIXe siècle, des grèves de la baie des Chaleurs et de la Miramichi jusqu’à Saint-Jean, charpentiers, scieurs de long et calfats transforment le pin blanc, l’épinette et les courbes de mélèze en grands trois-",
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
    "badgeEn": "Acadie · 1604–1607",
    "placeFr": "Port-Royal / Île Sainte-Croix",
    "placeEn": "Port-Royal / Île Sainte-Croix",
    "titleFr": "Île Sainte-Croix et l’Habitation de Port-Royal",
    "titleEn": "Île Sainte-Croix et l’Habitation de Port-Royal",
    "descFr": "Après l’hiver de 1604 sur l’île Sainte-Croix, les charpentiers réassemblent l’Habitation de Port-Royal autour d’une cour abritée, du moulin à eau de Poutrincourt, de l’Ordre de Bon Temps et de l’alliance vitale",
    "descEn": "Après l’hiver de 1604 sur l’île Sainte-Croix, les charpentiers réassemblent l’Habitation de Port-Royal autour d’une cour abritée, du moulin à eau de Poutrincourt, de l’Ordre de Bon Temps et de l’alliance vitale",
    "poster": "S-99/S99-07-instruments-navigation-cartographie-xvii.jpg",
    "slides": [
      "S-99/S99-07-instruments-navigation-cartographie-xvii.jpg",
      "S-99/S99-01-rencontre-entre-colons-europeens-chefs-a.jpg",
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
    "year": 1832,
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
    "year": 1855,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Canada-Ouest · 1849–1865",
    "badgeEn": "Canada West · 1849–1865",
    "placeFr": "North Buxton, Ontario",
    "placeEn": "North Buxton, Ontario",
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
    "year": 1885,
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
    "year": 1929,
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
    "year": 1500,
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
    "year": 1865,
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
    "year": -350,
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
    "year": 1740,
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
    "placeEn": "Patan, Gujarat",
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
    "year": 1550,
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
    "year": 1050,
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
    "year": 1250,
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
    "year": -3180,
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
    "year": 1550,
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
    "year": 1450,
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
    "year": -550,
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
    "badgeEn": "Craco, Basilicate · v. 1960",
    "placeFr": "Craco",
    "placeEn": "Craco",
    "titleFr": "Craco",
    "titleEn": "Craco",
    "descFr": "Érigé autour d'une tour normande du onzième siècle en Basilicate, Craco domine des collines de blé et d'oliviers mais repose sur des ravines d'argile friable appelées calanchi.",
    "descEn": "Érigé autour d'une tour normande du onzième siècle en Basilicate, Craco domine des collines de blé et d'oliviers mais repose sur des ravines d'argile friable appelées calanchi.",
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
    "badgeEn": "Hashima, Nagasaki · v. 1962",
    "placeFr": "Hashima (Gunkanjima)",
    "placeEn": "Hashima (Gunkanjima)",
    "titleFr": "Hashima",
    "titleEn": "Hashima",
    "descFr": "Suivre un trajet du logement aux lieux de travail et de vie collective à Hashima.",
    "descEn": "Suivre un trajet du logement aux lieux de travail et de vie collective à Hashima.",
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
    "badgeEn": "Pennsylvanie · 1962",
    "placeFr": "Centralia",
    "placeEn": "Centralia",
    "titleFr": "Centralia",
    "titleEn": "Centralia",
    "descFr": "Fondée au dix-neuvième siècle en Pennsylvanie sur un immense gisement d'anthracite, Centralia prospère avec deux mille habitants au-dessus d'un labyrinthe de galeries minières abandonnées.",
    "descEn": "Fondée au dix-neuvième siècle en Pennsylvanie sur un immense gisement d'anthracite, Centralia prospère avec deux mille habitants au-dessus d'un labyrinthe de galeries minières abandonnées.",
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
    "badgeEn": "Limousin, France · v. 1938",
    "placeFr": "Haute-Vienne",
    "placeEn": "Haute-Vienne",
    "titleFr": "Oradour-sur-Glane",
    "titleEn": "Oradour-sur-Glane",
    "descFr": "Suivre le parcours commémoratif d’Oradour à partir d’archives et de témoignages documentés.",
    "descEn": "Suivre le parcours commémoratif d’Oradour à partir d’archives et de témoignages documentés.",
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
    "badgeEn": "Atacama, Chili · v. 1935",
    "placeFr": "Oficina Salitrera Humberstone",
    "placeEn": "Oficina Salitrera Humberstone",
    "titleFr": "Humberstone",
    "titleEn": "Humberstone",
    "descFr": "Suivre un trajet à Humberstone entre logement, lieu de travail et services du village.",
    "descEn": "Suivre un trajet à Humberstone entre logement, lieu de travail et services du village.",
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
    "year": 1910,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Namibie · v. 1910-1950",
    "badgeEn": "Namibie · v. 1910-1950",
    "placeFr": "Kolmanskop",
    "placeEn": "Kolmanskop",
    "titleFr": "Kolmanskop",
    "titleEn": "Kolmanskop",
    "descFr": "En dix-neuf cent huit, lorsqu'un cheminot ramasse un diamant brut dans le sable près de Lüderitz, des centaines de prospecteurs bâtissent Kolmanskop au cœur du Namib balayé par les vents.",
    "descEn": "En dix-neuf cent huit, lorsqu'un cheminot ramasse un diamant brut dans le sable près de Lüderitz, des centaines de prospecteurs bâtissent Kolmanskop au cœur du Namib balayé par les vents.",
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
    "year": 60,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Campagne romaine, Pompéi · Ier siècle de n. è.",
    "badgeEn": "Campagne romaine, Pompéi · Ier siècle de n. è.",
    "placeFr": "Pompéi",
    "placeEn": "Pompéi",
    "titleFr": "Pompéi",
    "titleEn": "Pompéi",
    "descFr": "Au premier siècle en Campanie, Pompéi bouillonne d'ateliers, de boulangeries et de comptoirs de rue le long de voies pavées de basalte traversées par de hauts blocs-passages pour piétons.",
    "descEn": "Au premier siècle en Campanie, Pompéi bouillonne d'ateliers, de boulangeries et de comptoirs de rue le long de voies pavées de basalte traversées par de hauts blocs-passages pour piétons.",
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
    "badgeEn": "Pérou · v. 200 de n. è.",
    "placeFr": "Pampa de Nazca",
    "placeEn": "Pampa de Nazca",
    "titleFr": "Les lignes de Nazca",
    "titleEn": "Les lignes de Nazca",
    "descFr": "Passer d’un détail au sol à la vue aérienne, puis montrer un tracé à l’échelle.",
    "descEn": "Passer d’un détail au sol à la vue aérienne, puis montrer un tracé à l’échelle.",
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
    "year": 1200,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Cappadoce · Époque byzantine",
    "badgeEn": "Cappadoce · Époque byzantine",
    "placeFr": "Derinkuyu",
    "placeEn": "Derinkuyu",
    "titleFr": "Derinkuyu",
    "titleEn": "Derinkuyu",
    "descFr": "En Cappadoce, sous un plateau de tuf volcanique tendre, les communautés d'époque byzantine agrandissent un labyrinthe de dix-huit niveaux reliés aux maisons du village pour se mettre à l'abri lors des incursion",
    "descEn": "En Cappadoce, sous un plateau de tuf volcanique tendre, les communautés d'époque byzantine agrandissent un labyrinthe de dix-huit niveaux reliés aux maisons du village pour se mettre à l'abri lors des incursion",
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
    "badgeEn": "Ukraine · 1986",
    "placeFr": "Pripyat",
    "placeEn": "Pripyat",
    "titleFr": "Pripyat",
    "titleEn": "Pripyat",
    "descFr": "Fondée en dix-neuf cent soixante-dix en Ukraine au bord de la rivière Pripiat, la jeune cité atomique offre avenues arborées, palais de la culture, piscine et parc d'attractions aux familles d'ingénieurs.",
    "descEn": "Fondée en dix-neuf cent soixante-dix en Ukraine au bord de la rivière Pripiat, la jeune cité atomique offre avenues arborées, palais de la culture, piscine et parc d'attractions aux familles d'ingénieurs.",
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
    "year": 1914,
    "dur": "01:40",
    "hasEn": 0,
    "badgeFr": "Antarctique · 1914–1916",
    "badgeEn": "Antarctique · 1914–1916",
    "placeFr": "Mer de Weddell et île de l'Éléphan",
    "placeEn": "Mer de Weddell et île de l'Éléphan",
    "titleFr": "Le naufrage de l'Endurance",
    "titleEn": "Le naufrage de l'Endurance",
    "descFr": "En janvier dix-neuf cent quinze, le trois-mâts en chêne et pin Endurance est pris au piège des glaces dérivantes de la mer de Weddell, avant d'être broyé par la pression de la banquise dix mois plus tard.",
    "descEn": "En janvier dix-neuf cent quinze, le trois-mâts en chêne et pin Endurance est pris au piège des glaces dérivantes de la mer de Weddell, avant d'être broyé par la pression de la banquise dix mois plus tard.",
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
    "badgeEn": "Mésopotamie · v. 650 av. n. è.",
    "placeFr": "Palais Nord",
    "placeEn": "Palais Nord",
    "titleFr": "La bibliothèque d'Ashurbanipal",
    "titleEn": "La bibliothèque d'Ashurbanipal",
    "descFr": "Suivre une tablette de sa fabrication à sa lecture moderne, en montrant ce que révèlent ses traces.",
    "descEn": "Suivre une tablette de sa fabrication à sa lecture moderne, en montrant ce que révèlent ses traces.",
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
    "year": -150,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Grèce · IIe–Ier siècle av. n. è.",
    "badgeEn": "Grèce · IIe–Ier siècle av. n. è.",
    "placeFr": "Épave d'Anticythère",
    "placeEn": "Épave d'Anticythère",
    "titleFr": "Le mécanisme d'Anticythère",
    "titleEn": "Le mécanisme d'Anticythère",
    "descFr": "Vers cent avant notre ère, dans les ateliers astronomiques de Rhodes ou Syracuse héritiers d'Archimède, des horlogers grecs assemblent un calculateur analogique avant que son navire ne sombre près d'Anticythère",
    "descEn": "Vers cent avant notre ère, dans les ateliers astronomiques de Rhodes ou Syracuse héritiers d'Archimède, des horlogers grecs assemblent un calculateur analogique avant que son navire ne sombre près d'Anticythère",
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
    "badgeEn": "Plaine de Bagan, Myanmar · XIe-XIIIe s. (v. 1170)",
    "placeFr": "Boucle de l'Irrawaddy",
    "placeEn": "Boucle de l'Irrawaddy",
    "titleFr": "Bagan",
    "titleEn": "Bagan",
    "descFr": "Passer d’une vue d’ensemble à deux édifices, puis relier leur plan aux pratiques documentées.",
    "descEn": "Passer d’une vue d’ensemble à deux édifices, puis relier leur plan aux pratiques documentées.",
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
    "badgeEn": "Tyneham, Dorset, Angleterre · 1943",
    "placeFr": "Tyneham",
    "placeEn": "Tyneham",
    "titleFr": "Le village de Tyneham",
    "titleEn": "Le village de Tyneham",
    "descFr": "Niché dans un vallon verdoyant du Dorset face à la Manche, Tyneham vit paisiblement depuis des siècles de pêche, d'élevage de moutons et de chaumières en pierre de Purbeck.",
    "descEn": "Niché dans un vallon verdoyant du Dorset face à la Manche, Tyneham vit paisiblement depuis des siècles de pêche, d'élevage de moutons et de chaumières en pierre de Purbeck.",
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
    "badgeEn": "Petrograd, Russie · 1917-1920",
    "placeFr": "Petrograd (Usine Poutilov & Smolny",
    "placeEn": "Petrograd (Usine Poutilov & Smolny",
    "titleFr": "Révolution bolchevique",
    "titleEn": "Révolution bolchevique",
    "descFr": "Suivre un ouvrier entre usine, soviet et rue sur une carte de Petrograd, puis comparer février et octobre.",
    "descEn": "Suivre un ouvrier entre usine, soviet et rue sur une carte de Petrograd, puis comparer février et octobre.",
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
    "year": 1925,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "URSS, Moscou & villages russes · 1925-1988",
    "badgeEn": "URSS, Moscou & villages russes · 1925-1988",
    "placeFr": "Moscou & villages russes",
    "placeEn": "Moscou & villages russes",
    "titleFr": "Églises sous le régime soviétique",
    "titleEn": "Églises sous le régime soviétique",
    "descFr": "Suivre le parcours d’un bâtiment sur trois plans datés et comparer les usages.",
    "descEn": "Suivre le parcours d’un bâtiment sur trois plans datés et comparer les usages.",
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
    "year": 1964,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Pékin & provinces, Chine · 1964-1972",
    "badgeEn": "Pékin & provinces, Chine · 1964-1972",
    "placeFr": "Imprimeries de Pékin & communes",
    "placeEn": "Imprimeries de Pékin & communes",
    "titleFr": "Mao et le Petit Livre rouge",
    "titleEn": "Mao et le Petit Livre rouge",
    "descFr": "Suivre un exemplaire de l’impression à la lecture collective, avec comparaison des éditions.",
    "descEn": "Suivre un exemplaire de l’impression à la lecture collective, avec comparaison des éditions.",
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
    "year": 1958,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Henan & Shanxi, Chine · 1958-1961",
    "badgeEn": "Henan & Shanxi, Chine · 1958-1961",
    "placeFr": "Communes populaires rurales",
    "placeEn": "Communes populaires rurales",
    "titleFr": "Grand Bond en avant",
    "titleEn": "Grand Bond en avant",
    "descFr": "Suivre le grain du champ aux registres et rendre visibles les écarts entre déclarations et récoltes.",
    "descEn": "Suivre le grain du champ aux registres et rendre visibles les écarts entre déclarations et récoltes.",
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
    "year": 1966,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pékin & Campagnes, Chine · 1966-1976",
    "badgeEn": "Pékin & Campagnes, Chine · 1966-1976",
    "placeFr": "Universités & villages ruraux",
    "placeEn": "Universités & villages ruraux",
    "titleFr": "Révolution culturelle chinoise",
    "titleEn": "Révolution culturelle chinoise",
    "descFr": "Suivre une école et un objet culturel à travers témoignages et archives datées.",
    "descEn": "Suivre une école et un objet culturel à travers témoignages et archives datées.",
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
    "badgeEn": "Paris & Versailles, France · 1789-1793",
    "placeFr": "Salle du Jeu de Paume & Paris",
    "placeEn": "Salle du Jeu de Paume & Paris",
    "titleFr": "Révolution française",
    "titleEn": "Révolution française",
    "descFr": "Partir d’un panier et d’un cahier de doléances puis comparer prix et salaire journalier.",
    "descEn": "Partir d’un panier et d’un cahier de doléances puis comparer prix et salaire journalier.",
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
    "year": 1800,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Manchester, Grande-Bretagne · v. 1800-1840",
    "badgeEn": "Manchester, Grande-Bretagne · v. 1800-1840",
    "placeFr": "Ancoats (Manchester) & canaux",
    "placeEn": "Ancoats (Manchester) & canaux",
    "titleFr": "Révolution industrielle",
    "titleEn": "Révolution industrielle",
    "descFr": "Juxtaposer atelier domestique et filature, avec une horloge et une carte des approvisionnements.",
    "descEn": "Juxtaposer atelier domestique et filature, avec une horloge et une carte des approvisionnements.",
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
    "badgeEn": "Tokyo & Tomioka, Japon · v. 1872-1885",
    "placeFr": "Gare de Shimbashi & Tomioka",
    "placeEn": "Gare de Shimbashi & Tomioka",
    "titleFr": "Restauration de Meiji",
    "titleEn": "Restauration de Meiji",
    "descFr": "L’école dans le temple. Partir d’une ardoise et du trajet d’une enfant pour montrer comment des locaux existants ont servi aux écoles au début des réformes de Meiji.",
    "descEn": "L’école dans le temple. Partir d’une ardoise et du trajet d’une enfant pour montrer comment des locaux existants ont servi aux écoles au début des réformes de Meiji.",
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
    "year": 1791,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Plaine du Nord, Haïti · 1791-1810",
    "badgeEn": "Plaine du Nord, Haïti · 1791-1810",
    "placeFr": "Citadelle Laferrière (900 m)",
    "placeEn": "Citadelle Laferrière (900 m)",
    "titleFr": "Révolution haïtienne",
    "titleEn": "Révolution haïtienne",
    "descFr": "Suivre plusieurs acteurs sur une carte des plantations, des ports et des alliances changeantes.",
    "descEn": "Suivre plusieurs acteurs sur une carte des plantations, des ports et des alliances changeantes.",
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
    "year": 1200,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Hispanie romaine · v. 80 de n. è.",
    "badgeEn": "Hispanie romaine · v. 80 de n. è.",
    "placeFr": "Las Médulas",
    "placeEn": "Las Médulas",
    "titleFr": "Mines d’or de Las Médulas",
    "titleEn": "Mines d’or de Las Médulas",
    "descFr": "Remonter l’eau sur une carte puis utiliser une coupe du relief pour expliquer son rôle.",
    "descEn": "Remonter l’eau sur une carte puis utiliser une coupe du relief pour expliquer son rôle.",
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
    "badgeEn": "Haut-Pérou · v. 1600",
    "placeFr": "Potosí (4 000 m)",
    "placeEn": "Potosí (4 000 m)",
    "titleFr": "Mines d’argent de Potosí",
    "titleEn": "Mines d’argent de Potosí",
    "descFr": "Suivre le minerai, les travailleurs et la monnaie sur une coupe puis une carte commerciale.",
    "descEn": "Suivre le minerai, les travailleurs et la monnaie sur une coupe puis une carte commerciale.",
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
    "badgeEn": "Guérande, France · v. 1750",
    "placeFr": "Marais de Guérande",
    "placeEn": "Marais de Guérande",
    "titleFr": "Le sel comme ressource stratégique",
    "titleEn": "Le sel comme ressource stratégique",
    "descFr": "Mettre un sac de sel à l’échelle d’un ménage puis montrer les frontières fiscales.",
    "descEn": "Mettre un sac de sel à l’échelle d’un ménage puis montrer les frontières fiscales.",
    "poster": "S-33/S33-03-paysage-marais-salants-domine-grenier-se.jpg",
    "slides": [
      "S-33/S33-03-paysage-marais-salants-domine-grenier-se.jpg",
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
    "badgeEn": "Rochefort, France · v. 1765",
    "placeFr": "Arsenal de Rochefort",
    "placeEn": "Arsenal de Rochefort",
    "titleFr": "Le bois des grandes flottes",
    "titleEn": "Le bois des grandes flottes",
    "descFr": "Suivre un chêne de la forêt au chantier et comparer des volumes de bois utilisable.",
    "descEn": "Suivre un chêne de la forêt au chantier et comparer des volumes de bois utilisable.",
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
    "badgeEn": "Chypre · v. 1320 av. n. è.",
    "placeFr": "Enkomi",
    "placeEn": "Enkomi",
    "titleFr": "Cuivre, étain et âge du bronze",
    "titleEn": "Cuivre, étain et âge du bronze",
    "descFr": "Décomposer un objet en matières premières et cartographier les origines possibles.",
    "descEn": "Décomposer un objet en matières premières et cartographier les origines possibles.",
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
    "badgeEn": "Anatolie · v. 1000 av. n. è.",
    "placeFr": "Hattusa",
    "placeEn": "Hattusa",
    "titleFr": "Le fer et les sociétés",
    "titleEn": "Le fer et les sociétés",
    "descFr": "Comparer deux outils, leurs matières premières et leurs chaînes de fabrication.",
    "descEn": "Comparer deux outils, leurs matières premières et leurs chaînes de fabrication.",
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
    "badgeEn": "Coalbrookdale, Angleterre · v. 1785",
    "placeFr": "Ironbridge Gorge",
    "placeEn": "Ironbridge Gorge",
    "titleFr": "Charbon et industrialisation",
    "titleEn": "Charbon et industrialisation",
    "descFr": "Relier mine, canal et usine sur une carte, puis comparer l’énergie du charbon et du bois.",
    "descEn": "Relier mine, canal et usine sur une carte, puis comparer l’énergie du charbon et du bois.",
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
    "badgeEn": "Titusville, Pennsylvanie · v. 1865",
    "placeFr": "Oil Creek",
    "placeEn": "Oil Creek",
    "titleFr": "Pétrole et monde moderne",
    "titleEn": "Pétrole et monde moderne",
    "descFr": "Suivre les fractions d’un baril par un schéma et situer leurs usages dans le temps.",
    "descEn": "Suivre les fractions d’un baril par un schéma et situer leurs usages dans le temps.",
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
    "badgeEn": "Îles Chincha, Pérou · v. 1860",
    "placeFr": "Îles Chincha",
    "placeEn": "Îles Chincha",
    "titleFr": "Guano du Pérou",
    "titleEn": "Guano du Pérou",
    "descFr": "Suivre un chargement du littoral au champ et comparer son apport fertilisant.",
    "descEn": "Suivre un chargement du littoral au champ et comparer son apport fertilisant.",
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
    "year": 1500,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Calicut, Inde · v. 1500",
    "badgeEn": "Calicut, Inde · v. 1500",
    "placeFr": "Calicut (Kozhikode) & Ternate",
    "placeEn": "Calicut (Kozhikode) & Ternate",
    "titleFr": "Commerce des épices",
    "titleEn": "Commerce des épices",
    "descFr": "Suivre le poivre à travers ports, intermédiaires et cartes saisonnières.",
    "descEn": "Suivre le poivre à travers ports, intermédiaires et cartes saisonnières.",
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
    "year": 1850,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Boston, États-Unis · XIXe siècle",
    "badgeEn": "Boston, États-Unis · XIXe siècle",
    "placeFr": "Boston et étang de Walden",
    "placeEn": "Boston et étang de Walden",
    "titleFr": "Glace naturelle",
    "titleEn": "Glace naturelle",
    "descFr": "Coupe d’une glacière et suivi d’un chargement depuis le lac jusqu’au client.",
    "descEn": "Coupe d’une glacière et suivi d’un chargement depuis le lac jusqu’au client.",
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
    "badgeEn": "Mésopotamie · v. 2100 av. J.-C.",
    "placeFr": "Plaine d'Ur et Lagash",
    "placeEn": "Plaine d'Ur et Lagash",
    "titleFr": "Irrigation en Mésopotamie",
    "titleEn": "Irrigation en Mésopotamie",
    "descFr": "Maquette de canaux et carte du calendrier agricole, avec comparaison des surfaces irriguées.",
    "descEn": "Maquette de canaux et carte du calendrier agricole, avec comparaison des surfaces irriguées.",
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
    "year": 1450,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Rapa Nui · v. 1450",
    "badgeEn": "Rapa Nui · v. 1450",
    "placeFr": "Rano Raraku & littoral",
    "placeEn": "Rano Raraku & littoral",
    "titleFr": "Ressources sur Rapa Nui",
    "titleEn": "Ressources sur Rapa Nui",
    "descFr": "Montrer un jardin de pierres, cartographier les sols et rapprocher plusieurs indices environnementaux.",
    "descEn": "Montrer un jardin de pierres, cartographier les sols et rapprocher plusieurs indices environnementaux.",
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
    "year": -1200,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Mer Ionienne & Ithaque · v. 1200-750 av. J.-C.",
    "badgeEn": "Mer Ionienne & Ithaque · v. 1200-750 av. J.-C.",
    "placeFr": "Ithaque & mer Ionienne",
    "placeEn": "Ithaque & mer Ionienne",
    "titleFr": "Odyssée et voyage d’Ulysse",
    "titleEn": "Odyssée et voyage d’Ulysse",
    "descFr": "Faire alterner épisodes racontés, carte à repères attestés et exercice de navigation par les vents.",
    "descEn": "Faire alterner épisodes racontés, carte à repères attestés et exercice de navigation par les vents.",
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
    "year": -1250,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Citadelle de Troie (Hisarlik) · v. 1250-1180 av. J.-C.",
    "badgeEn": "Citadelle de Troie (Hisarlik) · v. 1250-1180 av. J.-C.",
    "placeFr": "Citadelle de Troie (Hisarlik)",
    "placeEn": "Citadelle de Troie (Hisarlik)",
    "titleFr": "Guerre de Troie",
    "titleEn": "Guerre de Troie",
    "descFr": "Superposer les couches du site et faire lire un passage de l’épopée.",
    "descEn": "Superposer les couches du site et faire lire un passage de l’épopée.",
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
    "year": -1600,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Cnossos, Crète minoenne · v. 1600-1450 av. J.-C.",
    "badgeEn": "Cnossos, Crète minoenne · v. 1600-1450 av. J.-C.",
    "placeFr": "Palais de Cnossos",
    "placeEn": "Palais de Cnossos",
    "titleFr": "Minotaure et palais de Cnossos",
    "titleEn": "Minotaure et palais de Cnossos",
    "descFr": "Comparer le plan de Cnossos, un objet figurant un taureau et un plan imaginaire étiqueté.",
    "descEn": "Comparer le plan de Cnossos, un objet figurant un taureau et un plan imaginaire étiqueté.",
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
    "badgeEn": "Athènes & Théra · 360 av. J.-C. & Âge du Bronze",
    "placeFr": "Académie & caldeira de Théra",
    "placeEn": "Académie & caldeira de Théra",
    "titleFr": "Atlantide",
    "titleEn": "Atlantide",
    "descFr": "Distinguer le monde du dialogue et une carte de contexte grecque, puis lire un court passage.",
    "descEn": "Distinguer le monde du dialogue et une carte de contexte grecque, puis lire un court passage.",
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
    "year": -1250,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Argolide & Olympie · v. 1250-450 av. J.-C.",
    "badgeEn": "Argolide & Olympie · v. 1250-450 av. J.-C.",
    "placeFr": "Tirynthe",
    "placeEn": "Tirynthe",
    "titleFr": "Douze travaux d’Héraclès",
    "titleEn": "Douze travaux d’Héraclès",
    "descFr": "Associer une sélection de travaux à des objets figurés, puis comparer les variantes.",
    "descEn": "Associer une sélection de travaux à des objets figurés, puis comparer les variantes.",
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
    "year": -700,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Massif de l'Olympe & Dion · v. 700-350 av. J.-C.",
    "badgeEn": "Massif de l'Olympe & Dion · v. 700-350 av. J.-C.",
    "placeFr": "Mont Olympe & sanctuaire de Dion",
    "placeEn": "Mont Olympe & sanctuaire de Dion",
    "titleFr": "Mont Olympe et dieux grecs",
    "titleEn": "Mont Olympe et dieux grecs",
    "descFr": "Passer d’un relief réel à une scène mythique puis situer un sanctuaire attesté.",
    "descEn": "Passer d’un relief réel à une scène mythique puis situer un sanctuaire attesté.",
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
    "year": -500,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Achéron (Épire) & Athènes · v. 500-300 av. J.-C.",
    "badgeEn": "Achéron (Épire) & Athènes · v. 500-300 av. J.-C.",
    "placeFr": "Fleuve Achéron & Nekromanteion",
    "placeEn": "Fleuve Achéron & Nekromanteion",
    "titleFr": "Hadès et monde souterrain",
    "titleEn": "Hadès et monde souterrain",
    "descFr": "Comparer une scène textuelle, un vase et un rite documenté.",
    "descEn": "Comparer une scène textuelle, un vase et un rite documenté.",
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
    "year": -600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Athènes (Céramique) & Caucase · v. 600-400 av. J.-C.",
    "badgeEn": "Athènes (Céramique) & Caucase · v. 600-400 av. J.-C.",
    "placeFr": "Fours et fonderies d'Athènes",
    "placeEn": "Fours et fonderies d'Athènes",
    "titleFr": "Prométhée et le feu",
    "titleEn": "Prométhée et le feu",
    "descFr": "Comparer des versions et montrer les usages matériels du feu par trois objets.",
    "descEn": "Comparer des versions et montrer les usages matériels du feu par trois objets.",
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
    "year": -1500,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Cnossos & mer Icarienne · v. 1500-450 av. J.-C.",
    "badgeEn": "Cnossos & mer Icarienne · v. 1500-450 av. J.-C.",
    "placeFr": "Cnossos & falaises d'Ikaria",
    "placeEn": "Cnossos & falaises d'Ikaria",
    "titleFr": "Dédale et Icare",
    "titleEn": "Dédale et Icare",
    "descFr": "Illustrer le vol comme scène mythique, puis relier l’itinéraire au relief et aux vents réels.",
    "descEn": "Illustrer le vol comme scène mythique, puis relier l’itinéraire au relief et aux vents réels.",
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
    "year": -600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Éleusis, Attique · v. 600-350 av. J.-C.",
    "badgeEn": "Éleusis, Attique · v. 600-350 av. J.-C.",
    "placeFr": "Sanctuaire d'Éleusis & plaine Rari",
    "placeEn": "Sanctuaire d'Éleusis & plaine Rari",
    "titleFr": "Perséphone et les saisons",
    "titleEn": "Perséphone et les saisons",
    "descFr": "Le tiers de Perséphone. Partir d’une grenade, comparer le tiers de l’année dans l’Hymne à Déméter à la moitié chez Ovide, puis revenir aux vestiges d’Éleusis.",
    "descEn": "Le tiers de Perséphone. Partir d’une grenade, comparer le tiers de l’année dans l’Hymne à Déméter à la moitié chez Ovide, puis revenir aux vestiges d’Éleusis.",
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
    "year": -1300,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Thessalie & Colchide · v. 1300-500 av. J.-C.",
    "badgeEn": "Thessalie & Colchide · v. 1300-500 av. J.-C.",
    "placeFr": "Golfe de Pagases & rivières de Col",
    "placeEn": "Golfe de Pagases & rivières de Col",
    "titleFr": "Jason et Toison d’or",
    "titleEn": "Jason et Toison d’or",
    "descFr": "Comparer carte des routes maritimes et trajet raconté, avec légendes distinctes.",
    "descEn": "Comparer carte des routes maritimes et trajet raconté, avec légendes distinctes.",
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
    "year": 60,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Nîmes, Gaule · Ier siècle apr. J.-C.",
    "badgeEn": "Nîmes, Gaule · Ier siècle apr. J.-C.",
    "placeFr": "Aqueduc de Nîmes et Pont du Gard",
    "placeEn": "Aqueduc de Nîmes et Pont du Gard",
    "titleFr": "Aqueducs romains",
    "titleEn": "Aqueducs romains",
    "descFr": "Au premier siècle de notre ère, l'aqueduc de Nîmes achemine chaque jour trente-cinq mille mètres cubes d'eau de source avec seulement douze mètres de dénivelé total d'un bout à l'autre du parcours.",
    "descEn": "Au premier siècle de notre ère, l'aqueduc de Nîmes achemine chaque jour trente-cinq mille mètres cubes d'eau de source avec seulement douze mètres de dénivelé total d'un bout à l'autre du parcours.",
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
    "year": 1200,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Andes, Pérou · Époque Inca",
    "badgeEn": "Andes, Pérou · Époque Inca",
    "placeFr": "Pisac et Moray",
    "placeEn": "Pisac et Moray",
    "titleFr": "Terrasses agricoles incas",
    "titleEn": "Terrasses agricoles incas",
    "descFr": "Au quinzième siècle dans la Vallée Sacrée des Andes, à plus de trois mille mètres d'altitude, les pentes abruptes et les gelées nocturnes menacent chaque récolte.",
    "descEn": "Au quinzième siècle dans la Vallée Sacrée des Andes, à plus de trois mille mètres d'altitude, les pentes abruptes et les gelées nocturnes menacent chaque récolte.",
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
    "year": 1200,
    "dur": "01:27",
    "hasEn": 0,
    "badgeFr": "Chartres · Moyen Âge central",
    "badgeEn": "Chartres · Moyen Âge central",
    "placeFr": "Cathédrale Notre-Dame de Chartres",
    "placeEn": "Cathédrale Notre-Dame de Chartres",
    "titleFr": "Cathédrales médiévales",
    "titleEn": "Cathédrales médiévales",
    "descFr": "Après l'incendie de onze cent quatre-vingt-quatorze, maîtres d'œuvre, charpentiers et bourgeois de Chartres rebâtissent en trente ans une nef monumentale financée par les foires aux blés de Beauce et les métier",
    "descEn": "Après l'incendie de onze cent quatre-vingt-quatorze, maîtres d'œuvre, charpentiers et bourgeois de Chartres rebâtissent en trente ans une nef monumentale financée par les foires aux blés de Beauce et les métier",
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
    "year": 1200,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Rapa Nui · Période précoloniale",
    "badgeEn": "Rapa Nui · Période précoloniale",
    "placeFr": "Rano Raraku et ahu d'Anakena",
    "placeEn": "Rano Raraku et ahu d'Anakena",
    "titleFr": "Statues de Rapa Nui",
    "titleEn": "Statues de Rapa Nui",
    "descFr": "Entre le treizième et le seizième siècle sur l'île volcanique la plus isolée du Pacifique, les clans sculptent dans le tuf du cratère Rano Raraku les visages protecteurs de leurs ancêtres, les moai.",
    "descEn": "Entre le treizième et le seizième siècle sur l'île volcanique la plus isolée du Pacifique, les clans sculptent dans le tuf du cratère Rano Raraku les visages protecteurs de leurs ancêtres, les moai.",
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
    "year": 1200,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Italie romaine · République et Empire",
    "badgeEn": "Italie romaine · République et Empire",
    "placeFr": "Via Appia",
    "placeEn": "Via Appia",
    "titleFr": "Routes romaines",
    "titleEn": "Routes romaines",
    "descFr": "Dès le quatrième siècle avant notre ère avec la Via Appia, Rome tisse un réseau de quatre-vingt mille kilomètres de grandes voies pavées reliant provinces, ports et garnisons.",
    "descEn": "Dès le quatrième siècle avant notre ère avec la Via Appia, Rome tisse un réseau de quatre-vingt mille kilomètres de grandes voies pavées reliant provinces, ports et garnisons.",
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
    "year": 1200,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pays-Bas · Époque moderne",
    "badgeEn": "Pays-Bas · Époque moderne",
    "placeFr": "Beemster et polders du Zuiderzee",
    "placeEn": "Beemster et polders du Zuiderzee",
    "titleFr": "Polders néerlandais",
    "titleEn": "Polders néerlandais",
    "descFr": "Au Siècle d'or, dans le Beemster et le Schermer en Hollande-Septentrionale, ingénieurs comme Jan Adriaanszoon Leeghwater transforment des mers intérieures menaçantes en damiers agricoles fertiles.",
    "descEn": "Au Siècle d'or, dans le Beemster et le Schermer en Hollande-Septentrionale, ingénieurs comme Jan Adriaanszoon Leeghwater transforment des mers intérieures menaçantes en damiers agricoles fertiles.",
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
    "year": 1200,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Plateau iranien · Longue durée historique",
    "badgeEn": "Plateau iranien · Longue durée historique",
    "placeFr": "Qanat de Gonabad et région de Yazd",
    "placeEn": "Qanat de Gonabad et région de Yazd",
    "titleFr": "Qanats persans",
    "titleEn": "Qanats persans",
    "descFr": "Depuis trois mille ans sur le plateau aride d'Iran, la chaleur évapore aussitôt l'eau en surface tandis que les nappes phréatiques dorment au pied des montagnes lointaines.",
    "descEn": "Depuis trois mille ans sur le plateau aride d'Iran, la chaleur évapore aussitôt l'eau en surface tandis que les nappes phréatiques dorment au pied des montagnes lointaines.",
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
    "year": 1740,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Rome impériale & Europe occidentale · Ier s. et XVIIIe s.",
    "badgeEn": "Rome impériale & Europe occidentale · Ier s. et XVIIIe s.",
    "placeFr": "Boulangeries de Pompéi & cuisines ",
    "placeEn": "Boulangeries de Pompéi & cuisines ",
    "titleFr": "Alimentation",
    "titleEn": "Alimentation",
    "descFr": "Comparer le panier alimentaire quotidien d'un foyer populaire de la Rome antique et d'un artisan européen du XVIIIe siècle en part réelle du revenu journalier.",
    "descEn": "Comparer le panier alimentaire quotidien d'un foyer populaire de la Rome antique et d'un artisan européen du XVIIIe siècle en part réelle du revenu journalier.",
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
    "year": 1850,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Europe du Nord · Moyen Âge et XIXe siècle",
    "badgeEn": "Europe du Nord · Moyen Âge et XIXe siècle",
    "placeFr": "Maisons à colombages d'Allemagne e",
    "placeEn": "Maisons à colombages d'Allemagne e",
    "titleFr": "Chauffage",
    "titleEn": "Chauffage",
    "descFr": "Suivre bois, foyer et fumée en coupe puis comparer chaleur utile et ventilation.",
    "descEn": "Suivre bois, foyer et fumée en coupe puis comparer chaleur utile et ventilation.",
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
    "badgeEn": "Méditerranée antique & Paris · v. 1765",
    "placeFr": "Ateliers antiques & rues de Paris ",
    "placeEn": "Ateliers antiques & rues de Paris ",
    "titleFr": "Éclairage",
    "titleEn": "Éclairage",
    "descFr": "Comparer la zone éclairée par lampe à huile et éclairage au gaz pour un même usage.",
    "descEn": "Comparer la zone éclairée par lampe à huile et éclairage au gaz pour un même usage.",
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
    "badgeEn": "Ostie romaine & Europe · v. 120 et v. 1650",
    "placeFr": "Thermes d'Ostie & lavoirs",
    "placeEn": "Thermes d'Ostie & lavoirs",
    "titleFr": "Hygiène",
    "titleEn": "Hygiène",
    "descFr": "Suivre le même geste en deux lieux, comparer accès et distance de portage.",
    "descEn": "Suivre le même geste en deux lieux, comparer accès et distance de portage.",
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
    "badgeEn": "Nil & Beauce · v. 1400 av. n. è. et v. 1350",
    "placeFr": "Vallée du Nil & plaines d'Europe",
    "placeEn": "Vallée du Nil & plaines d'Europe",
    "titleFr": "Agriculture",
    "titleEn": "Agriculture",
    "descFr": "Mettre deux parcelles à l’échelle et comparer le calendrier des travaux.",
    "descEn": "Mettre deux parcelles à l’échelle et comparer le calendrier des travaux.",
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
    "year": 1800,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "France rurale et urbaine · v. 1800-1850",
    "badgeEn": "France rurale et urbaine · v. 1800-1850",
    "placeFr": "Petites écoles & ateliers",
    "placeEn": "Petites écoles & ateliers",
    "titleFr": "Enfance et éducation",
    "titleEn": "Enfance et éducation",
    "descFr": "Comparer deux emplois du temps à partir de registres et de cahiers.",
    "descEn": "Comparer deux emplois du temps à partir de registres et de cahiers.",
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
    "badgeEn": "Voies romaines & France · v. 150 - 1780",
    "placeFr": "Relais mansio & relais de poste",
    "placeEn": "Relais mansio & relais de poste",
    "titleFr": "Voyages et déplacements",
    "titleEn": "Voyages et déplacements",
    "descFr": "Comparer deux trajets, arrêts compris, sur une carte assortie d’une frise.",
    "descEn": "Comparer deux trajets, arrêts compris, sur une carte assortie d’une frise.",
    "poster": "S-70/S70-02-route-royale-empierree-bordee-dormes-bor.jpg",
    "slides": [
      "S-70/S70-02-route-royale-empierree-bordee-dormes-bor.jpg",
      "S-70/S70-02-route-royale-empierree-bordee-dormes-bor.jpg",
      "S-70/S70-03-borne-milliaire-romaine-pierre-bord-voie.jpg"
    ]
  },
  {
    "id": "S-71",
    "slug": "mesure-temps",
    "year": 1630,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Europe · XIVe-XVIIe siècle",
    "badgeEn": "Europe · XIVe-XVIIe siècle",
    "placeFr": "Monastères",
    "placeEn": "Monastères",
    "titleFr": "Mesure du temps",
    "titleEn": "Mesure du temps",
    "descFr": "Faire comparer cadran solaire, heure locale et horaire ferroviaire.",
    "descEn": "Faire comparer cadran solaire, heure locale et horaire ferroviaire.",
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
    "year": 1200,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Atlantique Nord · Époque moderne",
    "badgeEn": "Atlantique Nord · Époque moderne",
    "placeFr": "Bancs de Terre-Neuve et ports de B",
    "placeEn": "Bancs de Terre-Neuve et ports de B",
    "titleFr": "Conservation des aliments",
    "titleEn": "Conservation des aliments",
    "descFr": "Suivre le poisson du débarquement à la table dans deux filières, salage et froid.",
    "descEn": "Suivre le poisson du débarquement à la table dans deux filières, salage et froid.",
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
    "year": -1200,
    "dur": "01:28",
    "hasEn": 0,
    "badgeFr": "Méditerranée orientale · v. 1200 av. J.-C.",
    "badgeEn": "Méditerranée orientale · v. 1200 av. J.-C.",
    "placeFr": "Ougarit",
    "placeEn": "Ougarit",
    "titleFr": "Effondrement de l’âge du bronze",
    "titleEn": "Effondrement de l’âge du bronze",
    "descFr": "Avant la crise, palais mycéniens, cités levantines comme Ougarit, empire hittite et Égypte dépendent d'un réseau maritime fragile mariant le cuivre de Chypre à l'étain venu d'Asie centrale.",
    "descEn": "Avant la crise, palais mycéniens, cités levantines comme Ougarit, empire hittite et Égypte dépendent d'un réseau maritime fragile mariant le cuivre de Chypre à l'étain venu d'Asie centrale.",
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
    "year": 850,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Basses terres mayas · v. IIIe–IXe siècle",
    "badgeEn": "Basses terres mayas · v. IIIe–IXe siècle",
    "placeFr": "Tikal et Calakmul",
    "placeEn": "Tikal et Calakmul",
    "titleFr": "Mayas",
    "titleEn": "Mayas",
    "descFr": "À l'époque classique, entre le troisième et le neuvième siècle dans le Petén, le sol calcaire poreux absorbe aussitôt la pluie, laissant des dizaines de milliers d'habitants sans cours d'eau pendant cinq mois.",
    "descEn": "À l'époque classique, entre le troisième et le neuvième siècle dans le Petén, le sol calcaire poreux absorbe aussitôt la pluie, laissant des dizaines de milliers d'habitants sans cours d'eau pendant cinq mois.",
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
    "year": 1250,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Angkor · v. IXe–XIIIe siècle",
    "badgeEn": "Angkor · v. IXe–XIIIe siècle",
    "placeFr": "Angkor",
    "placeEn": "Angkor",
    "titleFr": "Angkor",
    "titleEn": "Angkor",
    "descFr": "Entre le neuvième et le treizième siècle au nord du lac Tonlé Sap, les ingénieurs khmers transforment toute la plaine forestière en une immense machine hydraulique de canaux et de digues.",
    "descEn": "Entre le neuvième et le treizième siècle au nord du lac Tonlé Sap, les ingénieurs khmers transforment toute la plaine forestière en une immense machine hydraulique de canaux et de digues.",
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
    "year": 1350,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Groenland médiéval · v. Xe–XIVe siècle",
    "badgeEn": "Groenland médiéval · v. Xe–XIVe siècle",
    "placeFr": "Eystribyggð (Brattahlíð et Garðar)",
    "placeEn": "Eystribyggð (Brattahlíð et Garðar)",
    "titleFr": "Vikings du Groenland",
    "titleEn": "Vikings du Groenland",
    "descFr": "Fondés vers neuf cent quatre-vingt-cinq au fond des fjords abrités du sud du Groenland, les établissements nordiques prospèrent grâce aux pâturages d'été et au commerce très lucratif de l'ivoire de morse vers l",
    "descEn": "Fondés vers neuf cent quatre-vingt-cinq au fond des fjords abrités du sud du Groenland, les établissements nordiques prospèrent grâce aux pâturages d'été et au commerce très lucratif de l'ivoire de morse vers l",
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
    "year": -250,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Vallée de l'Indus · IIIe–IIe millénaire av. n. è.",
    "badgeEn": "Vallée de l'Indus · IIIe–IIe millénaire av. n. è.",
    "placeFr": "Mohenjo-daro et Harappa",
    "placeEn": "Mohenjo-daro et Harappa",
    "titleFr": "Civilisation de l’Indus",
    "titleEn": "Civilisation de l’Indus",
    "descFr": "Vers deux mille cinq cents avant notre ère, dans la vallée de l'Indus, les cités harappéennes s'organisent sur un plan quadrillé bâti en briques cuites de proportions strictement standardisées.",
    "descEn": "Vers deux mille cinq cents avant notre ère, dans la vallée de l'Indus, les cités harappéennes s'organisent sur un plan quadrillé bâti en briques cuites de proportions strictement standardisées.",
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
    "year": 1200,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pétra et pays nabatéen · Antiquité",
    "badgeEn": "Pétra et pays nabatéen · Antiquité",
    "placeFr": "Pétra",
    "placeEn": "Pétra",
    "titleFr": "Nabatéens",
    "titleEn": "Nabatéens",
    "descFr": "Entre le premier siècle avant notre ère et le premier siècle après, Pétra contrôle les caravanes d'encens et de myrrhe d'Arabie au milieu de gorges arides menacées par de brutales crues éclair.",
    "descEn": "Entre le premier siècle avant notre ère et le premier siècle après, Pétra contrôle les caravanes d'encens et de myrrhe d'Arabie au milieu de gorges arides menacées par de brutales crues éclair.",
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
    "badgeEn": "Anatolie · v. 9500 av. J.-C.",
    "placeFr": "Göbekli Tepe",
    "placeEn": "Göbekli Tepe",
    "titleFr": "Göbekli Tepe",
    "titleEn": "Göbekli Tepe",
    "descFr": "Au dixième millénaire avant notre ère, sur une crête calcaire de Haute-Mésopotamie dominant la plaine d'Harran, des groupes nomades se réunissent pour bâtir les enceintes circulaires de Göbekli Tepe.",
    "descEn": "Au dixième millénaire avant notre ère, sur une crête calcaire de Haute-Mésopotamie dominant la plaine d'Harran, des groupes nomades se réunissent pour bâtir les enceintes circulaires de Göbekli Tepe.",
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
    "badgeEn": "Nouveau-Mexique · v. 1050",
    "placeFr": "Pueblo Bonito",
    "placeEn": "Pueblo Bonito",
    "titleFr": "Pueblo Bonito",
    "titleEn": "Pueblo Bonito",
    "descFr": "Entre huit cent cinquante et onze cent cinquante, dans un canyon aride du Nouveau-Mexique, les Ancêtres des Pueblos construisent Pueblo Bonito en demi-cercle orienté avec précision sur la course du soleil.",
    "descEn": "Entre huit cent cinquante et onze cent cinquante, dans un canyon aride du Nouveau-Mexique, les Ancêtres des Pueblos construisent Pueblo Bonito en demi-cercle orienté avec précision sur la course du soleil.",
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
    "badgeEn": "Miramichi, Canada · v. 1500",
    "placeFr": "Metepenagiag (Red Bank)",
    "placeEn": "Metepenagiag (Red Bank)",
    "titleFr": "Metepenagiag et les barrages à saumon mi'kmaq",
    "titleEn": "Metepenagiag et les barrages à saumon mi'kmaq",
    "descFr": "Ouvrir au ras de l'eau à la jonction des deux bras de la Miramichi, suivre l'entonnoir du barrage en pieux jusqu'aux claies de fumage et à l'intérieur du wigwam d'écorce.",
    "descEn": "Ouvrir au ras de l'eau à la jonction des deux bras de la Miramichi, suivre l'entonnoir du barrage en pieux jusqu'aux claies de fumage et à l'intérieur du wigwam d'écorce.",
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
    "year": 1600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Wolastoq, Canada · v. 1600",
    "badgeEn": "Wolastoq, Canada · v. 1600",
    "placeFr": "Grand-Sault (Malabeam) et vallée d",
    "placeEn": "Grand-Sault (Malabeam) et vallée d",
    "titleFr": "Les portages d'écorce du Wolastoq",
    "titleEn": "Les portages d'écorce du Wolastoq",
    "descFr": "Partir de la récolte printanière de l'écorce de bouleau blanc, suivre la couture aux racines d'épinette, puis accompagner une famille franchissant le grand portage de Grand-Sault.",
    "descEn": "Partir de la récolte printanière de l'écorce de bouleau blanc, suivre la couture aux racines d'épinette, puis accompagner une famille franchissant le grand portage de Grand-Sault.",
    "poster": "S-88/S88-01-construction-collective-canot-ecorce-bou.jpg",
    "slides": [
      "S-88/S88-01-construction-collective-canot-ecorce-bou.jpg",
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
    "badgeEn": "Terre-Neuve · v. 1021",
    "placeFr": "L'Anse aux Meadows",
    "placeEn": "L'Anse aux Meadows",
    "titleFr": "L'Anse aux Meadows · La forge de tourbe",
    "titleEn": "L'Anse aux Meadows · La forge de tourbe",
    "descFr": "Partir d'un rivet de fer rouillé et d'une noix de caryer retrouvés dans la tourbe, reconstruire les maisons de mottes herbeuses, puis montrer la coulée du fer des marais.",
    "descEn": "Partir d'un rivet de fer rouillé et d'une noix de caryer retrouvés dans la tourbe, reconstruire les maisons de mottes herbeuses, puis montrer la coulée du fer des marais.",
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
    "year": 1450,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Wendake (Ontario/Québec) · v. 1450–1600",
    "badgeEn": "Wendake (Ontario/Québec) · v. 1450–1600",
    "placeFr": "Wendake (entre le lac Simcoe et la",
    "placeEn": "Wendake (entre le lac Simcoe et la",
    "titleFr": "Maisons-longues wendat et agronomie des Trois Sœurs",
    "titleEn": "Maisons-longues wendat et agronomie des Trois Sœurs",
    "descFr": "Franchir la triple palissade de pieux, traverser l'allée centrale enfumée d'une maison-longue de trente-cinq mètres, puis sortir dans les champs de buttes des Trois Sœurs.",
    "descEn": "Franchir la triple palissade de pieux, traverser l'allée centrale enfumée d'une maison-longue de trente-cinq mètres, puis sortir dans les champs de buttes des Trois Sœurs.",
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
    "badgeEn": "Québec · 1608–1635",
    "placeFr": "Place-Royale",
    "placeEn": "Place-Royale",
    "titleFr": "L'Habitation de Québec face au premier hiver",
    "titleEn": "L'Habitation de Québec face au premier hiver",
    "descFr": "Ouvrir sur la planche gravée par Champlain en 1613, entrer dans la cour fermée sous la tempête de janvier, puis suivre la préparation de la décoction salvatrice d'annedda.",
    "descEn": "Ouvrir sur la planche gravée par Champlain en 1613, entrer dans la cour fermée sous la tempête de janvier, puis suivre la préparation de la décoction salvatrice d'annedda.",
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
    "badgeEn": "Vallée du Saint-Maurice · v. 1738–1760",
    "placeFr": "Forges du Saint-Maurice",
    "placeEn": "Forges du Saint-Maurice",
    "titleFr": "Les Forges du Saint-Maurice",
    "titleEn": "Les Forges du Saint-Maurice",
    "descFr": "Suivre le minerai ramassé dans les marécages et le bois coupé en forêt jusqu'à la roue hydraulique abritée, puis assister à la coulée nocturne d'un poêle en fonte dans le sable.",
    "descEn": "Suivre le minerai ramassé dans les marécages et le bois coupé en forêt jusqu'à la roue hydraulique abritée, puis assister à la coulée nocturne d'un poêle en fonte dans le sable.",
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
    "year": 1785,
    "dur": "01:35",
    "hasEn": 0,
    "badgeFr": "Lac Supérieur · v. 1785–1820",
    "badgeEn": "Lac Supérieur · v. 1785–1820",
    "placeFr": "Grand Portage / rivière Pigeon",
    "placeEn": "Grand Portage / rivière Pigeon",
    "titleFr": "Grand Portage et les canots de maître",
    "titleEn": "Grand Portage et les canots de maître",
    "descFr": "Peser un ballot standard de quatre-vingt-dix livres, le charger dans un canot de maître de trente-six pieds, puis gravir à pied les quatorze kilomètres escarpés du Grand Portage.",
    "descEn": "Peser un ballot standard de quatre-vingt-dix livres, le charger dans un canot de maître de trente-six pieds, puis gravir à pied les quatorze kilomètres escarpés du Grand Portage.",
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
    "year": 1200,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Piémont des Rocheuses, Alberta · v. 1200–1700",
    "badgeEn": "Piémont des Rocheuses, Alberta · v. 1200–1700",
    "placeFr": "Head-Smashed-In Buffalo Jump",
    "placeEn": "Head-Smashed-In Buffalo Jump",
    "titleFr": "Head-Smashed-In Buffalo Jump",
    "titleEn": "Head-Smashed-In Buffalo Jump",
    "descFr": "Partir du bassin de pâturage à l'aube, suivre les coureurs à pied le long des couloirs de cairns jusqu'à la rupture invisible de la falaise, puis descendre au camp de fabrication du pemmican.",
    "descEn": "Partir du bassin de pâturage à l'aube, suivre les coureurs à pied le long des couloirs de cairns jusqu'à la rupture invisible de la falaise, puis descendre au camp de fabrication du pemmican.",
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
    "year": 1000,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Rivière Milk, Alberta · v. 1000–1750",
    "badgeEn": "Rivière Milk, Alberta · v. 1000–1750",
    "placeFr": "Áísínai'pi (Writing-on-Stone)",
    "placeEn": "Áísínai'pi (Writing-on-Stone)",
    "titleFr": "Áísínai'pi · Les falaises gravées Niitsitapi",
    "titleEn": "Áísínai'pi · Les falaises gravées Niitsitapi",
    "descFr": "Suivre le méandre encaissé bordé de cheminées de fée face aux collines Sweetgrass, puis approcher à quelques centimètres du grès tendre où la pointe d'os trace un grand bouclier sacré.",
    "descEn": "Suivre le méandre encaissé bordé de cheminées de fée face aux collines Sweetgrass, puis approcher à quelques centimètres du grès tendre où la pointe d'os trace un grand bouclier sacré.",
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
    "year": 1875,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Rivière Saskatchewan Sud, Saskatchewan · v. 1875–1885",
    "badgeEn": "Rivière Saskatchewan Sud, Saskatchewan · v. 1875–1885",
    "placeFr": "Batoche",
    "placeEn": "Batoche",
    "titleFr": "Batoche et les charrettes de la rivière Rouge",
    "titleEn": "Batoche et les charrettes de la rivière Rouge",
    "descFr": "Partir de la rive de la Saskatchewan Sud pour lire l'alignement des lots riverains, entrer dans une maison en rondins blanchis à la chaux, puis démonter une roue en bois et cuir cru.",
    "descEn": "Partir de la rive de la Saskatchewan Sud pour lire l'alignement des lots riverains, entrer dans une maison en rondins blanchis à la chaux, puis démonter une roue en bois et cuir cru.",
    "poster": "S-96/S96-05-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
    "slides": [
      "S-96/S96-05-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
      "S-96/S96-01-convoi-charrettes-riviere-rouge-tirees-b.jpg",
      "S-96/S96-05-riviere-saskatchewan-sud-batoche-1880-lo.jpg"
    ]
  },
  {
    "id": "S-97",
    "slug": "sgang-gwaay-grandes",
    "year": 1750,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Haida Gwaii, Colombie-Britannique · v. 1750–1850",
    "badgeEn": "Haida Gwaii, Colombie-Britannique · v. 1750–1850",
    "placeFr": "SGang Gwaay (Ninstints)",
    "placeEn": "SGang Gwaay (Ninstints)",
    "titleFr": "SGang Gwaay · Grandes maisons de cèdre haïdas",
    "titleEn": "SGang Gwaay · Grandes maisons de cèdre haïdas",
    "descFr": "Arriver en pirogue de cèdre monoxyle dans l'anse abritée, longer la rangée monumentale de mâts et de pignons face à la mer, puis entrer autour du foyer encaissé un soir d'hiver.",
    "descEn": "Arriver en pirogue de cèdre monoxyle dans l'anse abritée, longer la rangée monumentale de mâts et de pignons face à la mer, puis entrer autour du foyer encaissé un soir d'hiver.",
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
    "year": 1300,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Bassin de Foxe, Nunavut · v. 1300–1800",
    "badgeEn": "Bassin de Foxe, Nunavut · v. 1300–1800",
    "placeFr": "Igloolik",
    "placeEn": "Igloolik",
    "titleFr": "Igloolik · Qarmaq, iglou et flamme du qulliq",
    "titleEn": "Igloolik · Qarmaq, iglou et flamme du qulliq",
    "descFr": "Passer de la nuit polaire balayée par le blizzard à la lueur dorée du qulliq à l'intérieur d'un qarmaq à charpente de baleine et d'un iglou de chasse, en suivant le flux de chaleur.",
    "descEn": "Passer de la nuit polaire balayée par le blizzard à la lueur dorée du qulliq à l'intérieur d'un qarmaq à charpente de baleine et d'un iglou de chasse, en suivant le flux de chaleur.",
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
    +'<div class="pt-3 border-t border-[#dfc17b]/20 flex flex-wrap items-center justify-between gap-2.5">'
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
if(typeof origQG==='function'){window.peQuizGlobe=function(id){origQG(id);var g=byId('globeSection');[220,420,680].forEach(function(ms){setTimeout(function(){if(g)g.scrollIntoView({behavior:'smooth',block:'start'});},ms);});};}
document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#langBtnFr,#langBtnEn,#langBtn,[onclick*="setLanguage"],[onclick*="toggleLang"]'))setTimeout(window.peRenderEpisodes,60);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',window.peRenderEpisodes);else window.peRenderEpisodes();
})();
