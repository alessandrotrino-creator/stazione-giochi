/* =====================================================================
   Capitolo 2 · Stanza: LA VOLIERA (al piano di sopra)
   Il pinguino imbalsamato è finito nel diorama del POLO NORD: va spostato in Antartide
   (perché al Polo Nord non ci sono pinguini; foto vere: orso polare, pinguino delle Galápagos).
   ◇ La bilancia con l'osso cavo: ossa leggere e sacchi aerei (non in tutti gli uccelli!).
   ◇ Huxley (foto vera): le squame sulle zampe della gallina, l'Archaeopteryx.
   ===================================================================== */
(function () {
  var C = Cap2;
  Grafica.sfondoImmagine("v-voliera", C.img("voliera.webp"));

  async function mettiInAntartide(m) {
    if (m.flag("pinguinoAPosto")) return "diorama.sud.fatto";
    await m.posa("usa", 500);
    m.togli("pinguino");
    await m.vola(C.img("oggetti/pinguino.webp"), [m.stato.posizione ? 1110 : 1110, 640], [1115, 546], { arco: 70, durata: 650, grandezza: 40 });
    m.flag("pinguinoAPosto", true);
    m.suono("conferma");
    m.particelle("stelle", 1110, 520, 14);
    await m.pensa("pinguino.posato");
    await m.foto(C.f("orso-polare", { titolo: "pinguino.orso.titolo", testo: "pinguino.orso.testo" }));
    await C.finoAlGiusto(m, "pinguino.bivio", [
      ["pinguino.giusta", "giusta"], ["pinguino.freddo", "freddo"], ["pinguino.migrano", "migrano"], ["pinguino.estinti", "estinti"]
    ], function (v) { return "pinguino." + v + ".spiega"; }, "p5-pinguini",
      { id: "pinguini", chiavi: ["hq.pinguini.1", "hq.pinguini.2", "hq.pinguini.3"] });
    m.annota("q2.pinguini");
    await m.foto(C.f("pinguino-galapagos", { titolo: "pinguino.gal.titolo", testo: "pinguino.gal.testo" }));
    await m.dice("gamberto", "pinguino.gal.g");
    // gli uccelli: la caratteristica che solo loro hanno
    await C.finoAlGiusto(m, "uccelli.bivio", [
      ["uccelli.giusta", "giusta"], ["uccelli.volare", "volare"], ["uccelli.uova", "uova"], ["uccelli.becco", "becco"]
    ], function (v) { return "uccelli." + v + ".spiega"; }, "p5-uccelli",
      { id: "uccelli", chiavi: ["hq.uccelli.1", "hq.uccelli.2", "hq.uccelli.3"] });
    m.annota("q2.uccelli");
    C.tessera(m, "uccelli", [1110, 540]);
    await m.pensa("pinguino.tessera");
  }

  async function bilancia(m) {
    if (m.flag("ossoFatto")) return "bilancia.fatto";
    await m.pensa("bilancia.1");
    await m.foto(C.f("osso-uccello", { titolo: "bilancia.foto.titolo", testo: "bilancia.foto.testo" }));
    await C.finoAlGiusto(m, "bilancia.bivio", [
      ["bilancia.giusta", "giusta"], ["bilancia.tutti", "tutti"], ["bilancia.vuote", "vuote"], ["bilancia.piume", "piume"]
    ], function (v) { return "bilancia." + v + ".spiega"; }, "p5-ossa",
      { id: "ossa", chiavi: ["hq.ossa.1", "hq.ossa.2", "hq.ossa.3"] });
    m.flag("ossoFatto", true);
    m.annota("q2.ossa");
  }

  async function huxley(m) {
    if (m.flag("huxleyFatto")) return "huxley.fatto";
    await m.pensa("huxley.1");
    await m.foto(C.f("huxley", { titolo: "huxley.foto.titolo", testo: "huxley.foto.testo" }));
    await m.foto(C.f("archaeopteryx", { titolo: "huxley.archae.titolo", testo: "huxley.archae.testo" }));
    m.figurina("huxley");
    C.domanda(m, "squame", ["hq.squame.1", "hq.squame.2", "hq.squame.3"]);
    for (;;) {
      var z = await m.trovaDettaglio(C.f("zampa-gallina", { titolo: "huxley.zampa.titolo",
        zone: [{ x: 45, y: 50, r: 11, valore: "giusta" }, { x: 62, y: 63, r: 11, valore: "giusta" }] }));
      if (z === "giusta") break;
      m.suono("errore"); m.errore("p5-squame");
      await m.dice(C.chi(m), "huxley.zampa.fuori");
    }
    C.domanda(m, null);
    m.festa();
    m.flag("huxleyFatto", true);
    m.annota("q2.squame");
    await m.dice("gamberto", "huxley.g");
  }

  Motore.stanza("voliera", {
    sfondo: "v-voliera",
    pavimento: { xMin: 120, xMax: 1480, yMin: 650, yMax: 880 },
    scala: { lontano: { y: 640, s: 0.283 }, vicino: { y: 880, s: 0.85 } },
    tinta: "brightness(.82) saturate(.78) sepia(.12) contrast(.95)",
    attori: [C.nina(300, 800, 1),
      C.scienziato("teodoro", 310, 740, 760, -1, function (m) { return C.teodoroDove(m) === "voliera"; })],
    elementi: [
      { id: "uccello-cupola", x: 150, y: 150, larghezza: 40, altezza: 16, classe: "sorvola", svg: '<svg viewBox="0 0 40 16"><path d="M0 8 Q10 0 20 8 Q30 0 40 8 Q30 4 20 11 Q10 4 0 8 Z" fill="#2a2630" opacity=".8"/></svg>' },
      { id: "luce-cupola", x: 500, y: 100, larghezza: 600, altezza: 380, emetti: { tipo: "pulviscolo", ogni: 1800, n: 3, largo: 600, alto: 380 } },
      { id: "pinguino-nord", x: 850, y: 514, larghezza: 40, altezza: 64, svg: C.figura(C.img("oggetti/pinguino.webp")),
        visibile: function (m) { return !m.flag("pinguinoPreso"); } },
      { id: "pinguino-sud", x: 1095, y: 514, larghezza: 40, altezza: 64, svg: C.figura(C.img("oggetti/pinguino.webp")),
        visibile: function (m) { return m.flag("pinguinoAPosto"); } },
      { id: "etichetta-nord", classe: "etichetta bianca piccola", testo: "voliera.nord", x: 822, y: 590 },
      { id: "etichetta-sud", classe: "etichetta bianca piccola", testo: "voliera.sud", x: 1058, y: 590 },
      { id: "osso", x: 505, y: 552, larghezza: 40, altezza: 36, svg: C.figura(C.img("oggetti/osso.webp")), rotazione: -20 }
    ],
    hotspot: [
      { id: "diorama-nord", nome: "h2.dioramaNord", forma: "M780 455 L975 455 L975 585 L780 585 Z", arrivo: [880, 720], vista: "schiena", elemento: "pinguino-nord",
        guarda: function (m) { return m.flag("pinguinoPreso") ? "diorama.nord.dopo" : "diorama.nord.guarda"; },
        usa: async function (m) {
          if (m.flag("pinguinoPreso")) return "diorama.nord.dopo";
          await m.posa("prende", 600);
          m.flag("pinguinoPreso", true);
          m.prendi("pinguino", [870, 540]);
          await m.pensa("pinguino.preso");
        },
        con: { pinguino: "diorama.nord.pinguino" } },
      { id: "diorama-sud", nome: "h2.dioramaSud", forma: "M1000 450 L1225 450 L1225 585 L1000 585 Z", arrivo: [1110, 720], vista: "schiena", elemento: "pinguino-sud",
        guarda: function (m) { return m.flag("pinguinoAPosto") ? "diorama.sud.fatto" : "diorama.sud.guarda"; },
        usa: "diorama.sud.usa",
        con: { pinguino: mettiInAntartide } },
      { id: "bilancia", nome: "h2.bilancia", forma: "M440 505 L670 505 L670 712 L440 712 Z", arrivo: [560, 760], vista: "schiena", elemento: "osso",
        guarda: "bilancia.guarda", usa: bilancia },
      { id: "scheletro", nome: "h2.scheletro", forma: "M268 448 L385 448 L385 668 L268 668 Z", arrivo: [330, 740], vista: "schiena",
        guarda: "scheletro.guarda", usa: huxley },
      { id: "piume", nome: "h2.piume", forma: "M1275 435 L1385 435 L1385 695 L1275 695 Z", arrivo: [1250, 780], verso: 1,
        guarda: "piume.guarda", usa: "piume.usa" },
      { id: "cupola", nome: "h2.cupola", forma: "M640 40 L1100 40 L1100 230 L640 230 Z", arrivo: [870, 740], vista: "schiena",
        guarda: "cupola.guarda", usa: "cupola.usa" },
      C.hotspotTeodoro("voliera", "M680 600 L800 600 L800 765 L680 765 Z", [880, 790], -1),
      { id: "u-atrio", nome: "h2.uScendi", forma: "M0 600 L110 600 L110 880 L0 880 Z", arrivo: [140, 800],
        uscita: { stanza: "atrio", arrivo: [1000, 660, 1, "fronte"] } },
      { id: "u-mammiferi", nome: "h2.uMammiferi", forma: "M1490 600 L1600 600 L1600 880 L1490 880 Z", arrivo: [1460, 800],
        uscita: { stanza: "mammiferi", arrivo: [160, 800, 1, "profilo"] } }
    ],
    entrata: async function (m) {
      if (!m.flag("volieraVista")) {
        m.flag("volieraVista", true);
        m.suono("merlo");
        await m.pensa("vol.entrata.1");
        await m.dice("gamberto", "vol.entrata.g");
      }
    }
  });

  C.aiutiStanze.voliera = function (m) {
    if (m.ha("cera")) return { id: "v-cera", chi: C.chi(m), chiavi: ["aiuto.v.cera1", "aiuto.v.cera2"] };
    if (!m.flag("pinguinoPreso")) return { id: "v-pinguino", chi: C.chi(m), chiavi: ["aiuto.v.pinguino1", "aiuto.v.pinguino2"] };
    if (!m.flag("pinguinoAPosto")) return { id: "v-sud", chi: C.chi(m), chiavi: ["aiuto.v.sud1", "aiuto.v.sud2"] };
    if (!m.flag("ossoFatto") || !m.flag("huxleyFatto")) return { id: "v-extra", chi: C.chi(m), chiavi: ["aiuto.v.extra1", "aiuto.v.extra2"] };
    return { id: "v-fatto", chi: C.chi(m), chiavi: ["aiuto.v.fatto"] };
  };
})();
