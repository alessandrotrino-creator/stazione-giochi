/* =====================================================================
   Capitolo 2 · FINALE (nell'atrio)
   Le cinque tessere sull'Albero della Vita: l'ordine della conquista della terraferma.
   L'Albero «parla»: il celacanto è nella pancia del gigante (lo scheletro di balena).
   Rosa tiene la rete, Nina LANCIA il sasso: la cassa cade nella rete. Il Barone: «è finto!»
   Poi: cliffhanger (la scaglia tiepida), ripasso, «Vero o inventato?».
   ===================================================================== */
(function () {
  var C = Cap2;

  var VERO_INVENTATO = [
    ["vi.1", true], ["vi.2", false], ["vi.3", true], ["vi.4", false], ["vi.5", false],
    ["vi.6", true], ["vi.7", false], ["vi.8", true], ["vi.9", true], ["vi.10", false]
  ];

  function tutteLeTessere(m) { return C.CLASSI.every(function (c) { return m.ha("tessera-" + c); }); }

  /* l'ordine della conquista della terraferma: pesci → anfibi → rettili (poi due rami: uccelli e mammiferi) */
  async function albero(m) {
    if (m.flag("alberoFatto")) return "albero.fatto";
    await m.pensa("fin.albero.1");
    await m.dice("gamberto", "fin.albero.g");
    // trascina e posa: ogni tessera sul suo ramo, dal più antico (in basso) ai più recenti (in cima)
    C.domanda(m, "albero", ["hq.albero.base", "hq.albero.0", "hq.albero.1", "hq.albero.2", "hq.albero.cima"]);
    var RAMO = { "ramo-1": "pesci", "ramo-2": "anfibi", "ramo-3": "rettili" };
    await m.trascina({ titolo: "fin.albero.trascina", area: { l: 1000, a: 520 }, sfondoSvg: '<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="tr-tronco" x1="0" x2="1"><stop offset="0" stop-color="#4a3424"/><stop offset=".5" stop-color="#7a5636"/><stop offset="1" stop-color="#3e2a1c"/></linearGradient></defs><g fill="#3f7a46" opacity=".55"><circle cx="330" cy="70" r="60"/><circle cx="690" cy="70" r="60"/><circle cx="420" cy="95" r="50"/><circle cx="600" cy="95" r="50"/><circle cx="300" cy="235" r="45"/><circle cx="740" cy="330" r="45"/><circle cx="260" cy="420" r="45"/></g><path d="M470 520 C480 420 470 330 490 250 C500 200 495 150 500 120 L515 120 C520 160 515 210 525 250 C545 330 535 420 545 520 Z" fill="url(#tr-tronco)"/><g fill="none" stroke="#6a4a2e" stroke-width="16" stroke-linecap="round"><path d="M480 440 C400 430 330 420 260 425"/><path d="M535 350 C610 340 680 330 740 335"/><path d="M488 260 C420 245 360 235 300 240"/><path d="M505 140 C450 100 400 80 330 75"/><path d="M512 140 C570 100 620 80 690 75"/></g><path d="M965 480 L965 60" stroke="#ffe7a8" stroke-width="4"/><path d="M953 80 L965 50 L977 80 Z" fill="#ffe7a8"/><text x="945" y="330" fill="#ffe7a8" font-size="24" transform="rotate(-90 945 330)" text-anchor="middle">tempo</text></svg>',
      chiave: "ordineTessere", pezzo: { l: 96, a: 96 },
      posti: [
        { id: "ramo-1", x: 13, y: 70, l: 13, a: 22, etichetta: "fin.albero.r1" },
        { id: "ramo-2", x: 73, y: 52, l: 13, a: 22, etichetta: "fin.albero.r2" },
        { id: "ramo-3", x: 17, y: 34, l: 13, a: 22, etichetta: "fin.albero.r3" },
        { id: "cima-a", x: 22, y: 4, l: 13, a: 22, accetta: ["uccelli", "mammiferi"] },
        { id: "cima-b", x: 66, y: 4, l: 13, a: 22, accetta: ["uccelli", "mammiferi"] }
      ],
      pezzi: C.CLASSI.map(function (c) { return { id: c, src: C.img("oggetti/tessera-" + c + ".webp"), giusto: c === "pesci" ? "ramo-1" : c === "anfibi" ? "ramo-2" : c === "rettili" ? "ramo-3" : "cima-a" }; }),
      spiega: function (pezzo, posto) { return RAMO[posto] ? "fin.albero." + RAMO[posto] + ".no" : "fin.albero.cima.no"; },
      errore: function (pezzo) { m.errore("p7-ordine-" + pezzo); }
    });
    C.domanda(m, null);
    C.CLASSI.forEach(function (c) { m.togli("tessera-" + c); m.flag("ramo-" + c, true); });
    m.particelle("foglie", 780, 420, 18);
    await m.pensa("fin.albero.ok2");
    m.particelle("stelle", 780, 330, 24);
    m.suono("magia");
    await m.dice("gamberto", "fin.albero.g2");
    m.annota("q2.evoluzione");
    m.flag("alberoFatto", true);
    // dall'albero cade un'etichetta rosa del Barone
    m.particelle("foglie", 790, 360, 16);
    await m.aspetta(500);
    await m.pensa("fin.biglietto.1");
    await m.dice("gamberto", "fin.biglietto.g");
    m.flag("cassaVisibile", true);
    m.particelle("scintille", 975, 180, 10);
    await m.pensa("fin.biglietto.2");
  }

  async function stendiRete(m) {
    if (!m.flag("cassaVisibile")) return "balena.rete.presto";
    if (m.flag("reteStesa")) return "balena.rete.gia";
    m.togli("rete");
    await m.dice("rosa", "fin.rosa.arriva");
    await m.cammina(1110, 760, "rosa");
    m.flag("reteStesa", true);
    m.suono("stoffa");
    await m.dice("rosa", "fin.rosa.rete");
    await m.pensa("fin.rete.ok");
  }

  async function lanciaSasso(m) {
    if (!m.flag("cassaVisibile")) return "atrio.balena.sasso.presto";
    if (!m.flag("reteStesa")) return "atrio.balena.sasso.senzaRete";
    m.togli("sasso");
    await m.cammina(900, 760);
    await m.lancia({ icona: C.img("oggetti/sasso.webp"), a: [975, 185], arrivo: "tonfo", effetto: "polvere", grandezza: 50 });
    m.flag("cassaCaduta", true);
    await m.vola(C.img("oggetti/cassa.webp"), [975, 185], [1005, 732], { arco: -30, durata: 800, giri: 0.4, grandezza: 76 });
    m.suono("tonfo");
    m.particelle("polvere", 1000, 730, 22);
    m.scuoti("rete-stesa"); m.scuoti("cassa-giu");
    await m.festa(1000, 680);
    await m.dice("rosa", "fin.rosa.presa");
    await m.pensa("fin.cassa.1");
    m.flag("celacantoATetto", true);
    m.particelle("stelle", 465, 600, 20);
    m.suono("successo");
    await barone(m);
  }

  async function barone(m) {
    m.flag("baroneFinale", true);
    await m.aspetta(400);
    await m.dice("etichetti", "fin.b.1");
    await m.pensa("fin.n.1");
    if (m.ha("schizzo")) {
      // lo schizzo del 1938: il pesce «finto» era già stato disegnato dal vero
      await m.vola(C.img("oggetti/schizzo.svg"), [800, 700], [380, 640], { arco: 80, durata: 700, grandezza: 90 });
      await m.pensa("fin.schizzo.n");
      await m.dice("etichetti", "fin.schizzo.b");
    }
    await m.dice("etichetti", "fin.b.2");
    await C.finoAlGiusto(m, "fin.vivente.bivio", [
      ["fin.vivente.giusta", "giusta"], ["fin.vivente.copia", "copia"], ["fin.vivente.uguale", "uguale"], ["fin.vivente.antenato", "antenato"]
    ], function (v) { return "fin.vivente." + v + ".spiega"; }, "p7-vivente",
      { id: "vivente", chiavi: ["hq.vivente.1", "hq.vivente.2", "hq.vivente.3"] });
    await m.dice("etichetti", "fin.b.3");
    await m.dice("rosa", "fin.rosa.b");
    await m.dice("etichetti", "fin.b.4");
    await m.cammina(-150, 800, "etichetti");
    m.flag("baroneFinale", false);
    // cliffhanger: la scaglia tiepida
    await m.dice("gamberto", "fin.g.1");
    await m.pensa("fin.n.2");
    await m.dice("gamberto", "fin.g.2");
    await m.pensa("fin.n.3");
    await m.dice("rosa", "fin.rosa.fine");
    m.annota("q2.cliffhanger");
    m.flag("finaleFatto", true);
    await m.cartello("fin.continua", "fin.prossimo", 3800);
    await ripasso(m);
    await veroInventato(m);
    m.fine("cap2.fine.titolo", "cap2.fine.testo");
  }

  async function ripasso(m) {
    await m.pannello(function (p, chiudi) {
      p.appendChild(crea("h2", Lingue.html("rip.titolo")));
      p.appendChild(crea("p", Lingue.html("rip.intro")));
      var l = crea("ul", "");
      l.className = "pn-elenco";
      ["rip.1", "rip.2", "rip.3", "rip.4", "rip.5", "rip.6", "rip.7", "rip.8", "rip.9"]
        .forEach(function (k) { l.appendChild(crea("li", Lingue.html(k))); });
      p.appendChild(l);
      p.appendChild(bottone(Lingue.html("rip.avanti"), chiudi));
    }, { chiudibile: false });
  }

  async function veroInventato(m) {
    var indice = 0, giuste = 0;
    await m.pannello(function (p, chiudi) {
      function disegna() {
        p.innerHTML = "";
        p.appendChild(crea("h2", Lingue.html("vi.titolo") + ' <small style="color:#c8c4dc">' + (Math.min(indice + 1, VERO_INVENTATO.length)) + "/" + VERO_INVENTATO.length + "</small>"));
        if (indice >= VERO_INVENTATO.length) {
          p.appendChild(crea("p", Lingue.html("vi.fine", { giuste: String(giuste), totale: String(VERO_INVENTATO.length) })));
          p.appendChild(bottone(Lingue.html("rip.avanti"), chiudi));
          return;
        }
        var d = VERO_INVENTATO[indice];
        p.appendChild(crea("p", '<b style="font-size:1.25em">' + Lingue.html(d[0]) + "</b>"));
        var riga = crea("div", ""); riga.style.display = "flex"; riga.style.gap = "16px";
        [[true, "vi.vero"], [false, "vi.inventato"]].forEach(function (s) {
          riga.appendChild(bottone(Lingue.html(s[1]), function () {
            var ok = s[0] === d[1];
            if (ok) giuste++;
            Suoni.effetto(ok ? "conferma" : "errore");
            p.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
            var esito = crea("div", Lingue.html(ok ? "vi.ok" : "vi.no") + " " + Lingue.html(d[0] + ".spiega"));
            esito.className = "pn-losapevi";
            p.appendChild(esito);
            p.appendChild(bottone(Lingue.html("rip.avanti"), function () { indice++; disegna(); }));
          }, s[0] ? "pn-tasto principale" : "pn-tasto"));
        });
        p.appendChild(riga);
      }
      disegna();
    }, { chiudibile: false });
  }

  function crea(tag, html) { var e = document.createElement(tag); e.innerHTML = html; return e; }
  function bottone(html, fai, classe) { var b = document.createElement("button"); b.className = classe || "pn-tasto principale"; b.innerHTML = html; b.addEventListener("click", fai); return b; }

  /* ---------- aggiunte alla stanza dell'atrio ---------- */
  var atrio = Motore.stanzaDef("atrio");
  atrio.attori.push(C.persona("etichetti", "barone", 470, 300, 800, 1, function (m) { return m.flag("baroneFinale"); }));
  atrio.elementi.push(
    { id: "ramo", x: 660, y: 290, larghezza: 260, altezza: 260,
      svg: '<svg viewBox="0 0 260 260"><defs><radialGradient id="g-ramo"><stop offset="0" stop-color="#fff2a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs><circle cx="130" cy="130" r="130" fill="url(#g-ramo)"/></svg>',
      classe: "pulsa", visibile: function (m) { return m.flag("ramo-pesci"); } },
    { id: "cassa-balena", x: 945, y: 150, larghezza: 62, altezza: 62, svg: C.figura(C.img("oggetti/cassa.webp")),
      visibile: function (m) { return m.flag("cassaVisibile") && !m.flag("cassaCaduta"); } },
    { id: "rete-stesa", x: 880, y: 670, larghezza: 250, altezza: 130, classe: "appoggiato", svg: C.figura(C.img("oggetti/rete.webp")),
      visibile: function (m) { return m.flag("reteStesa"); } },
    { id: "cassa-giu", x: 967, y: 694, larghezza: 76, altezza: 76, classe: "appoggiato", svg: C.figura(C.img("oggetti/cassa.webp")),
      visibile: function (m) { return m.flag("cassaCaduta"); } }
  );

  var h = function (id) { return atrio.hotspot.filter(function (x) { return x.id === id; })[0]; };
  var alb = h("albero");
  alb.con = {};
  C.CLASSI.forEach(function (c) { alb.con["tessera-" + c] = function (m) { return tutteLeTessere(m) || m.flag("ramo-pesci") ? albero(m) : "albero.poche"; }; });
  alb.guarda = function (m) { return m.flag("alberoFatto") ? "albero.fatto" : (tutteLeTessere(m) ? "albero.guarda.pronto" : "atrio.albero.guarda"); };

  var bal = h("balena");
  bal.con = { rete: stendiRete, sasso: lanciaSasso, lanterna: "atrio.balena.lanterna" };
  bal.guarda = function (m) { return m.flag("cassaVisibile") && !m.flag("cassaCaduta") ? "atrio.balena.cassa" : "atrio.balena.guarda"; };
  bal.elementi = ["cassa-balena"];

  atrio.entrata = async function (m) {
    if (tutteLeTessere(m) && !m.flag("alberoFatto") && !m.flag("tessereAnnunciate")) {
      m.flag("tessereAnnunciate", true);
      await m.dice("gamberto", "fin.ritorno");
    }
  };

  var aiutiAtrio = C.aiutiStanze.atrio;
  C.aiutiStanze.atrio = function (m) {
    if (m.flag("finaleFatto")) return { id: "f-fine", chi: C.chi(m), chiavi: ["aiuto.f.fine"] };
    if (m.flag("cassaVisibile")) {
      if (!m.flag("reteStesa")) return { id: "f-rete", chi: C.chi(m), chiavi: ["aiuto.f.rete1", m.ha("rete") ? "aiuto.f.rete2" : "aiuto.f.rete3"] };
      return { id: "f-sasso", chi: C.chi(m), chiavi: ["aiuto.f.sasso1", m.ha("sasso") ? "aiuto.f.sasso2" : "aiuto.f.sasso3"] };
    }
    if (tutteLeTessere(m)) return { id: "f-albero", chi: C.chi(m), chiavi: ["aiuto.f.albero1", "aiuto.f.albero2"] };
    if (m.flag("stagnoAperto")) {
      var mancano = C.CLASSI.filter(function (c) { return !m.ha("tessera-" + c); });
      return { id: "f-tessere", chi: C.chi(m), chiavi: ["aiuto.f.tessere1", "aiuto.f.tessere." + mancano[0]] };
    }
    return aiutiAtrio(m);
  };
})();
