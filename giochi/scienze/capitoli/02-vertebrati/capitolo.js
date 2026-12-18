/* =====================================================================
   Gioco di Scienze · CAPITOLO 2 · "La notte del fossile vivente" (gli animali vertebrati)
   Primo capitolo con la grafica DIPINTA (immagini generate e scontornate, cartella img/),
   foto vere da archivi liberi (cartella foto/, crediti in crediti.js) e suoni da file (suoni/).
   Le stanze sono in file separati (stanze/*.js), i testi in testi/<lingua>.js.
   Percorso: atrio → acquario → (fermata) stagno → voliera → mammiferi → finale nell'atrio.
   ===================================================================== */
var Cap2 = {
  CARTELLA: "giochi/scienze/capitoli/02-vertebrati/",
  img: function (nome) { return Cap2.CARTELLA + "img/" + nome; },
  foto: function (nome) { return Cap2.CARTELLA + "foto/" + nome + ".webp"; },
  /* un'immagine dipinta appoggiata nella scena (ritratti, teche, animali) */
  figura: function (src) { return '<img src="' + src + '" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block">'; },
  /* credito breve sotto una foto (quello completo è nel quaderno) */
  CREDITI: {
    "x-pesce": "Sandra Raredon, Smithsonian · pubblico dominio", "x-rana": "J. Green e J. H. Gardiner, 1897 · pubblico dominio",
    "x-lucertola": "J. M. Eder ed E. Valenta, 1896 · CC0", "x-uccello": "W. H. Meadowcroft, 1896 · pubblico dominio",
    "x-mano": "Wilhelm Röntgen, 1895 · pubblico dominio", "squalo": "Charles J. Sharp · CC BY-SA 4.0", "manta": "Arturo de Frias Marques · CC BY-SA 4.0",
    "cavalluccio": "Brian Gratwicke · CC BY 2.0", "salmone": "Ron Shawley · CC BY 3.0", "celacanto-vivo": "Bruce A. S. Henderson · CC BY 4.0",
    "celacanto-esemplare": "Jaffacity · CC0", "courtenay-latimer": "autore ignoto, 1938 · pubblico dominio",
    "rana-sacco0": "JulianAlper · CC BY-SA 4.0", "rana-sacco1": "JulianAlper · CC BY-SA 4.0", "rana-sacco2": "JulianAlper · CC BY-SA 4.0",
    "girino": "Viridiflavus · CC BY-SA 3.0", "girino-zampe": "USFWS · pubblico dominio", "ranocchio": "USFWS · pubblico dominio",
    "raganella": "Benny Trapp · CC BY-SA 3.0", "salamandra": "Didier Descouens · CC BY-SA 4.0", "cecilia": "Brian Gratwicke · CC BY 2.0",
    "coda-lucertola": "Metatron · CC BY-SA 3.0", "serpente": "LiquidGhoul · CC BY-SA 3.0", "coccodrillo": "safaritravelplus · CC0",
    "testuggine": "Delta3051 · CC BY-SA 4.0", "ittiosauro": "Everard Home, 1814 · pubblico dominio", "anning": "attribuito a «Mr. Grey» · pubblico dominio",
    "archaeopteryx": "H. Raab · CC BY-SA 3.0", "zampa-gallina": "AnnaLebedeva1998 · CC BY 4.0", "pinguino-imperatore": "Ian Duffy · CC BY 2.0",
    "pinguino-galapagos": "Ingvild Riska · CC BY 4.0", "orso-polare": "Alan Wilson · CC BY-SA 3.0", "osso-uccello": "Josef Reischig · CC BY-SA 3.0",
    "huxley": "Lock & Whitfield, Wellcome Collection · CC BY 4.0", "cranio-cane": "Auckland Museum · CC BY 4.0", "cranio-cavallo": "Montanabw · CC BY-SA 4.0",
    "cranio-ratto": "BenChance · CC BY-SA 4.0", "ornitorinco": "Charles J. Sharp · CC BY-SA 4.0", "balena-soffio": "National Park Service · pubblico dominio",
    "pipistrello": "Bobjgalindo · CC BY 4.0", "mustiolo": "Trebol-a · CC BY-SA 3.0", "spallanzani": "Rijksmuseum · CC0", "shaw": "autore ignoto · pubblico dominio",
    "lampreda": "Fernando Losada Rodríguez · CC BY-SA 4.0",
    "razza": "Hans Hillewaert · CC BY-SA 4.0",
    "rospo": "Tythatguy1312 · CC BY-SA 4.0",
    "tritone": "Rainer Theuer · pubblico dominio",
    "geco": "Charles J. Sharp · CC BY-SA 4.0",
    "camaleonte": "Charles J. Sharp · CC BY-SA 4.0",
    "vipera": "Bernard DUPONT from FRANCE · CC BY-SA 2.0",
    "biscia": "Charles J. Sharp · CC BY-SA 4.0",
    "orbettino": "Petar Milošević · CC BY-SA 4.0",
    "tartaruga-marina": "ukanda · CC BY 2.0",
    "alligatore": "Postdlf · CC BY-SA 3.0",
    "tuatara": "Sid Mosdell from New Zealand · CC BY 2.0",
    "lucertola": "Mariomassone · CC BY-SA 4.0",
    "echidna": "Charles J. Sharp · CC BY-SA 4.0",
    "canguro": "H. Zell · CC BY-SA 3.0",
    "koala": "Diliff · CC BY-SA 3.0",
    "scoiattolo": "Peter Trimming · CC BY 2.0",
    "castoro": "Per Harald Olsen · CC BY-SA 3.0",
    "lepre": "Nagusb · CC BY-SA 4.0",
    "coniglio": "euqirneto · CC BY 4.0",
    "riccio": "Jörg Hempel · CC BY-SA 2.0 de",
    "talpa": "bristolian · CC BY 4.0",
    "lupo": "Eye Am Didier · CC BY 2.0",
    "volpe": "ClaudiaTen · CC BY-SA 4.0",
    "lince": "Aconcagua (talk) · CC BY-SA 3.0",
    "orso": "Yathin S Krishnappa · CC BY-SA 3.0",
    "tasso": "Charles J. Sharp · CC BY-SA 4.0",
    "delfino": "NASA · pubblico dominio",
    "cervo": "Lviatour · CC BY-SA 3.0",
    "cinghiale": "Valentin Panzirsch · CC BY-SA 3.0 at",
    "cavallo": "Claudia Feh · CC BY-SA 4.0",
    "rinoceronte": "Giles Laurent · CC BY-SA 4.0",
    "elefante": "Giles Laurent · CC BY-SA 4.0",
    "scimpanze": "Giles Laurent · CC BY-SA 4.0"
  },
  /* una foto vera con il suo credito: per m.foto, m.scegliFoto, m.trovaDettaglio */
  f: function (nome, extra) {
    var o = { src: Cap2.foto(nome), credito: Cap2.CREDITI[nome] || "" };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  },
  /* chi dà gli aiuti: Gamberto se è sveglio, altrimenti Nina pensa ad alta voce */
  chi: function (m) { return m.flag("gambertoSveglio") ? "gamberto" : "nina"; },
  aiutiStanze: {},
  /* Nina dipinta: tre viste e cinque pose per le animazioni */
  nina: function (x, y, dir) {
    var I = function (n) { return Cap2.img("nina/" + n + ".webp"); };
    return { id: "nina", immagini: { fronte: I("nina-fronte"), profilo: I("nina-profilo"), schiena: I("nina-schiena") },
      pose: Cap2.posaNina(), altezza: 400, x: x, y: y, dir: dir || 1,
      // camminata a fotogrammi disegnati (4 per vista)
      passi: { profilo: [1, 2, 3, 4].map(function (k) { return I("passo-profilo-" + k); }),
               schiena: [1, 2, 3, 4].map(function (k) { return I("passo-schiena-" + k); }),
               fronte: [1, 2, 3, 4].map(function (k) { return I("passo-fronte-" + k); }) },
      gambe: { anca: { fronte: 0.64, schiena: 0.64, profilo: 0.58 }, divisione: 0.515 } };
  },
  posaNina: function () {
    var I = function (n) { return Cap2.img("nina/posa-" + n + ".webp"); };
    return { prende: { src: I("prende"), altezza: 316 }, usa: { src: I("usa"), altezza: 384 }, carica: { src: I("carica"), altezza: 386 },
      lancia: { src: I("lancia"), altezza: 383 }, esulta: { src: I("esulta"), altezza: 392 } };
  },
  /* Rosa e il Barone dipinti (tre viste) */
  persona: function (id, cartella, altezza, x, y, dir, visibile) {
    var I = function (n) { return Cap2.img(cartella + "/" + cartella + "-" + n + ".webp"); };
    return { id: id, immagini: { fronte: I("fronte"), profilo: I("profilo"), schiena: I("schiena") },
      altezza: altezza, x: x, y: y, dir: dir || 1, visibile: visibile,
      gambe: cartella === "barone" ? { anca: { fronte: 0.66, schiena: 0.66, profilo: 0.62 }, divisione: 0.5 }
                                   : { anca: { fronte: 0.65, schiena: 0.65, profilo: 0.6 }, divisione: 0.55 } };
  },
  /* gli scienziati scesi dai ritratti (quattro viste: fronte, profilo, schiena, parla) e Teodoro sulla sedia a rotelle */
  scienziato: function (id, altezza, x, y, dir, visibile) {
    var I = function (n) { return Cap2.img(id + "/" + id + "-" + n + ".webp"); };
    return { id: id, immagini: { fronte: I("fronte"), profilo: I("profilo"), schiena: I("schiena"), parla: I("parla") },
      altezza: altezza, x: x, y: y, dir: dir || 1, visibile: visibile, gambe: false, velocita: 220,
      classe: id === "teodoro" ? "ruote" : "fantasma" };
  },
  /* dove lavora Teodoro: nell'atrio all'inizio, nella voliera dopo l'acquario, di nuovo nell'atrio dopo lo scambio */
  teodoroDove: function (m) {
    if (m.flag("pinnaData")) return "atrio";
    return m.flag("chiaveTrovata") ? "voliera" : "atrio";
  },
  /* il dialogo con Teodoro (uguale in tutte le sale dove si trova) */
  parlaTeodoro: async function (m) {
    m.vista("parla", "teodoro");
    if (!m.flag("teodoroConosciuto")) {
      m.flag("teodoroConosciuto", true);
      await m.dice("teodoro", "tdo.1");
      await m.pensa("tdo.n1");
      await m.dice("teodoro", "tdo.2");
      await m.dice("teodoro", "tdo.3");
      await m.pensa("tdo.n2");
      await m.dice("teodoro", "tdo.4");
    } else if (!m.flag("pinnaData")) await m.dice("teodoro", m.ha("cera") ? "tdo.cera.hai" : "tdo.cera.ricorda");
    else await m.dice("teodoro", "tdo.dopo");
    m.vista("fronte", "teodoro");
  },
  /* la cera di Spallanzani in cambio della pinna dell'ittiosauro */
  ceraATeodoro: async function (m) {
    if (!m.flag("teodoroConosciuto")) await Cap2.parlaTeodoro(m);
    m.togli("cera");
    await m.posa("usa", 600);
    m.vista("parla", "teodoro");
    await m.dice("teodoro", "tdo.cera.1");
    m.particelle("scintille", m.attore("teodoro").x, m.attore("teodoro").y - 120, 10);
    await m.dice("teodoro", "tdo.cera.2");
    m.prendi("pinna", [m.attore("teodoro").x, m.attore("teodoro").y - 100]);
    await m.festa();
    await m.dice("teodoro", "tdo.cera.3");
    var dove = m.stato.stanza;
    if (dove !== "atrio") { await m.cammina(dove === "voliera" ? -120 : 1720, m.attore("teodoro").y, "teodoro"); }
    m.flag("pinnaData", true);
  },
  /* lo schizzo di Courtenay-Latimer smonta il «pesce che cammina» */
  schizzoATeodoro: async function (m) {
    if (!m.flag("teodoroConosciuto")) await Cap2.parlaTeodoro(m);
    if (m.flag("schizzoMostrato")) return m.dice("teodoro", "tdo.schizzo.gia");
    m.flag("schizzoMostrato", true);
    m.vista("parla", "teodoro");
    await m.dice("teodoro", "tdo.schizzo.1");
    await m.pensa("tdo.schizzo.n");
    await m.dice("teodoro", "tdo.schizzo.2");
    await m.dice("gamberto", "tdo.schizzo.g");
    m.annota("q2.camminare");
    m.festa();
  },
  /* hotspot di Teodoro, da mettere nelle sale dove può trovarsi */
  hotspotTeodoro: function (stanza, forma, arrivo, verso) {
    return { id: "teodoro", nome: "h2.teodoro", forma: forma, arrivo: arrivo, verso: verso, attore: "teodoro",
      presente: function (m) { return Cap2.teodoroDove(m) === stanza; },
      guarda: "tdo.guarda", parla: Cap2.parlaTeodoro, usa: "tdo.usa",
      con: { cera: Cap2.ceraATeodoro, schizzo: Cap2.schizzoATeodoro, pinna: "tdo.pinna", gamberto: "tdo.gamberto", lanterna: "tdo.lanterna" } };
  },
  /* Gamberto: tre «umori» al posto delle viste */
  gamberto: function (x, y, visibile) {
    var I = function (n) { return Cap2.img("gamberto/gamberto-" + n + ".webp"); };
    return { id: "gamberto", immagini: { fronte: I("parla"), broncio: I("broncio"), spavento: I("spavento") },
      altezza: 100, x: x, y: y, dir: -1, visibile: visibile, gambe: false };
  },
  /* aiuto a gradini per la domanda in corso (indizio → regola → soluzione) */
  domanda: function (m, id, chiavi) { m.aiutoQui(chiavi ? { id: "q-" + id, chi: Cap2.chi(m), chiavi: chiavi } : null); },
  /* scelta ripetuta finché non si trova la giusta: opzioni MESCOLATE a ogni giro, ogni errore con la sua spiegazione.
     opzioni: [[testo, valore]] (la giusta ha valore "giusta"); spiega(v) → chiave del testo; aiuto: { id, chiavi } */
  finoAlGiusto: async function (m, titolo, opzioni, spiega, errore, aiuto, param, chi) {
    if (aiuto) Cap2.domanda(m, aiuto.id, aiuto.chiavi);
    try {
      for (;;) {
        var v = await m.scegli(opzioni.map(function (o) { return { testo: o[0], valore: o[1] }; }), titolo, param, { mescola: true });
        if (v === "giusta") { m.festa(); return; }
        m.suono("errore");
        if (errore) m.errore(errore + "-" + v);
        await m.dice(chi || Cap2.chi(m), spiega(v));
      }
    } finally { if (aiuto) Cap2.domanda(m, null); }
  },
  /* scheda del museo: un riquadro per gruppo, con la foto vera, il nome e le caratteristiche.
     gruppi: [{ foto, nome, testo }]; la scheda resta anche nel quaderno grazie a m.annota (chiamato da chi la usa) */
  scheda: function (m, titolo, intro, gruppi) {
    return m.pannello(function (p, chiudi) {
      var h = document.createElement("h2"); h.innerHTML = Lingue.html(titolo); p.appendChild(h);
      if (intro) { var i = document.createElement("p"); i.innerHTML = Lingue.html(intro); p.appendChild(i); }
      var g = document.createElement("div"); g.className = "scheda-griglia";
      gruppi.forEach(function (x) {
        var c = document.createElement("div"); c.className = "scheda-gruppo";
        c.innerHTML = '<img src="' + Cap2.foto(x.foto) + '" alt="" draggable="false"><b>' + Lingue.html(x.nome) + "</b><p>" + Lingue.html(x.testo) + "</p>" +
          (Cap2.CREDITI[x.foto] ? "<small>" + Cap2.CREDITI[x.foto] + "</small>" : "");
        g.appendChild(c);
      });
      p.appendChild(g);
      var b = document.createElement("button"); b.className = "pn-tasto principale"; b.innerHTML = Lingue.html("rip.avanti");
      b.addEventListener("click", chiudi); p.appendChild(b);
    }, { chiudibile: false, largo: true, aiuto: false });
  },
  /* classificare foto vere nei cassetti del museo (trascina e posa). o = { titolo, chiave, errore,
     cassetti: [[id, chiave dell'etichetta]], foto: [[nome foto, id del cassetto]] }; ogni sbaglio ha la sua spiegazione cl.no.<foto> */
  classifica: function (m, o) {
    var n = o.cassetti.length, largo = (100 - 2 * (n + 1)) / n;   // una sola fila (al massimo 5 cassetti, 4 foto ciascuno)
    var conta = {};
    o.foto.forEach(function (f) { conta[f[1]] = (conta[f[1]] || 0) + 1; });
    var posti = o.cassetti.map(function (c, i) {
      return { id: c[0], etichetta: c[1], capienza: conta[c[0]] || 1, cassetto: true, x: 2 + i * (largo + 2), y: 14, l: largo, a: 82 };
    });
    return m.trascina({ titolo: o.titolo, testo: o.testo, area: { l: 1000, a: 205 }, chiave: o.chiave, pezzo: { l: 190, a: 142 }, posti: posti,
      pezzi: o.foto.map(function (f) { return { id: f[0], src: Cap2.foto(f[0]), giusto: f[1] }; }),
      spiega: function (pezzo) { return "cl.no." + pezzo; },
      errore: function (pezzo) { if (o.errore) m.errore(o.errore + "-" + pezzo); } });
  },
  /* le cinque tessere dell'Albero della Vita (una per classe di vertebrati) */
  CLASSI: ["pesci", "anfibi", "rettili", "uccelli", "mammiferi"],
  tessera: function (m, classe, da) {
    if (m.flag("tessera-" + classe)) return;
    m.flag("tessera-" + classe, true);
    m.prendi("tessera-" + classe, da);
    m.annota("q2.tessera." + classe);
  },
  /* un ritratto dipinto che si «sveglia» (scintille + suono) */
  sveglia: async function (m, x, y) {
    m.particelle("scintille", x, y, 18);
    m.suono("magia");
    await m.aspetta(700);
  }
};

/* versi veri degli animali (cartella suoni/, crediti in crediti.js); se un file manca il motore usa un suono generato */
(function () {
  var S = function (n) { return Cap2.CARTELLA + "suoni/" + n; };
  Suoni.registra({ rana: { src: S("rana.ogg"), volume: 0.8 }, "coro-rane": { src: S("coro-rane.ogg"), volume: 0.35 },
    merlo: S("merlo.ogg"), balena: { src: S("balena.ogg"), volume: 0.8 }, "balena-soffio": S("balena-soffio.ogg"),
    pipistrello: S("pipistrello.wav"), gabbiani: { src: S("gabbiani.mp3"), volume: 0.4 } });
})();

Motore.capitolo({
  id: "cap02",
  gioco: "scienze",
  versione: 1,
  protagonista: "nina",
  stanzaIniziale: "atrio",
  crediti: typeof CREDITI_CAP2 !== "undefined" ? CREDITI_CAP2 : [],   // da crediti.js

  personaggi: {
    nina: { nome: "nome.nina", colore: "#7fd8ff", voce: { altezza: 430, timbro: "triangle", passo: 0.075, volume: 0.05 } },
    gamberto: { nome: "nome.gamberto", colore: "#ff9a7a", voce: { altezza: 280, timbro: "square", passo: 0.06, volume: 0.03 } },
    rosa: { nome: "nome.rosa", colore: "#9fb8ff", voce: { altezza: 300, timbro: "triangle", passo: 0.085, volume: 0.04 } },
    teodoro: { nome: "nome.teodoro", colore: "#d8c49a", voce: { altezza: 170, timbro: "triangle", passo: 0.1, volume: 0.04 } },
    etichetti: { nome: "nome.etichetti", colore: "#ff5fa2", voce: { altezza: 220, timbro: "square", passo: 0.07, volume: 0.03 } },
    courtenay: { nome: "nome.courtenay", colore: "#ffc08a", voce: { altezza: 360, timbro: "triangle", passo: 0.08, volume: 0.04 } },
    anning: { nome: "nome.anning", colore: "#e8d9a0", voce: { altezza: 380, timbro: "triangle", passo: 0.08, volume: 0.04 } },
    spallanzani: { nome: "nome.spallanzani", colore: "#c8e0a0", voce: { altezza: 150, timbro: "sawtooth", passo: 0.1, volume: 0.025 } },
    narratore: { nome: "nome.narratore", colore: "#c8c4dc" }
  },

  oggetti: (function () {
    var O = function (n) { return Cap2.img("oggetti/" + n + ".webp"); };
    var o = {
      lanterna: { icona: O("lanterna"), nome: "ogg.lanterna", descrizione: "ogg.lanterna.d", suAltro: "lanterna.altro" },
      gamberto: { icona: Cap2.img("gamberto/gamberto-parla.webp"), nome: "ogg.gamberto", descrizione: "ogg.gamberto.d",
        suAltro: function (m) { return m.dice("gamberto", "gamberto.altro"); } },
      pila: { icona: O("pila"), nome: "ogg.pila", descrizione: "ogg.pila.d", suAltro: "pila.altro" },
      filo: { icona: O("filo"), nome: "ogg.filo", descrizione: "ogg.filo.d", suAltro: "filo.altro" },
      esca: { icona: O("esca"), nome: "ogg.esca", descrizione: "ogg.esca.d", suAltro: "esca.altro" },
      lampada: { icona: O("lampada"), nome: "ogg.lampada", descrizione: "ogg.lampada.d", suAltro: "lampada.altro" },
      chiave: { icona: O("chiave"), nome: "ogg.chiave", descrizione: "ogg.chiave.d", suAltro: "chiave.altro" },
      scaglia: { icona: O("scaglia"), nome: "ogg.scaglia", descrizione: "ogg.scaglia.d", suAltro: "scaglia.altro" },
      spruzzino: { icona: O("spruzzino"), nome: "ogg.spruzzino", descrizione: "ogg.spruzzino.d", suAltro: "spruzzino.altro" },
      "spruzzino-pieno": { icona: O("spruzzino"), nome: "ogg.spruzzinoPieno", descrizione: "ogg.spruzzinoPieno.d", suAltro: "spruzzino.altro" },
      forbici: { icona: O("forbici"), nome: "ogg.forbici", descrizione: "ogg.forbici.d", suAltro: "forbici.altro" },
      sasso: { icona: O("sasso"), nome: "ogg.sasso", descrizione: "ogg.sasso.d", suAltro: "sasso.altro" },
      rete: { icona: O("rete"), nome: "ogg.rete", descrizione: "ogg.rete.d", suAltro: "rete.altro" },
      pinguino: { icona: O("pinguino"), nome: "ogg.pinguino", descrizione: "ogg.pinguino.d", suAltro: "pinguino.altro" },
      osso: { icona: O("osso"), nome: "ogg.osso", descrizione: "ogg.osso.d", suAltro: "osso.altro" },
      schizzo: { icona: Cap2.img("oggetti/schizzo.svg"), nome: "ogg.schizzo", descrizione: "ogg.schizzo.d", suAltro: "schizzo.altro" },
      cera: { icona: Cap2.img("oggetti/cera.svg"), nome: "ogg.cera", descrizione: "ogg.cera.d", suAltro: "cera.altro" },
      pinna: { icona: Cap2.img("oggetti/pinna.svg"), nome: "ogg.pinna", descrizione: "ogg.pinna.d", suAltro: "pinna.altro" }
    };
    Cap2.CLASSI.forEach(function (c) {
      o["tessera-" + c] = { icona: O("tessera-" + c), nome: "tessera." + c, descrizione: "tessera." + c + ".d", suAltro: "tessera.altro" };
    });
    return o;
  })(),

  combinazioni: [
    { a: "pila", b: "filo", fai: async function (m) {
      m.togli("pila"); m.togli("filo"); m.prendi("esca");
      m.particelle("scintille", 800, 450, 14);
      await m.pensa("comb.esca");
    } }
  ],

  /* figurine «Chi era?»: fatti verificati sulle fonti (vedi CAPITOLI.md) */
  figurine: {
    courtenay: { nome: "fig.courtenay.nome", anni: "fig.courtenay.anni", paese: "fig.courtenay.paese", testo: "fig.courtenay.testo",
      ritratto: Cap2.figura(Cap2.img("ritratti/courtenay-latimer.webp")) },
    anning: { nome: "fig.anning.nome", anni: "fig.anning.anni", paese: "fig.anning.paese", testo: "fig.anning.testo",
      ritratto: Cap2.figura(Cap2.img("ritratti/anning.webp")) },
    huxley: { nome: "fig.huxley.nome", anni: "fig.huxley.anni", paese: "fig.huxley.paese", testo: "fig.huxley.testo",
      ritratto: Cap2.figura(Cap2.foto("huxley")) },
    spallanzani: { nome: "fig.spallanzani.nome", anni: "fig.spallanzani.anni", paese: "fig.spallanzani.paese", testo: "fig.spallanzani.testo",
      ritratto: Cap2.figura(Cap2.img("ritratti/spallanzani.webp")) }
  },

  inizio: async function (m) {
    await m.cartello("cap2.titolo", "cap2.sottotitolo", 3200);
    await m.pensa("cap2.intro.1");
    await m.pensa("cap2.intro.2");
  },

  aiuti: function (m) {
    var f = Cap2.aiutiStanze[m.stato.stanza];
    return f ? f(m) : null;
  },

  stanze: {}
});
