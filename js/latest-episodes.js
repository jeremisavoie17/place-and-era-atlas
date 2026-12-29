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
    "badgeFr": "Tivoli, Latium · v. 1550–1572",
    "badgeEn": "Renaissance · c. 1550–1572",
    "placeFr": "Tivoli, Latium · Italie",
    "placeEn": "Tivoli, Latium · Italy",
    "titleFr": "Villa d'Este",
    "titleEn": "Villa d'Este",
    "descFr": "En 1550, à Tivoli, comment faire jaillir 500 fontaines sans une seule pompe électrique ni moteur ? À la tombée du jour sur les hauteurs de Tivoli, l'air brûlant de la campagne romaine cède soudain place à une f",
    "descEn": "In 1550 in Tivoli, how could five hundred fountains be made to play without a single electric pump or motor? At dusk on the heights of Tivoli, the scorching air of the Roman countryside suddenly gives way to a ",
    "poster": "EP-01/EP01-06-allee-cent-fontaines-illustre-ingeniosit.jpg",
    "slides": [
      "EP-01/EP01-16-artisans-epoque-utilisaient-cuves-bois-t.jpg"
    ]
  },
  {
    "id": "S-98",
    "slug": "igloolik-qarmaq-iglou",
    "year": 1300,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Bassin de Foxe, Nunavut · v. 1300–1800",
    "badgeEn": "Igloolik Island, Foxe Basin, Nunavut, c. 1300–18",
    "placeFr": "Igloolik, bassin de Foxe, Nunavut, Canada",
    "placeEn": "Igloolik, Foxe Basin, Nunavut, Canada",
    "titleFr": "Igloolik · Qarmaq, iglou et flamme du qulliq",
    "titleEn": "Igloolik · Qarmaq, Igloo, and the Flame of the Qulliq",
    "descFr": "Passer de la nuit polaire balayée par le blizzard à la lueur dorée du qulliq à l'intérieur d'un qarmaq à charpente de baleine et d'un iglou de chasse, en suivant le flux de chaleur.",
    "descEn": "Moving from the blizzard-swept polar night to the golden glow of the qulliq inside a whalebone-framed qarmaq and a hunting igloo, following the flow of heat.",
    "poster": "S-98/S98-06-habitations-traditionnelles-pierre-os-ba.jpg",
    "slides": [
      "S-98/S98-06-habitations-traditionnelles-pierre-os-ba.jpg"
    ]
  },
  {
    "id": "EP-02",
    "slug": "rani-ki-vav",
    "year": 1063,
    "dur": "01:20",
    "hasEn": 1,
    "badgeFr": "Patan, Gujarat · v. 1063",
    "badgeEn": "Solanki Dynasty · 11th Century",
    "placeFr": "Patan, Gujarat · Inde",
    "placeEn": "Patan, Gujarat · India",
    "titleFr": "Rani-ki-Vav (Le Puits de la Reine)",
    "titleEn": "Rani-ki-Vav (The Queen's Stepwell)",
    "descFr": "Sous le soleil éclatant des plaines du Gujarat, la chaleur semble faire trembler l'horizon. Mais dès que l'on franchit les premières marches de Rani-ki-Vav, la lumière se fait douce, bleutée, et l'air baisse de",
    "descEn": "Beneath the blazing sun of the Gujarat plains, the heat seems to make the horizon shimmer. But the moment one crosses the first steps of Rani-ki-Vav, the light becomes soft and bluish, and the air drops by seve",
    "poster": "EP-02/EP02-11-galeries-souterraines-ornees-sculptures.jpg",
    "slides": [
      "EP-02/EP02-12-vie-quotidienne-autour-puits-degres-ou.jpg"
    ]
  },
  {
    "id": "PE-RB-001",
    "slug": "red-bay",
    "year": 1565,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Red Bay, Labrador · v. 1565",
    "badgeEn": "Basque Whaling Seasons · c. 1550–1600",
    "placeFr": "Détroit de Belle-Isle, Labrador · Canada",
    "placeEn": "Strait of Belle Isle, Labrador · Canada",
    "titleFr": "Red Bay · La lumière en baril",
    "titleEn": "Red Bay: Light in a Barrel",
    "descFr": "Chaque été dès 1550, une quinzaine de galions basques traversent l'Atlantique Nord pour jeter l'ancre dans le havre abrité de Red Bay. Sur l'île Saddle, près de mille marins, charpentiers et tonneliers transfor",
    "descEn": "Every summer starting in 1550, some fifteen Basque galleons crossed the North Atlantic to drop anchor in the sheltered harbor of Red Bay. On Saddle Island, nearly a thousand sailors, carpenters, and coopers ren",
    "poster": "PE-RB-001/PERB001-06-embarquement-barils-huile-baleine-fin-pr.jpg",
    "slides": [
      "PE-RB-001/PERB001-01-armateur-basque-son-scribe-comptabilisen.jpg"
    ]
  },
  {
    "id": "S-86",
    "slug": "louisbourg",
    "year": 1740,
    "dur": "09:00",
    "hasEn": 0,
    "badgeFr": "Nouvelle-France · v. 1740",
    "badgeEn": "Fortified Atlantic Port · c. 1740",
    "placeFr": "Île Royale (Cap-Breton) · Nouvelle-Écosse",
    "placeEn": "Île Royale (Cape Breton) · Nova Scotia",
    "titleFr": "La forteresse de Louisbourg en hiver",
    "titleEn": "The Fortress of Louisbourg in Winter",
    "descFr": "Lorsque les derniers navires marchands regagnent La Rochelle ou les Antilles à l'automne 1740, Louisbourg se referme face aux tempêtes de l'Atlantique Nord. Quatrième port le plus actif d'Amérique l'été, la vil",
    "descEn": "When the last merchant ships set sail for La Rochelle or the West Indies in the autumn of 1740, Louisbourg closed its doors against North Atlantic storms. As America's fourth busiest port in the summer, the for",
    "poster": "S-86/S86-06-boulangers-roi-enfournant-pain-quotidien.jpg",
    "slides": [
      "S-86/S86-06-boulangers-roi-enfournant-pain-quotidien.jpg"
    ]
  },
  {
    "id": "S-03",
    "slug": "ani",
    "year": 1000,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "Frontière Turquie/Arménie · v. 1000",
    "badgeEn": "Bagratid Golden Age · 10th–11th centuries",
    "placeFr": "Province de Kars · Turquie",
    "placeEn": "Kars Province · Turkey",
    "titleFr": "Les Ruines d'Ani",
    "titleEn": "The Ruins of Ani",
    "descFr": "Sur ce vaste plateau balayé par le vent des hautes terres, seules les hautes herbes dorées ondulent désormais entre les coupoles de pierre rose et ocre. Pourtant, autour de l'an mil, les rues d'Ani résonnaient ",
    "descEn": "On this vast, wind-swept plateau of the high tablelands, only tall golden grasses now sway between pink and ocher stone domes. Yet around the year 1000, the streets of Ani echoed with the languages of merchants",
    "poster": "S-03/S03-06-cite-ani-s-etale-son-plateau.jpg",
    "slides": [
      "S-03/S03-06-cite-ani-s-etale-son-plateau.jpg"
    ]
  },
  {
    "id": "S-05",
    "slug": "cahokia",
    "year": 1150,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "États-Unis · XIIe siècle",
    "badgeEn": "Mississippian Culture · c. 1050–1350",
    "placeFr": "Illinois · États-Unis",
    "placeEn": "Illinois · USA",
    "titleFr": "Les Tertres de Cahokia",
    "titleEn": "Cahokia Mounds",
    "descFr": "Au lever du soleil sur la grande plaine du Mississippi, les premiers rayons frappent le sommet d'une colline monumentale à quatre terrasses d'où s'élève la fumée des feux cérémoniels. Au XIIe siècle, Cahokia ra",
    "descEn": "At sunrise on the great Mississippi floodplain, the first rays strike the summit of a monumental four-terraced hill from which the smoke of ceremonial fires rises. In the 12th century, Cahokia brought together ",
    "poster": "S-05/S05-07-partie-chunkey-cur-cite-cahokia-dominee.jpg",
    "slides": [
      "S-05/S05-01-extraction-manuelle-terre-edification-te.jpg",
      "S-05/S05-10-conseil-dignitaires-deliberant-structure.jpg"
    ]
  },
  {
    "id": "S-04",
    "slug": "nan-madol",
    "year": 1450,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Micronésie · XIIe-XVe siècle",
    "badgeEn": "Saudeleur Dynasty · c. 1200–1500",
    "placeFr": "Île de Pohnpei · Micronésie",
    "placeEn": "Pohnpei Island · Micronesia",
    "titleFr": "Nan Madol",
    "titleEn": "Nan Madol",
    "descFr": "À marée haute, les pirogues glissent silencieusement entre d'immenses murailles de pierre sombre qui semblent surgir directement des eaux turquoise du lagon. Le clapotis régulier des vagues contre le récif cora",
    "descEn": "At high tide, canoes glide silently between immense walls of dark stone that appear to rise directly from the turquoise waters of the lagoon. The steadylapping of waves against the coral reef and the rustling o",
    "poster": "S-04/S04-06-transport-vivres-pirogues-balancier-long.jpg",
    "slides": [
      "S-04/S04-02-representation-schematique-profil-bathym.jpg"
    ]
  },
  {
    "id": "S-14",
    "slug": "skara-brae",
    "year": -3000,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Écosse · v. 3000 av. J.-C.",
    "badgeEn": "Neolithic · c. 3180–2500 BCE",
    "placeFr": "Archipel des Orcades · Écosse",
    "placeEn": "Orkney Archipelago · Scotland",
    "titleFr": "Skara Brae",
    "titleEn": "Skara Brae",
    "descFr": "Au-dehors, les vagues glacées de l'Atlantique Nord frappent la baie de Skaill et le vent siffle sans relâche sur la lande rase. Mais dès que l'on franchit le couloir bas et couvert menant au cœur de la maison, ",
    "descEn": "Outside, the icy waves of the North Atlantic crash against the Bay of Skaill, and the wind whistles relentlessly across the low moorland. But the moment you step through the low, covered passageway leading to t",
    "poster": "S-14/S14-06-interieur-habitation-neolithique-revele.jpg",
    "slides": [
      "S-14/S14-06-interieur-habitation-neolithique-revele.jpg"
    ]
  },
  {
    "id": "S-99",
    "slug": "port-royal",
    "year": 1604,
    "dur": "02:58",
    "hasEn": 0,
    "badgeFr": "Port-Royal, Acadie · Hiver 1606-1607",
    "badgeEn": "Port-Royal 1606",
    "placeFr": "Habitation de Port-Royal, Acadie",
    "placeEn": "Habitation de Port-Royal, Acadie",
    "titleFr": "L'Habitation de Port-Royal et l'Ordre de Bon Temps",
    "titleEn": "L'Habitation de Port-Royal et l'Ordre de Bon Temps",
    "descFr": "Analyse historique des pratiques alimentaires et sociales comme rempart contre le scorbut et la dépression hivernale.",
    "descEn": "Analyse historique des pratiques alimentaires et sociales comme rempart contre le scorbut et la dépression hivernale.",
    "poster": "S-99/S99-03-etablissement-fortifie-port-royal-neige.jpg",
    "slides": [
      "S-99/S99-06-moulin-eau-bois-equarri-moud-grain.jpg"
    ]
  },
  {
    "id": "S-119",
    "slug": "ile-sainte-croix",
    "year": 1604,
    "dur": "02:58",
    "hasEn": 1,
    "badgeFr": "Île Sainte-Croix · Hiver 1604-1605",
    "badgeEn": "Sainte-Croix Winter 1604",
    "placeFr": "Île Sainte-Croix, Passamaquoddy",
    "placeEn": "Île Sainte-Croix, Passamaquoddy",
    "descFr": "Analyse historique des conditions climatiques et sanitaires.",
    "descEn": "Analyse historique des conditions climatiques et sanitaires.",
    "slides": [],
    "titleFr": "L'hivernage de l'île Sainte-Croix",
    "titleEn": "L'hivernage de l'île Sainte-Croix",
    "poster": "../codex_16x9/S-119/S-119_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-100",
    "slug": "isthme-chignectou-fort",
    "year": 1752,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Chignectou, Acadie · Juin 1755",
    "badgeEn": "Fort Beauséjour, 1755",
    "placeFr": "Fort Beauséjour, Aulac, NB",
    "placeEn": "Fort Beauséjour, Aulac, NB",
    "titleFr": "Fort Beauséjour et l'isthme de Chignectou",
    "titleEn": "Fort Beauséjour et l'isthme de Chignectou",
    "descFr": "Analyse croisée des sources militaires et des témoignages des colons acadiens.",
    "descEn": "Analyse croisée des sources militaires et des témoignages des colons acadiens.",
    "poster": "S-100/S100-02-chantier-fortification-militaire-pose-ma.jpg",
    "slides": [
      "S-100/S100-06-vestiges-casemate-pierre-terre-fort-beau.jpg"
    ]
  },
  {
    "id": "S-118",
    "slug": "camp-esperance",
    "year": 1756,
    "dur": "03:28",
    "hasEn": 1,
    "badgeFr": "Miramichi · Hiver 1756-1757",
    "badgeEn": "Camp d'Espérance, 1756",
    "placeFr": "Camp d'Espérance, Miramichi, NB",
    "placeEn": "Camp d'Espérance, Miramichi, NB",
    "descFr": "Analyse de la transition entre une société agraire stable et une société de réfugiés en survie extrême.",
    "descEn": "Analyse de la transition entre une société agraire stable et une société de réfugiés en survie extrême.",
    "slides": [],
    "titleFr": "Le Grand Dérangement et le camp d'Espérance",
    "titleEn": "Le Grand Dérangement et le camp d'Espérance",
    "poster": "../codex_16x9/S-118/S-118_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-105",
    "slug": "grands-chantiers-navals",
    "year": 1850,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Nouveau-Brunswick · v. 1850–1880",
    "badgeEn": "New Brunswick Coasts and Estuaries, c. 1850–1880",
    "placeFr": "Miramichi, Baie des Chaleurs & Saint-Jean, Nouveau-Bru",
    "placeEn": "Miramichi, Chaleur Bay & Saint John, New Brunswick",
    "titleFr": "Les grands chantiers navals en bois du Nouveau-Brunswick",
    "titleEn": "The Grand Wooden Shipyards of New Brunswick",
    "descFr": "Au XIXe siècle, des grèves de la baie des Chaleurs et de la Miramichi jusqu’à Saint-Jean, charpentiers, scieurs de long et calfats transforment le pin blanc, l’épinette et les courbes de mélèze en grands trois-",
    "descEn": "In the 19th century, from the shores of Chaleur Bay and the Miramichi down to Saint John, carpenters, pit sawyers, and caulkers transformed white pine, spruce, and natural larch knees into magnificent three-mas",
    "poster": "S-105/S105-06-sortie-dun-long-bordage-coffre-etuver.jpg",
    "slides": [
      "S-105/S105-06-sortie-dun-long-bordage-coffre-etuver.jpg"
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
    "placeFr": "Craco, province de Matera, Basilicate, Italie",
    "placeEn": "Craco, Province of Matera, Basilicata, Italy",
    "titleFr": "Craco",
    "titleEn": "Craco",
    "descFr": "Érigé autour d'une tour normande du onzième siècle en Basilicate, Craco domine des collines de blé et d'oliviers mais repose sur des ravines d'argile friable appelées calanchi.",
    "descEn": "Built around an 11th-century Norman tower in Basilicata, Craco overlooks hills of wheat and olive groves, yet rests upon ravines of friable clay known as calanchi.",
    "poster": "S-01/S01-06-interieur-delabre-eglise-craco-basilicat.jpg",
    "slides": [
      "S-01/S01-08-preparation-artisanale-pates-traditionne.jpg"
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
    "placeFr": "Hashima (Gunkanjima), Nagasaki",
    "placeEn": "Hashima (Gunkanjima), Nagasaki",
    "titleFr": "Hashima",
    "titleEn": "Hashima",
    "descFr": "Suivre un trajet du logement aux lieux de travail et de vie collective à Hashima.",
    "descEn": "Follow a journey from housing to workplaces and communal living spaces on Hashima.",
    "poster": "S-02/S02-07-coursives-etroites-residents-vaquent-leu.jpg",
    "slides": [
      "S-02/S02-08-cour-recreation-amenagee-toit-securise-o.jpg"
    ]
  },
  {
    "id": "S-06",
    "slug": "phare-tevennec",
    "year": 1875,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "France · 1875",
    "badgeEn": "Isolated shore-based lighthouse · 1875–1910",
    "placeFr": "Raz de Sein, Finistère · Bretagne",
    "placeEn": "Raz de Sein, Finistère · Brittany",
    "titleFr": "Le phare de Tévennec",
    "titleEn": "The Tévennec Lighthouse",
    "descFr": "Allumé en mars 1875 au nord du redoutable raz de Sein, le phare de Tévennec se dresse sur un écueil sans arbre ni terre où les lames déferlent parfois par-dessus le toit. 23 gardiens s'y succèdent en 35 ans ava",
    "descEn": "Lit in March 1875 north of the formidable Raz de Sein, the Tévennec lighthouse stands on a reef without a tree or patch of earth, where waves sometimes crash right over the roof. Twenty-three keepers succeeded ",
    "poster": "S-06/S06-07-vie-quotidienne-gardiens-s-organise-espa.jpg",
    "slides": [
      "S-06/S06-08-vie-quotidienne-famille-gardiens-terrass.jpg"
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
    "placeFr": "Centralia, comté de Columbia, Pennsylvanie, États-Unis",
    "placeEn": "Centralia, Columbia County, Pennsylvania, United State",
    "titleFr": "Centralia",
    "titleEn": "Centralia",
    "descFr": "Fondée au dix-neuvième siècle en Pennsylvanie sur un immense gisement d'anthracite, Centralia prospère avec 2000 habitants au-dessus d'un labyrinthe de galeries minières abandonnées.",
    "descEn": "Founded in the nineteenth century in Pennsylvania atop a massive anthracite deposit, Centralia once thrived with two thousand residents above a labyrinth of abandoned mining tunnels.",
    "poster": "S-07/S07-06-surveillance-emanations-gazeuses-chaleur.jpg",
    "slides": [
      "S-07/S07-03-events-ventilation-installes-evacuer-gaz.jpg",
      "S-07/S07-08-famille-centralia-partage-repas-pendant.jpg"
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
    "placeFr": "Haute-Vienne, Limousin",
    "placeEn": "Haute-Vienne, Limousin",
    "titleFr": "Oradour-sur-Glane",
    "titleEn": "Oradour-sur-Glane",
    "descFr": "Suivre le parcours commémoratif d’Oradour à partir d’archives et de témoignages documentés.",
    "descEn": "Follow the commemorative path of Oradour through archives and documented testimonies.",
    "poster": "S-08/S08-06-artisane-travaillant-textile-plein-air-d.jpg",
    "slides": [
      "S-08/S08-06-artisane-travaillant-textile-plein-air-d.jpg"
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
    "poster": "S-09/S09-07-interieur-magasin-approvisionnement-humb.jpg",
    "slides": [
      "S-09/S09-08-theatre-cite-ouvriere-centre-vie-culture.jpg"
    ]
  },
  {
    "id": "S-10",
    "slug": "kolmanskop",
    "year": 1910,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Namibie · v. 1910-1950",
    "badgeEn": "Namibia",
    "placeFr": "Kolmanskop, désert du Namib, près de Lüderitz, Namibie",
    "placeEn": "Kolmanskop, Namib Desert, near Lüderitz, Namibia",
    "titleFr": "Kolmanskop",
    "titleEn": "Kolmanskop",
    "descFr": "En 1908, lorsqu'un cheminot ramasse un diamant brut dans le sable près de Lüderitz, des centaines de prospecteurs bâtissent Kolmanskop au cœur du Namib balayé par les vents.",
    "descEn": "In nineteen hundred and eight, when a railway worker picks up a rough diamond in the sand near Lüderitz, hundreds of prospectors build Kolmanskop in the heart of the wind-swept Namib.",
    "poster": "S-10/S10-07-exode-habitants-quittant-kolmanskop-marq.jpg",
    "slides": [
      "S-10/S10-08-hopital-kolmanskop-1915-examen-dun-clich.jpg"
    ]
  },
  {
    "id": "S-101",
    "slug": "grande-paix-montreal",
    "year": 1701,
    "dur": "01:28",
    "hasEn": 0,
    "badgeFr": "Montréal, Québec · 1701",
    "badgeEn": "Pointe-à-Callière, Montreal, Summer 1701",
    "placeFr": "Pointe-à-Callière, Montréal, Québec",
    "placeEn": "Pointe-à-Callière, Montreal, Quebec",
    "titleFr": "La Grande Paix de Montréal (1701) et le chef Kondiaronk",
    "titleEn": "The Great Peace of Montreal (1701) and Chief Kondiaronk",
    "descFr": "À la confluence du Saint-Laurent, des flottes de canots d’écorce venues des Grands Lacs, de l’Acadie et de la vallée du Mississippi convergent vers une grande enceinte diplomatique où l’éloquence du chef wendat",
    "descEn": "At the confluence of the St. Lawrence, fleets of bark canoes arriving from the Great Lakes, Acadia, and the Mississippi Valley converged on a large diplomatic enclosure where the eloquence of the Wendat chief K",
    "poster": "S-101/S101-06-arrivee-monumentale-saint-laurent-centai.jpg",
    "slides": [
      "S-101/S101-06-arrivee-monumentale-saint-laurent-centai.jpg"
    ]
  },
  {
    "id": "S-102",
    "slug": "atelier-gutenberg-mayence",
    "year": 1450,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Mayence · v. 1450–1455",
    "badgeEn": "Mainz (Rhine Valley, c. 1450–1455) & Korean Prec",
    "placeFr": "Mayence, vallée du Rhin, Allemagne",
    "placeEn": "Mainz, Rhine Valley, Germany",
    "titleFr": "L’atelier de Gutenberg à Mayence et les caractères mobiles",
    "titleEn": "Gutenberg’s Workshop in Mainz and Movable Type",
    "descFr": "Vers 1450 à Mayence, après les premiers caractères de bronze coréens du Jikji (1377), l’orfèvre Johannes Gutenberg combine moule à main réglable, alliage plomb-étain-antimoine, encre grasse à l’huile de lin et ",
    "descEn": "Around 1450 in Mainz, following the early Korean bronze type of the Jikji (1377), the goldsmith Johannes Gutenberg combined an adjustable hand mould, a lead-tin-antimony alloy, oil-based linseed ink, and an oak",
    "poster": "S-102/S102-06-compagnon-encreur-applique-encre-noire-a.jpg",
    "slides": [
      "S-102/S102-06-compagnon-encreur-applique-encre-noire-a.jpg"
    ]
  },
  {
    "id": "S-103",
    "slug": "tombouctou-bibliotheques-sankore",
    "year": 1520,
    "dur": "01:25",
    "hasEn": 0,
    "badgeFr": "Tombouctou · v. 1520",
    "badgeEn": "Niger River Loop (Songhai Empire), c. 1520",
    "placeFr": "Tombouctou, boucle du Niger",
    "placeEn": "Timbuktu, Niger Bend",
    "titleFr": "Tombouctou · Les bibliothèques de Sankoré et les caravanes de sel",
    "titleEn": "Timbuktu: The Libraries of Sankoré and the Salt Caravans",
    "descFr": "À la rencontre des pirogues du Niger et des caravanes chargées des dalles de sel du Sahara, copistes, relieurs de cuir et savants comme Ahmed Baba font rayonner 25 000 étudiants autour des mosquées-universités ",
    "descEn": "Where the canoes of the Niger meet the caravans laden with slabs of Saharan salt, copyists, leather bookbinders, and scholars such as Ahmed Baba draw twenty-five thousand students to the mud-brick mosque-univer",
    "poster": "S-103/S103-06-groupes-copistes-studieux-travaillant-om.jpg",
    "slides": [
      "S-103/S103-06-groupes-copistes-studieux-travaillant-om.jpg"
    ]
  },
  {
    "id": "S-104",
    "slug": "pont-inca-corde",
    "year": 1450,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Andes péruviennes · XVe s.",
    "badgeEn": "Apurímac River Gorge (Cusco Region, Andes), 15th",
    "placeFr": "Quehue, canyon de l’Apurímac, Pérou",
    "placeEn": "Quehue, Apurímac Canyon, Peru",
    "titleFr": "Le pont inca en corde tressée de Q’eswachaka",
    "titleEn": "The Q’eswachaka Hand-Woven Inca Grass Bridge",
    "descFr": "Sur le réseau routier du Qhapaq Ñan, les familles quechuas récoltent l’herbe haute q’oya, la battent au galet, roulent des milliers de mètres de cordelettes puis tressent six gros câbles porteurs tendus entre d",
    "descEn": "Along the Qhapaq Ñan road network, Quechua families harvest tall q’oya grass, pound it with stones, roll thousands of meters of thin cords, and then braid six thick load-bearing cables stretched between stone a",
    "poster": "S-104/S104-07-pont-suspendu-inca-herbe-tressee-permet.jpg",
    "slides": [
      "S-104/S104-01-maitres-batisseurs-nouent-tendent-cables.jpg",
      "S-104/S104-10-vie-quotidienne-andine-villageois-prepar.jpg"
    ]
  },
  {
    "id": "S-106",
    "slug": "ecluses-taillees-main",
    "year": 1826,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Ontario · 1826–1832",
    "badgeEn": "Rideau and Cataraqui Rivers (Ottawa – Kingston),",
    "placeFr": "Jones Falls & Ottawa, Canal Rideau",
    "placeEn": "Jones Falls & Ottawa, Rideau Canal",
    "titleFr": "Les écluses taillées à la main du Canal Rideau",
    "titleEn": "Hand-Cut Locks of the Rideau Canal",
    "descFr": "Entre 1826 et 1832, artisans canadiens-français, maçons écossais et terrassiers irlandais érigent en pleine forêt le grand barrage-voûte en pierre de Jones Falls et 47 écluses actionnées à la manivelle.",
    "descEn": "Between 1826 and 1832, French-Canadian artisans, Scottish masons, and Irish laborers erected the grand stone-arch dam at Jones Falls and forty-seven hand-cranked locks deep in the forest.",
    "poster": "S-106/S106-06-rapides-rocheux-foret-boreale-marecageus.jpg",
    "slides": [
      "S-106/S106-06-rapides-rocheux-foret-boreale-marecageus.jpg"
    ]
  },
  {
    "id": "S-107",
    "slug": "buxton-terminus-nord",
    "year": 1849,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Rivière Détroit et Buxton, Ontario · v. 1849–186",
    "badgeEn": "Detroit River and the Elgin Settlement (Buxton),",
    "placeFr": "North Buxton & Rivière Détroit, Ontario",
    "placeEn": "North Buxton & Detroit River, Ontario",
    "titleFr": "Buxton et le terminus nord du Chemin de fer clandestin",
    "titleEn": "Buxton and the Northern Terminus of the Underground Railroad",
    "descFr": "Guidés par des passeurs clandestins comme Harriet Tubman, hommes, femmes et enfants franchissent la rivière Détroit ou le Niagara et bâtissent à Buxton des fermes modèles autour d’une cloche de liberté et d’une",
    "descEn": "Guided by clandestine conductors like Harriet Tubman, men, women, and children crossed the Detroit River or the Niagara River to build model farms in Buxton centered around a freedom bell and a renowned school.",
    "poster": "S-107/S107-06-pionniers-noirs-libres-defrichant-hache.jpg",
    "slides": [
      "S-107/S107-08-lecole-renommee-rondins-buxton-1856-enfa.jpg"
    ]
  },
  {
    "id": "S-108",
    "slug": "ponts-chevalets-geants",
    "year": 1881,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Col Rogers, Colombie-Britannique · 1881–1885",
    "badgeEn": "Selkirk Mountains and Canadian Rockies, 1881–188",
    "placeFr": "Col Rogers & Col Kicking Horse, Colombie-Britannique",
    "placeEn": "Rogers Pass & Kicking Horse Pass, British Columbia",
    "titleFr": "Les ponts-chevalets géants du col Rogers et des Rocheuses",
    "titleEn": "The Giant Timber Trestles of Rogers Pass and the Rockies",
    "descFr": "Pour relier les deux océans, charpentiers et mineurs érigent d’immenses ponts-chevalets en sapin Douglas hauts de 25 étages et des galeries paravalanches en madriers.",
    "descEn": "To connect the two oceans, carpenters and miners erected immense Douglas fir timber trestles twenty-five stories high and heavy timber snowsheds.",
    "poster": "S-108/S108-06-travailleurs-mineurs-chinois-venus-guang.jpg",
    "slides": [
      "S-108/S108-06-travailleurs-mineurs-chinois-venus-guang.jpg"
    ]
  },
  {
    "id": "S-109",
    "slug": "grosse-ile-quai",
    "year": 1847,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Halifax · Automne 1929",
    "badgeEn": "Pier 21: The Gateway",
    "placeFr": "Quai 21, port d'Halifax, N.-É.",
    "placeEn": "Quai 21, port d'Halifax, N.-É.",
    "titleFr": "Le Quai 21 d'Halifax · Porte transatlantique",
    "titleEn": "Le Quai 21 d'Halifax · Porte transatlantique",
    "descFr": "Analyse historique centrée sur la logistique administrative et l'expérience humaine.",
    "descEn": "Analyse historique centrée sur la logistique administrative et l'expérience humaine.",
    "poster": "S-109/S109-02-grand-paquebot-transatlantique-accoste-q.jpg",
    "slides": [
      "S-109/S109-08-premiers-soins-reconfort-pouponniere-qua.jpg"
    ]
  },
  {
    "id": "S-11",
    "slug": "pompei",
    "year": 60,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Campagne romaine, Pompéi · Ier siècle de n. è.",
    "badgeEn": "Roman Campania, 1st century CE",
    "placeFr": "Pompéi, Campanie, Italie",
    "placeEn": "Pompeii, Campania, Italy",
    "titleFr": "Pompéi",
    "titleEn": "Pompeii",
    "descFr": "Au premier siècle en Campanie, Pompéi bouillonne d'ateliers, de boulangeries et de comptoirs de rue le long de voies pavées de basalte traversées par de hauts blocs-passages pour piétons.",
    "descEn": "In the first century in Campania, Pompeii bustled with workshops, bakeries, and street-side counters along basalt-paved streets crossed by high pedestrian stepping stones.",
    "poster": "S-11/S11-07-boulanger-pompeien-utilise-meule-lave-ac.jpg",
    "slides": [
      "S-11/S11-08-marchand-utilise-balance-romaine-bronze.jpg"
    ]
  },
  {
    "id": "S-110",
    "slug": "ur-babylone-calame",
    "year": -2100,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Babylone · v. 1750 av. J.-C.",
    "badgeEn": "Scribe of Babylon",
    "placeFr": "Quartier des scribes, Babylone",
    "placeEn": "Quartier des scribes, Babylone",
    "titleFr": "Les scribes et le Code d'Hammurabi à Babylone",
    "titleEn": "Les scribes et le Code d'Hammurabi à Babylone",
    "descFr": "Analyse de la matérialité de l'écriture et de la rigueur juridique dans le quartier des scribes.",
    "descEn": "Analyse de la matérialité de l'écriture et de la rigueur juridique dans le quartier des scribes.",
    "poster": "S-110/S110-06-inviolabilite-contrats-babyloniens-march.jpg",
    "slides": [
      "S-110/S110-09-comptabilite-quotidienne-quais-leuphrate.jpg"
    ]
  },
  {
    "id": "S-111",
    "slug": "athenes-kleroterion-machine",
    "year": -450,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Athènes · Ve–IVe s. av. J.-C.",
    "badgeEn": "Agora of Athens, Classical Greece (5th–4th centu",
    "placeFr": "Agora antique d’Athènes, Grèce",
    "placeEn": "Ancient Agora of Athens, Greece",
    "titleFr": "Athènes · Le Kleroterion, la machine en marbre de la démocratie",
    "titleEn": "Athens · The Kleroterion, the Marble Machine of Democracy",
    "descFr": "Sur l’Agora d’Athènes, chaque citoyen glisse sa plaquette nominative (pinakion) dans les rainures en marbre du kleroterion, un tube vertical libère au hasard des billes blanches ou noires, et la clepsydre à eau",
    "descEn": "In the Athenian Agora, each citizen would slip his nameplate (pinakion) into the marble grooves of the kleroterion. A vertical tube would then randomly release white or black balls, while a water clock (clepsyd",
    "poster": "S-111/S111-06-tirage-sort-public-devant-kleroterion-ma.jpg",
    "slides": [
      "S-111/S111-02-citoyens-atheniens-toutes-conditions-pre.jpg"
    ]
  },
  {
    "id": "S-112",
    "slug": "tenochtitlan-jardins-flottants",
    "year": 1550,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Tenochtitlan · XVe–début XVIe s.",
    "badgeEn": "Lake basin of Mexico-Texcoco, 15th to early 16th",
    "placeFr": "Tenochtitlan & Xochimilco, Vallée de Mexico",
    "placeEn": "Tenochtitlan & Xochimilco, Valley of Mexico",
    "titleFr": "Tenochtitlan · Les jardins flottants chinampas et la grande digue",
    "titleEn": "Tenochtitlan · The floating chinampa gardens and the great dike",
    "descFr": "Au milieu du lac Texcoco, Tenochtitlan sépare eaux salées et eaux douces par la digue de seize kilomètres de Nezahualcóyotl et cultive maïs, amarante et fleurs sur des milliers de chinampas ancrées par des saul",
    "descEn": "In the middle of Lake Texcoco, Tenochtitlan separated saline and fresh waters through Nezahualcóyotl's sixteen-kilometer dike and cultivated corn, amaranth, and flowers on thousands of chinampas anchored by wil",
    "poster": "S-112/S112-06-fertilite-perpetuelle-agronomes-chinampe.jpg",
    "slides": [
      "S-112/S112-09-quais-vivants-grand-marche-tlatelolco-v.jpg"
    ]
  },
  {
    "id": "S-113",
    "slug": "londres-1858-grande",
    "year": 1858,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Londres · 1858–1865",
    "badgeEn": "Banks of the Thames, London, 1858–1865",
    "placeFr": "Quais de la Tamise & Crossness, Londres",
    "placeEn": "Thames Embankment & Crossness, London",
    "titleFr": "Londres 1858 · La Grande Puanteur et les voûtes souterraines de Bazalgette",
    "titleEn": "London 1858 · The Great Stink and Bazalgette's Underground Vaults",
    "descFr": "Après l’été 1858 et les cartes du Dr John Snow sur le choléra, Joseph Bazalgette bâtit 130 kilomètres de collecteurs ovoïdes en brique scellée au ciment Portland sous les nouveaux quais de la Tamise jusqu’aux p",
    "descEn": "Following the summer of 1858 and Dr. John Snow's maps on cholera, Joseph Bazalgette built eighty miles of egg-shaped brick intercepting sewers sealed with Portland cement beneath the new Thames embankments down",
    "poster": "S-113/S113-06-station-crossness-1864-mecaniciens-assem.jpg",
    "slides": [
      "S-113/S113-09-sante-publique-retrouvee-1868-familles-l.jpg"
    ]
  },
  {
    "id": "S-114",
    "slug": "s-114-gaspe-baie-des-chaleurs-1534-la-rencontre",
    "year": 1534,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Gaspé · Été 1534",
    "badgeEn": "Chaleur Bay & Pointe de Penouille (Gaspé) · Summ",
    "placeFr": "Gaspé (Honguedo) & Baie des Chaleurs",
    "placeEn": "Gaspé (Honguedo) & Chaleur Bay",
    "titleFr": "Gaspé & Baie des Chaleurs 1534 · La rencontre de Donnacona et Cartier",
    "titleEn": "Gaspé & Chaleur Bay 1534 · The encounter between Donnacona and Cartier",
    "descFr": "À l’été 1534, deux petits navires malouins commandés par Jacques Cartier entrent dans la baie des Chaleurs où ils troquent des pelleteries avec les Mi’kmaq en canots d’écorce, avant de rencontrer à Honguedo (Ga",
    "descEn": "In the summer of 1534, two small ships from Saint-Malo commanded by Jacques Cartier entered Chaleur Bay, where they traded furs with the Mi'kmaq in birchbark canoes, before meeting more than two hundred St. Law",
    "poster": "../codex_16x9/S-114/S-114_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-115",
    "slug": "s-115-la-hache-enterree-a-chibouktou",
    "year": 1761,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Chibouktou (Halifax) · Juin 1761",
    "badgeEn": "Chibouktou 1761",
    "placeFr": "Rivage d'Halifax, N.-É.",
    "placeEn": "Rivage d'Halifax, N.-É.",
    "titleFr": "La Hache enterrée à Chibouktou",
    "titleEn": "La Hache enterrée à Chibouktou",
    "descFr": "Analyse des interactions entre les autorités coloniales et les nations Wabanaki.",
    "descEn": "Analyse des interactions entre les autorités coloniales et les nations Wabanaki.",
    "poster": "../codex_16x9/S-115/S-115_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-116",
    "slug": "s-116-la-conference-de-charlottetown",
    "year": 1864,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Charlottetown, Î.-P.-É. · Septembre 1864",
    "badgeEn": "Charlottetown Conference 1864",
    "placeFr": "Province House, Charlottetown",
    "placeEn": "Province House, Charlottetown",
    "titleFr": "La conférence de Charlottetown",
    "titleEn": "La conférence de Charlottetown",
    "descFr": "Analyse historique centrée sur les interactions diplomatiques et le contexte matériel de la conférence.",
    "descEn": "Analyse historique centrée sur les interactions diplomatiques et le contexte matériel de la conférence.",
    "poster": "../codex_16x9/S-116/S-116_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-117",
    "slug": "s-117-memramcook-1881-la-premiere-convention-nat",
    "year": 1881,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Memramcook · Juillet 1881",
    "badgeEn": "Memramcook Valley, New Brunswick · July 20–21, 1",
    "placeFr": "Collège Saint-Joseph, Memramcook, Nouveau-Brunswick",
    "placeEn": "Saint-Joseph's College, Memramcook, New Brunswick",
    "titleFr": "Memramcook 1881 · La première Convention nationale et la renaissance acadienne",
    "titleEn": "Memramcook 1881: The First National Convention and the Acadian Renaissance",
    "descFr": "Les 20 et 21 juillet 1881, 5000 délégués venus de toutes les Maritimes convergent en train et en charrettes vers le Collège Saint-Joseph de Memramcook pour tenir la première Convention nationale acadienne, déba",
    "descEn": "On July 20 and 21, 1881, five thousand delegates from across the Maritimes converged by train and wagon on Saint-Joseph's College in Memramcook to hold the first National Acadian Convention, debate education, t",
    "poster": "../codex_16x9/S-117/S-117_codex_03_vie_16x9.jpg"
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
    "poster": "S-12/S12-06-travail-collectif-degagement-pierres-som.jpg",
    "slides": [
      "S-12/S12-06-travail-collectif-degagement-pierres-som.jpg"
    ]
  },
  {
    "id": "S-120",
    "slug": "s-120-grosse-ile-quarantaine-de-1847",
    "year": 1847,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Grosse-Île · Été 1847",
    "badgeEn": "Grosse-Île 1847: The Typhus Quarantine",
    "placeFr": "Grosse-Île, fleuve Saint-Laurent",
    "placeEn": "Grosse-Île, fleuve Saint-Laurent",
    "titleFr": "Grosse-Île · Quarantaine de 1847",
    "titleEn": "Grosse-Île · Quarantaine de 1847",
    "descFr": "Analyse historique centrée sur la crise sanitaire et l'échec des infrastructures face à l'ampleur de la famine.",
    "descEn": "Analyse historique centrée sur la crise sanitaire et l'échec des infrastructures face à l'ampleur de la famine.",
    "poster": "../codex_16x9/S-120/S-120_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-121",
    "slug": "s-121-l-insurrection-de-la-plaine-du-nord",
    "year": 1791,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Plaine du Nord, Saint-Domingue · Août 1791",
    "badgeEn": "Bois-Caïman 1791",
    "placeFr": "Bois-Caïman, Plaine du Nord",
    "placeEn": "Bois-Caïman, Plaine du Nord",
    "titleFr": "L'insurrection de la Plaine du Nord",
    "titleEn": "L'insurrection de la Plaine du Nord",
    "descFr": "Analyse des structures sociales et des rituels de cohésion des esclaves.",
    "descEn": "Analyse des structures sociales et des rituels de cohésion des esclaves.",
    "poster": "../codex_16x9/S-121/S-121_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-122",
    "slug": "s-122-les-graves-morutieres-de-caraquet-shippaga",
    "year": 1890,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Péninsule acadienne & Miscou, N.-B. · v. 1890",
    "badgeEn": "Péninsule acadienne & Miscou, N.-B. · v. 1890",
    "placeFr": "Caraquet, Shippagan et île Miscou, Nouveau-Brunswick",
    "placeEn": "Caraquet, Shippagan et île Miscou, Nouveau-Brunswick",
    "titleFr": "Les graves morutières de Caraquet, Shippagan et les jetons Robin",
    "titleEn": "Les graves morutières de Caraquet, Shippagan et les jetons Robin",
    "descFr": "L'économie maritime des bancs de morue, des vigneaux et des magasins Robin dans la Péninsule acadienne.",
    "descEn": "L'économie maritime des bancs de morue, des vigneaux et des magasins Robin dans la Péninsule acadienne.",
    "poster": "../codex_16x9/S-122/S-122_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-123",
    "slug": "s-123-le-grand-feu-de-miramichi",
    "year": 1825,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Newcastle & Douglastown, N.-B. · 7 octobre 1825",
    "badgeEn": "Newcastle & Douglastown, N.-B. · 7 octobre 1825",
    "placeFr": "Estuaire de la Miramichi (Newcastle / Douglastown), N.",
    "placeEn": "Estuaire de la Miramichi (Newcastle / Douglastown), N.",
    "titleFr": "Le Grand Feu de Miramichi",
    "titleEn": "Le Grand Feu de Miramichi",
    "descFr": "L'embrasement géant des camps de pin blanc et la survie nocturne dans l'estuaire de la Miramichi en octobre 1825.",
    "descEn": "L'embrasement géant des camps de pin blanc et la survie nocturne dans l'estuaire de la Miramichi en octobre 1825.",
    "poster": "../codex_16x9/S-123/S-123_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-124",
    "slug": "s-124-saint-jean-1783-les-tentes-loyalistes-et-l",
    "year": 1783,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Parrtown (Saint-Jean) & fleuve Wolastoq, N.-B. ·",
    "badgeEn": "Parrtown (Saint-Jean) & fleuve Wolastoq, N.-B. ·",
    "placeFr": "Port de Saint-Jean (Parrtown), Nouveau-Brunswick",
    "placeEn": "Port de Saint-Jean (Parrtown), Nouveau-Brunswick",
    "titleFr": "Saint-Jean 1783 · Les tentes loyalistes et la scission du Nouveau-Brunswick",
    "titleEn": "Saint-Jean 1783 · Les tentes loyalistes et la scission du Nouveau-Brunswick",
    "descFr": "Campements d'hiver à l'embouchure du Wolastoq, naissance de la province en 1784 et recomposition du territoire acadien et wolastoqey.",
    "descEn": "Campements d'hiver à l'embouchure du Wolastoq, naissance de la province en 1784 et recomposition du territoire acadien et wolastoqey.",
    "poster": "../codex_16x9/S-124/S-124_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-125",
    "slug": "s-125-kouchibouguac-1970-les-huit-villages-expro",
    "year": 1969,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Claire-Fontaine & Cap-Saint-Louis, N.-B. · 1969–",
    "badgeEn": "Claire-Fontaine & Cap-Saint-Louis, N.-B. · 1969–",
    "placeFr": "Parc national Kouchibouguac (Claire-Fontaine), N.-B.",
    "placeEn": "Parc national Kouchibouguac (Claire-Fontaine), N.-B.",
    "titleFr": "Kouchibouguac 1970 · Les huit villages expropriés",
    "titleEn": "Kouchibouguac 1970 · Les huit villages expropriés",
    "descFr": "Pêcheurs de homard, cueilleurs de palourdes et familles forestières face à l'effacement de sept villages côtiers du Kent.",
    "descEn": "Pêcheurs de homard, cueilleurs de palourdes et familles forestières face à l'effacement de sept villages côtiers du Kent.",
    "poster": "../codex_16x9/S-125/S-125_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-126",
    "slug": "s-126-montreal-16-octobre-1970-l-aube-de-la-loi",
    "year": 1970,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Montréal, Québec · Octobre 1970",
    "badgeEn": "Montréal, Québec · Octobre 1970",
    "placeFr": "Hôtel de ville et rues de Montréal, Québec",
    "placeEn": "Hôtel de ville et rues de Montréal, Québec",
    "titleFr": "Montréal, 16 octobre 1970 · L'aube de la Loi sur les mesures de guerre",
    "titleEn": "Montréal, 16 octobre 1970 · L'aube de la Loi sur les mesures de guerre",
    "descFr": "Déploiement militaire nocturne, suspension de l'habeas corpus et tension civique au cœur du Québec d'octobre 1970.",
    "descEn": "Déploiement militaire nocturne, suspension de l'habeas corpus et tension civique au cœur du Québec d'octobre 1970.",
    "poster": "../codex_16x9/S-126/S-126_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-127",
    "slug": "s-127-sept-iles-schefferville-le-rail-du-fer-a-t",
    "year": 1950,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Côte-Nord & Nitassinan (Sept-Îles à Scheffervill",
    "badgeEn": "Côte-Nord & Nitassinan (Sept-Îles à Scheffervill",
    "placeFr": "Gorge de la Moisie et Schefferville, Côte-Nord, Québec",
    "placeEn": "Gorge de la Moisie et Schefferville, Côte-Nord, Québec",
    "titleFr": "Sept-Îles & Schefferville · Le rail du fer à travers le territoire Innu",
    "titleEn": "Sept-Îles & Schefferville · Le rail du fer à travers le territoire Innu",
    "descFr": "Pont aérien en DC-3, dynamitage des gorges de la rivière Moisie et sédentarisation forcée sur le Nitassinan.",
    "descEn": "Pont aérien en DC-3, dynamitage des gorges de la rivière Moisie et sédentarisation forcée sur le Nitassinan.",
    "poster": "../codex_16x9/S-127/S-127_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-128",
    "slug": "s-128-manic-5-les-voutes-geantes-de-la-foret-bor",
    "year": 1962,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Rivière Manicouagan, Côte-Nord, Québec · 1962–19",
    "badgeEn": "Rivière Manicouagan, Côte-Nord, Québec · 1962–19",
    "placeFr": "Barrage Daniel-Johnson (Manic-5), Côte-Nord, Québec",
    "placeEn": "Barrage Daniel-Johnson (Manic-5), Côte-Nord, Québec",
    "titleFr": "Manic-5 · Les voûtes géantes de la forêt boréale",
    "titleEn": "Manic-5 · Les voûtes géantes de la forêt boréale",
    "descFr": "Génie francophone de la nationalisation électrique, téléphériques à béton (blondins) et cité ouvrière isolée de la Côte-Nord.",
    "descEn": "Génie francophone de la nationalisation électrique, téléphériques à béton (blondins) et cité ouvrière isolée de la Côte-Nord.",
    "poster": "../codex_16x9/S-128/S-128_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-129",
    "slug": "s-129-les-presses-brisees-de-1837-rebellions-du",
    "year": 1837,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "York (Toronto) & vallée du Richelieu · Automne-h",
    "badgeEn": "York (Toronto) & vallée du Richelieu · Automne-h",
    "placeFr": "Rue Yonge (Toronto, ON) & Saint-Denis-sur-Richelieu (Q",
    "placeEn": "Rue Yonge (Toronto, ON) & Saint-Denis-sur-Richelieu (Q",
    "titleFr": "Les presses brisées de 1837 · Rébellions du Haut et du Bas-Canada",
    "titleEn": "Les presses brisées de 1837 · Rébellions du Haut et du Bas-Canada",
    "descFr": "Du Family Compact de Toronto aux assemblées patriotes du Richelieu : la lutte pour le gouvernement responsable.",
    "descEn": "Du Family Compact de Toronto aux assemblées patriotes du Richelieu : la lutte pour le gouvernement responsable.",
    "poster": "../codex_16x9/S-129/S-129_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-13",
    "slug": "derinkuyu",
    "year": 1200,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Cappadoce · Époque byzantine",
    "badgeEn": "Turkey",
    "placeFr": "Derinkuyu, Cappadoce, province de Nevşehir, Türkiye",
    "placeEn": "Derinkuyu, Cappadocia, Nevşehir Province, Turkey",
    "titleFr": "Derinkuyu",
    "titleEn": "Derinkuyu",
    "descFr": "En Cappadoce, sous un plateau de tuf volcanique tendre, les communautés d'époque byzantine agrandissent un labyrinthe de dix-huit niveaux reliés aux maisons du village pour se mettre à l'abri lors des incursion",
    "descEn": "In Cappadocia, beneath a plateau of soft volcanic tuff, Byzantine-era communities expanded an eighteen-level labyrinth connected to village houses to take shelter during raids.",
    "poster": "S-13/S13-06-habitant-communique-etage-superieur-trav.jpg",
    "slides": [
      "S-13/S13-08-preparation-quotidienne-repas-autour-fou.jpg"
    ]
  },
  {
    "id": "S-130",
    "slug": "s-130-colline-du-parlement-d-ottawa-le-gothique",
    "year": 1860,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Barrack Hill, Ottawa, Ontario · 1860–1867",
    "badgeEn": "Barrack Hill, Ottawa, Ontario · 1860–1867",
    "placeFr": "Colline du Parlement, Ottawa, Ontario",
    "placeEn": "Colline du Parlement, Ottawa, Ontario",
    "titleFr": "Colline du Parlement d'Ottawa · Le gothique du pouvoir sur les cages de bois",
    "titleEn": "Colline du Parlement d'Ottawa · Le gothique du pouvoir sur les cages de bois",
    "descFr": "Architecture du pouvoir impérial et fédéral, voûtes de la Bibliothèque du Parlement et draveurs de l'Outaouais.",
    "descEn": "Architecture du pouvoir impérial et fédéral, voûtes de la Bibliothèque du Parlement et draveurs de l'Outaouais.",
    "poster": "../codex_16x9/S-130/S-130_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-131",
    "slug": "s-131-niagara-1906-les-palais-hydroelectriques-e",
    "year": 1905,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Chutes Niagara, Ontario · 1905–1906",
    "badgeEn": "Chutes Niagara, Ontario · 1905–1906",
    "placeFr": "Centrale électrique de Niagara Falls, Ontario",
    "placeEn": "Centrale électrique de Niagara Falls, Ontario",
    "titleFr": "Niagara 1906 · Les palais hydroélectriques et la houille blanche",
    "titleEn": "Niagara 1906 · Les palais hydroélectriques et la houille blanche",
    "descFr": "Architecture monumentale du pouvoir électrique, puits taillés dans le calcaire et naissance d'Hydro Ontario.",
    "descEn": "Architecture monumentale du pouvoir électrique, puits taillés dans le calcaire et naissance d'Hydro Ontario.",
    "poster": "../codex_16x9/S-131/S-131_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-132",
    "slug": "s-132-l-escalier-de-glace-du-col-chilkoot-et-daw",
    "year": 1897,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Col Chilkoot & Klondike (Tr’ochëk), Yukon · Hive",
    "badgeEn": "Col Chilkoot & Klondike (Tr’ochëk), Yukon · Hive",
    "placeFr": "Col Chilkoot et Dawson City (Tr’ochëk), Yukon",
    "placeEn": "Col Chilkoot et Dawson City (Tr’ochëk), Yukon",
    "titleFr": "L'escalier de glace du col Chilkoot et Dawson City",
    "titleEn": "L'escalier de glace du col Chilkoot et Dawson City",
    "descFr": "L'entonnoir humain des Golden Stairs, le contrôle de la Police montée et le bouleversement du territoire Tr’ondëk Hwëch’in.",
    "descEn": "L'entonnoir humain des Golden Stairs, le contrôle de la Police montée et le bouleversement du territoire Tr’ondëk Hwëch’in.",
    "poster": "../codex_16x9/S-132/S-132_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-133",
    "slug": "s-133-port-radium-deline-les-porteurs-denes-du-g",
    "year": 1932,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Grand lac de l'Ours, Territoires du Nord-Ouest ·",
    "badgeEn": "Grand lac de l'Ours, Territoires du Nord-Ouest ·",
    "placeFr": "Port Radium et Déline, Grand lac de l'Ours, T.N.-O.",
    "placeEn": "Port Radium et Déline, Grand lac de l'Ours, T.N.-O.",
    "titleFr": "Port Radium & Déline · Les porteurs dènès du Grand lac de l'Ours",
    "titleEn": "Port Radium & Déline · Les porteurs dènès du Grand lac de l'Ours",
    "descFr": "Extraction subarctique de la pechblende, barges du fleuve Mackenzie et mémoire de la communauté Sahtúgot’ine de Déline.",
    "descEn": "Extraction subarctique de la pechblende, barges du fleuve Mackenzie et mémoire de la communauté Sahtúgot’ine de Déline.",
    "poster": "../codex_16x9/S-133/S-133_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-134",
    "slug": "s-134-baie-de-la-terreur-les-navires-figes-de-fr",
    "year": 1847,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Île du Roi-Guillaume, Nunavut · 1847–1848",
    "badgeEn": "Île du Roi-Guillaume, Nunavut · 1847–1848",
    "placeFr": "Détroit de Victoria et Baie de la Terreur, Nunavut",
    "placeEn": "Détroit de Victoria et Baie de la Terreur, Nunavut",
    "titleFr": "Baie de la Terreur · Les navires figés de Franklin et la mémoire inuite",
    "titleEn": "Baie de la Terreur · Les navires figés de Franklin et la mémoire inuite",
    "descFr": "Deux navires polaires de la Royal Navy figés dans le pack face au savoir de survie millénaire des Netsilik (Inuits Netsilingmiut).",
    "descEn": "Deux navires polaires de la Royal Navy figés dans le pack face au savoir de survie millénaire des Netsilik (Inuits Netsilingmiut).",
    "poster": "../codex_16x9/S-134/S-134_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-135",
    "slug": "s-135-halifax-6-decembre-1917-le-telegraphe-du-m",
    "year": 1917,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Détroit des Narrows, Halifax, Nouvelle-Écosse · ",
    "badgeEn": "Détroit des Narrows, Halifax, Nouvelle-Écosse · ",
    "placeFr": "Quartier Richmond et détroit des Narrows, Halifax, N.-",
    "placeEn": "Quartier Richmond et détroit des Narrows, Halifax, N.-",
    "titleFr": "Halifax, 6 décembre 1917 · Le télégraphe du Mont-Blanc et la ville soufflée",
    "titleEn": "Halifax, 6 décembre 1917 · Le télégraphe du Mont-Blanc et la ville soufflée",
    "descFr": "Le sacrifice du télégraphiste Vincent Coleman, le quartier ouvrier de Richmond rasé et le train de secours venu sous le blizzard.",
    "descEn": "Le sacrifice du télégraphiste Vincent Coleman, le quartier ouvrier de Richmond rasé et le train de secours venu sous le blizzard.",
    "poster": "../codex_16x9/S-135/S-135_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-136",
    "slug": "s-136-port-la-joye-malpeque-1758-la-deportation",
    "year": 1758,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Port-la-Joye (Skmaqn) & baie de Malpèque, Î.-P.-",
    "badgeEn": "Port-la-Joye (Skmaqn) & baie de Malpèque, Î.-P.-",
    "placeFr": "Lieu historique Skmaqn–Port-la-Joye–Fort-Amherst & Mal",
    "placeEn": "Lieu historique Skmaqn–Port-la-Joye–Fort-Amherst & Mal",
    "titleFr": "Port-la-Joye & Malpèque 1758 · La déportation oubliée de l'Île Saint-Jean",
    "titleEn": "Port-la-Joye & Malpèque 1758 · La déportation oubliée de l'Île Saint-Jean",
    "descFr": "Du grenier agricole acadien aux naufrages transatlantiques de 1758 et au refuge mi'kmaq de Malpèque.",
    "descEn": "Du grenier agricole acadien aux naufrages transatlantiques de 1758 et au refuge mi'kmaq de Malpèque.",
    "poster": "../codex_16x9/S-136/S-136_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-137",
    "slug": "s-137-miscouche-1884-le-premier-drapeau-acadien",
    "year": 1884,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Miscouche, Île-du-Prince-Édouard · 14–15 août 18",
    "badgeEn": "Miscouche, Île-du-Prince-Édouard · 14–15 août 18",
    "placeFr": "Église Saint-Jean-Baptiste, Miscouche, Î.-P.-É.",
    "placeEn": "Église Saint-Jean-Baptiste, Miscouche, Î.-P.-É.",
    "titleFr": "Miscouche 1884 · Le premier drapeau acadien cousu à la main",
    "titleEn": "Miscouche 1884 · Le premier drapeau acadien cousu à la main",
    "descFr": "Deuxième Convention nationale acadienne, couture de l'étoile Stella Maris par Marie Babineau et affirmation identitaire sur la terre rouge.",
    "descEn": "Deuxième Convention nationale acadienne, couture de l'étoile Stella Maris par Marie Babineau et affirmation identitaire sur la terre rouge.",
    "poster": "../codex_16x9/S-137/S-137_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-138",
    "slug": "s-138-les-bateaux-glace-du-detroit-de-northumber",
    "year": 1885,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Cap-Traverse (Î.-P.-É.) à Cap-Tourmentin (N.-B.)",
    "badgeEn": "Cap-Traverse (Î.-P.-É.) à Cap-Tourmentin (N.-B.)",
    "placeFr": "Détroit de Northumberland (Cap-Traverse, Î.-P.-É. / Ca",
    "placeEn": "Détroit de Northumberland (Cap-Traverse, Î.-P.-É. / Ca",
    "titleFr": "Les bateaux-glace du détroit de Northumberland et les falaises rouges",
    "titleEn": "Les bateaux-glace du détroit de Northumberland et les falaises rouges",
    "descFr": "Le service postal d'hiver le plus périlleux d'Amérique du Nord entre les falaises de grès rouge de l'Île et le Nouveau-Brunswick.",
    "descEn": "Le service postal d'hiver le plus périlleux d'Amérique du Nord entre les falaises de grès rouge de l'Île et le Nouveau-Brunswick.",
    "poster": "../codex_16x9/S-138/S-138_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-139",
    "slug": "s-139-cathedral-grove-chemainus-les-bucherons-su",
    "year": 1905,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Île de Vancouver (Cathedral Grove & Chemainus), ",
    "badgeEn": "Île de Vancouver (Cathedral Grove & Chemainus), ",
    "placeFr": "Forêt ancienne de Cathedral Grove (MacMillan) & Chemai",
    "placeEn": "Forêt ancienne de Cathedral Grove (MacMillan) & Chemai",
    "titleFr": "Cathedral Grove & Chemainus · Les bûcherons sur tremplins des sapins géants",
    "titleEn": "Cathedral Grove & Chemainus · Les bûcherons sur tremplins des sapins géants",
    "descFr": "La forêt pluviale tempérée géante de Colombie-Britannique, les « springboards » et les treuils à vapeur Steam Donkeys.",
    "descEn": "La forêt pluviale tempérée géante de Colombie-Britannique, les « springboards » et les treuils à vapeur Steam Donkeys.",
    "poster": "../codex_16x9/S-139/S-139_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-140",
    "slug": "s-140-les-tunnels-en-spirale-du-col-kicking-hors",
    "year": 1908,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Col Kicking Horse (Yoho) & Lake Louise, C.-B. / ",
    "badgeEn": "Col Kicking Horse (Yoho) & Lake Louise, C.-B. / ",
    "placeFr": "Parc national Yoho (col Kicking Horse), Colombie-Brita",
    "placeEn": "Parc national Yoho (col Kicking Horse), Colombie-Brita",
    "titleFr": "Les tunnels en spirale du col Kicking Horse et les guides suisses des Rocheuses",
    "titleEn": "Les tunnels en spirale du col Kicking Horse et les guides suisses des Rocheuses",
    "descFr": "Le labyrinthe ferroviaire hélicoïdal sous les monts Cathedral et Ogden et l'âge d'or alpin des guides d'Interlaken dans les Rocheuses canadiennes.",
    "descEn": "Le labyrinthe ferroviaire hélicoïdal sous les monts Cathedral et Ogden et l'âge d'or alpin des guides d'Interlaken dans les Rocheuses canadiennes.",
    "poster": "../codex_16x9/S-140/S-140_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-141",
    "slug": "s-141-les-tempetes-de-poussiere-noire-et-les-bri",
    "year": 1934,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Triangle de Palliser (Moose Jaw / Swift Current)",
    "badgeEn": "Triangle de Palliser (Moose Jaw / Swift Current)",
    "placeFr": "Plaines du Sud de la Saskatchewan (région de Swift Cur",
    "placeEn": "Plaines du Sud de la Saskatchewan (région de Swift Cur",
    "titleFr": "Les tempêtes de poussière noire et les brise-vent des Prairies",
    "titleEn": "Les tempêtes de poussière noire et les brise-vent des Prairies",
    "descFr": "Le Dust Bowl canadien du Triangle de Palliser, les « Bennett buggies » et la révolution agronomique de conservation des sols.",
    "descEn": "Le Dust Bowl canadien du Triangle de Palliser, les « Bennett buggies » et la révolution agronomique de conservation des sols.",
    "poster": "../codex_16x9/S-141/S-141_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-142",
    "slug": "s-142-les-elevateurs-a-grain-en-bois-et-les-trai",
    "year": 1912,
    "dur": "Codex",
    "hasEn": 1,
    "slides": [],
    "badgeFr": "Indian Head & plaine de Régina, Saskatchewan / M",
    "badgeEn": "Indian Head & plaine de Régina, Saskatchewan / M",
    "placeFr": "Alignement d'élévateurs à grain d'Indian Head / Sintal",
    "placeEn": "Alignement d'élévateurs à grain d'Indian Head / Sintal",
    "titleFr": "Les élévateurs à grain en bois et les trains de moissonneurs des Prairies",
    "titleEn": "Les élévateurs à grain en bois et les trains de moissonneurs des Prairies",
    "descFr": "Ingénierie en bois empilé (cribbed wood) des sentinelles des Prairies, batteuses à vapeur chauffées à la paille et Harvest Excursion Trains.",
    "descEn": "Ingénierie en bois empilé (cribbed wood) des sentinelles des Prairies, batteuses à vapeur chauffées à la paille et Harvest Excursion Trains.",
    "poster": "../codex_16x9/S-142/S-142_codex_03_vie_16x9.jpg"
  },
  {
    "id": "S-15",
    "slug": "pripyat",
    "year": 1986,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Ukraine · 1986",
    "badgeEn": "Ukraine",
    "placeFr": "Pripyat, oblast de Kiev / Polésie, Ukraine",
    "placeEn": "Pripyat, Kyiv Oblast / Polesia, Ukraine",
    "titleFr": "Pripyat",
    "titleEn": "Pripyat",
    "descFr": "Fondée en 1970 en Ukraine au bord de la rivière Pripiat, la jeune cité atomique offre avenues arborées, palais de la culture, piscine et parc d'attractions aux familles d'ingénieurs.",
    "descEn": "Founded in nineteen seventy in Ukraine along the banks of the Prypyat River, the young atomic city offered tree-lined avenues, a palace of culture, a swimming pool, and an amusement park for the families of eng",
    "poster": "S-15/S15-06-vue-pripiat-abandonnee-ukraine-montrant.jpg",
    "slides": [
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
    "badgeEn": "Antarctica and South Atlantic, 1914–1916",
    "placeFr": "Mer de Weddell et île de l'Éléphant, Antarctique",
    "placeEn": "Weddell Sea and Elephant Island, Antarctica",
    "titleFr": "Le naufrage de l'Endurance",
    "titleEn": "The Wreck of the Endurance",
    "descFr": "En janvier 1915, le trois-mâts en chêne et pin Endurance est pris au piège des glaces dérivantes de la mer de Weddell, avant d'être broyé par la pression de la banquise dix mois plus tard.",
    "descEn": "In January nineteen hundred and fifteen, the oak and pine three-masted ship Endurance became trapped in the drifting ice of the Weddell Sea, before being crushed by the pressure of the pack ice ten months later",
    "poster": "S-16/S16-06-photographe-frank-hurley-prepare-son-mat.jpg",
    "slides": [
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
    "placeFr": "Palais Nord, Kuyunjik",
    "placeEn": "North Palace, Kuyunjik",
    "titleFr": "La bibliothèque d'Ashurbanipal",
    "titleEn": "The Library of Ashurbanipal",
    "descFr": "Suivre une tablette de sa fabrication à sa lecture moderne, en montrant ce que révèlent ses traces.",
    "descEn": "Follow a tablet from its creation to its modern reading, revealing what its traces tell us.",
    "poster": "S-17/S17-08-scribes-assyriens-organisant-meticuleuse.jpg",
    "slides": [
      "S-17/S17-08-scribes-assyriens-organisant-meticuleuse.jpg"
    ]
  },
  {
    "id": "S-18",
    "slug": "mecanisme-anticythere",
    "year": -150,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Grèce · IIe–Ier siècle av. n. è.",
    "badgeEn": "Aegean Sea / Rhodes, 2nd–1st century BCE",
    "placeFr": "Épave d'Anticythère, sud du Péloponnèse, Grèce",
    "placeEn": "Antikythera Shipwreck, southern Peloponnese, Greece",
    "titleFr": "Le mécanisme d'Anticythère",
    "titleEn": "The Antikythera Mechanism",
    "descFr": "Vers cent avant notre ère, dans les ateliers astronomiques de Rhodes ou Syracuse héritiers d'Archimède, des horlogers grecs assemblent un calculateur analogique avant que son navire ne sombre près d'Anticythère",
    "descEn": "Around one hundred BCE, in the astronomical workshops of Rhodes or Syracuse carrying on the legacy of Archimedes, Greek horologists assembled an analog computer before its ship sank near Antikythera.",
    "poster": "S-18/S18-02-mecanisme-anticythere-assemble-revele-se.jpg",
    "slides": [
      "S-18/S18-08-preparation-plongee-1901-recuperer-vesti.jpg"
    ]
  },
  {
    "id": "S-19",
    "slug": "bagan",
    "year": 1170,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Plaine de Bagan, Myanmar · XIe-XIIIe s. (v. 1170",
    "badgeEn": "Bagan Plain, Myanmar, 11th–13th centuries (c. 11",
    "placeFr": "Boucle de l'Irrawaddy, Bagan",
    "placeEn": "Irrawaddy Loop, Bagan",
    "titleFr": "Bagan",
    "titleEn": "Bagan",
    "descFr": "Passer d’une vue d’ensemble à deux édifices, puis relier leur plan aux pratiques documentées.",
    "descEn": "Moving from a panoramic overview to two specific buildings, then connecting their floor plans to documented practices.",
    "poster": "S-19/S19-06-travailleurs-creusant-canal-irrigation-t.jpg",
    "slides": [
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
    "placeFr": "Tyneham, île de Purbeck, Dorset, Angleterre, Royaume-U",
    "placeEn": "Tyneham, Isle of Purbeck, Dorset, England, United King",
    "titleFr": "Le village de Tyneham",
    "titleEn": "The Village of Tyneham",
    "descFr": "Niché dans un vallon verdoyant du Dorset face à la Manche, Tyneham vit paisiblement depuis des siècles de pêche, d'élevage de moutons et de chaumières en pierre de Purbeck.",
    "descEn": "Nestled in a verdant Dorset valley facing the English Channel, Tyneham lived peacefully for centuries on fishing, sheep farming, and Purbeck stone cottages.",
    "poster": "S-20/S20-06-salle-classe-ecole-tyneham-restee-intact.jpg",
    "slides": [
      "S-20/S20-06-salle-classe-ecole-tyneham-restee-intact.jpg"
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
    "placeEn": "Petrograd (Putilov Plant & Smolny)",
    "titleFr": "Révolution bolchevique",
    "titleEn": "Bolshevik Revolution",
    "descFr": "Suivre un ouvrier entre usine, soviet et rue sur une carte de Petrograd, puis comparer février et octobre.",
    "descEn": "Follow a worker between the factory, the soviet, and the street on a map of Petrograd, then compare February and October.",
    "poster": "S-21/S21-07-activite-quotidienne-travailleurs-travai.jpg",
    "slides": [
      "S-21/S21-03-atelier-dimprimerie-petrograd-1917-ouvri.jpg",
      "S-21/S21-08-tramway-epoque-circule-rues-enneigees-pe.jpg"
    ]
  },
  {
    "id": "S-22",
    "slug": "eglises-sous-regime",
    "year": 1925,
    "dur": "01:26",
    "hasEn": 0,
    "badgeFr": "Moscou · Décembre 1931",
    "badgeEn": "Moscow 1931: The Secularization of Zamoskvoretch",
    "placeFr": "Quartier Zamoskvoretchie, Moscou",
    "placeEn": "Quartier Zamoskvoretchie, Moscou",
    "titleFr": "Reconversion des églises de Moscou",
    "titleEn": "Reconversion des églises de Moscou",
    "descFr": "Analyse historique centrée sur la reconversion architecturale et la répression religieuse.",
    "descEn": "Analyse historique centrée sur la reconversion architecturale et la répression religieuse.",
    "poster": "S-22/S22-06-artisans-reparent-toiture-bois-eglise-or.jpg",
    "slides": [
      "S-22/S22-08-fidele-allume-bougie-milieu-fresques-deg.jpg"
    ]
  },
  {
    "id": "S-23",
    "slug": "mao-petit-livre",
    "year": 1964,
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
    "poster": "S-23/S23-06-ouvrier-peignant-mur-rouge-ruelle-tradit.jpg",
    "slides": [
      "S-23/S23-08-rassemblement-paysans-rizieres-terrasses.jpg"
    ]
  },
  {
    "id": "S-24",
    "slug": "grand-bond-avant",
    "year": 1958,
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
    "poster": "S-24/S24-06-fabrication-artisanale-briques-assemblag.jpg",
    "slides": [
      "S-24/S24-06-fabrication-artisanale-briques-assemblag.jpg"
    ]
  },
  {
    "id": "S-25",
    "slug": "revolution-culturelle-chinoise",
    "year": 1966,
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
    "poster": "S-25/S25-07-voyageurs-attendant-train-leurs-effets-p.jpg",
    "slides": [
      "S-25/S25-08-jeunes-gens-se-deplacant-village-rural.jpg"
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
    "poster": "S-26/S26-06-reunion-politique-revolutionnaire-edific.jpg",
    "slides": [
      "S-26/S26-08-artisan-confectionne-cocardes-laine-tiss.jpg"
    ]
  },
  {
    "id": "S-27",
    "slug": "revolution-industrielle",
    "year": 1800,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Manchester, Grande-Bretagne · v. 1800-1840",
    "badgeEn": "Manchester & Midlands, Great Britain, c. 1800-18",
    "placeFr": "Ancoats (Manchester) & canaux",
    "placeEn": "Ancoats (Manchester) & canals",
    "titleFr": "Révolution industrielle",
    "titleEn": "Industrial Revolution",
    "descFr": "Juxtaposer atelier domestique et filature, avec une horloge et une carte des approvisionnements.",
    "descEn": "Contrast the domestic workshop with the spinning mill, featuring a clock and a supply route map.",
    "poster": "S-27/S27-06-dechargement-matieres-premieres-quais-s.jpg",
    "slides": [
      "S-27/S27-01-canaux-industriels-manchester-assurent-t.jpg"
    ]
  },
  {
    "id": "S-28",
    "slug": "restauration-meiji",
    "year": 1872,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Tomioka, Gunma · 1873",
    "badgeEn": "Tomioka Silk Mill, 1873",
    "placeFr": "Filature de soie de Tomioka, Japon",
    "placeEn": "Filature de soie de Tomioka, Japon",
    "titleFr": "La filature de soie modèle de Tomioka",
    "titleEn": "La filature de soie modèle de Tomioka",
    "descFr": "Analyse technique et sociologique de la rencontre entre savoir-faire séricicole japonais et ingénierie industrielle française.",
    "descEn": "Analyse technique et sociologique de la rencontre entre savoir-faire séricicole japonais et ingénierie industrielle française.",
    "poster": "S-28/S28-06-filature-soie-tomioka-utilisant-technolo.jpg",
    "slides": [
      "S-28/S28-06-filature-soie-tomioka-utilisant-technolo.jpg"
    ]
  },
  {
    "id": "S-29",
    "slug": "revolution-haitienne",
    "year": 1791,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Milot, Haïti · v. 1810",
    "badgeEn": "Citadelle Laferrière Construction",
    "placeFr": "Citadelle Laferrière (900 m), Milot",
    "placeEn": "Citadelle Laferrière (900 m), Milot",
    "titleFr": "Le chantier de la Citadelle Laferrière",
    "titleEn": "Le chantier de la Citadelle Laferrière",
    "descFr": "Analyse technique et humaine du chantier de construction.",
    "descEn": "Analyse technique et humaine du chantier de construction.",
    "poster": "S-29/S29-06-exploitation-sucrerie-traditionnelle-pie.jpg",
    "slides": [
      "S-29/S29-06-exploitation-sucrerie-traditionnelle-pie.jpg"
    ]
  },
  {
    "id": "S-30",
    "slug": "constantinople-1453",
    "year": 1453,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Constantinople · 1453",
    "badgeEn": "The Great Turning Point · Spring 1453",
    "placeFr": "Corne d'Or & Bosphore · Istanbul",
    "placeEn": "Golden Horn & Bosphorus · Istanbul",
    "titleFr": "Les Murailles de Constantinople",
    "titleEn": "The Walls of Constantinople",
    "descFr": "Érigées au Ve siècle, les murailles terrestres de Théodose alternent pierre calcaire et chaînages de brique rouge sur trois lignes successives. Pendant dix siècles, vingt sièges s'y brisent — jusqu'au printemps",
    "descEn": "Erected in the 5th century, the Theodosian land walls alternate limestone and red brick banding across three successive lines. For ten centuries, twenty sieges shattered against them—until the spring of 1453, w",
    "poster": "S-30/S30-06-mineurs-creusant-sape-remparts-constanti.jpg",
    "slides": [
      "S-30/S30-01-fabrication-terrain-boulets-pierre-spher.jpg"
    ]
  },
  {
    "id": "S-31",
    "slug": "mines-or-las",
    "year": 1200,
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
    "poster": "S-31/S31-06-excavation-galeries-souterraines-uvre-sa.jpg",
    "slides": [
      "S-31/S31-06-excavation-galeries-souterraines-uvre-sa.jpg"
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
    "poster": "S-32/S32-06-mineur-extrait-minerai-argent-main-galer.jpg",
    "slides": [
      "S-32/S32-01-extraction-artisanale-transport-minerai.jpg"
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
    "poster": "S-33/S33-06-travail-sel-exige-precision-constante-ma.jpg",
    "slides": [
      "S-33/S33-06-travail-sel-exige-precision-constante-ma.jpg"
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
    "poster": "S-34/S34-06-inspection-rigoureuse-grumes-chene-offic.jpg",
    "slides": [
      "S-34/S34-06-inspection-rigoureuse-grumes-chene-offic.jpg"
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
    "placeFr": "Enkomi, Chypre",
    "placeEn": "Enkomi, Cyprus",
    "titleFr": "Cuivre, étain et âge du bronze",
    "titleEn": "Copper, Tin, and the Bronze Age",
    "descFr": "Décomposer un objet en matières premières et cartographier les origines possibles.",
    "descEn": "Deconstruct an artifact into its raw materials and map their potential origins.",
    "poster": "S-35/S35-06-faconnage-finition-recipient-bronze-aide.jpg",
    "slides": [
      "S-35/S35-03-preparation-concassage-minerai-cuivre-av.jpg"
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
    "placeFr": "Hattusa, Anatolie",
    "placeEn": "Hattusa, Anatolia",
    "titleFr": "Le fer et les sociétés",
    "titleEn": "Iron and Societies",
    "descFr": "Comparer deux outils, leurs matières premières et leurs chaînes de fabrication.",
    "descEn": "Compare two tools, their raw materials, and their production processes.",
    "poster": "S-36/S36-06-concassage-tri-prealable-minerai-garanti.jpg",
    "slides": [
      "S-36/S36-06-concassage-tri-prealable-minerai-garanti.jpg"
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
    "poster": "S-37/S37-06-transformation-bois-charbon-preparation.jpg",
    "slides": [
      "S-37/S37-06-transformation-bois-charbon-preparation.jpg"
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
    "placeFr": "Oil Creek, Titusville",
    "placeEn": "Oil Creek, Titusville",
    "titleFr": "Pétrole et monde moderne",
    "titleEn": "Oil and the Modern World",
    "descFr": "Suivre les fractions d’un baril par un schéma et situer leurs usages dans le temps.",
    "descEn": "Trace the fractions of a barrel through a diagram and situate their uses over time.",
    "poster": "S-38/S38-06-transport-fluvial-barils-brut-barges-boi.jpg",
    "slides": [
      "S-38/S38-03-activites-extraction-conditionnement-pet.jpg"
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
    "placeFr": "Îles Chincha, Pérou",
    "placeEn": "Chincha Islands, Peru",
    "titleFr": "Guano du Pérou",
    "titleEn": "Peruvian Guano",
    "descFr": "Suivre un chargement du littoral au champ et comparer son apport fertilisant.",
    "descEn": "Trace a cargo from the coastline to the fields and compare its fertilizing impact.",
    "poster": "S-39/S39-06-ouvriers-extrayaient-pioche-guano-pentes.jpg",
    "slides": [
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
    "badgeEn": "Kerala, Moluccas & Venice, c. 1500",
    "placeFr": "Calicut (Kozhikode) & Ternate",
    "placeEn": "Calicut (Kozhikode) & Ternate",
    "titleFr": "Commerce des épices",
    "titleEn": "The Spice Trade",
    "descFr": "Suivre le poivre à travers ports, intermédiaires et cartes saisonnières.",
    "descEn": "Follow black pepper across ports, intermediaries, and seasonal navigation routes.",
    "poster": "S-40/S40-06-activites-chargement-epices-cote-kerala.jpg",
    "slides": [
      "S-40/S40-08-utilisation-balances-traditionnelles-bro.jpg"
    ]
  },
  {
    "id": "S-41",
    "slug": "glace-naturelle",
    "year": 1850,
    "dur": "01:23",
    "hasEn": 0,
    "badgeFr": "Boston, États-Unis · XIXe siècle",
    "badgeEn": "New England and export markets, 19th century",
    "placeFr": "Boston et étang de Walden, Massachusetts, États-Unis",
    "placeEn": "Boston and Walden Pond, Massachusetts, United States",
    "titleFr": "Glace naturelle",
    "titleEn": "Natural Ice",
    "descFr": "Coupe d’une glacière et suivi d’un chargement depuis le lac jusqu’au client.",
    "descEn": "Cross-section of an icehouse followed by tracking a shipment from the lake to the customer.",
    "poster": "S-41/S41-06-sciure-bois-sert-isolant-thermique-natur.jpg",
    "slides": [
      "S-41/S41-10-familles-ouvriers-travaillent-vivent-ryt.jpg"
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
    "poster": "S-42/S42-06-ouvriers-extrayant-vase-canal-maintenir.jpg",
    "slides": [
      "S-42/S42-06-ouvriers-extrayant-vase-canal-maintenir.jpg"
    ]
  },
  {
    "id": "S-43",
    "slug": "ressources-sur-rapa",
    "year": 1450,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Orongo, Rapa Nui · v. 1680",
    "badgeEn": "Orongo Stone Gardens",
    "placeFr": "Falaises d'Orongo, Rano Kau, Rapa Nui",
    "placeEn": "Falaises d'Orongo, Rano Kau, Rapa Nui",
    "titleFr": "Les jardins de pierre manavai d'Orongo",
    "titleEn": "Les jardins de pierre manavai d'Orongo",
    "descFr": "Analyse de l'ingénierie lithique (manavai) comme réponse à l'érosion.",
    "descEn": "Analyse de l'ingénierie lithique (manavai) comme réponse à l'érosion.",
    "poster": "S-43/S43-07-habitants-cultivent-vegetaux-proteges-ve.jpg",
    "slides": [
      "S-43/S43-08-population-locale-exploite-ressources-co.jpg"
    ]
  },
  {
    "id": "S-44",
    "slug": "odyssee-voyage-ulysse",
    "year": -1200,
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
    "poster": "S-44/S44-06-vue-depuis-grande-salle-palais-mycenien.jpg",
    "slides": [
      "S-44/S44-09-artisane-tissant-etoffes-metier-poids-tr.jpg"
    ]
  },
  {
    "id": "S-45",
    "slug": "guerre-troie",
    "year": -1250,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Citadelle de Troie (Hisarlik) · v. 1250-1180 av.",
    "badgeEn": "Hisarlik (Troy VI-VIIa), c. 1250-1180 BCE",
    "placeFr": "Citadelle de Troie (Hisarlik)",
    "placeEn": "Citadel of Troy (Hisarlik)",
    "titleFr": "Guerre de Troie",
    "titleEn": "Trojan War",
    "descFr": "Superposer les couches du site et faire lire un passage de l’épopée.",
    "descEn": "Superimpose the strata of the site and present a reading of an epic passage.",
    "poster": "S-45/S45-06-bateaux-bois-sont-echoues-plage-pied.jpg",
    "slides": [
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
    "badgeEn": "Knossos, Minoan Crete, c. 1600-1450 BC",
    "placeFr": "Palais de Cnossos",
    "placeEn": "Palace of Knossos",
    "titleFr": "Minotaure et palais de Cnossos",
    "titleEn": "Minotaur and the Palace of Knossos",
    "descFr": "Comparer le plan de Cnossos, un objet figurant un taureau et un plan imaginaire étiqueté.",
    "descEn": "Compare the plan of Knossos, an artifact depicting a bull, and an annotated imaginary floor plan.",
    "poster": "S-46/S46-06-grands-vases-stockage-terre-cuite-aligne.jpg",
    "slides": [
      "S-46/S46-03-detail-architecture-minoenne-cnossos-mon.jpg",
      "S-46/S46-10-artisan-minoen-peignant-fresque-murale-p.jpg"
    ]
  },
  {
    "id": "S-47",
    "slug": "atlantide",
    "year": -360,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Théra, Cyclades · v. 1620 av. J.-C.",
    "badgeEn": "Akrotiri: The Prehistoric Aegean Hub",
    "placeFr": "Port d'Akrotiri, Santorin",
    "placeEn": "Port d'Akrotiri, Santorin",
    "titleFr": "Akrotiri à Théra avant l'éruption",
    "titleEn": "Akrotiri à Théra avant l'éruption",
    "descFr": "Analyse de la couche de téphra volcanique ayant scellé la ville au XVIIe siècle av. J.-C.",
    "descEn": "Analyse de la couche de téphra volcanique ayant scellé la ville au XVIIe siècle av. J.-C.",
    "poster": "S-47/S47-07-scribes-erudits-travail-cite-cotiere-uti.jpg",
    "slides": [
      "S-47/S47-07-scribes-erudits-travail-cite-cotiere-uti.jpg"
    ]
  },
  {
    "id": "S-48",
    "slug": "douze-travaux-heracles",
    "year": -1250,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Olympie, Élide · 456 av. J.-C.",
    "badgeEn": "Olympia 456 BC",
    "placeFr": "Temple de Zeus, Olympie",
    "placeEn": "Temple de Zeus, Olympie",
    "titleFr": "Les métopes d'Héraclès au temple d'Olympie",
    "titleEn": "Les métopes d'Héraclès au temple d'Olympie",
    "descFr": "Analyse du style sévère et de la fonction politique du sanctuaire.",
    "descEn": "Analyse du style sévère et de la fonction politique du sanctuaire.",
    "poster": "S-48/S48-06-chantier-construction-temple-grec-utilis.jpg",
    "slides": [
      "S-48/S48-03-sculpteurs-faconnent-reliefs-classiques.jpg",
      "S-48/S48-09-preparation-athletes-jeux-sportifs-cadre.jpg"
    ]
  },
  {
    "id": "S-49",
    "slug": "mont-olympe-dieux",
    "year": -700,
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
    "poster": "S-49/S49-04-voie-pavee-permet-acheminement-materiaux.jpg",
    "slides": [
      "S-49/S49-01-sculpteurs-faconnent-statue-divine-abri.jpg"
    ]
  },
  {
    "id": "S-50",
    "slug": "hades-monde-souterrain",
    "year": -500,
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
    "poster": "S-50/S50-06-vue-generale-chantier-long-riviere-sacre.jpg",
    "slides": [
      "S-50/S50-01-construction-nekromanteion-rives-acheron.jpg",
      "S-50/S50-16-preparation-offrandes-rituelles-ceramiqu.jpg"
    ]
  },
  {
    "id": "S-51",
    "slug": "oracle-delphes",
    "year": -600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Delphes, Phocide · v. 600-300 av. J.-C.",
    "badgeEn": "Classical Greece · 6th–4th century BCE",
    "placeFr": "Mont Parnasse, Phocide · Grèce",
    "placeEn": "Mount Parnassus, Phocis · Greece",
    "titleFr": "Sanctuaire et Oracle de Delphes",
    "titleEn": "Sanctuary and Oracle of Delphi",
    "descFr": "Suspendu à 600 mètres au-dessus d'une vallée d'oliviers descendant vers le golfe de Corinthe, Delphes était pour les Grecs l'Omphalos — le nombril du monde. Cités rivales, colons en partance et souverains étran",
    "descEn": "Suspended six hundred meters above a valley of olive trees descending toward the Gulf of Corinth, Delphi was for the Greeks the Omphalos—the navel of the world. Rival city-states, departing colonists, and forei",
    "poster": "S-51/S51-07-pelerins-se-reposant-partageant-repas-tr.jpg",
    "slides": [
      "S-51/S51-01-tailleurs-pierre-antiques-assemblant-blo.jpg",
      "S-51/S51-08-jeunes-athletes-grecs-se-preparant-epreu.jpg"
    ]
  },
  {
    "id": "S-52",
    "slug": "promethee-feu",
    "year": -600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Athènes · v. 480 av. J.-C.",
    "badgeEn": "Bronze Casting in the Kerameikos",
    "placeFr": "Quartier du Céramique, Athènes",
    "placeEn": "Quartier du Céramique, Athènes",
    "titleFr": "Les fours de bronziers du Céramique",
    "titleEn": "Les fours de bronziers du Céramique",
    "descFr": "Analyse archéologique des vestiges de fours et des représentations iconographiques sur céramique.",
    "descEn": "Analyse archéologique des vestiges de fours et des représentations iconographiques sur céramique.",
    "poster": "S-52/S52-06-coulee-metal-fusion-moule-terre-cuite.jpg",
    "slides": [
      "S-52/S52-06-coulee-metal-fusion-moule-terre-cuite.jpg"
    ]
  },
  {
    "id": "S-53",
    "slug": "dedale-icare",
    "year": -1500,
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
    "poster": "S-53/S53-06-cire-abeille-est-chauffee-brasero-tradit.jpg",
    "slides": [
      "S-53/S53-06-cire-abeille-est-chauffee-brasero-tradit.jpg"
    ]
  },
  {
    "id": "S-54",
    "slug": "persephone-saisons",
    "year": -600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Éleusis, Attique · v. 600-350 av. J.-C.",
    "badgeEn": "Eleusis & Attica, Greece, c. 600–350 BCE",
    "placeFr": "Sanctuaire d'Éleusis & plaine Rarienne",
    "placeEn": "Sanctuary of Eleusis & Rarian Plain",
    "titleFr": "Perséphone et les saisons",
    "titleEn": "Persephone and the Seasons",
    "descFr": "Le tiers de Perséphone. Partir d’une grenade, comparer le tiers de l’année dans l’Hymne à Déméter à la moitié chez Ovide, puis revenir aux vestiges d’Éleusis.",
    "descEn": "Persephone's third. Starting from a pomegranate, compare the third of the year in the Homeric Hymn to Demeter with the half in Ovid, then return to the ruins of Eleusis.",
    "poster": "S-54/S54-06-offrandes-rituelles-ble-grenades-fraiche.jpg",
    "slides": [
      "S-54/S54-08-tri-conservation-cereales-grands-pithoi.jpg"
    ]
  },
  {
    "id": "S-55",
    "slug": "jason-toison-or",
    "year": -1300,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Thessalie & Colchide · v. 1300-500 av. J.-C.",
    "badgeEn": "Thessaly, Bosporus & Colchis (Georgia), c. 1300-",
    "placeFr": "Golfe de Pagases & rivières de Colchide",
    "placeEn": "Gulf of Pagasae & Rivers of Colchis",
    "titleFr": "Jason et Toison d’or",
    "titleEn": "Jason and the Golden Fleece",
    "descFr": "Comparer carte des routes maritimes et trajet raconté, avec légendes distinctes.",
    "descEn": "Compare the map of maritime routes with the narrated journey, featuring distinct legends.",
    "poster": "S-55/S55-04-extraction-aurifere-toisons-rivieres-cau.jpg",
    "slides": [
      "S-55/S55-04-extraction-aurifere-toisons-rivieres-cau.jpg"
    ]
  },
  {
    "id": "S-56",
    "slug": "pyramides-egypte",
    "year": 1200,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Gizeh, Égypte · Ancien Empire",
    "badgeEn": "Giza, Old Kingdom",
    "placeFr": "Nécropole de Gizeh, plateau du Caire, Égypte",
    "placeEn": "Giza Necropolis, Cairo Plateau, Egypt",
    "titleFr": "Pyramides d’Égypte",
    "titleEn": "Pyramids of Egypt",
    "descFr": "Vers 2560 avant notre ère, comme le révèle le journal sur papyrus de l'inspecteur Merer, la crue annuelle du Nil transforme la plaine en autoroute fluviale jusqu'aux bassins creusés au pied du plateau de Gizeh.",
    "descEn": "Around 2560 BCE, as revealed in the papyrus logbook of Inspector Merer, the annual flooding of the Nile turned the plain into a river highway leading right up to the basins excavated at the foot of the Giza pla",
    "poster": "S-56/S56-06-grande-pyramide-gizeh-achevee-2550-av.jpg",
    "slides": [
      "S-56/S56-02-scribes-ouvriers-organisent-dechargement.jpg"
    ]
  },
  {
    "id": "S-57",
    "slug": "aqueducs-romains",
    "year": 60,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Nîmes, Gaule · Ier siècle apr. J.-C.",
    "badgeEn": "Nîmes, Roman Imperial Era",
    "placeFr": "Aqueduc de Nîmes et Pont du Gard, Occitanie, France",
    "placeEn": "Nîmes Aqueduct and Pont du Gard, Occitanie, France",
    "titleFr": "Aqueducs romains",
    "titleEn": "Roman Aqueducts",
    "descFr": "Au premier siècle de notre ère, l'aqueduc de Nîmes achemine chaque jour 35 000 mètres cubes d'eau de source avec seulement douze mètres de dénivelé total d'un bout à l'autre du parcours.",
    "descEn": "In the first century AD, the Nîmes aqueduct transported thirty-five thousand cubic meters of spring water daily with a total elevation drop of only twelve meters from one end of the route to the other.",
    "poster": "S-57/S57-06-bassin-distribution-repartit-eau-aqueduc.jpg",
    "slides": [
      "S-57/S57-01-ingenieurs-romains-ou-libratores-utilise.jpg",
      "S-57/S57-09-ouvriers-specialises-descendent-canal-ob.jpg"
    ]
  },
  {
    "id": "S-58",
    "slug": "terrasses-agricoles-incas",
    "year": 1200,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Andes, Pérou · Époque Inca",
    "badgeEn": "Peruvian Andes, Incan era with earlier developme",
    "placeFr": "Pisac et Moray, Vallée sacrée des Incas, région de Cus",
    "placeEn": "Pisac and Moray, Sacred Valley of the Incas, Cusco Reg",
    "titleFr": "Terrasses agricoles incas",
    "titleEn": "Incan Agricultural Terraces",
    "descFr": "Au quinzième siècle dans la Vallée Sacrée des Andes, à plus de 3000 mètres d'altitude, les pentes abruptes et les gelées nocturnes menacent chaque récolte.",
    "descEn": "In the 15th century in the Sacred Valley of the Andes, at over three thousand meters of altitude, steep slopes and nocturnal frosts threatened every harvest.",
    "poster": "S-58/S58-06-terrasses-salines-maras-vallee-sacree-re.jpg",
    "slides": [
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
    "badgeEn": "Chartres, High Middle Ages",
    "placeFr": "Cathédrale Notre-Dame de Chartres, Eure-et-Loir, Franc",
    "placeEn": "Chartres Cathedral, Eure-et-Loir, France",
    "titleFr": "Cathédrales médiévales",
    "titleEn": "Medieval Cathedrals",
    "descFr": "Après l'incendie de 1194, maîtres d'œuvre, charpentiers et bourgeois de Chartres rebâtissent en trente ans une nef monumentale financée par les foires aux blés de Beauce et les métiers.",
    "descEn": "Following the fire of eleven hundred and ninety-four, master builders, carpenters, and burghers of Chartres rebuilt a monumental nave in thirty years, funded by the grain fairs of Beauce and the trade guilds.",
    "poster": "S-59/S59-06-artisans-chantier-cathedrale-partagent-r.jpg",
    "slides": [
      "S-59/S59-06-artisans-chantier-cathedrale-partagent-r.jpg"
    ]
  },
  {
    "id": "S-60",
    "slug": "statues-rapa-nui",
    "year": 1200,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Rano Raraku, Rapa Nui · v. 1350",
    "badgeEn": "Rano Raraku Stone Carvers",
    "placeFr": "Carrière du Rano Raraku, Rapa Nui",
    "placeEn": "Carrière du Rano Raraku, Rapa Nui",
    "titleFr": "Les sculpteurs de moai du Rano Raraku",
    "titleEn": "Les sculpteurs de moai du Rano Raraku",
    "descFr": "Analyse technique et sociologique de la production lithique au XIVe siècle.",
    "descEn": "Analyse technique et sociologique de la production lithique au XIVe siècle.",
    "poster": "S-60/S60-06-chefs-clans-communaute-se-rassemblent-de.jpg",
    "slides": [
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
    "badgeEn": "Italy and the Roman World, Republic and Empire",
    "placeFr": "Via Appia, de Rome à Brindisi, Italie",
    "placeEn": "Via Appia, from Rome to Brindisi, Italy",
    "titleFr": "Routes romaines",
    "titleEn": "Roman Roads",
    "descFr": "Dès le quatrième siècle avant notre ère avec la Via Appia, Rome tisse un réseau de 80 000 kilomètres de grandes voies pavées reliant provinces, ports et garnisons.",
    "descEn": "Beginning in the fourth century BCE with the Via Appia, Rome wove a network of eighty thousand kilometers of grand paved highways connecting provinces, ports, and garrisons.",
    "poster": "S-61/S61-06-paveurs-romains-ajustant-precision-dalle.jpg",
    "slides": [
      "S-61/S61-08-halte-mansio-romaine-ou-voyageurs-animau.jpg"
    ]
  },
  {
    "id": "S-62",
    "slug": "polders-neerlandais",
    "year": 1200,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pays-Bas · Époque moderne",
    "badgeEn": "Netherlands, Early Modern to Contemporary Era",
    "placeFr": "Beemster et polders du Zuiderzee, Hollande-Septentrion",
    "placeEn": "Beemster and Zuiderzee Polders, North Holland, Netherl",
    "titleFr": "Polders néerlandais",
    "titleEn": "Dutch Polders",
    "descFr": "Au Siècle d'or, dans le Beemster et le Schermer en Hollande-Septentrionale, ingénieurs comme Jan Adriaanszoon Leeghwater transforment des mers intérieures menaçantes en damiers agricoles fertiles.",
    "descEn": "During the Golden Age, in the Beemster and Schermer regions of North Holland, engineers such as Jan Adriaanszoon Leeghwater transformed menacing inland seas into fertile agricultural checkerboards.",
    "poster": "S-62/S62-06-batterie-moulins-vent-exhaure-releve-eau.jpg",
    "slides": [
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
    "badgeEn": "Iranian Plateau, long historical duration",
    "placeFr": "Qanat de Gonabad et région de Yazd, plateau iranien, I",
    "placeEn": "Gonabad Qanat and Yazd region, Iranian Plateau, Iran",
    "titleFr": "Qanats persans",
    "titleEn": "Persian Qanats",
    "descFr": "Depuis 3000 ans sur le plateau aride d'Iran, la chaleur évapore aussitôt l'eau en surface tandis que les nappes phréatiques dorment au pied des montagnes lointaines.",
    "descEn": "For three thousand years on the arid plateau of Iran, surface heat instantly evaporates water while groundwater tables lie dormant at the foot of distant mountains.",
    "poster": "S-63/S63-06-oasis-fortifiee-prospere-grace-systeme-h.jpg",
    "slides": [
      "S-63/S63-01-extraction-deblais-puisatiers-persans-ai.jpg",
      "S-63/S63-08-partage-eaux-sortie-qanat-supervise-repa.jpg"
    ]
  },
  {
    "id": "S-64",
    "slug": "alimentation",
    "year": 1740,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Paris · Hiver 1200",
    "badgeEn": "Medieval Paris: The Halles",
    "placeFr": "Quartier des Halles, Paris",
    "placeEn": "Quartier des Halles, Paris",
    "titleFr": "Les fours banaux et les Halles de Paris",
    "titleEn": "Les fours banaux et les Halles de Paris",
    "descFr": "Analyse de la contrainte seigneuriale/royale sur la production alimentaire de base.",
    "descEn": "Analyse de la contrainte seigneuriale/royale sur la production alimentaire de base.",
    "poster": "S-64/S64-07-artisans-boulangers-cuisiniers-medievaux.jpg",
    "slides": [
      "S-64/S64-08-cuisson-traditionnelle-pain-four-voute-p.jpg"
    ]
  },
  {
    "id": "S-65",
    "slug": "chauffage",
    "year": 1850,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Nuremberg, Bavière · Hiver 1565",
    "badgeEn": "Nuremberg 1565",
    "placeFr": "Vieille ville de Nuremberg",
    "placeEn": "Vieille ville de Nuremberg",
    "titleFr": "Le poêle en faïence de Nuremberg",
    "titleEn": "Le poêle en faïence de Nuremberg",
    "descFr": "Analyse technique et sociologique de l'habitat urbain de la Renaissance.",
    "descEn": "Analyse technique et sociologique de l'habitat urbain de la Renaissance.",
    "poster": "S-65/S65-02-poele-ceramique-ou-kachelofen-permet-dif.jpg",
    "slides": []
  },
  {
    "id": "S-66",
    "slug": "eclairage",
    "year": 1765,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Paris · Hiver 1766",
    "badgeEn": "Oil-lit Paris",
    "placeFr": "Rue Saint-Honoré, Paris",
    "placeEn": "Rue Saint-Honoré, Paris",
    "titleFr": "Les premiers réverbères à huile de Paris",
    "titleEn": "Les premiers réverbères à huile de Paris",
    "descFr": "Analyse technique et sociale de l'introduction des réverbères à réflecteurs.",
    "descEn": "Analyse technique et sociale de l'introduction des réverbères à réflecteurs.",
    "poster": "S-66/S66-06-ouvrier-manipulant-lanterne-rue-aide-sys.jpg",
    "slides": [
      "S-66/S66-06-ouvrier-manipulant-lanterne-rue-aide-sys.jpg"
    ]
  },
  {
    "id": "S-67",
    "slug": "hygiene",
    "year": 120,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Ostie, Italie · v. 130",
    "badgeEn": "Ostia Antica - Neptune Baths",
    "placeFr": "Ostia Antica, port de Rome",
    "placeEn": "Ostia Antica, port de Rome",
    "titleFr": "Les grands thermes de Neptune à Ostie",
    "titleEn": "Les grands thermes de Neptune à Ostie",
    "descFr": "Analyse technique et sociologique du bâtiment.",
    "descEn": "Analyse technique et sociologique du bâtiment.",
    "poster": "S-67/S67-03-salle-tiede-tepidarium-voutes-enduites-b.jpg",
    "slides": [
      "S-67/S67-03-salle-tiede-tepidarium-voutes-enduites-b.jpg"
    ]
  },
  {
    "id": "S-68",
    "slug": "agriculture",
    "year": -1400,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Thèbes, Égypte · v. 1250 av. J.-C.",
    "badgeEn": "Thebes, 1250 BCE",
    "placeFr": "Rive ouest du Nil, Thèbes",
    "placeEn": "Rive ouest du Nil, Thèbes",
    "titleFr": "Crue, chadouf et moisson à Thèbes",
    "titleEn": "Crue, chadouf et moisson à Thèbes",
    "descFr": "Une immersion sensorielle dans le travail agricole, entre labeur physique et dévotion religieuse.",
    "descEn": "Une immersion sensorielle dans le travail agricole, entre labeur physique et dévotion religieuse.",
    "poster": "S-68/S68-04-paysan-egyptien-antique-actionnant-balan.jpg",
    "slides": [
      "S-68/S68-08-moisson-lorge-egypte-antique-laide-fauci.jpg"
    ]
  },
  {
    "id": "S-69",
    "slug": "enfance-education",
    "year": 1800,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Puy-de-Dôme, France · Automne 1883",
    "badgeEn": "Auvergne 1883: The Rural Schoolhouse",
    "placeFr": "Saint-Amant-Tallende, Auvergne",
    "placeEn": "Saint-Amant-Tallende, Auvergne",
    "titleFr": "Une école communale rurale d'Auvergne",
    "titleEn": "Une école communale rurale d'Auvergne",
    "descFr": "Analyse micro-historique centrée sur l'instituteur et ses élèves à Saint-Amant-Tallende.",
    "descEn": "Analyse micro-historique centrée sur l'instituteur et ses élèves à Saint-Amant-Tallende.",
    "poster": "S-69/S69-06-tableau-noir-chevalet-boulier-bois-calcu.jpg",
    "slides": [
      "S-69/S69-06-tableau-noir-chevalet-boulier-bois-calcu.jpg"
    ]
  },
  {
    "id": "S-70",
    "slug": "voyages-deplacements",
    "year": 150,
    "dur": "01:25",
    "hasEn": 0,
    "badgeFr": "Saulieu, Bourgogne · v. 1760",
    "badgeEn": "Royal Post Relay",
    "placeFr": "Relais de poste de Saulieu",
    "placeEn": "Relais de poste de Saulieu",
    "titleFr": "Un relais de poste royal sur la route de Lyon",
    "titleEn": "Un relais de poste royal sur la route de Lyon",
    "descFr": "Analyse technique et sociale d'un relais de poste bourguignon sous Louis XV.",
    "descEn": "Analyse technique et sociale d'un relais de poste bourguignon sous Louis XV.",
    "poster": "S-70/S70-07-diligence-quatre-chevaux-cheminant-route.jpg",
    "slides": [
      "S-70/S70-07-diligence-quatre-chevaux-cheminant-route.jpg"
    ]
  },
  {
    "id": "S-71",
    "slug": "mesure-temps",
    "year": 1630,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Salisbury, Angleterre · 1386",
    "badgeEn": "Salisbury 1386: The Iron Heart",
    "placeFr": "Cathédrale de Salisbury",
    "placeEn": "Cathédrale de Salisbury",
    "titleFr": "La grande horloge en fer forgé de Salisbury",
    "titleEn": "La grande horloge en fer forgé de Salisbury",
    "descFr": "Analyse technique du mécanisme de 1386 et de son usage liturgique exclusif.",
    "descEn": "Analyse technique du mécanisme de 1386 et de son usage liturgique exclusif.",
    "poster": "S-71/S71-06-detail-outils-rouages-metalliques-forges.jpg",
    "slides": [
      "S-71/S71-09-horloger-fabrique-mecanismes-precision-s.jpg"
    ]
  },
  {
    "id": "S-72",
    "slug": "conservation-aliments",
    "year": 1200,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Plaisance, Terre-Neuve · Été 1685",
    "badgeEn": "The Cod Drying Beaches of Placentia",
    "placeFr": "Graves de Plaisance",
    "placeEn": "Graves de Plaisance",
    "titleFr": "Les graves de morue séchée de Plaisance",
    "titleEn": "Les graves de morue séchée de Plaisance",
    "descFr": "Analyse du processus de transformation sur les graves de galets, entre sel et vent de l'Atlantique.",
    "descEn": "Analyse du processus de transformation sur les graves de galets, entre sel et vent de l'Atlantique.",
    "poster": "S-72/S72-05-sechage-methodique-morues-vigneaux-dress.jpg",
    "slides": [
      "S-72/S72-09-organisation-collective-travail-sechage.jpg"
    ]
  },
  {
    "id": "S-73",
    "slug": "effondrement-age-bronze",
    "year": -1200,
    "dur": "01:28",
    "hasEn": 0,
    "badgeFr": "Ougarit · 1185 av. J.-C.",
    "badgeEn": "Ugarit 1185 BCE",
    "placeFr": "Palais et port d'Ougarit (Ras Shamra)",
    "placeEn": "Palais et port d'Ougarit (Ras Shamra)",
    "titleFr": "Les derniers jours du port d'Ougarit",
    "titleEn": "Les derniers jours du port d'Ougarit",
    "descFr": "Une immersion historique basée sur les archives épigraphiques retrouvées in situ.",
    "descEn": "Une immersion historique basée sur les archives épigraphiques retrouvées in situ.",
    "poster": "S-73/S73-07-familles-migrantes-fuient-cites-effondre.jpg",
    "slides": [
      "S-73/S73-08-artisans-travaillant-bronze-faconnant-la.jpg"
    ]
  },
  {
    "id": "S-74",
    "slug": "mayas",
    "year": 850,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Tikal, Petén · v. 750",
    "badgeEn": "Tikal Hydraulic Engineering",
    "placeFr": "Acropole centrale de Tikal",
    "placeEn": "Acropole centrale de Tikal",
    "titleFr": "Les réservoirs stuqués de Tikal",
    "titleEn": "Les réservoirs stuqués de Tikal",
    "descFr": "Analyse technique des réservoirs et des places inclinées comme systèmes de captage et de filtration.",
    "descEn": "Analyse technique des réservoirs et des places inclinées comme systèmes de captage et de filtration.",
    "poster": "S-74/S74-06-ingenieurs-mayas-entretenant-systeme-fil.jpg",
    "slides": [
      "S-74/S74-01-ouvriers-mayas-extrayant-blocs-calcaire.jpg"
    ]
  },
  {
    "id": "S-75",
    "slug": "angkor",
    "year": 1250,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Angkor · v. IXe–XIIIe siècle",
    "badgeEn": "Cambodia, Angkorian period and subsequent transf",
    "placeFr": "Angkor, province de Siem Reap, Cambodge",
    "placeEn": "Angkor, Siem Reap Province, Cambodia",
    "titleFr": "Angkor",
    "titleEn": "Angkor",
    "descFr": "Entre le neuvième et le treizième siècle au nord du lac Tonlé Sap, les ingénieurs khmers transforment toute la plaine forestière en une immense machine hydraulique de canaux et de digues.",
    "descEn": "Between the ninth and thirteenth centuries, north of the Tonle Sap Lake, Khmer engineers transformed the entire forested plain into a vast hydraulic machine of canals and dikes.",
    "poster": "S-75/S75-06-vie-quotidienne-long-canaux-angkor-trans.jpg",
    "slides": [
      "S-75/S75-01-extraction-taille-gres-carrieres-monts-k.jpg"
    ]
  },
  {
    "id": "S-76",
    "slug": "vikings-groenland",
    "year": 1350,
    "dur": "01:22",
    "hasEn": 0,
    "badgeFr": "Groenland médiéval · v. Xe–XIVe siècle",
    "badgeEn": "Southern Greenland, from the Middle Ages to the ",
    "placeFr": "Eystribyggð (Brattahlíð et Garðar), sud du Groenland",
    "placeEn": "Eystribyggð (Brattahlíð and Garðar), southern Greenlan",
    "titleFr": "Vikings du Groenland",
    "titleEn": "Greenlandic Vikings",
    "descFr": "Fondés vers 985 au fond des fjords abrités du sud du Groenland, les établissements nordiques prospèrent grâce aux pâturages d'été et au commerce très lucratif de l'ivoire de morse vers l'Europe.",
    "descEn": "Founded around 985 at the head of the sheltered fjords of southern Greenland, the Norse settlements flourished thanks to summer pastures and the highly lucrative trade of walrus ivory with Europe.",
    "poster": "S-76/S76-06-artisans-nordiques-travaillant-steatite.jpg",
    "slides": [
      "S-76/S76-06-artisans-nordiques-travaillant-steatite.jpg"
    ]
  },
  {
    "id": "S-77",
    "slug": "civilisation-indus",
    "year": -250,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Mohenjo-daro, Indus · v. 2400 av. J.-C.",
    "badgeEn": "Indus Valley Urbanism",
    "placeFr": "Citadelle de Mohenjo-daro, Sindh",
    "placeEn": "Citadelle de Mohenjo-daro, Sindh",
    "titleFr": "Le Grand Bain et les canalisations de Mohenjo-daro",
    "titleEn": "Le Grand Bain et les canalisations de Mohenjo-daro",
    "descFr": "Analyse technique des infrastructures de drainage et de leur rôle social.",
    "descEn": "Analyse technique des infrastructures de drainage et de leur rôle social.",
    "poster": "S-77/S77-09-vue-generale-urbanisme-planifie-grande-c.jpg",
    "slides": [
      "S-77/S77-11-atelier-poterie-harappeen-ou-on-faconne.jpg"
    ]
  },
  {
    "id": "S-78",
    "slug": "nabateens",
    "year": 1200,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Pétra et pays nabatéen · Antiquité",
    "badgeEn": "Petra and Caravan Routes, Antiquity",
    "placeFr": "Pétra, monts de Shara, Jordanie",
    "placeEn": "Petra, Shara Mountains, Jordan",
    "titleFr": "Nabatéens",
    "titleEn": "Nabataeans",
    "descFr": "Entre le premier siècle avant notre ère et le premier siècle après, Pétra contrôle les caravanes d'encens et de myrrhe d'Arabie au milieu de gorges arides menacées par de brutales crues éclair.",
    "descEn": "Between the first century BCE and the first century CE, Petra controlled the incense and myrrh caravans from Arabia amidst arid gorges threatened by sudden flash floods.",
    "poster": "S-78/S78-06-pose-minutieuse-canalisations-terre-cuit.jpg",
    "slides": [
      "S-78/S78-06-pose-minutieuse-canalisations-terre-cuit.jpg"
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
    "placeFr": "Göbekli Tepe, près de Şanlıurfa, sud-est de la Türkiye",
    "placeEn": "Göbekli Tepe, near Şanlıurfa, southeastern Turkey",
    "titleFr": "Göbekli Tepe",
    "titleEn": "Göbekli Tepe",
    "descFr": "Au dixième millénaire avant notre ère, sur une crête calcaire de Haute-Mésopotamie dominant la plaine d'Harran, des groupes nomades se réunissent pour bâtir les enceintes circulaires de Göbekli Tepe.",
    "descEn": "In the tenth millennium BCE, on a limestone ridge in Upper Mesopotamia overlooking the Harran plain, nomadic groups gathered to build the circular enclosures of Göbekli Tepe.",
    "poster": "S-79/S79-06-sculpture-minutieuse-bas-reliefs-animali.jpg",
    "slides": [
      "S-79/S79-02-transport-manuel-pilier-monolithique-enc.jpg",
      "S-79/S79-08-preparation-collective-bouillie-engrain.jpg"
    ]
  },
  {
    "id": "S-80",
    "slug": "shibam",
    "year": 1550,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Yémen · v. 1550",
    "badgeEn": "Fortified Reconstruction · c. 1532",
    "placeFr": "Vallée de l'Hadramaout · Yémen",
    "placeEn": "Hadramaut Valley · Yemen",
    "titleFr": "Shibam",
    "titleEn": "Shibam",
    "descFr": "Après la grande crue de 1532, les habitants de Shibam reconstruisent leur cité sur un éperon surélevé au cœur du wadi Hadramaout. Faute de pierre de taille ou de charpentes géantes, ils empilent des briques de ",
    "descEn": "Following the great flood of 1532, the inhabitants of Shibam rebuilt their city on an elevated spur in the heart of the Wadi Hadramaut. Lacking cut stone or giant timber frames, they stacked sun-dried bricks ma",
    "poster": "S-80/S80-06-application-minutieuse-enduit-protecteur.jpg",
    "slides": [
      "S-80/S80-06-application-minutieuse-enduit-protecteur.jpg"
    ]
  },
  {
    "id": "S-81",
    "slug": "pueblo-bonito",
    "year": 1050,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Nouveau-Mexique · v. 1050",
    "badgeEn": "Chaco Canyon, New Mexico, c. 850–1250 for the cu",
    "placeFr": "Nouveau-Mexique · v. 1050",
    "placeEn": "Chaco Canyon, New Mexico, c. 850–1250 for the cultural",
    "titleFr": "Pueblo Bonito",
    "titleEn": "Pueblo Bonito",
    "descFr": "Entre 850 et 1150, dans un canyon aride du Nouveau-Mexique, les Ancêtres des Pueblos construisent Pueblo Bonito en demi-cercle orienté avec précision sur la course du soleil.",
    "descEn": "Between eight hundred and fifty and eleven fifty, in an arid canyon in New Mexico, the Ancestral Puebloans built Pueblo Bonito in a semicircle precisely oriented to the path of the sun.",
    "poster": "S-81/S81-07-observation-astronomique-poignard-soleil.jpg",
    "slides": [
      "S-81/S81-01-macons-ancestraux-erigeant-murs-gres-pue.jpg",
      "S-81/S81-08-gestion-ingenieuse-eau-agriculteurs-ance.jpg"
    ]
  },
  {
    "id": "S-82",
    "slug": "grand-pre",
    "year": 1730,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Nouvelle-Écosse · v. 1730",
    "badgeEn": "Acadian Hydraulic Engineering · c. 1680–1750",
    "placeFr": "Bassin des Mines, Acadie · Nouvelle-Écosse",
    "placeEn": "Minas Basin, Acadia · Nova Scotia",
    "titleFr": "Les aboiteaux acadiens de Grand-Pré",
    "titleEn": "The Acadian Aboiteaux of Grand-Pré",
    "descFr": "Autour de 1680 sur les rives du bassin des Mines, les familles acadiennes choisissent de ne pas défricher la forêt rocheuse mais d'apprivoiser les marais salés. Armés de bêches ferrées à lame étroite, ils décou",
    "descEn": "Around 1680 along the shores of the Minas Basin, Acadian families chose not to clear the rocky forest, but rather to tame the salt marshes. Armed with narrow-bladed iron spades, they cut sods of clay intertwine",
    "poster": "S-82/S82-06-edification-collective-levees-mottes-tou.jpg",
    "slides": [
      "S-82/S82-09-transmission-vie-quotidienne-familles-ac.jpg"
    ]
  },
  {
    "id": "S-83",
    "slug": "grand-zimbabwe",
    "year": 1400,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Zimbabwe · v. 1400",
    "badgeEn": "Height of the Kingdom · 13th–15th Century",
    "placeFr": "Plateau de Masvingo · Zimbabwe",
    "placeEn": "Masvingo Plateau · Zimbabwe",
    "titleFr": "Grand Zimbabwe",
    "titleEn": "Great Zimbabwe",
    "descFr": "Entre le XIIe et le XVe siècle sur les hauts plateaux d'Afrique australe, une capitale prospère relie les mines d'or de l'intérieur aux ports swahilis de l'océan Indien. Ses maîtres maçons fendent les dômes nat",
    "descEn": "Between the 12th and 15th centuries on the high plateaus of southern Africa, a prosperous capital connected the interior gold mines to the Swahili ports of the Indian Ocean. Its master masons split natural gran",
    "poster": "S-83/S83-06-elevation-enceintes-monumentales-pierre.jpg",
    "slides": [
      "S-83/S83-08-commerce-perles-ceramiques-issues-reseau.jpg"
    ]
  },
  {
    "id": "S-84",
    "slug": "zigong",
    "year": 1835,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Sichuan, Chine · 1835",
    "badgeEn": "First 1,000m Drill · 1835",
    "placeFr": "Zigong, Sichuan · Chine",
    "placeEn": "Zigong, Sichuan · China",
    "titleFr": "Puits de sel et bambou de Zigong",
    "titleEn": "Zigong Salt and Bamboo Wells",
    "descFr": "Loin de tout océan dans la cuvette brumeuse du Sichuan, le sel vital gît sous près d'un kilomètre de roche dure. En 1835, le puits Shenhai atteint pour la première fois au monde 1 001 mètres de profondeur grâce",
    "descEn": "Far from any ocean in the misty Sichuan Basin, vital salt lies beneath nearly a kilometer of hard rock. In 1835, the Shenhai Well reached a depth of 1,001 meters for the first time in the world, thanks to a per",
    "poster": "S-84/S84-06-marchands-inspectent-production-sel-il-c.jpg",
    "slides": [
      "S-84/S84-06-marchands-inspectent-production-sel-il-c.jpg"
    ]
  },
  {
    "id": "S-85",
    "slug": "al-jazari",
    "year": 1206,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Diyarbakir, Türkiye · 1206",
    "badgeEn": "The Book of Knowledge of Ingenious Mechanical De",
    "placeFr": "Diyarbakır (ancienne Amid) · Anatolie",
    "placeEn": "Diyarbakır (historical Amid), Anatolia",
    "titleFr": "L’horloge à éléphant d’Al-Jazari",
    "titleEn": "Al-Jazari's Elephant Clock",
    "descFr": "En 1206 au palais artukide d'Amid, l'ingénieur Ismail al-Jazari achève son grand traité illustré de cinquante machines. Son chef-d'œuvre réunit l'éléphant indien, les dragons chinois, le phénix égyptien et le t",
    "descEn": "In 1206, at the Artuqid palace in Amid, the engineer Ismail al-Jazari completed his grand illustrated treatise featuring fifty machines. His masterpiece brought together an Indian elephant, Chinese dragons, an ",
    "poster": "S-85/S85-08-presentation-publique-horloge-elephant-c.jpg",
    "slides": [
      "S-85/S85-10-artisans-ouvriers-medievaux-se-reposent.jpg"
    ]
  },
  {
    "id": "S-87",
    "slug": "metepenagiag-barrages-saumon",
    "year": 1500,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Miramichi, Canada · v. 1500",
    "badgeEn": "Miramichi Valley (Mi'kma'ki), New Brunswick, c. ",
    "placeFr": "Metepenagiag (Red Bank), rivière Miramichi, Nouveau-Br",
    "placeEn": "Metepenagiag (Red Bank), Miramichi River, New Brunswic",
    "titleFr": "Metepenagiag et les barrages à saumon mi'kmaq",
    "titleEn": "Metepenagiag and Mi'kmaq Salmon Weirs",
    "descFr": "Ouvrir au ras de l'eau à la jonction des deux bras de la Miramichi, suivre l'entonnoir du barrage en pieux jusqu'aux claies de fumage et à l'intérieur du wigwam d'écorce.",
    "descEn": "Open at the water's edge at the junction of the two branches of the Miramichi, follow the funnel of the stake weir to the smoking racks and inside the bark wigwam.",
    "poster": "S-87/S87-06-fabrication-artisanale-outils-peche-trad.jpg",
    "slides": [
      "S-87/S87-06-fabrication-artisanale-outils-peche-trad.jpg"
    ]
  },
  {
    "id": "S-88",
    "slug": "portages-ecorce-wolastoq",
    "year": 1600,
    "dur": "01:20",
    "hasEn": 0,
    "badgeFr": "Wolastoq, Canada · v. 1600",
    "badgeEn": "Wolastoq (Saint John) River Basin, New Brunswick",
    "placeFr": "Grand-Sault (Malabeam) et vallée du Wolastoq, Nouveau-",
    "placeEn": "Grand Falls (Malabeam) and Wolastoq River Valley, New ",
    "titleFr": "Les portages d'écorce du Wolastoq",
    "titleEn": "The Birch Bark Portage Routes of the Wolastoq",
    "descFr": "Partir de la récolte printanière de l'écorce de bouleau blanc, suivre la couture aux racines d'épinette, puis accompagner une famille franchissant le grand portage de Grand-Sault.",
    "descEn": "Begin with the spring harvesting of white birch bark, follow the spruce root stitching, and then accompany a family crossing the grand portage at Grand Falls.",
    "poster": "S-88/S88-06-navigation-traditionnelle-canot-ecorce-b.jpg",
    "slides": [
      "S-88/S88-06-navigation-traditionnelle-canot-ecorce-b.jpg"
    ]
  },
  {
    "id": "S-89",
    "slug": "anse-meadows-forge",
    "year": 1021,
    "dur": "01:16",
    "hasEn": 0,
    "badgeFr": "Terre-Neuve · v. 1021",
    "badgeEn": "Northern tip of Newfoundland, Strait of Belle Is",
    "placeFr": "L'Anse aux Meadows, péninsule Great Northern, Terre-Ne",
    "placeEn": "L'Anse aux Meadows, Great Northern Peninsula, Newfound",
    "titleFr": "L'Anse aux Meadows · La forge de tourbe",
    "titleEn": "L'Anse aux Meadows · The Peat Forge",
    "descFr": "Partir d'un rivet de fer rouillé et d'une noix de caryer retrouvés dans la tourbe, reconstruire les maisons de mottes herbeuses, puis montrer la coulée du fer des marais.",
    "descEn": "Starting from a rusted iron rivet and a butternut found in the peat, reconstruct the sod houses, and then demonstrate the smelting of bog iron.",
    "poster": "S-89/S89-06-activites-quotidiennes-transformation-bo.jpg",
    "slides": [
      "S-89/S89-06-activites-quotidiennes-transformation-bo.jpg"
    ]
  },
  {
    "id": "S-90",
    "slug": "maisons-longues-wendat",
    "year": 1450,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Wendake (Ontario/Québec) · v. 1450–1600",
    "badgeEn": "Wendake (Huronia) and St. Lawrence Valley, Ontar",
    "placeFr": "Wendake (entre le lac Simcoe et la baie Georgienne), O",
    "placeEn": "Wendake (between Lake Simcoe and Georgian Bay), Ontari",
    "titleFr": "Maisons-longues wendat et agronomie des Trois Sœurs",
    "titleEn": "Wendat Longhouses and Three Sisters Agronomy",
    "descFr": "Franchir la triple palissade de pieux, traverser l'allée centrale enfumée d'une maison-longue de 35 mètres, puis sortir dans les champs de buttes des Trois Sœurs.",
    "descEn": "Pass through the triple wooden stake palisade, walk down the smoky central aisle of a thirty-five-meter longhouse, and emerge into the mound fields of the Three Sisters.",
    "poster": "S-90/S90-07-vie-sein-village-fortifie-s-organise.jpg",
    "slides": [
      "S-90/S90-01-construction-collective-maison-longue-re.jpg",
      "S-90/S90-08-agronomie-trois-surs-associe-harmonieuse.jpg"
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
    "placeFr": "Place-Royale, Basse-Ville de Québec, Québec, Canada",
    "placeEn": "Place-Royale, Lower Town of Quebec, Quebec, Canada",
    "titleFr": "L'Habitation de Québec face au premier hiver",
    "titleEn": "The Habitation of Quebec Facing Its First Winter",
    "descFr": "Ouvrir sur la planche gravée par Champlain en 1613, entrer dans la cour fermée sous la tempête de janvier, puis suivre la préparation de la décoction salvatrice d'annedda.",
    "descEn": "Open on the engraved plate by Champlain in 1613, enter the enclosed courtyard under the January storm, then follow the preparation of the life-saving decoction of annedda.",
    "poster": "S-91/S91-06-habitation-quebec-affrontant-son-premier.jpg",
    "slides": [
      "S-91/S91-03-ouvriers-erigeant-charpente-habitation-q.jpg"
    ]
  },
  {
    "id": "S-92",
    "slug": "forges-saint-maurice",
    "year": 1738,
    "dur": "01:24",
    "hasEn": 0,
    "badgeFr": "Vallée du Saint-Maurice · v. 1738–1760",
    "badgeEn": "Saint-Maurice River Valley, near Trois-Rivières,",
    "placeFr": "Forges du Saint-Maurice, Trois-Rivières, Québec, Canad",
    "placeEn": "Saint-Maurice Ironworks, Trois-Rivières, Quebec, Canad",
    "titleFr": "Les Forges du Saint-Maurice",
    "titleEn": "Saint-Maurice Ironworks",
    "descFr": "Suivre le minerai ramassé dans les marécages et le bois coupé en forêt jusqu'à la roue hydraulique abritée, puis assister à la coulée nocturne d'un poêle en fonte dans le sable.",
    "descEn": "Follow the ore gathered from the swamps and the wood cut in the forest to the sheltered waterwheel, then witness the nighttime casting of a cast-iron stove in the sand.",
    "poster": "S-92/S92-06-activite-intense-autour-haut-fourneau-pi.jpg",
    "slides": [
      "S-92/S92-10-travail-fer-interieur-atelier-forges-sai.jpg"
    ]
  },
  {
    "id": "S-93",
    "slug": "grand-portage-canots",
    "year": 1785,
    "dur": "01:35",
    "hasEn": 0,
    "badgeFr": "Lac Supérieur · v. 1785–1820",
    "badgeEn": "Northwest shore of Lake Superior and Canadian Sh",
    "placeFr": "Grand Portage / rivière Pigeon, côte nord-ouest du lac",
    "placeEn": "Grand Portage / Pigeon River, northwest coast of Lake ",
    "titleFr": "Grand Portage et les canots de maître",
    "titleEn": "Grand Portage and the Montreal Canoes",
    "descFr": "Peser un ballot standard de 90 livres, le charger dans un canot de maître de 36 pieds, puis gravir à pied les quatorze kilomètres escarpés du Grand Portage.",
    "descEn": "Weigh a standard ninety-pound bale, load it into a thirty-six-foot Montreal canoe, and then hike the fourteen steep kilometers of the Grand Portage.",
    "poster": "S-93/S93-06-homme-gravit-sentier-escarpe-grand-porta.jpg",
    "slides": [
      "S-93/S93-09-va-vient-canots-hommes-anime-greve.jpg"
    ]
  },
  {
    "id": "S-94",
    "slug": "head-smashed-in",
    "year": 1200,
    "dur": "01:17",
    "hasEn": 0,
    "badgeFr": "Piémont des Rocheuses, Alberta · v. 1200–1700",
    "badgeEn": "Rocky Mountain Foothills (Porcupine Hills), Albe",
    "placeFr": "Head-Smashed-In Buffalo Jump, près de Fort Macleod, Al",
    "placeEn": "Head-Smashed-In Buffalo Jump, near Fort Macleod, Alber",
    "titleFr": "Head-Smashed-In Buffalo Jump",
    "titleEn": "Head-Smashed-In Buffalo Jump",
    "descFr": "Partir du bassin de pâturage à l'aube, suivre les coureurs à pied le long des couloirs de cairns jusqu'à la rupture invisible de la falaise, puis descendre au camp de fabrication du pemmican.",
    "descEn": "Departing from the grazing basin at dawn, following runners on foot along the cairn corridors to the invisible break of the cliff, and then descending to the pemmican-making camp.",
    "poster": "S-94/S94-06-halte-chasseurs-leurs-travois-canins-pie.jpg",
    "slides": [
      "S-94/S94-08-traitement-viande-peaux-bison-sein-campe.jpg"
    ]
  },
  {
    "id": "S-95",
    "slug": "aisinai-pi-falaises",
    "year": 1000,
    "dur": "01:18",
    "hasEn": 0,
    "badgeFr": "Rivière Milk, Alberta · v. 1000–1750",
    "badgeEn": "Milk River Valley (Writing-on-Stone), Southern A",
    "placeFr": "Áísínai'pi (Writing-on-Stone), vallée de la rivière Mi",
    "placeEn": "Áísínai'pi (Writing-on-Stone), Milk River Valley, Albe",
    "titleFr": "Áísínai'pi · Les falaises gravées Niitsitapi",
    "titleEn": "Áísínai'pi · The Engraved Cliffs of the Niitsitapi",
    "descFr": "Suivre le méandre encaissé bordé de cheminées de fée face aux collines Sweetgrass, puis approcher à quelques centimètres du grès tendre où la pointe d'os trace un grand bouclier sacré.",
    "descEn": "Follow the deeply entrenched meander bordered by hoodoos facing the Sweetgrass Hills, then approach within centimeters of the soft sandstone where a bone point traces a large sacred shield.",
    "poster": "S-95/S95-06-artiste-niitsitapi-incise-profondement-p.jpg",
    "slides": [
      "S-95/S95-06-artiste-niitsitapi-incise-profondement-p.jpg"
    ]
  },
  {
    "id": "S-96",
    "slug": "batoche-charrettes-riviere",
    "year": 1875,
    "dur": "01:21",
    "hasEn": 0,
    "badgeFr": "Rivière Saskatchewan Sud, Saskatchewan · v. 1875",
    "badgeEn": "South Saskatchewan River Valley, Saskatchewan, c",
    "placeFr": "Batoche, rivière Saskatchewan Sud, Saskatchewan, Canad",
    "placeEn": "Batoche, South Saskatchewan River, Saskatchewan, Canad",
    "titleFr": "Batoche et les charrettes de la rivière Rouge",
    "titleEn": "Batoche and the Red River Carts",
    "descFr": "Partir de la rive de la Saskatchewan Sud pour lire l'alignement des lots riverains, entrer dans une maison en rondins blanchis à la chaux, puis démonter une roue en bois et cuir cru.",
    "descEn": "Set out from the banks of the South Saskatchewan to read the alignment of the river lots, enter a whitewashed log home, then dismantle a wood and rawhide wheel.",
    "poster": "S-96/S96-06-guides-familles-metis-capot-laine-ceintu.jpg",
    "slides": [
      "S-96/S96-06-guides-familles-metis-capot-laine-ceintu.jpg"
    ]
  },
  {
    "id": "S-97",
    "slug": "sgang-gwaay-grandes",
    "year": 1750,
    "dur": "01:19",
    "hasEn": 0,
    "badgeFr": "Haida Gwaii, Colombie-Britannique · v. 1750–1850",
    "badgeEn": "Anthony Island (SGang Gwaay), Haida Gwaii archip",
    "placeFr": "SGang Gwaay (Ninstints), sud de Haida Gwaii, Colombie-",
    "placeEn": "SGang Gwaay (Ninstints), southern Haida Gwaii, British",
    "titleFr": "SGang Gwaay · Grandes maisons de cèdre haïdas",
    "titleEn": "SGang Gwaay · Haida Monumental Cedar Houses",
    "descFr": "Arriver en pirogue de cèdre monoxyle dans l'anse abritée, longer la rangée monumentale de mâts et de pignons face à la mer, puis entrer autour du foyer encaissé un soir d'hiver.",
    "descEn": "Arriving by dugout cedar canoe in the sheltered cove, walking past the monumental row of poles and gable fronts facing the sea, and gathering around the sunken hearth on a winter evening.",
    "poster": "S-97/S97-07-village-sgang-gwaay-ile-anthony-montre.jpg",
    "slides": [
      "S-97/S97-09-femmes-haidas-faisant-secher-poisson-tis.jpg"
    ]
  }
];
window.PE_LATEST_EPISODES=EPS;
function isEn(){return typeof lang!=='undefined'&&lang==='en';}
function fmtYr(y,en){return y<0?(Math.abs(y)+(en?' BCE':' av. J.-C.')):String(y);}
function epFile(ep,en){return ep.dur==='09:00'?ep.slug+'/film-9min-fr.mp4?v=20261226':ep.slug+'/film-'+(en&&ep.hasEn?'en':'fr')+'.mp4?v=20261213c';}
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
    return '<article onclick="peOpenEpisode('+idx+')" class="pe-vcard group"><img width="640" height="360" loading="lazy" decoding="async" src="'+MS+ep.poster+'" alt="'+t.replace(/"/g,'&quot;')+'" class="pe-vmedia" loading="lazy" /><div class="pe-vshade"></div><div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10"><span class="px-2.5 py-1 rounded bg-[#140d08]/90 border border-[#dfc17b]/45 font-engraved text-[10px] uppercase tracking-widest text-[#f6e0b3] truncate max-w-[74%]">'+b+'</span><span class="px-2 py-0.5 rounded bg-[#140d08]/85 border border-[#dfc17b]/40 font-engraved text-[10px] font-bold text-[#dfc17b]">'+ep.dur+'</span></div><div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"><div class="w-14 h-14 rounded-full bg-[#140d08]/80 border-2 border-[#dfc17b] flex items-center justify-center text-[#fbf4e4] text-xl shadow-xl group-hover:scale-110 group-hover:bg-[#8b261d] transition-all">\u25b6</div></div><div class="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-2 z-10"><div class="font-engraved text-[11px] uppercase tracking-[0.18em] text-[#dfc17b]">'+p+' \u00b7 '+fmtYr(ep.year,en)+'</div><h3 class="font-editorial text-lg sm:text-xl font-bold text-[#fbf4e4] leading-snug">'+t+'</h3><p class="text-xs text-[#d6c5a9] line-clamp-2">'+d+'</p></div></article>';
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
  peCloseEpisode();var ep=EPS[i];if(!ep)return;if(ep.dur==='Codex'){location.href='escales/'+ep.slug+'/'+(isEn()?'?lang=en':'');return;}
  var en=isEn(),src=(location.protocol==='file:'?'../r2-upload/episodes/':R2)+epFile(ep,en),wrap=document.createElement('div');
  wrap.id='peEpModal';wrap.className='pe-vmod';wrap.onclick=function(ev){if(ev.target===wrap)peCloseEpisode();};
  wrap.innerHTML='<div class="pe-vstage grid grid-cols-1 md:grid-cols-12"><div id="peVpLeftCol" class="md:col-span-6 bg-[#070403] flex items-center justify-center p-3 sm:p-5 border-b md:border-b-0 md:border-r border-[#dfc17b]/25"><div id="peVpStageBox" class="pe-vp916 rounded-xl border border-[#dfc17b]/40 w-full max-w-[340px]"><video src="'+src+'" poster="'+MS+ep.poster+'" controls autoplay playsinline onloadedmetadata="peFitEpVideo(this)" onerror="peHandleVideoErr(this,'+i+')" class="w-full h-full object-cover"></video></div></div><div id="peVpRightCol" class="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-6 text-[#f7efe0]"><div class="space-y-4"><div class="flex items-center justify-between gap-2"><span class="px-2.5 py-1 rounded bg-[#26190f] border border-[#dfc17b]/45 font-engraved text-[10.5px] uppercase tracking-widest text-[#dfc17b]">'+(en?ep.badgeEn:ep.badgeFr)+'</span><button type="button" onclick="peCloseEpisode()" aria-label="Fermer" class="w-8 h-8 rounded-full bg-[#22160d] border border-[#dfc17b]/40 text-[#f5ecdc] hover:border-[#dfc17b] cursor-pointer">\u2715</button></div><p class="font-engraved text-xs uppercase tracking-[0.22em] text-[#cbbca4]">'+(en?ep.placeEn:ep.placeFr)+' \u00b7 '+fmtYr(ep.year,en)+'</p><h3 class="font-engraved text-2xl sm:text-3xl font-bold text-[#fbf4e4] leading-snug">'+(en?ep.titleEn:ep.titleFr)+'</h3><p class="font-editorial text-lg sm:text-xl text-[#e4d5bc] leading-relaxed">'+(en?ep.descEn:ep.descFr)+'</p></div><div class="pt-3 border-t border-[#dfc17b]/20 flex items-center justify-between text-[11px] font-engraved uppercase tracking-widest text-[#a89576]"><span>PLACE &amp; ERA \u00b7 '+ep.dur+'</span><button type="button" onclick="peCloseEpisode()" class="px-4 py-2 rounded bg-[#22160d] border border-[#dfc17b]/40 text-[#f6e0b3] hover:border-[#dfc17b] cursor-pointer">'+(en?'Close':'Fermer')+'</button></div></div></div>';
  document.body.appendChild(wrap);
};
var origQG=window.peQuizGlobe;
if(typeof origQG==='function'){window.peQuizGlobe=function(id){origQG(id);var g=byId('globeSection');[220,420,680].forEach(function(ms){setTimeout(function(){if(g)g.scrollIntoView({behavior:'smooth',block:'start'});},ms);});};}
document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#langBtnFr,#langBtnEn,#langBtn,[onclick*="setLanguage"],[onclick*="toggleLang"]'))setTimeout(window.peRenderEpisodes,60);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',window.peRenderEpisodes);else window.peRenderEpisodes();
})();
