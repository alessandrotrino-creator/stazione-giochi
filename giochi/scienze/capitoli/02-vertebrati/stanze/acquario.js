/* =====================================================================
   Capitolo 2 · Stanza: L'ACQUARIO
   Pila + filo di rame = «esca elettrica»: il gattuccio sente il campo elettrico
   (ampolle di Lorenzini) ed esce dalla grotta; Gamberto si tuffa e trova la chiave a pesce
   (e una strana scaglia). Foto vere: pesci cartilaginei e ossei; branchie.
   Ritratto di Marjorie Courtenay-Latimer: il celacanto e le pinne lobate (foto vera).
   ◇ il cilindro dei salmoni; la lampada serve nello stagno; la rete si taglia con le forbici dello stagno.
   ===================================================================== */
(function () {
  var C = Cap2;
  Grafica.sfondoImmagine("v-acquario", C.img("acquario.webp"));

  async function esca(m) {
    if (m.flag("gattuccioFuori")) return "vasca.esca.gia";
    await m.posa("usa", 700);
    m.togli("esca");
    m.particelle("bolle", 430, 520, 18);
    m.suono("schizzo");
    await m.aspetta(600);
    m.flag("gattuccioFuori", true);
    m.particelle("bolle", 360, 450, 14);
    await m.pensa("vasca.esca.1");
    await m.dice("gamberto", "vasca.esca.g");
    await C.finoAlGiusto(m, "vasca.senso.bivio", [
      ["vasca.senso.giusta", "giusta"], ["vasca.senso.linea", "linea"], ["vasca.senso.olfatto", "olfatto"], ["vasca.senso.vista", "vista"]
    ], function (v) { return "vasca.senso." + v + ".spiega"; }, "p2-senso",
      { id: "senso", chiavi: ["hq.senso.1", "hq.senso.2", "hq.senso.3"] });
    m.annota("q2.lorenzini");
    await m.dice("gamberto", "vasca.esca.g2");
  }

  async function tuffoGamberto(m) {
    if (m.flag("chiaveTrovata")) return m.dice("gamberto", "vasca.gamberto.gia");
    if (!m.flag("gattuccioFuori")) return m.dice("gamberto", "vasca.gamberto.no");
    await m.dice("gamberto", "vasca.gamberto.1");
    m.togli("gamberto");
    m.suono("schizzo");
    m.particelle("schizzi", 430, 300, 18);
    await m.vola(C.img("gamberto/gamberto-parla.webp"), [800, 500], [430, 520], { arco: 160, durata: 800, grandezza: 70 });
    m.particelle("bolle", 430, 520, 20);
    await m.aspetta(1200);
    await m.vola(C.img("gamberto/gamberto-spavento.webp"), [430, 520], [800, 560], { arco: 180, durata: 800, grandezza: 70 });
    m.flag("chiaveTrovata", true);
    m.prendi("gamberto");
    m.prendi("chiave", [800, 560]);
    m.prendi("scaglia", [800, 560]);
    await m.dice("gamberto", "vasca.gamberto.2");
    await m.pensa("vasca.gamberto.3");
    await m.festa();
  }

  async function vetrinePesci(m) {
    if (m.flag("tessera-pesci")) return "vetrine.pesci.fatto";
    await m.pensa("vetrine.pesci.1");
    if (!m.flag("cartilaginei")) {
      // la scheda del museo, poi le foto vere nei tre cassetti
      await C.scheda(m, "sch.pesci.titolo", "sch.pesci.intro", [
        { foto: "lampreda", nome: "sch.agnati", testo: "sch.agnati.t" },
        { foto: "squalo", nome: "sch.cartilaginei", testo: "sch.cartilaginei.t" },
        { foto: "salmone", nome: "sch.ossei", testo: "sch.ossei.t" }]);
      m.annota("q2.pesci.gruppi");
      C.domanda(m, "cl-pesci", ["hq.clpesci.1", "hq.clpesci.2", "hq.clpesci.3"]);
      await C.classifica(m, { titolo: "cl.pesci.titolo", chiave: "ordinePesci", errore: "p2-classi",
        cassetti: [["agnati", "sch.agnati"], ["cartilaginei", "sch.cartilaginei"], ["ossei", "sch.ossei"]],
        foto: [["lampreda", "agnati"], ["squalo", "cartilaginei"], ["razza", "cartilaginei"], ["manta", "cartilaginei"],
               ["salmone", "ossei"], ["cavalluccio", "ossei"], ["celacanto-vivo", "ossei"]] });
      C.domanda(m, null);
      m.flag("cartilaginei", true);
      m.festa();
      await m.dice("gamberto", "cl.pesci.ok");
    }
    if (!m.flag("quizOssei")) {
      await C.finoAlGiusto(m, "q.ossei.bivio", [
        ["q.ossei.giusta", "giusta"], ["q.ossei.lobate", "lobate"], ["q.ossei.squame", "squame"], ["q.ossei.dolce", "dolce"]
      ], function (v) { return "q.ossei." + v + ".spiega"; }, "p2-ossei",
        { id: "ossei", chiavi: ["hq.ossei.1", "hq.ossei.2", "hq.ossei.3"] });
      m.flag("quizOssei", true);
    }
    await C.finoAlGiusto(m, "vetrine.branchie.bivio", [
      ["vetrine.branchie.giusta", "giusta"], ["vetrine.branchie.bolle", "bolle"], ["vetrine.branchie.polmoni", "polmoni"], ["vetrine.branchie.pelle", "pelle"]
    ], function (v) { return "vetrine.branchie." + v + ".spiega"; }, "p2-branchie",
      { id: "branchie", chiavi: ["hq.branchie.1", "hq.branchie.2", "hq.branchie.3"] });
    m.annota("q2.branchie");
    C.tessera(m, "pesci", [750, 560]);
    await m.pensa("vetrine.pesci.tessera");
  }

  async function ritratto(m) {
    if (m.flag("courtenayFatta")) return parlaCourtenay(m);
    await C.sveglia(m, 1497, 370);
    m.flag("courtenaySveglia", true);
    // scende dalla cornice e cammina nella sala
    m.flag("courtenayFuori", true);
    m.particelle("scintille", 1497, 560, 14);
    await m.cammina(1010, 770, "courtenay");
    m.vista("parla", "courtenay");
    await m.dice("courtenay", "ct.1");
    await m.foto(C.f("courtenay-latimer", { titolo: "ct.foto.titolo", testo: "ct.foto.testo" }));
    await m.dice("courtenay", "ct.2");
    await m.dice("courtenay", "ct.3");
    m.figurina("courtenay");
    // trova le pinne lobate nella foto vera del celacanto
    C.domanda(m, "pinne", ["hq.pinne.1", "hq.pinne.2", "hq.pinne.3"]);
    for (;;) {
      var z = await m.trovaDettaglio(C.f("celacanto-vivo", { titolo: "ct.pinne.titolo",
        zone: [{ x: 41, y: 60, r: 11, valore: "giusta" }, { x: 73, y: 37, r: 8, valore: "giusta" },
               { x: 50, y: 21, r: 8, valore: "dorsale" }, { x: 18, y: 26, r: 6, valore: "occhio" }, { x: 88, y: 52, r: 8, valore: "coda" }] }));
      if (z === "giusta") break;
      m.suono("errore"); m.errore("p2-pinne");
      await m.dice("courtenay", "ct.pinne." + z);
    }
    C.domanda(m, null);
    m.festa();
    await m.dice("courtenay", "ct.4");
    m.annota("q2.celacanto");
    m.flag("courtenayFatta", true);
    await m.dice("courtenay", "ct.luce");
    m.vista("fronte", "courtenay");
  }

  async function parlaCourtenay(m) {
    if (!m.flag("courtenayFatta")) return ritratto(m);
    m.vista("parla", "courtenay");
    await m.dice("courtenay", m.flag("schizzoDato") ? "ct.dopo" : "ct.luce.ancora");
    m.vista("fronte", "courtenay");
  }

  /* la lanterna in cambio dello schizzo del 1938 */
  async function lanternaACourtenay(m) {
    if (!m.flag("courtenayFatta")) return ritratto(m);
    if (m.flag("schizzoDato")) return "ct.lanterna.gia";
    await m.posa("usa", 600);
    m.togli("lanterna");
    m.flag("schizzoDato", true);
    m.vista("parla", "courtenay");
    m.particelle("scintille", 1010, 600, 12);
    await m.dice("courtenay", "ct.schizzo.1");
    await m.dice("courtenay", "ct.schizzo.2");
    m.prendi("schizzo", [1010, 620]);
    await m.festa();
    await m.pensa("ct.schizzo.n");
    m.vista("fronte", "courtenay");
  }

  async function salmoni(m) {
    if (m.flag("salmoniFatti")) return "cilindro.fatto";
    await m.pensa("cilindro.1");
    await m.foto(C.f("salmone", { titolo: "cilindro.foto.titolo", testo: "cilindro.foto.testo" }));
    await C.finoAlGiusto(m, "cilindro.bivio", [
      ["cilindro.giusta", "giusta"], ["cilindro.cibo", "cibo"], ["cilindro.freddo", "freddo"], ["cilindro.caso", "caso"]
    ], function (v) { return "cilindro." + v + ".spiega"; }, "p2-salmoni",
      { id: "salmoni", chiavi: ["hq.salmoni.1", "hq.salmoni.2", "hq.salmoni.3"] });
    m.flag("salmoniFatti", true);
    m.annota("q2.salmoni");
  }

  Motore.stanza("acquario", {
    sfondo: "v-acquario",
    pavimento: { xMin: 140, xMax: 1460, yMin: 650, yMax: 880 },
    scala: { lontano: { y: 640, s: 0.283 }, vicino: { y: 880, s: 0.85 } },
    tinta: "brightness(.86) saturate(.8) contrast(.95)",
    attori: [C.nina(800, 820, 1),
      C.scienziato("courtenay", 410, 1010, 770, -1, function (m) { return m.flag("courtenayFuori"); })],
    elementi: [
      { id: "bolle-grotta", x: 400, y: 470, larghezza: 80, altezza: 60, emetti: { tipo: "risalita", ogni: 2200, n: 4, largo: 60 } },
      { id: "bolle-alghe", x: 120, y: 520, larghezza: 120, altezza: 80, emetti: { tipo: "risalita", ogni: 3100, n: 3, largo: 100 } },
      { id: "bolle-cilindro", x: 1270, y: 600, larghezza: 120, altezza: 60, emetti: { tipo: "risalita", ogni: 1500, n: 3, largo: 90 } },
      { id: "pesciolino-1", x: 1268, y: 540, larghezza: 30, altezza: 16, classe: "nuota", stile: "--corsa: 90px; --sali: 26px; animation-duration: 9s", svg: '<svg viewBox="0 0 34 18"><path d="M2 9 Q12 0 24 9 Q12 18 2 9 Z" fill="#f0a040"/><path d="M23 9 L33 2 L31 9 L33 16 Z" fill="#e08030"/><circle cx="8" cy="8" r="1.6" fill="#222"/></svg>' },
      { id: "pesciolino-2", x: 1290, y: 590, larghezza: 24, altezza: 13, classe: "nuota", stile: "--corsa: 70px; --sali: -18px; animation-duration: 7s; animation-delay: -3s", svg: '<svg viewBox="0 0 34 18"><path d="M2 9 Q12 0 24 9 Q12 18 2 9 Z" fill="#f0a040"/><path d="M23 9 L33 2 L31 9 L33 16 Z" fill="#e08030"/><circle cx="8" cy="8" r="1.6" fill="#222"/></svg>' },
      { id: "occhi", x: 405, y: 500, larghezza: 60, altezza: 20, classe: "batte-occhi",
        svg: '<svg viewBox="0 0 60 20"><g fill="#ffe46b"><ellipse cx="14" cy="10" rx="6" ry="4"/><ellipse cx="44" cy="10" rx="6" ry="4"/></g><g fill="#222"><circle cx="15" cy="10" r="2"/><circle cx="45" cy="10" r="2"/></g></svg>',
        visibile: function (m) { return !m.flag("gattuccioFuori"); } },
      { id: "gattuccio", x: 300, y: 400, larghezza: 104, altezza: 92, classe: "nuota sottacqua", stile: "--corsa: 92px; --sali: 70px", svg: C.figura(C.img("oggetti/gattuccio.webp")),
        visibile: function (m) { return m.flag("gattuccioFuori"); } },
      { id: "ritratto-ct", x: 1450, y: 295, larghezza: 95, altezza: 150, svg: C.figura(C.img("ritratti/courtenay-latimer.webp")), personaggio: "courtenay",
        visibile: function (m) { return !m.flag("courtenayFuori"); } },
      { id: "ritratto-ct-vuoto", x: 1450, y: 295, larghezza: 95, altezza: 150, classe: "ritratto-vuoto", svg: C.figura(C.img("ritratti/courtenay-latimer.webp")),
        visibile: function (m) { return m.flag("courtenayFuori"); } },
      { id: "lampada", x: 1181, y: 540, larghezza: 44, altezza: 42, classe: "appoggiato", svg: C.figura(C.img("oggetti/lampada.webp")),
        visibile: function (m) { return !m.flag("lampadaPresa"); } },
      { id: "rete-giu", x: 930, y: 790, larghezza: 140, altezza: 80, classe: "appoggiato", svg: C.figura(C.img("oggetti/rete.webp")),
        visibile: function (m) { return m.flag("reteCaduta") && !m.flag("retePresa"); } }
    ],
    hotspot: [
      { id: "vasca", nome: "h2.vasca", forma: "M80 90 L600 90 L600 690 L80 690 Z", arrivo: [520, 760], verso: -1, elementi: ["occhi", "gattuccio"],
        guarda: function (m) { return m.flag("gattuccioFuori") ? "vasca.guarda.dopo" : "vasca.guarda"; },
        usa: "vasca.usa", parla: "vasca.parla",
        con: { esca: esca, gamberto: tuffoGamberto, pila: "vasca.pila", filo: "vasca.filo", lanterna: "vasca.lanterna" } },
      { id: "cassetta", nome: "h2.cassetta", forma: "M1092 552 L1168 552 L1168 612 L1092 612 Z", arrivo: [1110, 720], vista: "schiena",
        guarda: function (m) { return m.flag("cassettaVuota") ? "cassetta.vuota" : "cassetta.guarda"; },
        usa: async function (m) {
          if (m.flag("cassettaVuota")) return "cassetta.vuota";
          await m.posa("prende", 600);
          m.flag("cassettaVuota", true);
          m.prendi("pila", [1130, 580]);
          m.prendi("filo", [1130, 580]);
          await m.pensa("cassetta.presi");
        } },
      { id: "lampada", nome: "h2.lampada", forma: "M1170 515 L1238 515 L1238 585 L1170 585 Z", arrivo: [1200, 720], vista: "schiena", elemento: "lampada",
        presente: function (m) { return !m.flag("lampadaPresa"); },
        guarda: "lampada.guarda",
        usa: async function (m) {
          await m.posa("prende", 600);
          m.flag("lampadaPresa", true);
          m.prendi("lampada", [1200, 550]);
          await m.pensa("lampada.presa");
        } },
      { id: "vetrine", nome: "h2.vetrinePesci", forma: "M662 485 L838 485 L838 648 L662 648 Z", arrivo: [750, 720], vista: "schiena",
        guarda: "vetrine.pesci.guarda", usa: vetrinePesci },
      { id: "ritratto", nome: "h2.ritrattoCt", forma: "M1450 295 L1545 295 L1545 445 L1450 445 Z", arrivo: [1400, 740], verso: 1, elemento: "ritratto-ct",
        elementi: ["ritratto-ct", "ritratto-ct-vuoto"],
        guarda: function (m) { return m.flag("courtenayFuori") ? "ct.cornice.vuota" : "ct.guarda"; }, usa: ritratto, parla: ritratto },
      { id: "courtenay", nome: "h2.courtenay", forma: "M955 520 L1065 520 L1065 775 L955 775 Z", arrivo: [880, 800], verso: 1, attore: "courtenay",
        presente: function (m) { return m.flag("courtenayFuori"); },
        guarda: "ct.guarda.fuori", parla: parlaCourtenay, usa: parlaCourtenay,
        con: { lanterna: lanternaACourtenay, scaglia: "ct.scaglia", gamberto: "ct.gamberto" } },
      { id: "cilindro", nome: "h2.cilindro", forma: "M1240 430 L1425 430 L1425 745 L1240 745 Z", arrivo: [1250, 790], verso: 1,
        guarda: "cilindro.guarda", usa: salmoni },
      { id: "rete", nome: "h2.rete", forma: "M820 120 L1165 120 L1165 335 L820 335 Z", arrivo: [990, 720], vista: "schiena",
        presente: function (m) { return !m.flag("reteCaduta"); },
        guarda: "rete.guarda", usa: "rete.usa",
        con: { forbici: async function (m) {
          await m.pensa("rete.taglio.1");
          await m.posa("usa", 600);
          m.suono("stoffa");
          await m.vola(C.img("oggetti/rete.webp"), [990, 230], [1000, 800], { arco: -40, durata: 700, giri: 0.3, grandezza: 150 });
          m.suono("tonfo");
          m.particelle("polvere", 1000, 810, 14);
          m.flag("reteCaduta", true);
          await m.pensa("rete.taglio.2");
        } } },
      { id: "rete-giu", nome: "h2.reteGiu", forma: "M925 755 L1075 755 L1075 870 L925 870 Z", arrivo: [900, 820], verso: 1, elemento: "rete-giu",
        presente: function (m) { return m.flag("reteCaduta") && !m.flag("retePresa"); },
        guarda: "rete.giu.guarda",
        usa: async function (m) {
          await m.posa("prende", 600);
          m.flag("retePresa", true);
          m.prendi("rete", [1000, 810]);
          await m.pensa("rete.presa");
        } },
      { id: "scaffale", nome: "h2.scaffale", forma: "M1470 470 L1560 470 L1560 650 L1470 650 Z", arrivo: [1430, 760], verso: 1,
        guarda: "scaffale.guarda", usa: "scaffale.usa" },
      { id: "u-atrio", nome: "h2.uAtrio", forma: "M600 850 L1000 850 L1000 900 L600 900 Z", arrivo: [800, 860],
        uscita: { stanza: "atrio", arrivo: [890, 680, 1, "fronte"] } }
    ],
    entrata: async function (m) {
      if (!m.flag("acquarioVisto")) {
        m.flag("acquarioVisto", true);
        m.suono("gabbiani");
        await m.pensa("acq.entrata.1");
        await m.dice("gamberto", "acq.entrata.g");
      }
    }
  });

  C.aiutiStanze.acquario = function (m) {
    if (!m.flag("cassettaVuota")) return { id: "q-cassetta", chi: C.chi(m), chiavi: ["aiuto.q.cassetta1", "aiuto.q.cassetta2"] };
    if (!m.flag("gattuccioFuori") && !m.ha("esca")) return { id: "q-esca", chi: C.chi(m), chiavi: ["aiuto.q.esca1", "aiuto.q.esca2", "aiuto.q.esca3"] };
    if (!m.flag("gattuccioFuori")) return { id: "q-vasca", chi: C.chi(m), chiavi: ["aiuto.q.vasca1", "aiuto.q.vasca2"] };
    if (!m.flag("chiaveTrovata")) return { id: "q-tuffo", chi: "nina", chiavi: ["aiuto.q.tuffo1", "aiuto.q.tuffo2"] };
    if (!m.flag("tessera-pesci")) return { id: "q-vetrine", chi: C.chi(m), chiavi: ["aiuto.q.vetrine1", "aiuto.q.vetrine2"] };
    if (!m.flag("courtenayFatta")) return { id: "q-ritratto", chi: C.chi(m), chiavi: ["aiuto.q.ritratto1", "aiuto.q.ritratto2"] };
    if (!m.flag("schizzoDato")) return { id: "q-luce", chi: C.chi(m), chiavi: ["aiuto.q.luce1", "aiuto.q.luce2"] };
    if (!m.flag("lampadaPresa")) return { id: "q-lampada", chi: C.chi(m), chiavi: ["aiuto.q.lampada1", "aiuto.q.lampada2"] };
    if (!m.flag("retePresa")) return { id: "q-rete", chi: C.chi(m), chiavi: ["aiuto.q.rete1", "aiuto.q.rete2"] };
    return { id: "q-fatto", chi: C.chi(m), chiavi: ["aiuto.q.fatto"] };
  };
})();
