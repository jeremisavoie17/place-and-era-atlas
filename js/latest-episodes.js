/* PLACE & ERA - CINEMATHEQUE VERTICALE R2 ADAPTATIVE (20 EPISODES) */
(function(){
var R2='https://pub-42029c87415541e0b48a89ccfd2fa475.r2.dev/episodes/',MS='media/sujets/',kbTimer=null,showAll=false;
var EPS=[
  {
    "id": "EP-01",
    "slug": "villa-deste",
    "year": 1550,
    "dur": "01:54",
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
      "EP-01/EP01-02-cardinal-commanditaire-contemple-paysage.jpg",
      "EP-01/EP01-03-cette-medaille-bronze-commemore-cardinal.jpg"
    ]
  },
  {
    "id": "S-105",
    "slug": "grands-chantiers-navals",
    "year": 1855,
    "dur": "01:44",
    "hasEn": 0,
    "badgeFr": "Nouveau-Brunswick · v. 1855",
    "badgeEn": "New Brunswick · c. 1855",
    "placeFr": "Miramichi, Baie des Chaleurs & Saint-Jean",
    "placeEn": "Miramichi, Chaleur Bay & Saint John, NB",
    "titleFr": "Les grands chantiers navals en bois du Nouveau-Brunswick",
    "titleEn": "Great Wooden Shipyards of New Brunswick",
    "descFr": "Au XIXe siècle, sur les rives de la Miramichi, de la baie des Chaleurs et de Saint-Jean, les charpentiers cintrent l’épinette à la vapeur et chevillent le mélèze pour lancer parmi les plus rapides trois-mâts du monde.",
    "descEn": "In 19th-century New Brunswick, master shipwrights steam-bent spruce planking onto natural hackmatack knees to launch world-renowned wooden tall ships.",
    "poster": "S-105/S105-07-grand-trois-mats-carre-bois-nouveau.jpg",
    "slides": [
      "S-105/S105-07-grand-trois-mats-carre-bois-nouveau.jpg",
      "S-105/S105-01-estuaire-forestier-nouveau-brunswick-185.jpg",
      "S-105/S105-02-maitre-architecte-naval-saint-jean-verif.jpg"
    ]
  },
  {
    "id": "S-99",
    "slug": "ile-sainte-croix",
    "year": 1605,
    "dur": "01:43",
    "hasEn": 0,
    "badgeFr": "Acadie · 1604–1607",
    "badgeEn": "Acadia · 1604–1607",
    "placeFr": "Île Sainte-Croix & Port-Royal",
    "placeEn": "St. Croix Island & Port-Royal",
    "titleFr": "Île Sainte-Croix et l’Habitation de Port-Royal",
    "titleEn": "St. Croix Island & the Port-Royal Habitation",
    "descFr": "Après le terrible hiver glacial de 1604 sur l’île Sainte-Croix, les pionniers bâtissent en 1605 l’Habitation en bois de Port-Royal grâce à l’alliance vitale du chef mi’kmaq Membertou.",
    "descEn": "Following the brutal winter of 1604 on St. Croix Island, pioneers raised the timber Habitation at Port-Royal in 1605 in vital alliance with Mi'kmaq Grand Chief Membertou.",
    "poster": "S-99/S99-11-instruments-navigation-cartographie-anci.jpg",
    "slides": [
      "S-99/S99-11-instruments-navigation-cartographie-anci.jpg",
      "S-99/S99-01-etablissement-cotier-acadie-primitive-mo.jpg",
      "S-99/S99-02-rencontre-entre-colons-europeens-chefs-a.jpg"
    ]
  },
  {
    "id": "S-110",
    "slug": "ur-babylone-calame",
    "year": -1750,
    "dur": "01:41",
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
      "S-110/S110-01-plaine-alluviale-leuphrate-2050-av-j.jpg",
      "S-110/S110-02-roi-hammurabi-babylone-v-1750-av.jpg"
    ]
  },
  {
    "id": "S-111",
    "slug": "athenes-kleroterion-machine",
    "year": -350,
    "dur": "01:43",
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
    "dur": "01:47",
    "hasEn": 0,
    "badgeFr": "Acadie · XVIIᵉ–XVIIIᵉ s.",
    "badgeEn": "Acadia · 17th–18th c.",
    "placeFr": "Grand-Pré",
    "placeEn": "Grand-Pré, Nova Scotia",
    "titleFr": "Les aboiteaux acadiens de Grand-Pré",
    "titleEn": "Acadian Aboiteaux of Grand-Pré",
    "descFr": "Dans la baie de Fundy, les marées montent de plus de douze mètres deux fois par jour. Pour gagner des terres fertiles sur l’océan, les Acadiens dressent des digues d’argile percées d’un conduit en bois à clapet battant : l’aboiteau.",
    "descEn": "In the Bay of Fundy, Acadian settlers engineered earthen dykes and wooden clapper valves that drained salt marshes at low tide while holding back giant ocean tides.",
    "poster": "S-82/S82-07-ecoulement-controle-eau-douce-aboiteau-b.jpg",
    "slides": [
      "S-82/S82-07-ecoulement-controle-eau-douce-aboiteau-b.jpg",
      "S-82/S82-01-acheminement-materiaux-charrettes-barque.jpg",
      "S-82/S82-02-installation-minutieuse-ponceau-bois-mot.jpg"
    ]
  },
  {
    "id": "EP-02",
    "slug": "rani-ki-vav",
    "year": 1063,
    "dur": "02:01",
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
      "EP-02/EP02-04-commanditaires-architectes-discutant-pla.jpg",
      "EP-02/EP02-05-reine-commanditaire-inspectant-avancemen.jpg"
    ]
  },
  {
    "id": "PE-RB-001",
    "slug": "red-bay",
    "year": 1550,
    "dur": "02:02",
    "hasEn": 0,
    "badgeFr": "Labrador basque · XVIᵉ s.",
    "badgeEn": "Labrador · 16th Century",
    "placeFr": "Red Bay et Saddle Island",
    "placeEn": "Red Bay & Saddle Island",
    "titleFr": "Red Bay · La lumière en baril",
    "titleEn": "Red Bay: Whale Oil Across the Atlantic",
    "descFr": "Chaque été vers quinze cent soixante-cinq, des centaines de marins basques traversent l'Atlantique Nord sur leurs galions pour chasser la baleine boréale dans le détroit de Belle-Isle.",
    "descEn": "Every summer around 1565, Basque mariners crossed the North Atlantic to render whale oil in stone ovens along the icy Strait of Belle Isle.",
    "poster": "PE-RB-001/PERB001-12-station-baleiniere-basque-red-bay-ou.jpg",
    "slides": [
      "PE-RB-001/PERB001-12-station-baleiniere-basque-red-bay-ou.jpg",
      "PE-RB-001/PERB001-01-armateur-basque-son-scribe-comptabilisen.jpg",
      "PE-RB-001/PERB001-02-tonnelier-basque-ajuste-cercles-baril-ch.jpg"
    ]
  },
  {
    "id": "S-86",
    "slug": "louisbourg",
    "year": 1740,
    "dur": "02:03",
    "hasEn": 0,
    "badgeFr": "Île Royale · Hiver 1740",
    "badgeEn": "Cape Breton · Winter 1740",
    "placeFr": "Louisbourg",
    "placeEn": "Fortress of Louisbourg",
    "titleFr": "La forteresse de Louisbourg en hiver",
    "titleEn": "Fortress of Louisbourg in Winter",
    "descFr": "Vers dix-sept cent quarante, sur l'Île Royale au Cap-Breton, la banquise referme le port de Louisbourg pendant des mois, isolant pêcheurs, marchands et soldats des Compagnies franches.",
    "descEn": "Facing Atlantic blizzards and sea ice, the fortified port of Louisbourg sustained garrison soldiers, shipwrights, and families behind monumental stone ramparts.",
    "poster": "S-86/S86-04-sentinelle-francaise-faction-remparts-lo.jpg",
    "slides": [
      "S-86/S86-04-sentinelle-francaise-faction-remparts-lo.jpg",
      "S-86/S86-01-charpentiers-marine-travaillant-bois-ext.jpg",
      "S-86/S86-02-boulangers-roi-enfournant-pain-quotidien.jpg"
    ]
  },
  {
    "id": "S-03",
    "slug": "ani",
    "year": 1050,
    "dur": "02:00",
    "hasEn": 0,
    "badgeFr": "Arménie Bagratide · Xᵉ–XIᵉ s.",
    "badgeEn": "Armenia · 10th–11th c.",
    "placeFr": "Ani",
    "placeEn": "Ani, Akhurian Gorge",
    "titleFr": "Ani",
    "titleEn": "Ani: City of a Thousand Churches on the Silk Road",
    "descFr": "Au tournant de l'an mil, sur un plateau volcanique défendu par les gorges de l'Akhourian, les rois bagratides d'Arménie font d'Ani un carrefour caravanier rivalisant avec Constantinople et Bagdad.",
    "descEn": "At the turn of the year 1000, Bagratid rulers and architect Trdat raised seismic-resistant volcanic tuff vaults and double ramparts above a deep frontier canyon.",
    "poster": "S-03/S03-07-cite-ani-s-etale-son-plateau.jpg",
    "slides": [
      "S-03/S03-07-cite-ani-s-etale-son-plateau.jpg",
      "S-03/S03-01-artisans-travaillent-echafaudage-bois-or.jpg",
      "S-03/S03-02-extraction-tuf-volcanique-carrieres-proc.jpg"
    ]
  },
  {
    "id": "S-05",
    "slug": "cahokia",
    "year": 1150,
    "dur": "02:02",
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
    "dur": "01:58",
    "hasEn": 0,
    "badgeFr": "Dynastie Saudeleur · XIIIᵉ s.",
    "badgeEn": "Micronesia · 13th c.",
    "placeFr": "Nan Madol",
    "placeEn": "Pohnpei Reef, Pacific",
    "titleFr": "Nan Madol",
    "titleEn": "Nan Madol: A Hundred Basalt Islets Upon a Coral Reef",
    "descFr": "Au large de Pohnpei, entre le douzième et le quinzième siècle, la dynastie Saudeleur érige Nan Madol directement sur un récif corallien parcouru par les marées.",
    "descEn": "Along Pohnpei’s coral reef, Saudeleur builders stacked monumental prismatic basalt columns to raise a lagoon city linked by tidal canals.",
    "poster": "S-04/S04-09-vue-generale-restituant-venise-pacifique.jpg",
    "slides": [
      "S-04/S04-09-vue-generale-restituant-venise-pacifique.jpg",
      "S-04/S04-02-representation-schematique-profil-bathym.jpg",
      "S-04/S04-04-scene-chantier-montrant-transport-materi.jpg"
    ]
  },
  {
    "id": "S-14",
    "slug": "skara-brae",
    "year": -3180,
    "dur": "01:58",
    "hasEn": 0,
    "badgeFr": "Néolithique · v. 3180 av. J.-C.",
    "badgeEn": "Scotland · Neolithic",
    "placeFr": "Skara Brae",
    "placeEn": "Bay of Skaill, Orkney",
    "titleFr": "Skara Brae",
    "titleEn": "Skara Brae: Five Thousand Years Sheltered From Northern Gales",
    "descFr": "Aux Orcades, vers trois mille avant notre ère, les familles néolithiques de Skara Brae encastrent leurs maisons de dalles sèches sous un tertre isolant de tourbe et de cendres.",
    "descEn": "Older than the Great Pyramids, this Orkney Neolithic village linked sunken stone homes via roofed passages complete with stone beds and hearths.",
    "poster": "S-14/S14-07-interieur-habitation-neolithique-revele.jpg",
    "slides": [
      "S-14/S14-07-interieur-habitation-neolithique-revele.jpg",
      "S-14/S14-01-vue-schematique-implantation-generale-vi.jpg",
      "S-14/S14-02-sentier-dalles-pierre-serpente-long-habi.jpg"
    ]
  },
  {
    "id": "S-80",
    "slug": "shibam",
    "year": 1550,
    "dur": "02:02",
    "hasEn": 0,
    "badgeFr": "Hadramaout · XVIᵉ s.",
    "badgeEn": "Hadramawt · 16th Century",
    "placeFr": "Shibam",
    "placeEn": "Shibam, Yemen",
    "titleFr": "Shibam",
    "titleEn": "Shibam: Mudbrick Skyscrapers of the Desert",
    "descFr": "Au seizième siècle, dans la vallée de l'Hadramaout au Yémen, la cité fortifiée de Shibam élève près de cinq cents maisons-tours pour protéger ses habitants des crues et des raids.",
    "descEn": "In the Hadramawt Valley, master masons raised five hundred seven-story sun-dried mudbrick tower houses sealed with gleaming white lime plaster.",
    "poster": "S-80/S80-06-scene-vie-familiale-quotidienne-interieu.jpg",
    "slides": [
      "S-80/S80-06-scene-vie-familiale-quotidienne-interieu.jpg",
      "S-80/S80-01-fabrication-artisanale-traditionnelle-br.jpg",
      "S-80/S80-02-application-minutieuse-enduit-protecteur.jpg"
    ]
  },
  {
    "id": "S-83",
    "slug": "grand-zimbabwe",
    "year": 1450,
    "dur": "02:03",
    "hasEn": 0,
    "badgeFr": "Royaume shona · XIIIᵉ–XVᵉ s.",
    "badgeEn": "Shona Kingdom · 13th–15th c.",
    "placeFr": "Grand Zimbabwe",
    "placeEn": "Great Zimbabwe",
    "titleFr": "Grand Zimbabwe",
    "titleEn": "Great Zimbabwe: Monumental Granite Without Mortar",
    "descFr": "Entre le onzième et le quinzième siècle, Grand Zimbabwe rayonne comme capitale royale et marchande des communautés Shona, reliée aux comptoirs de l'océan Indien.",
    "descEn": "Across southern Africa’s high plateau, Shona stonecutters split and stacked nearly a million granite blocks without a drop of mortar.",
    "poster": "S-83/S83-07-vie-quotidienne-cur-enceinte-royale-entr.jpg",
    "slides": [
      "S-83/S83-07-vie-quotidienne-cur-enceinte-royale-entr.jpg",
      "S-83/S83-01-technique-ancestrale-fissuration-thermiq.jpg",
      "S-83/S83-02-elevation-enceintes-monumentales-pierre.jpg"
    ]
  },
  {
    "id": "S-84",
    "slug": "zigong",
    "year": 1835,
    "dur": "02:05",
    "hasEn": 0,
    "badgeFr": "Chine des Qing · 1835",
    "badgeEn": "Qing China · 1835",
    "placeFr": "Zigong",
    "placeEn": "Zigong, Sichuan",
    "titleFr": "Puits de sel et pipelines en bambou de Zigong",
    "titleEn": "Zigong: Thousand-Meter Wells & Bamboo Pipelines",
    "descFr": "En dix-huit cent trente-cinq, à Zigong dans le Sichuan, le puits Shenhai franchit pour la première fois au monde le cap des mille mètres de profondeur sous un derrick de sapin ligaturé.",
    "descEn": "In 1835, Sichuan drillers reached brine and natural gas a kilometer underground using bamboo derricks and sealed bamboo pipelines.",
    "poster": "S-84/S84-09-famille-artisans-participe-taches-evapor.jpg",
    "slides": [
      "S-84/S84-09-famille-artisans-participe-taches-evapor.jpg",
      "S-84/S84-01-marchands-inspectent-production-sel-il-c.jpg",
      "S-84/S84-02-artisans-sichuan-fabriquent-canalisation.jpg"
    ]
  },
  {
    "id": "S-85",
    "slug": "al-jazari",
    "year": 1206,
    "dur": "02:04",
    "hasEn": 0,
    "badgeFr": "Anatolie artuqide · 1206",
    "badgeEn": "Artuqid Anatolia · 1206",
    "placeFr": "Diyarbakir (ancienne Amid)",
    "placeEn": "Diyarbakir",
    "titleFr": "L’horloge à éléphant d’Al-Jazari",
    "titleEn": "Al-Jazari’s Elephant Water Clock",
    "descFr": "À Amid, en Haute-Mésopotamie, l'ingénieur Badi al-Zaman al-Jazari conçoit pour la cour artuqide un automate monumental réunissant éléphant indien, dragons chinois et phénix.",
    "descEn": "In 1206, engineer Al-Jazari united Indian, Greek, Egyptian, and Chinese traditions in a self-resetting hydraulic automaton clock.",
    "poster": "S-85/S85-07-horloge-elephant-al-jazari-chef-uvre.jpg",
    "slides": [
      "S-85/S85-07-horloge-elephant-al-jazari-chef-uvre.jpg",
      "S-85/S85-01-imposantes-murailles-fortifiees-diyarbak.jpg",
      "S-85/S85-02-savant-al-jazari-trace-plans-detailles.jpg"
    ]
  },
  {
    "id": "S-06",
    "slug": "phare-tevennec",
    "year": 1875,
    "dur": "02:01",
    "hasEn": 0,
    "badgeFr": "Bretagne · 1875–1910",
    "badgeEn": "Brittany · 1875–1910",
    "placeFr": "Îlot de Tévennec",
    "placeEn": "Tévennec Islet, Raz de Sein",
    "titleFr": "Le phare de Tévennec",
    "titleEn": "Tévennec Lighthouse Amid Atlantic Gales",
    "descFr": "Allumé en dix-huit cent soixante-quinze au nord du redoutable raz de Sein, Tévennec se dresse sur un écueil sans arbre ni port où les tempêtes déferlent parfois par-dessus le toit.",
    "descEn": "Perched on a wave-battered reef off Brittany, keepers endured isolation and towering equinox storms to guard one of Europe’s fiercest straits.",
    "poster": "S-06/S06-04-gardien-entretient-minutieusement-prisme.jpg",
    "slides": [
      "S-06/S06-04-gardien-entretient-minutieusement-prisme.jpg",
      "S-06/S06-01-emplacement-isole-hostile-choisi-eriger.jpg",
      "S-06/S06-02-construction-acharnee-fondations-phare-s.jpg"
    ]
  },
  {
    "id": "S-51",
    "slug": "oracle-delphes",
    "year": -550,
    "dur": "01:58",
    "hasEn": 0,
    "badgeFr": "Grèce classique · VIᵉ–IVᵉ s. av. J.-C.",
    "badgeEn": "Classical Greece · 6th–4th c. BCE",
    "placeFr": "Sanctuaire d'Apollon à Delphes",
    "placeEn": "Sanctuary of Delphi",
    "titleFr": "Oracle de Delphes",
    "titleEn": "Sanctuary and Oracle of Delphi",
    "descFr": "Du sixième au quatrième siècle avant notre ère, cités rivales, marins et souverains gravissent la Voie Sacrée en lacets de Delphes, considérée comme l'Omphalos, le centre du monde.",
    "descEn": "Clinging to the slopes of Mount Parnassus, Greek architects terraced limestone retaining walls up to Apollo’s temple where the Pythia delivered her prophecies.",
    "poster": "S-51/S51-04-pythie-inspiree-vapeurs-sacrees-rendant.jpg",
    "slides": [
      "S-51/S51-04-pythie-inspiree-vapeurs-sacrees-rendant.jpg",
      "S-51/S51-01-tailleurs-pierre-antiques-assemblant-blo.jpg",
      "S-51/S51-02-artisans-grecs-martelant-offrandes-votiv.jpg"
    ]
  },
  {
    "id": "S-30",
    "slug": "constantinople-1453",
    "year": 1453,
    "dur": "01:59",
    "hasEn": 0,
    "badgeFr": "Basculement · Printemps 1453",
    "badgeEn": "Spring 1453",
    "placeFr": "Murailles théodosiennes et Corne d’Or",
    "placeEn": "Theodosian Walls, Constantinople",
    "titleFr": "Chute de Constantinople",
    "titleEn": "1453: The Walls of Constantinople",
    "descFr": "Bâties au cinquième siècle, les murailles théodosiennes alternent calcaire blanc et lits de briques rouges parasismiques sur trois lignes de défense, tandis qu'une lourde chaîne de fer verrouille la Corne d'Or.",
    "descEn": "For a thousand years, triple concentric land walls and harbour chains defended Constantinople until giant bronze siege bombards reshaped warfare in 1453.",
    "poster": "S-30/S30-08-puissantes-murailles-theodosiennes-leurs.jpg",
    "slides": [
      "S-30/S30-08-puissantes-murailles-theodosiennes-leurs.jpg",
      "S-30/S30-01-fabrication-terrain-boulets-pierre-spher.jpg",
      "S-30/S30-02-mise-position-colossale-bombarde-bronze.jpg"
    ]
  }
];
window.PE_LATEST_EPISODES=EPS;
function isEn(){return typeof lang!=='undefined'&&lang==='en';}
function fmtYr(y,en){return y<0?(Math.abs(y)+(en?' BCE':' av. J.-C.')):String(y);}
function epFile(ep,en){return ep.slug+'/film-'+(en&&ep.hasEn?'en':'fr')+'.mp4?v=20261219002753';}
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
