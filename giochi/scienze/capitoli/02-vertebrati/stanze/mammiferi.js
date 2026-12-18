/* =====================================================================
   Capitolo 2 · Stanza: LA SALA DEI MAMMIFERI
   Crani VERI (cane, cavallo, ratto): dai denti si capisce cosa mangiano → tessera dei mammiferi.
   L'ornitorinco (foto vera): un mammifero che depone le uova; George Shaw (cameo).
   La balena: perché sale in superficie (soffio e canto veri) + una risposta da SCRIVERE (numeri nuovi a ogni partita).
   Bivio di classe con Spallanzani: i pipistrelli si attaccano ai capelli? (ultrasuoni, suono vero)
   ===================================================================== */
(function () {
  var C = Cap2;
  Grafica.sfondoImmagine("v-mammiferi", C.img("mammiferi.webp"));

  var CRANI = [
    { foto: "cranio-cane", dieta: "carnivoro" },
    { foto: "cranio-cavallo", dieta: "erbivoro" },
    { foto: "cranio-ratto", dieta: "roditore" }
  ];

  async function crani(m) {
    if (m.flag("tessera-mammiferi")) return "crani.fatto";
    if (!m.flag("catalogoFatto")) return "crani.prima";
    await m.pensa("crani.1");
    await m.dice("gamberto", "crani.g");
    var st = m.stato.flag;
    if (!st.ordineCrani) st.ordineCrani = [0, 1, 2].sort(function () { return Math.random() - 0.5; });
    for (var k = 0; k < 3; k++) {
      var c = CRANI[st.ordineCrani[k]];
      if (m.flag("cranio-" + c.foto)) continue;
      await m.foto(C.f(c.foto, { titolo: "crani.foto.titolo", param: { n: String(k + 1) }, testo: "crani.foto." + c.foto }));
      await C.finoAlGiusto(m, "crani.bivio", [
        ["crani.carnivoro", c.dieta === "carnivoro" ? "giusta" : "carnivoro"],
        ["crani.erbivoro", c.dieta === "erbivoro" ? "giusta" : "erbivoro"],
        ["crani.roditore", c.dieta === "roditore" ? "giusta" : "roditore"],
        ["crani.onnivoro", "onnivoro"]
      ], function () { return "crani." + c.dieta + ".no"; }, "p6-denti-" + c.dieta,
        { id: "cranio-" + c.dieta, chiavi: ["hq.denti.1", "hq.denti." + c.dieta, "hq.denti." + c.dieta + ".sol"] });
      m.flag("cranio-" + c.foto, true);
    }
    m.annota("q2.denti");
    m.suono("apri");
    C.tessera(m, "mammiferi", [830, 560]);
    await m.pensa("crani.tessera");
    await C.finoAlGiusto(m, "mamm.bivio", [
      ["mamm.giusta", "giusta"], ["mamm.vivipari", "vivipari"], ["mamm.terra", "terra"], ["mamm.denti", "denti"]
    ], function (v) { return "mamm." + v + ".spiega"; }, "p6-mammiferi",
      { id: "mammiferi", chiavi: ["hq.mamm.1", "hq.mamm.2", "hq.mamm.3"] });
    m.annota("q2.mammiferi");
  }

  /* il catalogo dei mammiferi nelle vetrine: tre grandi gruppi, poi gli ordini dei placentati */
  async function catalogo(m) {
    if (m.flag("catalogoFatto")) return "cat.fatto";
    await m.dice("gamberto", "cat.g");
    if (!m.flag("catGruppi")) {
      await C.scheda(m, "sch.mamm.titolo", "sch.mamm.intro", [
        { foto: "echidna", nome: "sch.monotremi", testo: "sch.monotremi.t" },
        { foto: "canguro", nome: "sch.marsupiali", testo: "sch.marsupiali.t" },
        { foto: "cervo", nome: "sch.placentati", testo: "sch.placentati.t" }]);
      m.annota("q2.mamm.gruppi");
      C.domanda(m, "cl-mamm", ["hq.clmamm.1", "hq.clmamm.2", "hq.clmamm.3"]);
      await C.classifica(m, { titolo: "cl.mamm.titolo", chiave: "ordineMamm", errore: "p6-gruppi",
        cassetti: [["monotremi", "sch.monotremi"], ["marsupiali", "sch.marsupiali"], ["placentati", "sch.placentati"]],
        foto: [["ornitorinco", "monotremi"], ["echidna", "monotremi"], ["canguro", "marsupiali"], ["koala", "marsupiali"],
               ["delfino", "placentati"], ["pipistrello", "placentati"], ["scimpanze", "placentati"]] });
      C.domanda(m, null);
      m.flag("catGruppi", true);
      m.festa();
      await m.dice("gamberto", "cl.mamm.ok");
    }
    if (!m.flag("catPiccoli")) {
      await C.scheda(m, "sch.ord1.titolo", "sch.ord1.intro", [
        { foto: "scoiattolo", nome: "sch.roditori", testo: "sch.roditori.t" },
        { foto: "lepre", nome: "sch.lagomorfi", testo: "sch.lagomorfi.t" },
        { foto: "riccio", nome: "sch.insettivori", testo: "sch.insettivori.t" },
        { foto: "pipistrello", nome: "sch.chirotteri", testo: "sch.chirotteri.t" },
        { foto: "scimpanze", nome: "sch.primati", testo: "sch.primati.t" }]);
      m.annota("q2.ordini.1");
      C.domanda(m, "cl-ord1", ["hq.clord1.1", "hq.clord1.2", "hq.clord1.3"]);
      await C.classifica(m, { titolo: "cl.ord1.titolo", chiave: "ordineOrd1", errore: "p6-ordini",
        cassetti: [["roditori", "sch.roditori"], ["lagomorfi", "sch.lagomorfi"], ["insettivori", "sch.insettivori"], ["chirotteri", "sch.chirotteri"], ["primati", "sch.primati"]],
        foto: [["scoiattolo", "roditori"], ["castoro", "roditori"], ["coniglio", "lagomorfi"], ["lepre", "lagomorfi"],
               ["riccio", "insettivori"], ["talpa", "insettivori"], ["pipistrello", "chirotteri"], ["scimpanze", "primati"]] });
      C.domanda(m, null);
      m.flag("catPiccoli", true);
      m.festa();
      await C.finoAlGiusto(m, "q.coniglio.bivio", [
        ["q.coniglio.giusta", "giusta"], ["q.coniglio.roditore", "roditore"], ["q.coniglio.salto", "salto"], ["q.coniglio.erbivoro", "erbivoro"]
      ], function (v) { return "q.coniglio." + v + ".spiega"; }, "p6-coniglio",
        { id: "coniglio", chiavi: ["hq.coniglio.1", "hq.coniglio.2", "hq.coniglio.3"] });
    }
    await C.scheda(m, "sch.ord2.titolo", "sch.ord2.intro", [
      { foto: "lupo", nome: "sch.carnivori", testo: "sch.carnivori.t" },
      { foto: "delfino", nome: "sch.cetacei", testo: "sch.cetacei.t" },
      { foto: "cinghiale", nome: "sch.artiodattili", testo: "sch.artiodattili.t" },
      { foto: "cavallo", nome: "sch.perissodattili", testo: "sch.perissodattili.t" },
      { foto: "elefante", nome: "sch.proboscidati", testo: "sch.proboscidati.t" }]);
    m.annota("q2.ordini.2");
    C.domanda(m, "cl-ord2", ["hq.clord2.1", "hq.clord2.2", "hq.clord2.3"]);
    await C.classifica(m, { titolo: "cl.ord2.titolo", chiave: "ordineOrd2", errore: "p6-ordini",
      cassetti: [["carnivori", "sch.carnivori"], ["cetacei", "sch.cetacei"], ["artiodattili", "sch.artiodattili"], ["perissodattili", "sch.perissodattili"], ["proboscidati", "sch.proboscidati"]],
      foto: [["lupo", "carnivori"], ["lince", "carnivori"], ["orso", "carnivori"], ["delfino", "cetacei"],
             ["cervo", "artiodattili"], ["cinghiale", "artiodattili"], ["cavallo", "perissodattili"], ["rinoceronte", "perissodattili"], ["elefante", "proboscidati"]] });
    C.domanda(m, null);
    m.festa();
    await m.foto(C.f("lince", { titolo: "q.canidi.foto.titolo", testo: "q.canidi.foto.testo" }));
    await C.finoAlGiusto(m, "q.canidi.bivio", [
      ["q.canidi.giusta", "giusta"], ["q.canidi.canide", "canide"], ["q.canidi.mustelide", "mustelide"], ["q.canidi.orso", "orso"]
    ], function (v) { return "q.canidi." + v + ".spiega"; }, "p6-felidi",
      { id: "canidi", chiavi: ["hq.canidi.1", "hq.canidi.2", "hq.canidi.3"] });
    m.annota("q2.carnivori");
    m.flag("catalogoFatto", true);
    m.suono("apri");
    await m.dice("gamberto", "cat.fine");
  }

  async function ornitorinco(m) {
    if (m.flag("ornitorincoFatto")) return "orni.fatto";
    await m.foto(C.f("ornitorinco", { titolo: "orni.foto.titolo", testo: "orni.foto.testo" }));
    await C.finoAlGiusto(m, "orni.bivio", [
      ["orni.giusta", "giusta"], ["orni.uccello", "uccello"], ["orni.rettile", "rettile"], ["orni.anfibio", "anfibio"]
    ], function (v) { return "orni." + v + ".spiega"; }, "p6-ornitorinco",
      { id: "ornitorinco", chiavi: ["hq.orni.1", "hq.orni.2", "hq.orni.3"] });
    m.annota("q2.monotremi");
    await m.foto(C.f("shaw", { titolo: "orni.shaw.titolo", testo: "orni.shaw.testo" }));
    await m.dice("gamberto", "orni.g");
    m.flag("ornitorincoFatto", true);
  }

  async function balena(m) {
    if (m.flag("balenaFatta")) return "balena.fatto";
    m.suono("balena");
    await m.pensa("balena.1");
    await m.foto(C.f("balena-soffio", { titolo: "balena.foto.titolo", testo: "balena.foto.testo" }));
    m.suono("balena-soffio");
    await C.finoAlGiusto(m, "balena.bivio", [
      ["balena.giusta", "giusta"], ["balena.branchie", "branchie"], ["balena.acqua", "acqua"], ["balena.caldo", "caldo"]
    ], function (v) { return "balena." + v + ".spiega"; }, "p6-balena",
      { id: "balena", chiavi: ["hq.balena.1", "hq.balena.2", "hq.balena.3"] });
    m.annota("q2.cetacei");
    // risposta da scrivere: quante vetrine in fila sono lunghe come una balenottera azzurra (circa 30 m)?
    var st = m.stato.flag;
    if (!st.lungVetrina) st.lungVetrina = ["2", "2,5", "3", "5", "6", "7,5"][Math.floor(Math.random() * 6)];
    var L = parseFloat(st.lungVetrina.replace(",", ".")), giusto = Math.round(30 / L);
    C.domanda(m, "lunghezza", ["hq.lung.1", "hq.lung.2", "hq.lung.3"]);
    try {
      for (;;) {
        var t = await m.tastierino("balena.tast", { l: st.lungVetrina }, { max: 3 });
        if (m.numero(t) === giusto) break;
        m.suono("errore"); m.errore("p6-lunghezza");
        await m.dice(C.chi(m), m.numero(t) === 30 * L ? "balena.tast.per" : "balena.tast.no", { l: st.lungVetrina });
      }
    } finally { C.domanda(m, null); }
    m.festa();
    await m.pensa("balena.tast.ok", { n: String(giusto), l: st.lungVetrina });
    await m.foto(C.f("mustiolo", { titolo: "balena.mustiolo.titolo", testo: "balena.mustiolo.testo" }));
    m.annota("q2.dimensioni");
    m.flag("balenaFatta", true);
  }

  async function spallanzani(m) {
    if (m.flag("spallanzaniFatto")) { m.vista("parla", "spallanzani"); await m.dice("spallanzani", "sp.dopo"); m.vista("fronte", "spallanzani"); return; }
    await C.sveglia(m, 740, 390);
    m.flag("spallanzaniSveglio", true);
    await m.dice("spallanzani", "sp.1");
    // bivio di classe: si vota prima di sapere
    var v = await m.scegli([
      { testo: "sp.bivio.si", valore: "si" },
      { testo: "sp.bivio.no", valore: "giusta" },
      { testo: "sp.bivio.lunghi", valore: "lunghi" }
    ], "sp.bivio", null, { mescola: true });
    if (v !== "giusta") m.errore("p6-capelli-" + v); else m.festa();
    await m.dice("spallanzani", v === "giusta" ? "sp.bivio.ok" : "sp.bivio.no.spiega");
    await m.dice("spallanzani", "sp.2");
    await m.dice("spallanzani", "sp.3");
    m.figurina("spallanzani");
    m.suono("pipistrello");
    await m.foto(C.f("pipistrello", { titolo: "sp.foto.titolo", testo: "sp.foto.testo" }));
    await C.finoAlGiusto(m, "sp.eco.bivio", [
      ["sp.eco.giusta", "giusta"], ["sp.eco.buio", "buio"], ["sp.eco.odore", "odore"], ["sp.eco.antenne", "antenne"]
    ], function (x) { return "sp.eco." + x + ".spiega"; }, "p6-eco",
      { id: "eco", chiavi: ["hq.eco.1", "hq.eco.2", "hq.eco.3"] }, null, "spallanzani");
    m.annota("q2.ecolocalizzazione");
    m.flag("spallanzaniFatto", true);
    // scende dalla cornice con la sua candela e regala un pezzo di cera
    m.flag("spallanzaniFuori", true);
    m.particelle("scintille", 740, 560, 14);
    await m.cammina(470, 770, "spallanzani");
    m.vista("parla", "spallanzani");
    await m.dice("spallanzani", "sp.cera.1");
    await m.dice("spallanzani", "sp.cera.2");
    m.prendi("cera", [470, 600]);
    await m.pensa("sp.cera.n");
    m.vista("fronte", "spallanzani");
  }

  Motore.stanza("mammiferi", {
    sfondo: "v-mammiferi",
    pavimento: { xMin: 120, xMax: 1480, yMin: 650, yMax: 880 },
    scala: { lontano: { y: 640, s: 0.283 }, vicino: { y: 880, s: 0.85 } },
    tinta: "brightness(.84) saturate(.8) sepia(.16) contrast(.95)",
    attori: [C.nina(200, 800, 1),
      C.scienziato("spallanzani", 425, 470, 770, 1, function (m) { return m.flag("spallanzaniFuori"); })],
    elementi: [
      { id: "luce-balena", x: 640, y: 120, larghezza: 480, altezza: 380, emetti: { tipo: "pulviscolo", ogni: 1700, n: 3, largo: 480, alto: 380 } },
      { id: "ritratto-sp", x: 700, y: 325, larghezza: 82, altezza: 130, svg: C.figura(C.img("ritratti/spallanzani.webp")), personaggio: "spallanzani",
        visibile: function (m) { return !m.flag("spallanzaniFuori"); } },
      { id: "ritratto-sp-vuoto", x: 700, y: 325, larghezza: 82, altezza: 130, classe: "ritratto-vuoto", svg: C.figura(C.img("ritratti/spallanzani.webp")),
        visibile: function (m) { return m.flag("spallanzaniFuori"); } },
      { id: "pipistrello", x: 527, y: 140, larghezza: 32, altezza: 66, classe: "appeso sbatte", svg: C.figura(C.img("oggetti/pipistrello.webp")) }
    ],
    hotspot: [
      { id: "crani", nome: "h2.crani", forma: "M660 478 L1000 478 L1000 625 L660 625 Z", arrivo: [830, 720], vista: "schiena",
        guarda: "crani.guarda", usa: crani },
      { id: "ornitorinco", nome: "h2.ornitorinco", forma: "M1278 435 L1385 435 L1385 692 L1278 692 Z", arrivo: [1250, 780], verso: 1,
        guarda: "orni.guarda", usa: ornitorinco },
      { id: "balena", nome: "h2.balenaModello", forma: "M785 255 L1225 255 L1225 395 L785 395 Z", arrivo: [1000, 720], vista: "schiena",
        guarda: "balena.guarda", usa: balena, parla: "balena.parla" },
      { id: "mappa", nome: "h2.mappa", forma: "M1012 405 L1218 405 L1218 548 L1012 548 Z", arrivo: [1110, 720], vista: "schiena",
        guarda: "mappa.guarda", usa: "mappa.usa" },
      { id: "ritratto", nome: "h2.ritrattoSp", forma: "M698 323 L784 323 L784 457 L698 457 Z", arrivo: [740, 720], vista: "schiena", elemento: "ritratto-sp",
        elementi: ["ritratto-sp", "ritratto-sp-vuoto"],
        guarda: function (m) { return m.flag("spallanzaniFuori") ? "sp.cornice.vuota" : "sp.guarda"; }, usa: spallanzani, parla: spallanzani },
      { id: "spallanzani", nome: "h2.spallanzani", forma: "M415 515 L525 515 L525 775 L415 775 Z", arrivo: [580, 790], verso: -1, attore: "spallanzani",
        presente: function (m) { return m.flag("spallanzaniFuori"); },
        guarda: "sp.guarda.fuori", parla: spallanzani, usa: spallanzani,
        con: { cera: "sp.cera.tua", gamberto: "sp.gamberto", scaglia: "sp.scaglia" } },
      { id: "pipistrello", nome: "h2.pipistrello", forma: "M512 135 L574 135 L574 240 L512 240 Z", arrivo: [560, 740], vista: "schiena", elemento: "pipistrello",
        guarda: "pipi.guarda", usa: "pipi.usa", parla: "pipi.parla" },
      { id: "vetrine", nome: "h2.vetrineMamm", forma: "M60 455 L205 455 L205 645 L60 645 Z", arrivo: [240, 740], verso: -1,
        guarda: "vetrineM.guarda", usa: catalogo },
      { id: "u-voliera", nome: "h2.uVoliera", forma: "M0 600 L110 600 L110 880 L0 880 Z", arrivo: [140, 800],
        uscita: { stanza: "voliera", arrivo: [1440, 800, -1, "profilo"] } }
    ],
    entrata: async function (m) {
      if (!m.flag("mammiferiVisti")) {
        m.flag("mammiferiVisti", true);
        await m.pensa("mam.entrata.1");
        await m.dice("gamberto", "mam.entrata.g");
      }
    }
  });

  C.aiutiStanze.mammiferi = function (m) {
    if (!m.flag("catalogoFatto")) return { id: "m-catalogo", chi: C.chi(m), chiavi: ["aiuto.m.cat1", "aiuto.m.cat2"] };
    if (!m.flag("tessera-mammiferi")) return { id: "m-crani", chi: C.chi(m), chiavi: ["aiuto.m.crani1", "aiuto.m.crani2"] };
    if (!m.flag("spallanzaniFatto")) return { id: "m-sp", chi: C.chi(m), chiavi: ["aiuto.m.sp1", "aiuto.m.sp2"] };
    if (m.ha("cera")) return { id: "m-cera", chi: C.chi(m), chiavi: ["aiuto.m.cera1", "aiuto.m.cera2"] };
    if (!m.flag("balenaFatta") || !m.flag("ornitorincoFatto")) return { id: "m-extra", chi: C.chi(m), chiavi: ["aiuto.m.extra1", "aiuto.m.extra2"] };
    return { id: "m-fatto", chi: C.chi(m), chiavi: ["aiuto.m.fatto"] };
  };
})();
