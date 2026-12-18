/* =====================================================================
   Capitolo 2 · Stanza: L'ATRIO (sfondo dipinto)
   Tutorial: la lanterna sveglia Gamberto (nella sua tazzina).
   La teca vuota del celacanto con l'etichetta rosa del Barone.
   La serratura «a raggi X» dell'acquario: radiografie VERE da riconoscere (corda dorsale e classi).
   La porta dello stagno si apre con la chiave a pesce (si trova nell'acquario).
   ===================================================================== */
(function () {
  var C = Cap2;
  Grafica.sfondoImmagine("v-atrio", C.img("atrio.webp"));

  /* le radiografie della serratura: l'ordine cambia a ogni partita */
  var RAGGI = [
    { foto: "x-pesce", classe: "pesci" }, { foto: "x-rana", classe: "anfibi" },
    { foto: "x-lucertola", classe: "rettili" }, { foto: "x-uccello", classe: "uccelli" }
  ];
  var OPZ_CLASSI = [["classe.pesci", "pesci"], ["classe.anfibi", "anfibi"], ["classe.rettili", "rettili"], ["classe.uccelli", "uccelli"], ["classe.mammiferi", "mammiferi"]];

  async function svegliaGamberto(m) {
    if (m.flag("gambertoSveglio")) return "gamberto.giaSveglio";
    await m.posa("usa", 700);
    m.particelle("scintille", 1250, 640, 16);
    m.suono("magia");
    m.vista("spavento", "gamberto");
    await m.scuoti("gamberto");
    m.flag("gambertoSveglio", true);
    await m.dice("gamberto", "a2.g.1");
    m.vista("fronte", "gamberto");
    await m.pensa("a2.n.1");
    await m.dice("gamberto", "a2.g.2");
    await m.pensa("a2.n.2");
    await m.dice("gamberto", "a2.g.3");
    m.flag("gambertoConMe", true);
    m.prendi("gamberto", [1250, 680]);
    m.annota("q2.gamberto");
    await m.festa();
  }

  async function parlaRosa(m) {
    if (!m.flag("rosaParlato")) {
      m.flag("rosaParlato", true);
      await m.dice("rosa", "a2.r.1");
      await m.pensa("a2.n.r1");
      await m.dice("rosa", "a2.r.2");
      await m.dice("rosa", "a2.r.3");
      m.annota("q2.missione");
      return;
    }
    for (;;) {
      var v = await m.scegli([
        { testo: "dlg.r.barone", valore: "barone" },
        { testo: "dlg.r.celacanto", valore: "celacanto" },
        { testo: "dlg.r.porte", valore: "porte" },
        { testo: "dlg.r.ciao", valore: "ciao" }
      ]);
      await m.pensa("dlg.r." + v);
      await m.dice("rosa", "dlg.r." + v + ".r");
      if (v === "ciao") return;
    }
  }

  /* la serratura a raggi X: prima la corda dorsale, poi quattro radiografie vere (in ordine casuale), infine una mano */
  async function serratura(m) {
    if (m.flag("raggiFatti")) return "raggi.fatto";
    if (!m.flag("gambertoSveglio")) return "raggi.prima";
    await m.pensa("raggi.1");
    await m.dice("gamberto", "raggi.g1");
    if (!m.flag("raggi-corda")) {
      await C.finoAlGiusto(m, "raggi.corda.bivio", [
        ["raggi.corda.giusta", "giusta"], ["raggi.corda.midollo", "midollo"], ["raggi.corda.vertebre", "vertebre"], ["raggi.corda.muscolo", "muscolo"]
      ], function (v) { return "raggi.corda." + v + ".spiega"; }, "p1-corda",
        { id: "corda", chiavi: ["hq.corda.1", "hq.corda.2", "hq.corda.3"] });
      m.flag("raggi-corda", true);
      m.annota("q2.corda");
      await m.pensa("raggi.corda.ok");
    }
    // ordine delle radiografie: casuale, salvato nella partita
    var st = m.stato.flag;
    if (!st.ordineRaggi) st.ordineRaggi = RAGGI.map(function (r, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    for (var k = 0; k < st.ordineRaggi.length; k++) {
      var r = RAGGI[st.ordineRaggi[k]];
      if (m.flag("raggio-" + r.foto)) continue;
      await m.foto(C.f(r.foto, { titolo: "raggi.foto.titolo", param: { n: String(k + 1) }, testo: "raggi.foto.testo" }));
      await C.finoAlGiusto(m, "raggi.classe.bivio", OPZ_CLASSI.map(function (o) { return [o[0], o[1] === r.classe ? "giusta" : o[1]]; }),
        function () { return "raggi." + r.classe + ".no"; }, "p1-raggi-" + r.classe,
        { id: "raggi-" + r.classe, chiavi: ["hq.raggi.1", "hq.raggi." + r.classe, "hq.raggi." + r.classe + ".sol"] });
      m.flag("raggio-" + r.foto, true);
      await m.pensa("raggi.ok." + r.classe);
    }
    // l'ultima: la prima radiografia di una mano umana (22 dicembre 1895)
    await m.foto(C.f("x-mano", { titolo: "raggi.mano.titolo", testo: "raggi.mano.testo" }));
    await m.dice("gamberto", "raggi.mano.g");
    await C.finoAlGiusto(m, "raggi.classe.bivio", OPZ_CLASSI.map(function (o) { return [o[0], o[1] === "mammiferi" ? "giusta" : o[1]]; }),
      function () { return "raggi.mammiferi.no"; }, "p1-raggi-mammiferi",
      { id: "raggi-mano", chiavi: ["hq.raggi.1", "hq.raggi.mammiferi", "hq.raggi.mammiferi.sol"] });
    m.flag("raggiFatti", true);
    m.suono("porta");
    m.particelle("stelle", 885, 540, 20);
    await m.pensa("raggi.aperta");
    await m.dice("gamberto", "raggi.g2");
    m.annota("q2.classi");
  }

  Motore.stanza("atrio", {
    sfondo: "v-atrio",
    pavimento: { xMin: 140, xMax: 1460, yMin: 620, yMax: 880 },
    scala: { lontano: { y: 640, s: 0.283 }, vicino: { y: 880, s: 0.85 } },
    tinta: "brightness(.84) saturate(.78) sepia(.14) contrast(.95)",
    attori: [
      C.nina(560, 780, 1),
      C.gamberto(1250, 740, function (m) { return !m.flag("gambertoConMe"); }),
      C.persona("rosa", "rosa", 430, 1080, 700, -1),
      C.scienziato("teodoro", 310, 300, 690, 1, function (m) { return C.teodoroDove(m) === "atrio"; })
    ],
    elementi: [
      { id: "luce-vetrata", x: 560, y: 120, larghezza: 520, altezza: 380, emetti: { tipo: "pulviscolo", ogni: 1600, n: 3, largo: 520, alto: 380 } },
      { id: "teca", x: 417, y: 588, larghezza: 96, altezza: 142, classe: "appoggiato", svg: C.figura(C.img("oggetti/teca.webp")) },
      { id: "celacanto-teca", x: 424, y: 603, larghezza: 83, altezza: 49, svg: C.figura(C.img("oggetti/celacanto.webp")),
        visibile: function (m) { return m.flag("celacantoATetto"); } },
      { id: "etichetta-barone", classe: "etichetta rosa piccola", testo: "atrio.etichetta", x: 414, y: 664, rotazione: -6,
        visibile: function (m) { return !m.flag("celacantoATetto"); } },
      { id: "lanterna", x: 199, y: 778, larghezza: 36, altezza: 72, classe: "appoggiato", svg: C.figura(C.img("oggetti/lanterna.webp")),
        visibile: function (m) { return !m.flag("lanternaPresa"); } },
      { id: "diafanoscopio", x: 790, y: 468, larghezza: 62, altezza: 84,
        svg: '<svg viewBox="0 0 62 84"><rect x="2" y="2" width="58" height="80" rx="5" fill="#2b2630" stroke="#8a7a5a" stroke-width="3"/><rect x="8" y="8" width="46" height="60" rx="3" fill="#cfe8ff" opacity=".85"/><path d="M31 14 L31 62 M20 22 L42 22 M18 32 L44 32 M20 42 L42 42 M22 52 L40 52" stroke="#3a4a66" stroke-width="3" opacity=".7"/><circle cx="31" cy="75" r="4" fill="#7fe3a0"/></svg>' }
    ],
    hotspot: [
      { id: "panca", nome: "h2.panca", forma: "M100 770 L340 770 L340 900 L100 900 Z", arrivo: [330, 800], verso: -1, elemento: "lanterna",
        guarda: function (m) { return m.flag("lanternaPresa") ? "atrio.panca.vuota" : "atrio.panca.guarda"; },
        usa: async function (m) {
          if (m.flag("lanternaPresa")) return "atrio.panca.vuota";
          await m.posa("prende", 600);
          m.flag("lanternaPresa", true);
          m.prendi("lanterna", [216, 790]);
          await m.pensa("atrio.lanterna.presa");
        } },
      { id: "gamberto", nome: "h2.gamberto", forma: "M1180 620 L1320 620 L1320 750 L1180 750 Z", arrivo: [1150, 800], verso: 1,
        presente: function (m) { return !m.flag("gambertoConMe"); },
        guarda: function (m) { return m.flag("gambertoSveglio") ? "gamberto.guarda.sveglio" : "gamberto.guarda"; },
        usa: function (m) { return m.flag("gambertoSveglio") ? null : "gamberto.usa"; },
        parla: function (m) { return m.flag("gambertoSveglio") ? m.dice("gamberto", "a2.g.3") : "gamberto.parla"; },
        con: { lanterna: svegliaGamberto } },
      { id: "rosa", nome: "h2.rosa", forma: "M1020 400 L1140 400 L1140 710 L1020 710 Z", arrivo: [960, 760], verso: 1,
        presente: function (m) { return !m.flag("reteStesa"); },
        guarda: "atrio.rosa.guarda", parla: parlaRosa, usa: "atrio.rosa.usa",
        con: { gamberto: function (m) { return m.dice("rosa", "atrio.rosa.gamberto"); }, scaglia: function (m) { return m.dice("rosa", "atrio.rosa.scaglia"); } } },
      { id: "teca", nome: "h2.teca", forma: "M412 584 L518 584 L518 732 L412 732 Z", arrivo: [470, 790], vista: "schiena", elementi: ["teca", "etichetta-barone"],
        guarda: function (m) { return m.flag("celacantoATetto") ? "atrio.teca.piena" : "atrio.teca.guarda"; },
        usa: "atrio.teca.usa",
        parla: function (m) { return m.dice("gamberto", m.flag("celacantoATetto") ? "atrio.teca.g2" : "atrio.teca.g"); } },
      { id: "albero", nome: "h2.albero", forma: "M640 300 L930 300 L900 690 L660 690 Z", arrivo: [790, 740], vista: "schiena",
        guarda: "atrio.albero.guarda", usa: "atrio.albero.usa" },
      { id: "balena", nome: "h2.balena", forma: "M800 45 L1085 45 L1085 310 L800 310 Z", arrivo: [940, 720], vista: "schiena",
        guarda: "atrio.balena.guarda", usa: "atrio.balena.usa" },
      { id: "diafanoscopio", nome: "h2.diafanoscopio", forma: "M785 462 L857 462 L857 556 L785 556 Z", arrivo: [830, 680], vista: "schiena", elemento: "diafanoscopio",
        guarda: function (m) { return m.flag("raggiFatti") ? "raggi.fatto" : "atrio.diaf.guarda"; }, usa: serratura },
      { id: "u-acquario", nome: "h2.uAcquario", forma: "M858 492 L922 492 L922 600 L858 600 Z", arrivo: [890, 650],
        uscita: { stanza: "acquario", arrivo: [800, 820, 1, "schiena"], se: function (m) { return m.flag("raggiFatti"); },
          chiusa: "atrio.acquario.chiuso" } },
      { id: "u-stagno", nome: "h2.uStagno", forma: "M1108 492 L1178 492 L1178 600 L1108 600 Z", arrivo: [1140, 650],
        uscita: { stanza: "stagno", arrivo: [800, 840, 1, "schiena"], se: function (m) { return m.flag("stagnoAperto"); },
          chiusa: "atrio.stagno.chiuso" },
        con: { chiave: async function (m) {
          m.togli("chiave"); m.flag("stagnoAperto", true);
          m.suono("porta"); m.particelle("stelle", 1142, 545, 16);
          await m.pensa("atrio.stagno.apre");
        } } },
      { id: "u-scalone", nome: "h2.uScalone", forma: "M935 500 L1065 500 L1070 600 L930 600 Z", arrivo: [1000, 650],
        uscita: { stanza: "voliera", arrivo: [130, 800, 1, "profilo"], se: function (m) { return m.flag("raggiFatti"); },
          chiusa: "atrio.scalone.chiuso" } },
      C.hotspotTeodoro("atrio", "M240 560 L365 560 L365 695 L240 695 Z", [420, 740], -1),
      { id: "vetrine", nome: "h2.vetrine", forma: "M60 455 L205 455 L205 645 L60 645 Z", arrivo: [240, 720], verso: -1,
        guarda: "atrio.vetrine.guarda", usa: "atrio.vetrine.usa" },
      { id: "ringhiera", nome: "h2.ringhiera", forma: "M1330 730 L1540 730 L1540 900 L1330 900 Z", arrivo: [1300, 830], verso: 1,
        guarda: "atrio.ringhiera.guarda", usa: "atrio.ringhiera.usa" }
    ]
  });

  C.aiutiStanze.atrio = function (m) {
    if (!m.flag("lanternaPresa")) return { id: "a-lanterna", chi: "nina", chiavi: ["aiuto.a.lanterna1", "aiuto.a.lanterna2"] };
    if (!m.flag("gambertoSveglio")) return { id: "a-gamberto", chi: "nina", chiavi: ["aiuto.a.gamberto1", "aiuto.a.gamberto2"] };
    if (!m.flag("raggiFatti")) return { id: "a-raggi", chi: C.chi(m), chiavi: ["aiuto.a.raggi1", "aiuto.a.raggi2"] };
    if (!m.flag("stagnoAperto") && !m.ha("chiave")) return { id: "a-acquario", chi: C.chi(m), chiavi: ["aiuto.a.acquario1", "aiuto.a.acquario2"] };
    if (!m.flag("stagnoAperto")) return { id: "a-chiave", chi: C.chi(m), chiavi: ["aiuto.a.chiave1", "aiuto.a.chiave2"] };
    return { id: "a-giro", chi: C.chi(m), chiavi: ["aiuto.a.giro1", "aiuto.a.giro2"] };
  };
})();
