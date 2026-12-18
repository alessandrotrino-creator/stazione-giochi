/* Gioco di Scienze: "Il Museo Sottosopra". Elenco dei capitoli e dei loro file.
   Per aggiungere un capitolo: aggiungere qui una voce (vedi README, "Come aggiungere un capitolo"). */
Piattaforma.gioco({
  id: "scienze",
  titolo: "gioco.scienze.titolo",
  materia: "gioco.scienze.materia",
  descrizione: "gioco.scienze.descr",
  /* grafica comune a tutti i capitoli del gioco */
  grafica: [
    "giochi/scienze/grafica/definizioni.js",
    "giochi/scienze/grafica/nina-viste.js",
    "giochi/scienze/grafica/oggetti.js",
    "giochi/scienze/grafica/sala-invertebrati.js"
  ],
  capitoli: [
    {
      id: "prova", anno: 2, numero: 0, titolo: "cap.scienze.prova", sempreAperto: true, durata: 10,
      file: [
        "giochi/scienze/capitoli/00-prova/stanza.js",
        "giochi/scienze/capitoli/00-prova/testi/it.js",
        "giochi/scienze/capitoli/00-prova/testi/en.js",
        "giochi/scienze/capitoli/00-prova/testi/fr.js",
        "giochi/scienze/capitoli/00-prova/testi/ar.js",
        "giochi/scienze/capitoli/00-prova/testi/es.js"
      ],
      /* per il riepilogo del docente */
      argomenti: ["corallo e cnidari (celenterati)"],
      errori: {
        "corallo-pietra": "Il corallo scambiato per una pietra",
        "corallo-vegetale": "Il corallo scambiato per una pianta"
      }
    },
    {
      id: "cap01", anno: 2, numero: 1, titolo: "cap.scienze.01", durata: 30,
      file: [
        "giochi/scienze/grafica/cap1-personaggi.js",
        "giochi/scienze/grafica/cap1-ritratti2.js",
        "giochi/scienze/grafica/cap1-oggetti2.js",
        "giochi/scienze/grafica/cap1-atrio.js",
        "giochi/scienze/grafica/cap1-serra.js",
        "giochi/scienze/grafica/cap1-insetti.js",
        "giochi/scienze/grafica/cap1-casse.js",
        "giochi/scienze/capitoli/01-invertebrati/capitolo.js",
        "giochi/scienze/capitoli/01-invertebrati/stanze/atrio.js",
        "giochi/scienze/capitoli/01-invertebrati/stanze/sala.js",
        "giochi/scienze/capitoli/01-invertebrati/stanze/serra.js",
        "giochi/scienze/capitoli/01-invertebrati/stanze/insetti.js",
        "giochi/scienze/capitoli/01-invertebrati/stanze/finale.js",
        "giochi/scienze/capitoli/01-invertebrati/testi/it.js",
        "giochi/scienze/capitoli/01-invertebrati/testi/en.js",
        "giochi/scienze/capitoli/01-invertebrati/testi/fr.js",
        "giochi/scienze/capitoli/01-invertebrati/testi/es.js",
        "giochi/scienze/capitoli/01-invertebrati/testi/ar.js"
      ],
      argomenti: ["invertebrati e vertebrati", "simmetria (raggiata, bilaterale, nessuna)", "riconoscere i gruppi di invertebrati da una descrizione", "poriferi", "cnidari e ciclo della medusa",
        "classi dei molluschi", "echinodermi", "vermi (platelminti, nematodi, anellidi)", "metamorfosi", "artropodi (insetti, aracnidi, crostacei, miriapodi)", "società degli insetti"],
      errori: {
        "p1-vertebrato": "Un vertebrato (passero o pesce) scambiato per invertebrato",
        "p1-simmetria": "Simmetria sbagliata (raggiata, bilaterale, nessuna)",
        "p1-descrizione": "Invertebrato messo sotto una descrizione che non è la sua",
        "p2-corallo-pietra": "Il corallo scambiato per una pietra",
        "p2-corallo-pianta": "Il corallo scambiato per una pianta",
        "p2-spugna-vegetale": "La spugna scambiata per un vegetale",
        "p2-spugna-fungo": "La spugna scambiata per un fungo",
        "p2-medusa-pesce": "La medusa scambiata per un pesce",
        "p2-medusa-plastica": "La medusa scambiata per un oggetto",
        "p2-ciclo-larva": "Ciclo della medusa: ordine sbagliato (larva)",
        "p2-ciclo-pesce": "Ciclo della medusa: dal polipo un pesce",
        "p2-ciclo-polipo": "Ciclo della medusa: la medusa torna subito polipo",
        "p2-ciclo-spugna": "Ciclo della medusa: confusione con le spugne",
        "p2-ciclo-medusa": "Ciclo della medusa: la larva diventa subito medusa",
        "p2-ciclo-stella": "Ciclo della medusa: confusione con gli echinodermi",
        "p4-verme-gasteropodi": "Il verme ad anelli messo tra i molluschi", "p4-verme-bivalvi": "Il verme ad anelli messo tra i molluschi", "p4-verme-cefalopodi": "Il verme ad anelli messo tra i molluschi", "p4-verme-echinodermi": "Il verme ad anelli messo tra gli echinodermi",
        "p4-polpo-gasteropodi": "Il polpo: classe dei molluschi sbagliata", "p4-polpo-bivalvi": "Il polpo: classe dei molluschi sbagliata", "p4-polpo-echinodermi": "Il polpo non riconosciuto come mollusco", "p4-polpo-anellidi": "Il polpo non riconosciuto come mollusco",
        "p4-riccio-gasteropodi": "Il riccio di mare scambiato per un mollusco", "p4-riccio-bivalvi": "Il riccio di mare scambiato per un mollusco", "p4-riccio-cefalopodi": "Il riccio di mare scambiato per un mollusco", "p4-riccio-anellidi": "Il riccio di mare scambiato per un anellide",
        "p5-metamorfosi": "Metamorfosi della farfalla: ordine sbagliato",
        "p5-formica-aracnidi": "La formica scambiata per un aracnide", "p5-formica-crostacei": "La formica scambiata per un crostaceo", "p5-formica-miriapodi": "La formica scambiata per un miriapode",
        "p5-ragno-insetti": "Il ragno scambiato per un insetto", "p5-ragno-crostacei": "Il ragno scambiato per un crostaceo", "p5-ragno-miriapodi": "Il ragno scambiato per un miriapode",
        "p5-granchio-insetti": "Il granchio scambiato per un insetto", "p5-granchio-aracnidi": "Il granchio scambiato per un aracnide", "p5-granchio-miriapodi": "Il granchio scambiato per un miriapode",
        "p5-millepiedi-insetti": "Il millepiedi scambiato per un insetto", "p5-millepiedi-aracnidi": "Il millepiedi scambiato per un aracnide", "p5-millepiedi-crostacei": "Il millepiedi scambiato per un crostaceo",
        "p6-vista": "Formiche: credono che si orientino con la vista", "p6-caso": "Formiche: credono che vadano a caso",
        "p7-1": "Duello finale: la spugna", "p7-2": "Duello finale: medusa e corallo", "p7-3": "Duello finale: i vermi", "p7-4": "Duello finale: il polpo", "p7-5": "Duello finale: la stella marina", "p7-6": "Duello finale: il ragno",
        "p3-platelminta": "Un platelminta (verme piatto) scelto per scavare il terreno",
        "p3-nematode": "Un nematode (verme cilindrico) scelto per scavare il terreno",
        "p4-chiocciola-bivalvi": "La chiocciola: classe dei molluschi sbagliata", "p4-chiocciola-cefalopodi": "La chiocciola: classe dei molluschi sbagliata", "p4-chiocciola-echinodermi": "La chiocciola non riconosciuta come mollusco", "p4-chiocciola-anellidi": "La chiocciola non riconosciuta come mollusco"
      }
    },
    {
      id: "cap02", anno: 2, numero: 2, titolo: "cap.scienze.02", durata: 30,
      file: [
        "giochi/scienze/capitoli/02-vertebrati/crediti.js",
        "giochi/scienze/capitoli/02-vertebrati/capitolo.js",
        "giochi/scienze/capitoli/02-vertebrati/stanze/atrio.js",
        "giochi/scienze/capitoli/02-vertebrati/stanze/acquario.js",
        "giochi/scienze/capitoli/02-vertebrati/stanze/stagno.js",
        "giochi/scienze/capitoli/02-vertebrati/stanze/voliera.js",
        "giochi/scienze/capitoli/02-vertebrati/stanze/mammiferi.js",
        "giochi/scienze/capitoli/02-vertebrati/stanze/finale.js",
        "giochi/scienze/capitoli/02-vertebrati/testi/it.js"
      ],
      argomenti: ["cordati, corda dorsale e colonna vertebrale", "le cinque classi dei vertebrati", "pesci ossei e cartilaginei, branchie, ampolle di Lorenzini, salmoni",
        "anfibi: respirazione cutanea, sacco vocale, classificazione", "rettili: ectotermia, autotomia della coda, classificazione",
        "uccelli: piume, ossa cave, pinguini", "mammiferi: latte, denti, monotremi, cetacei, ecolocalizzazione", "la conquista della terraferma"],
      errori: {
        "p1-corda-midollo": "Corda dorsale confusa con il midollo spinale", "p1-corda-vertebre": "Corda dorsale confusa con la colonna vertebrale", "p1-corda-muscolo": "Corda dorsale scambiata per un muscolo",
        "p1-raggi-pesci": "Radiografia del pesce non riconosciuta", "p1-raggi-anfibi": "Radiografia della rana non riconosciuta", "p1-raggi-rettili": "Radiografia della lucertola non riconosciuta",
        "p1-raggi-uccelli": "Radiografia dell'uccello non riconosciuta", "p1-raggi-mammiferi": "La mano umana non riconosciuta come mammifero",
        "p2-senso-linea": "Squalo: elettroricezione confusa con la linea laterale", "p2-senso-olfatto": "Squalo: elettroricezione confusa con l'olfatto", "p2-senso-vista": "Squalo: elettroricezione confusa con la vista",
        "p2-cartilaginei": "Pesci cartilaginei e ossei confusi", "p2-branchie-bolle": "Pesci: respirazione confusa con la vescica natatoria", "p2-branchie-polmoni": "Pesci: credono che abbiano i polmoni", "p2-branchie-pelle": "Pesci: credono che respirino con la pelle",
        "p2-pinne": "Celacanto: pinne lobate non trovate", "p2-salmoni-cibo": "Salmoni: risalita per il cibo", "p2-salmoni-freddo": "Salmoni: risalita per il freddo", "p2-salmoni-caso": "Salmoni: risalita a caso",
        "p3-pelle-branchie": "Rana adulta: credono che respiri con le branchie", "p3-pelle-sole": "Rana: pelle umida come protezione dal sole", "p3-pelle-beve": "Rana: credono che l'acqua la scaldi",
        "p3-sacco-aria": "Sacco vocale scambiato per una scorta d'aria", "p3-sacco-cibo": "Sacco vocale scambiato per una sacca del cibo", "p3-sacco-paura": "Sacco vocale confuso con il gonfiarsi per difesa",
        "p3-anfibi": "Anfibi e rettili confusi (cecilia, serpente…)",
        "p4-ectotermi-letargo": "Lucertola: confusione con il letargo", "p4-ectotermi-fame": "Lucertola: immobile per fame", "p4-ectotermi-endo": "Rettili creduti endotermi",
        "p4-coda-uguale": "Coda della lucertola: ricresce identica", "p4-coda-mai": "Coda della lucertola: non ricresce", "p4-coda-ossa": "Coda della lucertola: ricresce con vertebre",
        "p4-ittiosauro-pesce": "Ittiosauro creduto un pesce (bivio di classe)", "p4-ittiosauro-mammifero": "Ittiosauro creduto un mammifero (bivio di classe)", "p4-rettili": "Rettili e anfibi confusi",
        "p5-pinguini-freddo": "Pinguini: «al nord fa troppo freddo»", "p5-pinguini-migrano": "Pinguini: credono che migrino al nord", "p5-pinguini-estinti": "Pinguini: estinti al nord per gli orsi",
        "p5-uccelli-volare": "Uccelli: il volo creduto esclusivo", "p5-uccelli-uova": "Uccelli: le uova credute esclusive", "p5-uccelli-becco": "Uccelli: il becco creduto esclusivo",
        "p5-ossa-tutti": "Ossa cave credute di tutti gli uccelli", "p5-ossa-vuote": "Ossa cave spiegate con la vecchiaia", "p5-ossa-piume": "Peso dell'uccello retto dalle piume", "p5-squame": "Squame sulle zampe non trovate",
        "p6-denti-carnivoro": "Denti del carnivoro non riconosciuti", "p6-denti-erbivoro": "Denti dell'erbivoro non riconosciuti", "p6-denti-roditore": "Denti del roditore non riconosciuti",
        "p6-mammiferi-vivipari": "Mammiferi: «tutti partoriscono»", "p6-mammiferi-terra": "Mammiferi: «tutti sulla terraferma»", "p6-mammiferi-denti": "Mammiferi: «tutti hanno i denti»",
        "p6-ornitorinco-uccello": "Ornitorinco creduto un uccello", "p6-ornitorinco-rettile": "Ornitorinco creduto un rettile", "p6-ornitorinco-anfibio": "Ornitorinco creduto un anfibio",
        "p6-balena-branchie": "Balena: credono che abbia le branchie", "p6-balena-acqua": "Balena: il soffio creduto acqua bevuta", "p6-balena-caldo": "Balena: creduta a sangue freddo", "p6-lunghezza": "Balena e vetrine: divisione sbagliata",
        "p6-capelli-si": "Pipistrelli nei capelli: creduto vero (bivio di classe)", "p6-capelli-lunghi": "Pipistrelli nei capelli lunghi (bivio di classe)",
        "p6-eco-buio": "Pipistrelli: credono che vedano al buio", "p6-eco-odore": "Pipistrelli: credono che usino l'olfatto", "p6-eco-antenne": "Pipistrelli: credono che ricordino a memoria",
        "p7-ordine-pesci": "Albero della Vita: pesci sul ramo sbagliato", "p7-ordine-anfibi": "Albero della Vita: anfibi sul ramo sbagliato", "p7-ordine-rettili": "Albero della Vita: rettili sul ramo sbagliato",
        "p7-ordine-uccelli": "Albero della Vita: uccelli sul ramo sbagliato", "p7-ordine-mammiferi": "Albero della Vita: mammiferi sul ramo sbagliato",
        "p3-ciclo": "Metamorfosi della rana: fasi in ordine sbagliato", "p4-scheletro": "Scheletro dell'ittiosauro: osso al posto sbagliato",
        "p2-classi": "Pesci: agnati, cartilaginei e ossei confusi", "p2-ossei": "Pesci ossei: non sanno cosa li distingue (opercolo, vescica)",
        "p3-classi": "Anfibi: anuri, urodeli e apodi confusi", "p3-rospo": "Rana e rospo: rapporto non capito",
        "p4-classi": "Rettili: squamati, cheloni, loricati e rincocefali confusi", "p4-orbettino": "Orbettino creduto un serpente o altro",
        "p6-gruppi": "Mammiferi: monotremi, marsupiali e placentati confusi", "p6-ordini": "Mammiferi: ordini dei placentati confusi",
        "p6-coniglio": "Coniglio creduto un roditore", "p6-felidi": "Carnivori: famiglie (canidi, felidi…) confuse",
        "p7-vivente-copia": "Fossile vivente: creduto un fossile restaurato", "p7-vivente-uguale": "Fossile vivente: creduto identico agli antenati", "p7-vivente-antenato": "Fossile vivente: creduto antenato dei quadrupedi"
      }
    }
  ]
});
