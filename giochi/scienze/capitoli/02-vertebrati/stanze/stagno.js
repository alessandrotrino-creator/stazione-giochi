/* =====================================================================
   Capitolo 2 · Stanza: LO STAGNO E IL TERRARIO
   FERMATA INTERMEDIA all'ingresso.
   Lo spruzzino riempito nella fontana sveglia la rana (respira anche con la pelle; il sacco vocale, foto vere).
   La lampada dell'acquario scalda la lucertola (ectoterma): il Barone la afferra per la coda… e resta con la coda in mano.
   Sotto la lucertola: le forbici (servono per la rete dell'acquario). Il sasso di fiume sul bordo della fontana.
   Bivio di classe con Mary Anning: l'ittiosauro è un pesce o un rettile?
   ===================================================================== */
(function () {
  var C = Cap2;
  Grafica.sfondoImmagine("v-stagno", C.img("stagno.webp"));

  async function svegliaRana(m) {
    if (m.flag("ranaSveglia")) return "rana.gia";
    await m.posa("usa", 700);
    m.particelle("schizzi", 1440, 620, 14);
    m.suono("schizzo");
    await m.aspetta(500);
    m.flag("ranaSveglia", true);
    m.suono("rana");
    await m.scuoti("rana");
    await m.pensa("rana.sveglia.1");
    await C.finoAlGiusto(m, "rana.pelle.bivio", [
      ["rana.pelle.giusta", "giusta"], ["rana.pelle.branchie", "branchie"], ["rana.pelle.sole", "sole"], ["rana.pelle.beve", "beve"]
    ], function (v) { return "rana.pelle." + v + ".spiega"; }, "p3-pelle",
      { id: "pelle", chiavi: ["hq.pelle.1", "hq.pelle.2", "hq.pelle.3"] });
    m.annota("q2.pelle");
    // perché si gonfia? tre foto vere della stessa rana
    await m.foto(C.f("rana-sacco0", { titolo: "rana.sacco.titolo", testo: "rana.sacco.0" }));
    await m.foto(C.f("rana-sacco2", { titolo: "rana.sacco.titolo", testo: "rana.sacco.2" }));
    m.suono("rana");
    await C.finoAlGiusto(m, "rana.sacco.bivio", [
      ["rana.sacco.giusta", "giusta"], ["rana.sacco.aria", "aria"], ["rana.sacco.cibo", "cibo"], ["rana.sacco.paura", "paura"]
    ], function (v) { return "rana.sacco." + v + ".spiega"; }, "p3-sacco",
      { id: "sacco", chiavi: ["hq.sacco.1", "hq.sacco.2", "hq.sacco.3"] });
    m.annota("q2.sacco");
    // salta nello stagno
    m.flag("ranaInAcqua", true);
    await m.vola(C.img("oggetti/rana.webp"), [1447, 650], [795, 683], { arco: 200, durata: 950, giri: 0, grandezza: 46 });
    m.suono("schizzo");
    m.particelle("schizzi", 800, 680, 18);
    await m.pensa("rana.salta");
    await cicloRana(m);
    await anfibi(m);
  }

  /* trascina e posa: la metamorfosi della rana, con foto vere */
  async function cicloRana(m) {
    if (m.flag("cicloFatto")) return;
    await m.dice("gamberto", "ciclo.g");
    C.domanda(m, "ciclo", ["hq.ciclo.1", "hq.ciclo.2", "hq.ciclo.3"]);
    var FASI = ["girino", "zampe", "ranocchio", "adulta"];
    await m.trascina({ titolo: "ciclo.titolo", area: { l: 1000, a: 300 }, chiave: "ordineCiclo", pezzo: { l: 170, a: 120 },
      sfondoSvg: '<svg viewBox="0 0 1000 300"><g fill="#ffe7a8" opacity=".8"><path d="M258 150 l-22 -14 v28 z"/><path d="M508 150 l-22 -14 v28 z"/><path d="M758 150 l-22 -14 v28 z"/></g></svg>',
      posti: FASI.map(function (f, i) { return { id: "fase-" + (i + 1), x: 1 + i * 25, y: 18, l: 22, a: 64, etichetta: "ciclo.f" + (i + 1) }; }),
      pezzi: [
        { id: "girino", src: C.foto("girino"), giusto: "fase-1" },
        { id: "zampe", src: C.foto("ciclo-girino-zampe"), giusto: "fase-2" },
        { id: "ranocchio", src: C.foto("ciclo-ranocchio"), giusto: "fase-3" },
        { id: "adulta", src: C.foto("rana-sacco0"), giusto: "fase-4" }
      ],
      spiega: function (pezzo) { return "ciclo.no." + pezzo; },
      errore: function () { m.errore("p3-ciclo"); }
    });
    C.domanda(m, null);
    m.flag("cicloFatto", true);
    m.annota("q2.metamorfosi");
    await m.dice("gamberto", "ciclo.ok");
  }

  async function anfibi(m) {
    if (m.flag("tessera-anfibi")) return;
    await m.dice("gamberto", "anfibi.g");
    C.domanda(m, "anfibi", ["hq.anfibi.1", "hq.anfibi.2", "hq.anfibi.3"]);
    for (;;) {
      var v = await m.scegliFoto([
        C.f("raganella", { valore: "raganella", testo: "foto.raganella" }), C.f("salamandra", { valore: "salamandra", testo: "foto.salamandra" }),
        C.f("cecilia", { valore: "cecilia", testo: "foto.cecilia" }), C.f("serpente", { valore: "serpente", testo: "foto.serpente" }),
        C.f("coccodrillo", { valore: "coccodrillo", testo: "foto.coccodrillo" }), C.f("testuggine", { valore: "testuggine", testo: "foto.testuggine" })
      ], "anfibi.titolo", { multipla: true });
      var giusti = ["raganella", "salamandra", "cecilia"];
      var intrusi = v.filter(function (x) { return giusti.indexOf(x) < 0; });
      if (!intrusi.length && v.length === 3) break;
      m.suono("errore"); m.errore("p3-anfibi");
      if (intrusi.length) await m.dice(C.chi(m), "anfibi.no." + intrusi[0]);
      else await m.dice(C.chi(m), v.indexOf("cecilia") < 0 ? "anfibi.manca.cecilia" : "anfibi.manca");
    }
    C.domanda(m, null);
    m.festa();
    m.annota("q2.anfibi");
    // la scheda del museo e i tre cassetti degli anfibi
    await C.scheda(m, "sch.anfibi.titolo", "sch.anfibi.intro", [
      { foto: "rospo", nome: "sch.anuri", testo: "sch.anuri.t" },
      { foto: "tritone", nome: "sch.urodeli", testo: "sch.urodeli.t" },
      { foto: "cecilia", nome: "sch.apodi", testo: "sch.apodi.t" }]);
    m.annota("q2.anfibi.gruppi");
    C.domanda(m, "cl-anfibi", ["hq.clanfibi.1", "hq.clanfibi.2", "hq.clanfibi.3"]);
    await C.classifica(m, { titolo: "cl.anfibi.titolo", chiave: "ordineAnfibi", errore: "p3-classi",
      cassetti: [["anuri", "sch.anuri"], ["urodeli", "sch.urodeli"], ["apodi", "sch.apodi"]],
      foto: [["rana-sacco0", "anuri"], ["rospo", "anuri"], ["raganella", "anuri"], ["salamandra", "urodeli"], ["tritone", "urodeli"], ["cecilia", "apodi"]] });
    C.domanda(m, null);
    m.festa();
    await m.dice("gamberto", "cl.anfibi.ok");
    await C.finoAlGiusto(m, "q.rospo.bivio", [
      ["q.rospo.giusta", "giusta"], ["q.rospo.meta", "meta"], ["q.rospo.rettile", "rettile"], ["q.rospo.pelle", "pelle"]
    ], function (v) { return "q.rospo." + v + ".spiega"; }, "p3-rospo",
      { id: "rospo", chiavi: ["hq.rospo.1", "hq.rospo.2", "hq.rospo.3"] });
    m.annota("q2.rospo");
    C.tessera(m, "anfibi", [800, 660]);
    await m.pensa("anfibi.tessera");
  }

  async function scaldaLucertola(m) {
    if (m.flag("lucertolaSveglia")) return "terrario.gia";
    await m.posa("usa", 700);
    m.togli("lampada");
    m.flag("lampadaAccesa", true);
    m.particelle("scintille", 1300, 600, 10);
    await m.aspetta(900);
    m.flag("lucertolaSveglia", true);
    await m.scuoti("lucertola");
    await m.pensa("terrario.1");
    await C.finoAlGiusto(m, "terrario.bivio", [
      ["terrario.giusta", "giusta"], ["terrario.letargo", "letargo"], ["terrario.fame", "fame"], ["terrario.endo", "endo"]
    ], function (v) { return "terrario." + v + ".spiega"; }, "p4-ectotermi",
      { id: "ectotermi", chiavi: ["hq.ecto.1", "hq.ecto.2", "hq.ecto.3"] });
    m.annota("q2.ectotermi");
    // arriva il Barone
    m.flag("baronePresente", true);
    await m.aspetta(300);
    await m.dice("etichetti", "st.b.1");
    await m.pensa("st.n.1");
    await m.dice("etichetti", "st.b.2");
    m.suono("stoffa");
    m.flag("lucertolaScappata", true);
    m.particelle("polvere", 1300, 640, 12);
    await m.vola(C.img("oggetti/lucertola.webp"), [1300, 650], [1680, 780], { arco: 8, durata: 650, giri: 0, grandezza: 66 });
    await m.dice("etichetti", "st.b.3");
    await m.dice("gamberto", "st.g.1");
    await m.dice("etichetti", "st.b.4");
    await m.cammina(1700, 800, "etichetti");
    m.flag("baronePresente", false);
    // la coda
    await m.foto(C.f("coda-lucertola", { titolo: "coda.titolo", testo: "coda.testo" }));
    await C.finoAlGiusto(m, "coda.bivio", [
      ["coda.giusta", "giusta"], ["coda.uguale", "uguale"], ["coda.mai", "mai"], ["coda.ossa", "ossa"]
    ], function (v) { return "coda." + v + ".spiega"; }, "p4-coda",
      { id: "coda", chiavi: ["hq.coda.1", "hq.coda.2", "hq.coda.3"] });
    m.annota("q2.coda");
    await m.pensa("terrario.forbici");
  }

  async function annings(m) {
    if (m.flag("tessera-rettili")) { m.vista("parla", "anning"); await m.dice("anning", "an.dopo"); m.vista("fronte", "anning"); return; }
    if (!m.flag("anningSveglia")) {
      await C.sveglia(m, 345, 400);
      m.flag("anningSveglia", true);
      // scende dalla cornice e passeggia vicino ai suoi fossili
      m.flag("anningFuori", true);
      m.particelle("scintille", 345, 560, 14);
      await m.cammina(200, 800, "anning");
      m.vista("parla", "anning");
      await m.dice("anning", "an.1");
      await m.dice("anning", "an.2");
      await m.foto(C.f("ittiosauro", { titolo: "an.foto.titolo", testo: "an.foto.testo" }));
      m.figurina("anning");
      await m.dice("anning", "an.ossa");
      await m.dice("anning", "an.pinna.manca");
      m.flag("pinnaChiesta", true);
    }
    m.vista("parla", "anning");
    // senza la pinna lo scheletro non si può finire: ce l'ha il restauratore
    if (!m.flag("scheletroFatto") && !m.ha("pinna")) {
      if (m.flag("anningRicorda")) await m.dice("anning", "an.pinna.ricorda");
      m.flag("anningRicorda", true);
      m.vista("fronte", "anning");
      return;
    }
    // trascina e posa: rimettere insieme lo scheletro dell'ittiosauro
    if (!m.flag("scheletroFatto")) {
      m.togli("pinna");
      await m.dice("anning", "an.pinna.ok");
      C.domanda(m, "ossa", ["hq.ossa.1", "hq.ossa.2", "hq.ossa.3"]);
      await m.trascina({ titolo: "an.ossa.titolo", area: { l: 1000, a: 420 }, chiave: "ordineOssa", pezzo: { l: 130, a: 90 },
        sfondoSvg: '<svg viewBox="0 0 1000 420"><path d="M40 200 C120 170 220 150 330 140 C470 128 600 140 700 170 C760 188 800 200 840 215 C870 170 900 120 950 80 C930 150 925 200 930 230 C945 280 960 330 980 380 C920 330 880 290 845 250 C790 270 700 290 600 295 C470 300 330 285 220 265 C150 255 90 235 40 200 Z" fill="#2b2533" stroke="#5a5068" stroke-width="3"/><path d="M470 135 C500 80 540 60 560 55 C565 90 560 120 555 140" fill="#2b2533" stroke="#5a5068" stroke-width="3" stroke-dasharray="6 6"/></svg>',
        posti: [
          { id: "testa", x: 4, y: 33, l: 21, a: 22 },
          { id: "schiena", x: 30, y: 33, l: 30, a: 16 },
          { id: "davanti", x: 27, y: 62, l: 15, a: 25 },
          { id: "dietro", x: 58, y: 62, l: 11, a: 19 },
          { id: "coda", x: 83, y: 16, l: 15, a: 58 }
        ],
        pezzi: [
          { id: "cranio", svg: '<svg viewBox="0 0 200 90"><path d="M5 50 C40 35 100 25 150 20 C175 18 195 30 195 48 C195 68 170 78 140 76 C90 72 40 62 5 50 Z" fill="#efe3c8" stroke="#8a7a5a" stroke-width="3"/><circle cx="160" cy="44" r="16" fill="none" stroke="#8a7a5a" stroke-width="4"/><path d="M20 52 L120 60" stroke="#8a7a5a" stroke-width="2" stroke-dasharray="3 4"/></svg>', giusto: "testa" },
          { id: "colonna", svg: '<svg viewBox="0 0 260 60"><g fill="#efe3c8" stroke="#8a7a5a" stroke-width="2"><rect x="6" y="16" width="19" height="28" rx="6"/><path d="M15 16 L15 4" stroke-width="4"/><rect x="29" y="16" width="19" height="28" rx="6"/><path d="M38 16 L38 4" stroke-width="4"/><rect x="52" y="16" width="19" height="28" rx="6"/><path d="M61 16 L61 4" stroke-width="4"/><rect x="75" y="16" width="19" height="28" rx="6"/><path d="M84 16 L84 4" stroke-width="4"/><rect x="98" y="16" width="19" height="28" rx="6"/><path d="M107 16 L107 4" stroke-width="4"/><rect x="121" y="16" width="19" height="28" rx="6"/><path d="M130 16 L130 4" stroke-width="4"/><rect x="144" y="16" width="19" height="28" rx="6"/><path d="M153 16 L153 4" stroke-width="4"/><rect x="167" y="16" width="19" height="28" rx="6"/><path d="M176 16 L176 4" stroke-width="4"/><rect x="190" y="16" width="19" height="28" rx="6"/><path d="M199 16 L199 4" stroke-width="4"/><rect x="213" y="16" width="19" height="28" rx="6"/><path d="M222 16 L222 4" stroke-width="4"/><rect x="236" y="16" width="19" height="28" rx="6"/><path d="M245 16 L245 4" stroke-width="4"/></g></svg>', giusto: "schiena" },
          { id: "pinna-grande", svg: '<svg viewBox="0 0 150 110"><path d="M10 10 C75.0 0 140 33.0 142 66.0 C138 102 60.0 104 14 55.0 Z" fill="#efe3c8" stroke="#8a7a5a" stroke-width="3"/><ellipse cx="37.5" cy="33.0" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="63.0" cy="35.0" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="88.5" cy="37.0" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="114.0" cy="39.0" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="37.5" cy="51.7" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="63.0" cy="53.7" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="88.5" cy="55.7" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="114.0" cy="57.7" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="37.5" cy="70.4" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="63.0" cy="72.4" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="88.5" cy="74.4" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="114.0" cy="76.4" rx="9.0" ry="6.6" fill="none" stroke="#8a7a5a" stroke-width="2"/></svg>', giusto: "davanti" },
          { id: "pinna-piccola", svg: '<svg viewBox="0 0 150 110"><g transform="translate(25 18)"><path d="M10 10 C50.0 0 90 22.2 92 44.4 C88 66 40.0 68 14 37.0 Z" fill="#efe3c8" stroke="#8a7a5a" stroke-width="3"/><ellipse cx="25.0" cy="22.2" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="42.0" cy="24.2" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="59.0" cy="26.2" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="76.0" cy="28.2" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="25.0" cy="34.78" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="42.0" cy="36.78" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="59.0" cy="38.78" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="76.0" cy="40.78" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="25.0" cy="47.36" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="42.0" cy="49.36" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="59.0" cy="51.36" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="76.0" cy="53.36" rx="6.0" ry="4.4399999999999995" fill="none" stroke="#8a7a5a" stroke-width="2"/></g></svg>', giusto: "dietro" },
          { id: "coda", svg: '<svg viewBox="0 0 150 200"><path d="M10 110 C60 95 90 70 120 10 C110 70 112 110 120 130 C128 160 136 180 145 195 C110 170 80 140 60 125 C40 120 20 118 10 110 Z" fill="#efe3c8" stroke="#8a7a5a" stroke-width="3"/><path d="M12 110 C50 108 80 120 140 190" stroke="#8a7a5a" stroke-width="5" stroke-dasharray="6 4" fill="none"/></svg>', giusto: "coda" }
        ],
        spiega: function (pezzo) { return "an.ossa.no." + pezzo; },
        errore: function () { m.errore("p4-scheletro"); }
      });
      C.domanda(m, null);
      m.flag("scheletroFatto", true);
      await m.dice("anning", "an.ossa.ok");
    }
    // bivio di classe: si vota, poi si scopre
    var v = await m.scegli([
      { testo: "an.bivio.pesce", valore: "pesce" },
      { testo: "an.bivio.rettile", valore: "giusta" },
      { testo: "an.bivio.mammifero", valore: "mammifero" }
    ], "an.bivio", null, { mescola: true });
    if (v !== "giusta") { m.errore("p4-ittiosauro-" + v); await m.dice("anning", "an.bivio." + v + ".spiega"); }
    else m.festa();
    await m.dice("anning", "an.bivio.giusta.spiega");
    m.annota("q2.ittiosauro");
    // i rettili di oggi: la scheda del museo e le foto vere nei cassetti
    await m.dice("anning", "an.rettili.oggi");
    await C.scheda(m, "sch.rettili.titolo", "sch.rettili.intro", [
      { foto: "camaleonte", nome: "sch.squamati", testo: "sch.squamati.t" },
      { foto: "tartaruga-marina", nome: "sch.cheloni", testo: "sch.cheloni.t" },
      { foto: "alligatore", nome: "sch.loricati", testo: "sch.loricati.t" },
      { foto: "tuatara", nome: "sch.rincocefali", testo: "sch.rincocefali.t" }]);
    m.annota("q2.rettili.gruppi");
    C.domanda(m, "cl-rettili", ["hq.clrettili.1", "hq.clrettili.2", "hq.clrettili.3"]);
    await C.classifica(m, { titolo: "cl.rettili.titolo", chiave: "ordineRettili", errore: "p4-classi",
      cassetti: [["squamati", "sch.squamati"], ["cheloni", "sch.cheloni"], ["loricati", "sch.loricati"], ["rincocefali", "sch.rincocefali"]],
      foto: [["lucertola", "squamati"], ["geco", "squamati"], ["orbettino", "squamati"], ["vipera", "squamati"],
             ["testuggine", "cheloni"], ["tartaruga-marina", "cheloni"], ["coccodrillo", "loricati"], ["alligatore", "loricati"], ["tuatara", "rincocefali"]] });
    C.domanda(m, null);
    m.festa();
    await C.finoAlGiusto(m, "q.orbettino.bivio", [
      ["q.orbettino.giusta", "giusta"], ["q.orbettino.serpente", "serpente"], ["q.orbettino.anfibio", "anfibio"], ["q.orbettino.verme", "verme"]
    ], function (v) { return "q.orbettino." + v + ".spiega"; }, "p4-orbettino",
      { id: "orbettino", chiavi: ["hq.orbettino.1", "hq.orbettino.2", "hq.orbettino.3"] }, null, "anning");
    m.annota("q2.rettili");
    C.tessera(m, "rettili", [390, 560]);
    await m.dice("anning", "an.3");
    m.vista("fronte", "anning");
  }

  Motore.stanza("stagno", {
    sfondo: "v-stagno",
    pavimento: { xMin: 140, xMax: 1500, yMin: 760, yMax: 880 },
    scala: { lontano: { y: 640, s: 0.283 }, vicino: { y: 880, s: 0.85 } },
    tinta: "brightness(.82) saturate(.82) sepia(.12) contrast(.95)",
    attori: [
      C.nina(800, 840, 1),
      C.persona("etichetti", "barone", 470, 1180, 820, -1, function (m) { return m.flag("baronePresente"); }),
      C.scienziato("anning", 405, 200, 800, 1, function (m) { return m.flag("anningFuori"); })
    ],
    elementi: [
      { id: "gocce-fontana", x: 848, y: 548, larghezza: 50, altezza: 24, emetti: { tipo: "gocce", ogni: 900, n: 3, largo: 40 } },
      { id: "onda-1", x: 690, y: 676, larghezza: 70, altezza: 22, classe: "onda" },
      { id: "onda-2", x: 960, y: 690, larghezza: 56, altezza: 18, classe: "onda", stile: "animation-delay: -1.4s; animation-duration: 3.8s" },
      { id: "onda-3", x: 820, y: 712, larghezza: 64, altezza: 20, classe: "onda", stile: "animation-delay: -2.5s; animation-duration: 4.4s" },
      { id: "rana", x: 1417, y: 626, larghezza: 60, altezza: 48, classe: "appoggiato", svg: C.figura(C.img("oggetti/rana.webp")),
        stato: function (m) { return m.flag("ranaSveglia") ? "respira" : "secca"; },
        visibile: function (m) { return !m.flag("ranaInAcqua"); } },
      { id: "rana-acqua", x: 772, y: 665, larghezza: 46, altezza: 37, classe: "respira", svg: C.figura(C.img("oggetti/rana.webp")),
        visibile: function (m) { return m.flag("ranaInAcqua"); } },
      { id: "spruzzino", x: 1514, y: 609, larghezza: 28, altezza: 50, classe: "appoggiato", svg: C.figura(C.img("oggetti/spruzzino.webp")),
        visibile: function (m) { return !m.flag("spruzzinoPreso"); } },
      { id: "lucertola", x: 1265, y: 630, larghezza: 70, altezza: 42, classe: "guizza", svg: C.figura(C.img("oggetti/lucertola.webp")),
        visibile: function (m) { return !m.flag("lucertolaScappata"); } },
      { id: "forbici", x: 1277, y: 646, larghezza: 40, altezza: 40, classe: "appoggiato", svg: C.figura(C.img("oggetti/forbici.webp")),
        visibile: function (m) { return m.flag("lucertolaScappata") && !m.flag("forbiciPrese"); } },
      { id: "luce-lampada", x: 1230, y: 520, larghezza: 160, altezza: 160, classe: "alone-caldo fiamma",
        svg: '<svg viewBox="0 0 160 160"><defs><radialGradient id="g-caldo"><stop offset="0" stop-color="#ffcf70" stop-opacity=".75"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="80" r="80" fill="url(#g-caldo)"/></svg>',
        visibile: function (m) { return m.flag("lampadaAccesa"); } },
      { id: "sasso", x: 469, y: 752, larghezza: 46, altezza: 36, classe: "appoggiato", svg: C.figura(C.img("oggetti/sasso.webp")),
        visibile: function (m) { return !m.flag("sassoPreso"); } },
      { id: "ritratto-an", x: 300, y: 318, larghezza: 90, altezza: 142, svg: C.figura(C.img("ritratti/anning.webp")), personaggio: "anning",
        visibile: function (m) { return !m.flag("anningFuori"); } },
      { id: "ritratto-an-vuoto", x: 300, y: 318, larghezza: 90, altezza: 142, classe: "ritratto-vuoto", svg: C.figura(C.img("ritratti/anning.webp")),
        visibile: function (m) { return m.flag("anningFuori"); } }
    ],
    hotspot: [
      { id: "fontana", nome: "h2.fontana", forma: "M540 600 L1080 600 L1100 740 L520 740 Z", arrivo: [800, 790], vista: "schiena", elemento: "rana-acqua",
        guarda: function (m) { return m.flag("ranaInAcqua") ? "fontana.guarda.rana" : "fontana.guarda"; },
        usa: "fontana.usa",
        con: { spruzzino: async function (m) {
          await m.posa("prende", 600);
          m.togli("spruzzino"); m.prendi("spruzzino-pieno");
          m.suono("schizzo"); m.particelle("schizzi", 800, 700, 10);
          await m.pensa("fontana.riempi");
        }, "spruzzino-pieno": "fontana.giaPieno", gamberto: function (m) { return m.dice("gamberto", "fontana.gamberto"); } } },
      { id: "rana", nome: "h2.rana", forma: "M1385 580 L1500 580 L1500 685 L1385 685 Z", arrivo: [1380, 790], verso: 1, elemento: "rana",
        presente: function (m) { return !m.flag("ranaInAcqua"); },
        guarda: "rana.guarda", usa: "rana.usa", parla: "rana.parla",
        con: { "spruzzino-pieno": svegliaRana, spruzzino: "rana.spruzzinoVuoto", lampada: "rana.lampada" } },
      { id: "spruzzino", nome: "h2.spruzzino", forma: "M1503 570 L1555 570 L1555 665 L1503 665 Z", arrivo: [1460, 800], verso: 1, elemento: "spruzzino",
        presente: function (m) { return !m.flag("spruzzinoPreso"); },
        guarda: "spruzzino.guarda",
        usa: async function (m) {
          await m.posa("prende", 600);
          m.flag("spruzzinoPreso", true);
          m.prendi("spruzzino", [1528, 615]);
          await m.pensa("spruzzino.preso");
        } },
      { id: "terrario", nome: "h2.terrario", forma: "M1210 490 L1380 490 L1380 700 L1210 700 Z", arrivo: [1260, 790], vista: "schiena", elementi: ["lucertola", "forbici"],
        guarda: function (m) { return m.flag("lucertolaScappata") ? (m.flag("forbiciPrese") ? "terrario.vuoto" : "terrario.forbici.guarda") : "terrario.guarda"; },
        usa: async function (m) {
          if (!m.flag("lucertolaScappata")) return "terrario.usa";
          if (m.flag("forbiciPrese")) return "terrario.vuoto";
          await m.posa("prende", 600);
          m.flag("forbiciPrese", true);
          m.prendi("forbici", [1296, 650]);
          await m.pensa("forbici.prese");
        },
        con: { lampada: scaldaLucertola, "spruzzino-pieno": "terrario.spruzzino" } },
      { id: "sasso", nome: "h2.sasso", forma: "M450 725 L535 725 L535 795 L450 795 Z", arrivo: [560, 810], verso: -1, elemento: "sasso",
        presente: function (m) { return !m.flag("sassoPreso"); },
        guarda: "sasso.guarda",
        usa: async function (m) {
          await m.posa("prende", 600);
          m.flag("sassoPreso", true);
          m.prendi("sasso", [492, 760]);
          await m.pensa("sasso.preso");
        } },
      { id: "fossili", nome: "h2.fossili", forma: "M275 445 L505 445 L505 665 L275 665 Z", arrivo: [400, 780], vista: "schiena",
        guarda: "fossili.guarda", usa: annings },
      { id: "ritratto", nome: "h2.ritrattoAn", forma: "M298 316 L392 316 L392 462 L298 462 Z", arrivo: [400, 780], vista: "schiena", elemento: "ritratto-an",
        elementi: ["ritratto-an", "ritratto-an-vuoto"],
        guarda: function (m) { return m.flag("anningFuori") ? "an.cornice.vuota" : "an.guarda"; }, usa: annings, parla: annings },
      { id: "anning", nome: "h2.anning", forma: "M145 540 L255 540 L255 805 L145 805 Z", arrivo: [320, 820], verso: -1, attore: "anning",
        presente: function (m) { return m.flag("anningFuori"); },
        guarda: "an.guarda.fuori", parla: annings, usa: annings,
        con: { pinna: annings, scaglia: "an.scaglia", gamberto: "an.gamberto", sasso: "an.sasso" } },
      { id: "barone", nome: "h2.barone", forma: "M1120 400 L1250 400 L1250 830 L1120 830 Z", arrivo: [1000, 830], verso: 1,
        presente: function (m) { return m.flag("baronePresente"); }, guarda: "barone.guarda" },
      { id: "felci", nome: "h2.felci", forma: "M0 760 L260 760 L260 900 L0 900 Z", arrivo: [240, 840], verso: -1,
        guarda: "felci.guarda", usa: "felci.usa" },
      { id: "u-atrio", nome: "h2.uAtrio", forma: "M600 860 L1000 860 L1000 900 L600 900 Z", arrivo: [800, 870],
        uscita: { stanza: "atrio", arrivo: [1140, 680, -1, "fronte"] } }
    ],
    entrata: async function (m) {
      if (!m.flag("fermataFatta")) {
        m.flag("fermataFatta", true);
        await m.cartello("fermata.titolo", "fermata.sotto", 3600);
        await m.pensa("fermata.nina");
        m.suono("coro-rane");
        await m.dice("gamberto", "st.entrata.g");
      }
    }
  });

  C.aiutiStanze.stagno = function (m) {
    if (!m.flag("ranaSveglia")) {
      if (!m.flag("spruzzinoPreso")) return { id: "s-spruzzino", chi: C.chi(m), chiavi: ["aiuto.s.rana1", "aiuto.s.rana2", "aiuto.s.rana3"] };
      if (!m.ha("spruzzino-pieno")) return { id: "s-riempi", chi: C.chi(m), chiavi: ["aiuto.s.riempi1", "aiuto.s.riempi2"] };
      return { id: "s-spruzza", chi: C.chi(m), chiavi: ["aiuto.s.spruzza1"] };
    }
    if (!m.flag("lucertolaSveglia")) return { id: "s-lucertola", chi: C.chi(m), chiavi: ["aiuto.s.lucertola1", "aiuto.s.lucertola2", m.ha("lampada") ? "aiuto.s.lucertola3" : "aiuto.s.lucertola4"] };
    if (!m.flag("forbiciPrese")) return { id: "s-forbici", chi: C.chi(m), chiavi: ["aiuto.s.forbici1"] };
    if (!m.flag("anningSveglia")) return { id: "s-anning", chi: C.chi(m), chiavi: ["aiuto.s.anning1", "aiuto.s.anning2"] };
    if (!m.flag("sassoPreso")) return { id: "s-sasso", chi: C.chi(m), chiavi: ["aiuto.s.sasso1", "aiuto.s.sasso2"] };
    if (!m.flag("tessera-rettili")) return m.ha("pinna") ? { id: "s-pinna-ok", chi: C.chi(m), chiavi: ["aiuto.s.pinna3"] }
      : { id: "s-pinna", chi: C.chi(m), chiavi: ["aiuto.s.pinna1", m.ha("cera") ? "aiuto.s.pinna2b" : "aiuto.s.pinna2"] };
    if (!m.flag("sassoPreso")) return { id: "s-sasso", chi: C.chi(m), chiavi: ["aiuto.s.sasso1", "aiuto.s.sasso2"] };
    return { id: "s-fatto", chi: C.chi(m), chiavi: ["aiuto.s.fatto"] };
  };
})();
