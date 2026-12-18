/* =====================================================================
   MOTORE della Stazione dei giochi: comune a tutti i giochi.
   Scena, camminata, ventaglio di azioni, inventario e combinazioni,
   dialoghi e scelte, scenette, aiuti a gradini, quaderno, rileggi,
   cambio lingua in ogni momento, salvataggio automatico.

   Un capitolo si descrive con Motore.capitolo({...}) in un file a parte
   (vedi giochi/scienze/capitoli/00-prova/stanza.js).
   ===================================================================== */
var Motore = (function () {
  var NS = "http://www.w3.org/2000/svg";
  var LARGO = 1600, ALTO = 900;

  var cap = null;            // il capitolo in corso
  var stato = null;          // ciò che viene salvato
  var imp = Salvataggio.impostazioni();
  var classe = "prova";
  var D = {};                // riferimenti agli elementi della pagina
  var scala = 1;
  var attori = {};
  var occupato = false;      // vero durante scenette e dialoghi: il giocatore non può dare comandi
  var selezionato = null;    // oggetto dell'inventario "in mano"
  var attesa = null;         // funzione che fa avanzare la battuta in corso
  var rigaCorrente = null, sceltaCorrente = null, pannelloCorrente = null;
  var livelloAiuto = {};
  var ultimoAvanzamento = 0;

  /* ---------------- utilità ---------------- */
  function el(tag, classe, html) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function T(k, p) { return Lingue.html(k, p); }
  function aspetta(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function nomeOggetto(id) { var o = cap.oggetti[id]; return o ? Lingue.semplice(o.nome) : id; }
  function protagonista() { return attori[cap.protagonista]; }

  var ICONE = {
    lingua: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#7fc8ff" stroke="#140d1f" stroke-width="3"/><path d="M6 24h36M24 6c-8 9-8 27 0 36M24 6c8 9 8 27 0 36M10 14h28M10 34h28" fill="none" stroke="#140d1f" stroke-width="2.5"/></svg>',
    aiuto: '<svg viewBox="0 0 48 48"><path d="M24 6c-8 0-13 6-13 12 0 5 3 8 5 10 2 2 2 4 2 6h12c0-2 0-4 2-6 2-2 5-5 5-10 0-6-5-12-13-12z" fill="#ffd36b" stroke="#140d1f" stroke-width="3"/><path d="M18 38h12M19 43h10" stroke="#140d1f" stroke-width="3" stroke-linecap="round"/></svg>',
    quaderno: '<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="3" fill="#c0504d" stroke="#140d1f" stroke-width="3"/><path d="M16 6v36" stroke="#140d1f" stroke-width="3"/><path d="M21 15h12M21 21h12M21 27h8" stroke="#ffe8c8" stroke-width="2.5"/></svg>',
    rileggi: '<svg viewBox="0 0 48 48"><path d="M6 10h36v22H20l-9 8v-8H6z" fill="#fff8e6" stroke="#140d1f" stroke-width="3" stroke-linejoin="round"/><path d="M30 21a7 7 0 1 1-3-6m3-3v5h-5" fill="none" stroke="#140d1f" stroke-width="2.5" stroke-linecap="round"/></svg>',
    lente: '<svg viewBox="0 0 48 48"><circle cx="20" cy="20" r="12" fill="#bfe6ff" stroke="#140d1f" stroke-width="3"/><path d="M29 29l12 12" stroke="#140d1f" stroke-width="6" stroke-linecap="round"/><path d="M14 16a7 7 0 0 1 6-5" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
    audioSi: '<svg viewBox="0 0 48 48"><path d="M8 18h8l10-8v28l-10-8H8z" fill="#fff8e6" stroke="#140d1f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16c4 4 4 12 0 16M36 11c7 7 7 19 0 26" fill="none" stroke="#140d1f" stroke-width="3" stroke-linecap="round"/></svg>',
    audioNo: '<svg viewBox="0 0 48 48"><path d="M8 18h8l10-8v28l-10-8H8z" fill="#fff8e6" stroke="#140d1f" stroke-width="3" stroke-linejoin="round"/><path d="M32 18l10 12M42 18L32 30" stroke="#d84a3a" stroke-width="4" stroke-linecap="round"/></svg>',
    impostazioni: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="8" fill="#fff8e6" stroke="#140d1f" stroke-width="3"/><path d="M24 4v8M24 36v8M4 24h8M36 24h8M10 10l6 6M32 32l6 6M38 10l-6 6M16 32l-6 6" stroke="#140d1f" stroke-width="5" stroke-linecap="round"/></svg>',
    zaino: '<svg viewBox="0 0 48 48"><path d="M14 16c0-6 4-10 10-10s10 4 10 10" fill="none" stroke="#140d1f" stroke-width="3"/><rect x="9" y="14" width="30" height="30" rx="8" fill="#e0632f" stroke="#140d1f" stroke-width="3"/><rect x="15" y="28" width="18" height="11" rx="3" fill="#c24c22" stroke="#140d1f" stroke-width="2.5"/></svg>',
    guarda: '<svg viewBox="0 0 48 48"><path d="M4 24c6-10 13-14 20-14s14 4 20 14c-6 10-13 14-20 14S10 34 4 24z" fill="#fff" stroke="#140d1f" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#3a6a8a" stroke="#140d1f" stroke-width="2.5"/><circle cx="24" cy="24" r="3.5" fill="#140d1f"/></svg>',
    usa: '<svg viewBox="0 0 48 48"><path d="M16 26V12a3 3 0 0 1 6 0v10V9a3 3 0 0 1 6 0v13V11a3 3 0 0 1 6 0v13-6a3 3 0 0 1 6 0v12c0 8-6 14-14 14-5 0-8-2-11-6l-7-9a3 3 0 0 1 5-4z" fill="#f2c69a" stroke="#140d1f" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    parla: '<svg viewBox="0 0 48 48"><path d="M6 10h36v22H22l-10 8v-8H6z" fill="#fff8e6" stroke="#140d1f" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="21" r="2.5" fill="#140d1f"/><circle cx="24" cy="21" r="2.5" fill="#140d1f"/><circle cx="32" cy="21" r="2.5" fill="#140d1f"/></svg>'
  };

  /* ---------------- costruzione della pagina ---------------- */
  function costruisci() {
    D.contenitore = el("div", "contenitore");
    D.palco = el("div", "palco");
    D.sfondo = el("div", "l-sfondo");
    D.elementi = el("div", "l-elementi");
    D.attori = el("div", "l-attori");
    D.effetti = el("div", "l-effetti");
    D.hotspot = document.createElementNS(NS, "svg");
    D.hotspot.setAttribute("class", "l-hotspot");
    D.hotspot.setAttribute("viewBox", "0 0 " + LARGO + " " + ALTO);
    D.ui = el("div", "ui");
    D.ui.innerHTML =
      '<div class="riga-azione"></div><div class="biglietto"></div><div class="clessidra vuota"></div>' +
      '<div class="barra-alta">' +
        tasto("lingua", "ui.lingua") + tasto("aiuto", "ui.aiuto") + tasto("quaderno", "ui.quaderno") +
        tasto("rileggi", "ui.rileggi") + tasto("lente", "ui.lente") + tasto("audio", "ui.audio") + tasto("impostazioni", "ui.impostazioni") +
      "</div>" +
      '<div class="bozza"></div>' +
      '<button class="tasto zaino" data-azione="zaino"><span class="icona">' + ICONE.zaino + '</span><span class="etich" data-t="ui.zaino"></span></button>' +
      '<div class="inventario"><div class="inv-oggetti"></div></div>' +
      '<div class="ventaglio"></div>' +
      '<div class="sottotitoli"><div class="st-righe"></div><div class="st-tocca" data-t="ui.tocca"></div></div>' +
      '<div class="scelte"></div>' +
      '<div class="velo"></div><div class="pannello" role="dialog"></div>' +
      '<div class="cursore"></div><div class="nome-cursore"></div><div class="avviso"></div>';
    D.palco.appendChild(D.sfondo);
    D.palco.appendChild(D.elementi);
    D.palco.appendChild(D.attori);
    D.palco.appendChild(D.effetti);
    D.palco.appendChild(D.hotspot);
    D.palco.appendChild(D.ui);
    D.contenitore.appendChild(D.palco);
    document.body.appendChild(D.contenitore);
    ["riga-azione", "biglietto", "clessidra", "bozza", "inventario", "inv-oggetti", "ventaglio", "sottotitoli", "st-righe", "scelte", "velo", "pannello", "cursore", "nome-cursore", "avviso"]
      .forEach(function (c) { D[c] = D.ui.querySelector("." + c); });

    D.palco.addEventListener("click", clicPalco);
    D.palco.addEventListener("pointermove", muoviCursore);
    D.palco.addEventListener("contextmenu", function (e) { e.preventDefault(); deseleziona(); });
    D.palco.addEventListener("pointerdown", function (e) { tocco = e.pointerType === "touch"; }, true);
    D.palco.addEventListener("dblclick", function (e) { e.preventDefault(); });
    D.hotspot.addEventListener("mouseover", function (e) { if (tocco) return; var h = trovaHotspot(e.target); if (h) evidenzia(h, puntoPalco(e)); });
    D.hotspot.addEventListener("mouseout", function () { if (!tocco) evidenzia(null); });
    D.ui.querySelectorAll("[data-azione]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.stopPropagation(); azioneTasto(b.getAttribute("data-azione")); });
    });
    D.velo.addEventListener("click", function (e) { e.stopPropagation(); if (pannelloCorrente && pannelloCorrente.chiudibile !== false) chiudiPannello(); });
    D.pannello.addEventListener("click", function (e) { e.stopPropagation(); });
    D.scelte.addEventListener("click", function (e) { e.stopPropagation(); });
    window.addEventListener("resize", adatta);
    window.addEventListener("keydown", tastiera);
    adatta();
  }

  function tasto(azione, chiave) {
    return '<button class="tasto" data-azione="' + azione + '"><span class="icona">' + (ICONE[azione] || ICONE.audioSi) +
      '</span><span class="etich" data-t="' + chiave + '"></span></button>';
  }

  /* il palco 1600×900 si adatta a qualunque schermo, senza deformarsi */
  function adatta() {
    var W = window.innerWidth, H = window.innerHeight;
    scala = Math.min(W / LARGO, H / ALTO);
    D.palco.style.transform = "translate(" + (W - LARGO * scala) / 2 + "px," + (H - ALTO * scala) / 2 + "px) scale(" + scala + ")";
  }

  function puntoPalco(e) {
    var r = D.palco.getBoundingClientRect();
    return { x: (e.clientX - r.left) / scala, y: (e.clientY - r.top) / scala };
  }

  /* ---------------- stanza: sfondo, elementi, punti interattivi, attori ---------------- */
  function stanza() { return cap.stanze[stato.stanza]; }

  function disegnaStanza() {
    var s = stanza();
    Grafica.disegnaSfondo(s.sfondo, D.sfondo);
    // la luce della stanza sugli oggetti appoggiati (così non sembrano incollati sopra lo sfondo)
    D.palco.style.setProperty("--tinta", s.tinta || "brightness(1)");
    D.attori.innerHTML = ""; attori = {};
    (s.attori || []).forEach(function (a) { creaAttore(a); });
    var p = protagonista();
    if (p && stato.posizione) {
      p.x = stato.posizione.x; p.y = stato.posizione.y; p.dir = stato.posizione.dir || 1;
      impostaVista(p, stato.posizione.vista || "fronte"); posiziona(p);
    }
    aggiornaScena();
  }

  /* cambio di stanza con dissolvenza; "arrivo" = [x, y, dir] dove compare la protagonista */
  function vaiStanza(nome, arrivo) {
    if (!cap.stanze[nome]) return Promise.resolve();
    D.palco.classList.add("dissolvenza");
    return aspetta(450).then(function () {
      stato.stanza = nome;
      stato.posizione = arrivo ? { x: arrivo[0], y: arrivo[1], dir: arrivo[2] || 1, vista: arrivo[3] || "fronte" } : null;
      disegnaStanza();
      nascondiVentaglio(); mostraRigaAzione(null);
      D.palco.classList.remove("dissolvenza");
      return aspetta(350);
    }).then(function () {
      var s = stanza();
      if (s.entrata) return eseguiGestore(s.entrata, {});
    });
  }

  /* vita della scena: elementi che «emettono» qualcosa a intervalli (bolle in una vasca, gocce di una fontana…) */
  var emettitori = [];
  function avviaEmettitore(e) {
    var o = e.emetti, cx = e.x + (e.larghezza || 0) / 2, cy = e.y + (e.altezza || 0) / 2;
    emettitori.push(setInterval(function () {
      if (document.hidden || pannelloCorrente) return;
      particelle(o.tipo, cx + (Math.random() - 0.5) * (o.largo || 0), cy + (Math.random() - 0.5) * (o.alto || 0), o.n || 4);
    }, (o.ogni || 2500) * (0.8 + Math.random() * 0.4)));
  }
  function aggiornaScena() {
    var s = stanza();
    emettitori.forEach(clearInterval); emettitori = [];
    // elementi della scena (oggetti appoggiati, etichette con testo traducibile)
    D.elementi.innerHTML = "";
    (s.elementi || []).forEach(function (e) {
      if (e.visibile && !e.visibile(api)) return;
      var d = el("div", "elemento " + (e.classe || "") + (e.stato ? " " + (e.stato(api) || "") : ""));
      d.setAttribute("data-id", e.id);
      // un ritratto o una statua che parla: quando "dice" qualcosa, la sua bocca si muove
      if (e.personaggio) d.setAttribute("data-personaggio", e.personaggio);
      d.style.left = e.x + "px"; d.style.top = e.y + "px";
      if (e.larghezza) d.style.width = e.larghezza + "px";
      if (e.altezza) d.style.height = e.altezza + "px";
      if (e.rotazione) d.style.transform = "rotate(" + e.rotazione + "deg)";
      if (e.stile) d.style.cssText += ";" + e.stile;
      if (e.emetti) avviaEmettitore(e);      // per esempio i parametri di un'animazione (--corsa…)
      if (e.testo) { d.innerHTML = T(e.testo, e.param && e.param(api)); d.setAttribute("dir", Lingue.info().dir); }
      else if (e.svg) d.innerHTML = e.svg;
      D.elementi.appendChild(d);
    });
    // punti interattivi
    D.hotspot.innerHTML = "";
    // ordine dei punti: sotto i grandi (porto, fiume…), sopra i piccoli; in cima i personaggi.
    // Un personaggio fermo (fisso) si clicca sulla sua vera sagoma, non su un rettangolo.
    var punti = [];
    (s.hotspot || []).forEach(function (h) {
      if (h.presente && !h.presente(api)) return;
      var a = h.sagoma === false ? null : attori[typeof h.sagoma === "string" ? h.sagoma : h.id];
      if (a && !a.def.fisso && !h.sagoma) a = null;
      if (a && a.el.style.display === "none") a = null;
      if (a && a.def.immagini) a = null;      // personaggio dipinto: vale la forma scritta nel punto
      var f;
      if (a) {
        f = document.createElementNS(NS, "g");
        f.setAttribute("class", "hs hs-sagoma");
        var p0 = a.def.piedi || [0, 0], sc = a.def.fisso ? 1 : scalaProfondita(a.y);
        f.setAttribute("transform", "translate(" + a.x + " " + a.y + ") scale(" + a.k * sc * a.dir + " " + a.k * sc + ") translate(" + -p0[0] + " " + -p0[1] + ")");
        f.innerHTML = (a.svg && a.svgs[a.vista] ? a.svgs[a.vista] : a.svg).innerHTML;
      } else {
        f = document.createElementNS(NS, "path");
        f.setAttribute("d", formaDi(h));
        f.setAttribute("class", "hs" + (h.uscita ? " hs-uscita" : ""));
      }
      f.setAttribute("data-id", h.id);
      punti.push({ el: f, livello: h.livello != null ? h.livello : a ? 1e9 : -areaForma(formaDi(h)) });
    });
    punti.sort(function (p, q) { return p.livello - q.livello; });
    punti.forEach(function (p) { D.hotspot.appendChild(p.el); });
    if (evidenziato) evidenzia(null);
    // attori presenti o no (per esempio Gamberto, dopo che è saltato nel barattolo) e aggiornamenti propri
    Object.keys(attori).forEach(function (id) {
      var a = attori[id];
      a.el.style.display = a.def.visibile && !a.def.visibile(api) ? "none" : "";
      if (a.def.aggiorna) a.def.aggiorna(a, api);
    });
  }

  /* la forma può dipendere dalla partita (per esempio un oggetto che si sposta) */
  function formaDi(h) { return typeof h.forma === "function" ? h.forma(api) : h.forma; }

  /* area approssimata di una forma (somma dei rettangoli che contengono i suoi pezzi): serve solo per l'ordine */
  function areaForma(d) {
    var tot = 0;
    String(d || "").split(/(?=[Mm])/).forEach(function (pezzo) {
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, x = 0, y = 0;
      // forme scritte con M, L, H, V (le più comuni); per le altre lettere si leggono le coppie di numeri
      pezzo.replace(/([A-Za-z])([^A-Za-z]*)/g, function (_, c, num) {
        var v = (num.match(/-?\d*\.?\d+/g) || []).map(Number);
        if (c === "H") v.forEach(function (q) { x = q; x0 = Math.min(x0, x); x1 = Math.max(x1, x); });
        else if (c === "V") v.forEach(function (q) { y = q; y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
        else for (var i = 0; i + 1 < v.length; i += 2) { x = v[i]; y = v[i + 1]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        if (c === "H" || c === "V") { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      });
      if (x1 > x0 && y1 > y0) tot += (x1 - x0) * (y1 - y0);
    });
    return tot;
  }

  function trovaHotspot(t) {
    var p = t && t.closest ? t.closest(".hs") : null;
    if (!p) return null;
    var id = p.getAttribute("data-id");
    return (stanza().hotspot || []).filter(function (h) { return h.id === id; })[0] || null;
  }

  /* attore fatto di immagini (personaggi dipinti, scontornati): una per vista, più le pose
     (prende, usa, lancia, esulta…). I piedi stanno al centro del bordo basso dell'immagine. */
  function creaAttoreImmagini(def) {
    var a = { def: def, x: def.x, y: def.y, dir: def.dir || 1, svgs: {}, pose: {} };
    a.el = el("div", "attore" + (def.classe ? " " + def.classe : ""));
    a.corpo = el("div", "corpo sprite");
    if (def.alone) { a.alone = el("div", "alone"); a.corpo.appendChild(a.alone); }
    function img(src, classe) {
      var i = el("img", classe);
      i.src = src; i.alt = ""; i.draggable = false;
      i.style.height = def.altezza + "px";
      a.corpo.appendChild(i);
      return i;
    }
    /* gambe vere: l'immagine si divide in busto e due gambe (con clip-path) che fanno i passi.
       anca = altezza dei fianchi (0 = testa, 1 = piedi); divisione = dove si separano le gambe viste di fronte */
    var G = def.gambe === false ? null : (def.gambe || {});
    function vistaConGambe(src, nome) {
      var anca = Math.round(((G.anca && G.anca[nome]) || (nome === "profilo" ? 0.57 : 0.63)) * 100);
      var div = Math.round((G.divisione || 0.5) * 100);
      var v = el("div", "vista vista-" + nome + " con-gambe");
      v.style.height = def.altezza + "px";
      function parte(classe, clip, origine) {
        var i = el("img", "parte " + classe);
        i.src = src; i.alt = ""; i.draggable = false;
        i.style.clipPath = clip;
        if (origine) i.style.transformOrigin = origine;
        v.appendChild(i);
        return i;
      }
      if (nome === "profilo") {
        // di profilo le due gambe sono disegnate insieme: si muovono come un'unica falcata (niente gambe doppie)
        parte("busto", "inset(0 0 " + (99 - anca) + "% 0)");
        parte("gamba gamba-lato", "inset(" + anca + "% 0 0 0)", "52% " + anca + "%");
      } else {
        parte("busto", "inset(0 0 " + (99 - anca) + "% 0)");
        parte("gamba gamba-sx", "inset(" + anca + "% " + (100 - div) + "% 0 0)", div / 2 + "% " + anca + "%");
        parte("gamba gamba-dx", "inset(" + anca + "% 0 0 " + div + "%)", (50 + div / 2) + "% " + anca + "%");
      }
      a.corpo.appendChild(v);
      return v;
    }
    Object.keys(def.immagini).forEach(function (nome) {
      // con i disegni della camminata (def.passi[vista] = [immagini…]) la vista è un'immagine che cambia a ogni passo
      var conPassi = def.passi && def.passi[nome] && def.passi[nome].length;
      a.svgs[nome] = G && !conPassi ? vistaConGambe(def.immagini[nome], nome) : img(def.immagini[nome], "vista vista-" + nome + (conPassi ? " con-passi" : ""));
      if (conPassi) def.passi[nome].forEach(function (s) { var pre = new Image(); pre.src = s; });   // precaricate
    });
    Object.keys(def.pose || {}).forEach(function (nome) {
      var p = def.pose[nome];
      a.pose[nome] = img(p.src || p, "posa posa-" + nome);
      if (p.altezza) a.pose[nome].style.height = p.altezza + "px";
      a.pose[nome].style.display = "none";
    });
    a.svg = a.svgs.fronte || a.svgs[Object.keys(a.svgs)[0]];
    impostaVista(a, "fronte");
    a.el.appendChild(a.corpo);
    D.attori.appendChild(a.el);
    attori[def.id] = a;
    posiziona(a);
    return a;
  }

  /* una posa per un momento (per esempio "lancia"), poi si torna alla vista di prima */
  function posa(id, nome, ms) {
    var a = typeof id === "string" ? attori[id] : id;
    if (!a) return Promise.resolve();
    var p = a.pose && a.pose[nome];
    if (!p) {
      // senza l'immagine della posa: un piccolo movimento di tutto il corpo
      a.corpo.classList.add("mossa-" + nome);
      return aspetta(ms || 500).then(function () { a.corpo.classList.remove("mossa-" + nome); });
    }
    Object.keys(a.svgs).forEach(function (k) { a.svgs[k].style.display = "none"; });
    Object.keys(a.pose).forEach(function (k) { a.pose[k].style.display = k === nome ? "" : "none"; });
    return aspetta(ms || 500).then(function () { p.style.display = "none"; impostaVista(a, a.vista); });
  }

  function creaAttore(def) {
    if (def.immagini) return creaAttoreImmagini(def);
    var a = { def: def, x: def.x, y: def.y, dir: def.dir || 1 };
    a.el = el("div", "attore");
    a.corpo = el("div", "corpo");
    var vb = def.vista, k = def.altezza / vb[3];
    a.k = k;
    if (def.alone) {
      a.alone = el("div", "alone");
      a.corpo.appendChild(a.alone);
    }
    // una vista per direzione: "fronte" (tre quarti), "profilo" (guarda a destra), "schiena"
    var viste = def.viste || { fronte: def.simbolo };
    a.svgs = {};
    Object.keys(viste).forEach(function (nome) {
      var s = document.createElementNS(NS, "svg");
      s.setAttribute("class", "vista vista-" + nome);
      s.setAttribute("viewBox", vb.join(" "));
      s.setAttribute("width", vb[2] * k);
      s.setAttribute("height", vb[3] * k);
      s.style.left = (vb[0] - def.piedi[0]) * k + "px";
      s.style.top = (vb[1] - def.piedi[1]) * k + "px";
      // il disegno viene copiato dentro l'attore (non solo richiamato), così gambe e braccia si possono animare
      var simbolo = document.getElementById(viste[nome]);
      s.innerHTML = simbolo ? simbolo.innerHTML
        : '<use href="#' + viste[nome] + '" x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '"/>';
      a.corpo.appendChild(s);
      a.svgs[nome] = s;
    });
    a.svg = a.svgs.fronte || a.svgs[Object.keys(viste)[0]];
    impostaVista(a, "fronte");
    a.el.appendChild(a.corpo);
    D.attori.appendChild(a.el);
    attori[def.id] = a;
    posiziona(a);
    return a;
  }

  function impostaVista(a, nome) {
    if (!a.svgs[nome]) nome = a.svgs.fronte ? "fronte" : Object.keys(a.svgs)[0];
    Object.keys(a.svgs).forEach(function (k) { a.svgs[k].style.display = k === nome ? "" : "none"; });
    if (a.def.passi) Object.keys(a.def.passi).forEach(function (k) { if (a.svgs[k]) a.svgs[k].setAttribute("src", a.def.immagini[k]); });
    if (a.pose) Object.keys(a.pose).forEach(function (k) { a.pose[k].style.display = "none"; });
    a.vista = nome;
  }

  function scalaProfondita(y) {
    var sc = stanza().scala;
    if (!sc) return 1;
    var t = (y - sc.lontano.y) / (sc.vicino.y - sc.lontano.y);
    return Math.max(0.1, sc.lontano.s + (sc.vicino.s - sc.lontano.s) * t);
  }

  function posiziona(a) {
    var s = a.def.fisso ? 1 : scalaProfondita(a.y);
    a.el.style.transform = "translate(" + a.x + "px," + a.y + "px)";
    a.el.style.zIndex = Math.round(a.y);
    a.corpo.style.transform = "scale(" + s * a.dir + "," + s + ")";
  }

  /* camminata fino a un punto del pavimento */
  function cammina(id, x, y, libero) {
    var a = typeof id === "string" ? attori[id] : id;
    if (!a) return Promise.resolve();
    var pav = stanza().pavimento;
    if (!libero) {
      x = Math.max(pav.xMin, Math.min(pav.xMax, x));
      y = Math.max(pav.yMin, Math.min(pav.yMax, y));
    }
    if (a.camminata) a.camminata.ferma();
    return new Promise(function (fine) {
      var x0 = a.x, y0 = a.y, dist = Math.hypot(x - x0, (y - y0) * 1.6);
      if (dist < 4) { fine(); return; }
      // più lontano = più piccolo = più lento sullo schermo: così il passo resta sincronizzato e i piedi non "scivolano"
      var s = a.def.fisso ? 1 : (scalaProfondita(y0) + scalaProfondita(y)) / 2;
      var durata = dist / ((a.def.velocita || 340) * s) * 1000, t0 = performance.now(), fermo = false;
      if (Math.abs(x - x0) > 3) a.dir = x > x0 ? 1 : -1;
      // la vista dipende dalla direzione: verso il fondo = di schiena, verso di noi = tre quarti, di lato = profilo
      // (verso il fondo basta poco: in prospettiva un passo in profondità vale molti pixel di lato)
      var dx = Math.abs(x - x0), dy = Math.abs(y - y0);
      if (y < y0 && dy * 2.6 > dx) impostaVista(a, "schiena");
      else if (y > y0 && dy * 1.8 > dx) impostaVista(a, "fronte");
      else impostaVista(a, "profilo");
      a.corpo.classList.add("cammina");
      a.camminata = {
        ferma: function () { fermo = true; a.corpo.classList.remove("cammina", "corre"); cambiaPasso(a, 0, true); fine(); },
        // doppio clic: il resto della strada si fa di corsa (tre volte più veloce)
        corri: function () {
          var ora = performance.now(), f = Math.min(1, (ora - t0) / durata);
          x0 = x0 + (x - x0) * f; y0 = y0 + (y - y0) * f;
          durata = Math.max(60, (1 - f) * durata / 3); t0 = ora;
          a.corpo.classList.add("corre");
        }
      };
      if (veloce) { veloce = false; a.camminata.corri(); }
      (function passo(t) {
        if (fermo) return;
        var f = Math.max(0, Math.min(1, (t - t0) / durata));
        a.x = x0 + (x - x0) * f; a.y = y0 + (y - y0) * f;
        posiziona(a);
        cambiaPasso(a, t, f >= 1);
        if (f < 1) requestAnimationFrame(passo);
        else { a.camminata = null; a.corpo.classList.remove("cammina", "corre"); fine(); }
      })(t0);
    });
  }
  /* attraversare una porta: si cammina fino alla soglia (in fondo alla sagoma del passaggio, o u.soglia),
     il personaggio rimpicciolisce con la prospettiva e sparisce nel buio della porta */
  function entraNellaPorta(h) {
    var p = protagonista();
    if (!p) return Promise.resolve();
    var u = h.uscita, soglia = u.soglia;
    if (!soglia) {
      var n = (h.forma.match(/-?\d+(\.\d+)?/g) || []).map(Number), xs = [], ys = [];
      for (var i = 0; i + 1 < n.length; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); }
      if (!xs.length) return Promise.resolve();
      var bx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, by = Math.max.apply(null, ys) - 6;
      // un passaggio sul bordo del quadro (a destra o a sinistra): si esce di lato
      if (Math.max.apply(null, xs) > 1560) soglia = [1700, p.y];
      else if (Math.min.apply(null, xs) < 40) soglia = [-100, p.y];
      else if (by > 870) soglia = [bx, 1000];
      else soglia = [bx, by];
    }
    if (Math.hypot(soglia[0] - p.x, soglia[1] - p.y) < 6) return Promise.resolve();
    p.el.style.transition = "opacity .55s ease-in .25s";
    p.el.style.opacity = "0";
    return cammina(p, soglia[0], soglia[1], true);     // la stanza nuova ricrea i personaggi (di nuovo visibili)
  }

  /* camminata a fotogrammi: un disegno per ogni momento del passo (circa 0,8 s per un ciclo intero) */
  function cambiaPasso(a, t, fermo) {
    var passi = a.def.passi && a.def.passi[a.vista], v = a.svgs[a.vista];
    if (!passi || !v) return;
    // un ciclo (due passi) copre circa 0,76 volte l'altezza: con 340 px/s per 400 px di altezza dura 0,9 s
    var corsa = a.corpo.classList.contains("corre") ? 0.34 : 1;
    var src = fermo ? a.def.immagini[a.vista] : passi[Math.floor(t / (900 * corsa / passi.length)) % passi.length];
    if (v.getAttribute("src") !== src) v.setAttribute("src", src);
  }

  /* corsa: con il doppio clic la protagonista finisce la strada di corsa; un secondo clic
     arrivato poco dopo il primo fa correre anche la camminata successiva */
  var veloce = false, ultimoClic = 0;

  function vaiVerso(h) {
    var p = protagonista();
    if (!p || !h.arrivo) return Promise.resolve();
    return cammina(p, h.arrivo[0], h.arrivo[1]).then(function () {
      // arrivata, si gira verso l'oggetto: di lato se è accanto (verso), altrimenti di schiena verso la parete
      if (h.verso) { p.dir = h.verso; impostaVista(p, "profilo"); }
      else impostaVista(p, h.vista || "schiena");
      posiziona(p);
    });
  }

  /* ---------------- clic sul palco ---------------- */
  var tocco = false, ultimoToccato = null;      // tablet e telefoni: il primo tocco mostra, il secondo agisce
  function clicPalco(e) {
    if (pannelloCorrente) return;
    if (attesa) { avanza(); return; }
    var ora = performance.now(), doppio = ora - ultimoClic < 380;
    ultimoClic = ora;
    // doppio clic: si corre (anche mentre si va verso un oggetto)
    var pr = protagonista();
    if (doppio && pr && pr.camminata) { pr.camminata.corri(); return; }
    if (sceltaCorrente || occupato) return;
    if (e.target.closest(".inventario, .barra-alta, .zaino, .scelte, .ventaglio")) return;
    var h = trovaHotspot(e.target), pt = puntoPalco(e);
    nascondiVentaglio();
    // con il dito non esiste il "passare sopra": per porte e oggetti in mano il primo tocco
    // illumina e scrive il nome, il secondo conferma (così non si sbaglia oggetto)
    if (tocco && h && (h.uscita || selezionato) && ultimoToccato !== h.id) {
      ultimoToccato = h.id; evidenzia(h, pt); return;
    }
    ultimoToccato = null;
    if (doppio && !h) veloce = true;
    if (h && h.uscita && !selezionato) {
      // porte e passaggi: un tocco e si va (si cammina fino alla porta, poi si cambia stanza)
      var u = h.uscita;
      esegui(function () {
        return vaiVerso(h).then(function () {
          if (u.se && !u.se(api)) return eseguiGestore(u.chiusa || "gen.usa.1", {});
          return entraNellaPorta(h).then(function () { return vaiStanza(u.stanza, u.arrivo); });
        });
      });
      return;
    }
    if (h) {
      if (selezionato) {
        var ogg = selezionato;
        deseleziona();
        esegui(function () { return vaiVerso(h).then(function () { return gestisci(h, "con", ogg); }); });
      } else mostraVentaglio(h, pt);
      return;
    }
    // clic sul pavimento o sullo sfondo: si cammina
    var p = protagonista();
    if (p) cammina(p, pt.x, pt.y).then(salva);
  }

  function mostraVentaglio(h, pt) {
    var v = D.ventaglio, x = Math.max(210, Math.min(LARGO - 210, pt.x)), y = Math.max(240, Math.min(ALTO - 60, pt.y));
    v.innerHTML = '<div class="vt-nome">' + T(h.nome) + "</div>";
    [["guarda", -140, -40], ["usa", 0, -110], ["parla", 140, -40]].forEach(function (d) {
      var b = el("button", "vt-tasto", '<span class="icona">' + ICONE[d[0]] + '</span><span class="etich">' + T("ui." + d[0]) + "</span>");
      b.style.left = d[1] + "px"; b.style.top = d[2] + "px";
      b.addEventListener("click", function (e) {
        e.stopPropagation(); nascondiVentaglio();
        esegui(function () { return vaiVerso(h).then(function () { return gestisci(h, d[0]); }); });
      });
      v.appendChild(b);
    });
    v.style.left = x + "px"; v.style.top = y + "px";
    D["nome-cursore"].classList.remove("visibile");     // il nome è già scritto nel ventaglio
    v.classList.add("aperto");
    v.ventaglioDi = h;
  }
  function nascondiVentaglio() { D.ventaglio.classList.remove("aperto"); D.ventaglio.ventaglioDi = null; }

  /* l'oggetto sotto il puntatore (o toccato una volta) si illumina e il suo nome compare accanto:
     così si vede sempre su cosa si sta per agire. Se il punto interattivo ha "elemento" (o
     "elementi"), si illumina il disegno vero e proprio; altrimenti il suo contorno. */
  var evidenziato = null;
  function evidenzia(h, pt) {
    if (evidenziato) {
      D.hotspot.querySelectorAll(".hs.su").forEach(function (n) { n.classList.remove("su"); });
      D.elementi.querySelectorAll(".elemento.su").forEach(function (n) { n.classList.remove("su"); });
      D.attori.querySelectorAll(".attore.su").forEach(function (n) { n.classList.remove("su"); });
    }
    evidenziato = h;
    mostraRigaAzione(h);
    var nc = D["nome-cursore"];
    if (!h) { nc.classList.remove("visibile"); return; }
    var f = D.hotspot.querySelector('.hs[data-id="' + h.id + '"]');
    var ids = h.elementi || (h.elemento ? [h.elemento] : []);
    ids.forEach(function (id) { var n = D.elementi.querySelector('[data-id="' + id + '"]'); if (n) n.classList.add("su"); });
    // il personaggio stesso si illumina (anche quando si clicca sulla sua sagoma)
    var at = h.attore || (typeof h.sagoma === "string" ? h.sagoma : h.id);
    if (attori[at]) attori[at].el.classList.add("su");
    if (f) f.classList.add("su");
    nc.innerHTML = selezionato ? T("ui.usaCon", { ogg: nomeOggetto(selezionato), cosa: Lingue.semplice(h.nome) }) : T(h.nome);
    nc.classList.toggle("uscita", !!h.uscita);
    nc.classList.add("visibile");
    if (pt) posizionaNome(pt);
  }
  function posizionaNome(pt) {
    var nc = D["nome-cursore"], w = nc.offsetWidth || 200;
    var x = Math.max(8, Math.min(LARGO - w - 8, pt.x - w / 2)), y = pt.y - 70;
    if (y < 70) y = pt.y + 50;
    nc.style.transform = "translate(" + x + "px," + y + "px)";
  }

  function mostraRigaAzione(h) {
    var r = D["riga-azione"];
    if (selezionato) {
      r.innerHTML = T("ui.usaCon", { ogg: nomeOggetto(selezionato), cosa: h ? Lingue.semplice(h.nome) : "…" });
    } else r.innerHTML = h ? T(h.nome) : "";
    r.classList.toggle("vuota", !r.innerHTML);
  }

  /* cosa succede con un verbo o con un oggetto */
  var contatoreGenerico = 0;
  function gestisci(h, verbo, ogg) {
    var gestore;
    if (verbo === "con") {
      gestore = (h.con && h.con[ogg]) || (cap.oggetti[ogg] && cap.oggetti[ogg].suAltro) || h.conAltro;
      if (!gestore) gestore = "gen.oggetto." + (1 + (contatoreGenerico++ % 3));
    } else {
      gestore = h[verbo];
      if (!gestore) gestore = "gen." + verbo + "." + (1 + (contatoreGenerico++ % 3));
    }
    return eseguiGestore(gestore, { hotspot: h, oggetto: ogg });
  }
  function eseguiGestore(g, extra) {
    if (typeof g === "string") return api.pensa(g, extra && extra.oggetto ? { ogg: nomeOggetto(extra.oggetto) } : null);
    return Promise.resolve(g(api, extra)).then(function (r) {
      if (typeof r === "string") return api.pensa(r, extra && extra.oggetto ? { ogg: nomeOggetto(extra.oggetto) } : null);
    });
  }

  /* esegue una sequenza (scenetta, dialogo) bloccando i comandi; poi salva */
  function esegui(fn) {
    if (occupato) return Promise.resolve();
    occupato = true; D.ui.classList.add("occupato"); nascondiVentaglio(); evidenzia(null);
    return Promise.resolve()
      .then(function () { return fn(api); })
      .catch(function (err) { if (window.console) console.error(err); })
      .then(function () {
        occupato = false; D.ui.classList.remove("occupato");
        aggiornaScena(); disegnaInventario(); salva();
      });
  }

  /* ---------------- dialoghi e sottotitoli ---------------- */
  function dice(chi, chiave, param) {
    return new Promise(function (fine) {
      rigaCorrente = { chi: chi, chiave: chiave, param: param || null };
      stato.storico.push(rigaCorrente);
      if (stato.storico.length > 40) stato.storico.shift();
      disegnaRiga();
      var voce = cap.personaggi[chi] && cap.personaggi[chi].voce;
      Suoni.borbotta(voce, Lingue.semplice(chiave, param));
      var a = attori[chi];
      if (a) a.corpo.classList.add("parla");
      var ritratto = D.elementi.querySelector('[data-personaggio="' + chi + '"]');
      if (ritratto) ritratto.classList.add("parla");
      var inizio = performance.now();
      attesa = function () {
        if (performance.now() - inizio < 280) return false;   // protezione dai clic frenetici
        attesa = null; rigaCorrente = null;
        if (a) a.corpo.classList.remove("parla");
        var r2 = D.elementi.querySelector('[data-personaggio="' + chi + '"]');
        if (r2) r2.classList.remove("parla");
        D.sottotitoli.classList.remove("aperti");
        fine();
        return true;
      };
    });
  }

  function disegnaRiga() {
    var r = rigaCorrente;
    if (!r) { D.sottotitoli.classList.remove("aperti"); return; }
    var pers = cap.personaggi[r.chi] || {}, lingua = Lingue.attiva(), inf = Lingue.info();
    var nome = pers.nome ? T(pers.nome) : "";
    var html = '<div class="st-riga" dir="' + inf.dir + '" lang="' + lingua + '"><b style="color:' + (pers.colore || "#ffd36b") + '">' +
      nome + '</b><span class="st-sep">: </span>' + Lingue.html(r.chiave, r.param) + "</div>";
    if (imp.doppi && lingua !== "it") {
      html = '<div class="st-riga st-it" dir="ltr" lang="it"><b style="color:' + (pers.colore || "#ffd36b") + '">' + Lingue.html(pers.nome, null, "it") +
        '</b>: ' + Lingue.html(r.chiave, r.param, "it") + "</div>" + html;
    }
    D["st-righe"].innerHTML = html;
    D.sottotitoli.classList.add("aperti");
  }

  function avanza() {
    if (attesa && attesa()) ultimoAvanzamento = performance.now();
  }

  /* opzioni: [{ testo: chiave, valore, param }]; il titolo può avere parametri (per esempio una frazione che cambia a ogni partita) */
  /* opz.mescola: le opzioni compaiono in ordine casuale a ogni domanda (la giusta non sta mai
     sempre nello stesso posto). Se un'opzione vale "giusta", si controlla anche che non sia
     riconoscibile dalla lunghezza: l'avviso finisce in Motore._avvisi() per il collaudo. */
  var avvisi = [], ultimaGiusta = -1;
  function mescola(v) { v = v.slice(); for (var i = v.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = v[i]; v[i] = v[j]; v[j] = t; } return v; }
  function controllaLunghezze(opzioni, titolo) {
    var g = opzioni.filter(function (o) { return o.valore === "giusta"; })[0];
    if (!g || opzioni.length < 3) return;
    var lung = function (o) { return Lingue.semplice(o.testo, o.param).length; };
    var altre = opzioni.filter(function (o) { return o !== g; }).map(lung);
    var maxAltre = Math.max.apply(null, altre), media = altre.reduce(function (s, x) { return s + x; }, 0) / altre.length;
    if (lung(g) > maxAltre * 1.15 || lung(g) > media * 1.5)
      avvisi.push("Risposta giusta troppo lunga: " + titolo + " (" + lung(g) + " caratteri contro " + Math.round(media) + " di media)");
  }
  function scegli(opzioni, titolo, param, opz) {
    controllaLunghezze(opzioni, titolo);
    if (opz && opz.mescola) {
      // mescolate, e la giusta mai nello stesso posto della domanda precedente (niente serie «sempre la prima»)
      for (var tent = 0; tent < 12; tent++) {
        var mix = mescola(opzioni), pg = mix.map(function (o) { return o.valore; }).indexOf("giusta");
        if (pg < 0 || pg !== ultimaGiusta || tent === 11) { opzioni = mix; if (pg >= 0) ultimaGiusta = pg; break; }
      }
    }
    return new Promise(function (fine) {
      sceltaCorrente = { opzioni: opzioni, titolo: titolo, param: param, fine: function (v) { sceltaCorrente = null; D.scelte.classList.remove("aperte"); fine(v); } };
      disegnaScelte();
    });
  }
  function disegnaScelte() {
    var s = sceltaCorrente;
    if (!s) { D.scelte.classList.remove("aperte"); return; }
    D.scelte.innerHTML = (s.titolo ? '<div class="sc-titolo">' + T(s.titolo, s.param) + "</div>" : "");
    D.scelte.setAttribute("dir", Lingue.info().dir);
    s.opzioni.forEach(function (o, i) {
      var b = el("button", "sc-opzione", '<span class="sc-n">' + (i + 1) + "</span>" + T(o.testo, o.param));
      b.addEventListener("click", function (e) { e.stopPropagation(); s.fine(o.valore); });
      D.scelte.appendChild(b);
    });
    D.scelte.classList.add("aperte");
  }

  /* ---------------- tastierino numerico (risposte da scrivere, senza scelta multipla) ----------------
     opz: { segno: tasto "−", virgola: tasto ",", pi: tasto "π" (valore esatto, es. "32π"), max: cifre massime (8),
           calcolatrice: una calcolatrice accanto, per i conti (il risultato va poi scritto nel tastierino) }.
     Restituisce il testo scritto ("−1763", "0,5"); il controllo lo fa il capitolo con api.numero(). */
  var tastierinoCorrente = null;
  function tastierino(titolo, param, opz) {
    opz = opz || {};
    return new Promise(function (fine) {
      var t = { testo: "" };
      t.premi = function (k) {
        if (k === "ok") {
          if (!/\d|π/.test(t.testo)) return;
          tastierinoCorrente = null; chiudiPannello(); Suoni.effetto("pagina"); fine(t.testo); return;
        }
        if (k === "canc") t.testo = t.testo.slice(0, -1);
        else if (t.testo.indexOf("π") >= 0) return;   // dopo π non si scrive altro (si può solo cancellare)
        else if (k === "π") { if (!opz.pi || /,$/.test(t.testo)) return; t.testo += "π"; }
        else if (k === "−") { if (!opz.segno) return; t.testo = t.testo.charAt(0) === "−" ? t.testo.slice(1) : "−" + t.testo; }
        else if (k === ",") { if (!opz.virgola || t.testo.indexOf(",") >= 0) return; t.testo += /\d$/.test(t.testo) ? "," : "0,"; }
        else if (/^\d$/.test(k)) { if (t.testo.replace(/\D/g, "").length >= (opz.max || 8)) return; t.testo += k; }
        else return;
        Suoni.effetto("clic");
        disegnaPannello();
      };
      tastierinoCorrente = t;
      var calc = opz.calcolatrice ? nuovaCalcolatrice() : null;
      apriPannello(function (p) {
        var box = el("div", "tn-box");
        box.appendChild(el("h2", "", T(titolo, param)));
        box.appendChild(el("div", "tn-schermo num", t.testo || "&nbsp;"));
        var g = el("div", "tn-tasti");
        ["7", "8", "9", "4", "5", "6", "1", "2", "3", opz.segno ? "−" : (opz.pi ? "π" : ""), "0", opz.virgola ? "," : ""].forEach(function (k) {
          var b = el("button", "tn-tasto" + (k ? "" : " vuoto"), k || "&nbsp;");
          if (k) b.addEventListener("click", function (e) { e.stopPropagation(); t.premi(k); });
          g.appendChild(b);
        });
        var c = el("button", "tn-tasto canc", "⌫");
        c.setAttribute("aria-label", Lingue.semplice("ui.cancella"));
        c.addEventListener("click", function (e) { e.stopPropagation(); t.premi("canc"); });
        var ok = el("button", "tn-tasto ok", T("ui.conferma"));
        ok.addEventListener("click", function (e) { e.stopPropagation(); t.premi("ok"); });
        g.appendChild(c); g.appendChild(ok);
        box.appendChild(g);
        // promemoria sempre visibile (per esempio anno di partenza e di arrivo), così non serve ricordarlo a memoria
        if (opz.promemoria) box.appendChild(el("div", "tn-promemoria", T(opz.promemoria, param)));
        // "Annulla": si esce senza rispondere (il capitolo riceve null)
        if (opz.annullabile) {
          var an = el("button", "pn-tasto tn-annulla", T("ui.annulla"));
          an.addEventListener("click", function (e) { e.stopPropagation(); tastierinoCorrente = null; chiudiPannello(); fine(null); });
          box.appendChild(an);
        }
        if (calc) { var due = el("div", "tn-con-calc"); due.appendChild(box); due.appendChild(calc.disegna()); p.appendChild(due); }
        else p.appendChild(box);
      }, { chiudibile: false, aiuto: true });
    });
  }
  /* "−1763" → −1763; "0,50" → 0,5 (così 0,50 e 0,5 valgono uguale) */
  /* ---------------- calcolatrice (accanto al tastierino, per i conti con 3,14) ----------------
     Virgola decimale, × e : come a scuola, x² e √. Fa solo i conti: il risultato lo scrive lo studente. */
  function nuovaCalcolatrice() {
    var c = { espr: "", risultato: null, box: null };
    function mostra() {
      if (!c.box) return;
      c.box.querySelector(".calc-espr").innerHTML = c.espr || "&nbsp;";
      c.box.querySelector(".calc-ris").innerHTML = c.risultato === null ? "&nbsp;" : "= " + c.risultato;
    }
    /* piccolo analizzatore: + − × : ( ) con le precedenze giuste, ² (al quadrato) e √ (radice quadrata) */
    function valuta(testo) {
      var t = testo.replace(/,/g, "."), i = 0;
      function guarda() { return t.charAt(i); }
      function numero() {
        var m = /^\d+(\.\d+)?|^\.\d+/.exec(t.slice(i));
        if (!m) throw new Error("numero");
        i += m[0].length; return parseFloat(m[0]);
      }
      function primario() {
        var v;
        if (guarda() === "(") { i++; v = somma(); if (guarda() !== ")") throw new Error(")"); i++; }
        else v = numero();
        while (guarda() === "²") { i++; v = v * v; }
        return v;
      }
      function fattore() {
        if (guarda() === "−") { i++; return -fattore(); }
        if (guarda() === "√") { i++; var r = fattore(); if (r < 0) throw new Error("√"); return Math.sqrt(r); }
        return primario();
      }
      function prodotto() {
        var v = fattore();
        while (guarda() === "×" || guarda() === ":") { var op = t.charAt(i++), w = fattore(); v = op === "×" ? v * w : v / w; }
        return v;
      }
      function somma() {
        var v = prodotto();
        while (guarda() === "+" || guarda() === "−") { var op = t.charAt(i++), w = prodotto(); v = op === "+" ? v + w : v - w; }
        return v;
      }
      var v = somma();
      if (i < t.length) throw new Error("resto");
      return v;
    }
    function calcola() {
      try {
        var v = valuta(c.espr);
        if (!isFinite(v)) { c.risultato = "?"; return; }
        c.risultato = String(Math.round(v * 1e6) / 1e6).replace("-", "−").replace(".", ",");
      } catch (e) { c.risultato = "?"; }
    }
    function premi(k) {
      if (k === "C") { c.espr = ""; c.risultato = null; }
      else if (k === "⌫") c.espr = c.espr.slice(0, -1);
      else if (k === "=") calcola();
      else if ((k === "√" || k === "x²") && c.risultato !== null && c.risultato !== "?") {
        // come nelle calcolatrici vere: √ e x² dopo «=» agiscono subito sul risultato
        c.espr = k === "√" ? "√" + c.risultato : "(" + c.risultato + ")²";
        calcola();
      }
      else {
        // dopo «=» un numero ricomincia da capo, un'operazione continua dal risultato
        if (c.risultato !== null && c.risultato !== "?") c.espr = /[+−×:²]/.test(k) ? c.risultato : "";
        c.risultato = null;
        c.espr += k === "x²" ? "²" : k;
      }
      Suoni.effetto("clic");
      mostra();
    }
    c.disegna = function () {
      var b = el("div", "calc");
      b.appendChild(el("div", "calc-titolo", "🧮 " + T("ui.calcolatrice")));
      var sc = el("div", "calc-schermo num");
      sc.appendChild(el("div", "calc-espr", "&nbsp;")); sc.appendChild(el("div", "calc-ris", "&nbsp;"));
      b.appendChild(sc);
      var g = el("div", "calc-tasti");
      ["C", "x²", "√", ":", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", ",", "(", ")", "⌫", "="].forEach(function (k) {
        var t = el("button", "calc-tasto" + (/[+−×:=]/.test(k) ? " op" : "") + (k === "x²" || k === "√" ? " fn" : "") + (k === "C" ? " canc" : "") + (k === "=" ? " uguale" : ""), k);
        t.addEventListener("click", function (e) { e.stopPropagation(); premi(k); });
        g.appendChild(t);
      });
      b.appendChild(g);
      c.box = b; mostra();
      return b;
    };
    return c;
  }

  /* "32π" → 32 (il numero davanti a π; "π" da solo vale 1); se non c'è π restituisce null */
  function numeroPi(testo) {
    testo = String(testo);
    if (testo.indexOf("π") < 0) return null;
    var davanti = testo.replace("π", "");
    return davanti === "" ? 1 : numero(davanti);
  }
  function numero(testo) {
    var n = parseFloat(String(testo).replace("−", "-").replace(",", "."));
    return isNaN(n) ? null : n;
  }

  /* ---------------- inventario ---------------- */
  function disegnaInventario() {
    var box = D["inv-oggetti"];
    box.innerHTML = "";
    if (!stato.inventario.length) box.innerHTML = '<div class="inv-vuoto">' + T("ui.zainoVuoto") + "</div>";
    stato.inventario.forEach(function (id) {
      var o = cap.oggetti[id];
      var b = el("button", "inv-ogg" + (selezionato === id ? " scelto" : ""),
        Grafica.icona(o.icona) + '<span class="etich">' + T(o.nome) + "</span>");
      b.addEventListener("click", function (e) { e.stopPropagation(); clicOggetto(id); });
      box.appendChild(b);
    });
  }

  function clicOggetto(id) {
    if (occupato || attesa) return;
    if (selezionato && selezionato !== id) {
      var a = selezionato; deseleziona();
      esegui(function () { return combina(a, id); });
      return;
    }
    if (selezionato === id) { deseleziona(); return; }
    apriSchedaOggetto(id);
  }

  function combina(a, b) {
    var c = (cap.combinazioni || []).filter(function (x) { return (x.a === a && x.b === b) || (x.a === b && x.b === a); })[0];
    if (c) return eseguiGestore(c.fai, {});
    var o = cap.oggetti[a];
    var g = (o.conOggetto && o.conOggetto[b]) || (cap.oggetti[b].conOggetto && cap.oggetti[b].conOggetto[a]) || ("gen.combina." + (1 + (contatoreGenerico++ % 3)));
    return eseguiGestore(g, { oggetto: b });
  }

  function seleziona(id) {
    selezionato = id;
    D.cursore.innerHTML = Grafica.icona(cap.oggetti[id].icona);
    D.cursore.classList.add("attivo");
    disegnaInventario(); mostraRigaAzione(null);
  }
  function deseleziona() {
    selezionato = null;
    D.cursore.classList.remove("attivo");
    disegnaInventario(); mostraRigaAzione(null);
  }
  function muoviCursore(e) {
    var p = puntoPalco(e);
    if (evidenziato && !tocco) posizionaNome(p);
    if (!selezionato) return;
    D.cursore.style.transform = "translate(" + (p.x + 18) + "px," + (p.y + 18) + "px)";
  }

  /* ---------------- pannelli ---------------- */
  function apriPannello(costruttore, opz) {
    pannelloCorrente = { costruisci: costruttore, chiudibile: !opz || opz.chiudibile !== false, aiuto: !!(opz && opz.aiuto) };
    D.pannello.classList.toggle("largo", !!(opz && opz.largo));
    disegnaPannello();
    D.velo.classList.add("aperto"); D.pannello.classList.add("aperto");
  }
  function disegnaPannello() {
    if (!pannelloCorrente) return;
    D.pannello.setAttribute("dir", Lingue.info().dir);
    D.pannello.innerHTML = "";
    pannelloCorrente.costruisci(D.pannello);
    // nei pannelli-domanda (tastierino, valigie, scala…) c'è sempre il pulsante Aiuto: nessuno resta bloccato
    if (pannelloCorrente.aiuto && cap.aiuti) {
      var a = el("button", "pn-aiuto", "💡 " + T("ui.aiuto"));
      a.addEventListener("click", function (e) { e.stopPropagation(); chiediAiuto(); });
      D.pannello.insertBefore(a, D.pannello.firstChild);
    }
    if (pannelloCorrente.chiudibile) {
      var x = el("button", "pn-chiudi", T("ui.chiudi"));
      x.addEventListener("click", chiudiPannello);
      D.pannello.appendChild(x);
    }
  }
  /* un aiuto mostrato come nuvoletta sopra tutto (durante una domanda o una scelta): non interrompe niente */
  function nuvolaAiuto(chi, chiave, param) {
    var vecchia = D.palco.querySelector(".aiuto-nuvola");
    if (vecchia) vecchia.remove();
    var pers = cap.personaggi[chi] || {};
    var n = el("div", "aiuto-nuvola", "<b>💡 " + (pers.nome ? T(pers.nome) : "") + "</b> " + T(chiave, param));
    n.setAttribute("dir", Lingue.info().dir);
    n.addEventListener("click", function (e) { e.stopPropagation(); n.remove(); });
    D.palco.appendChild(n);
    Suoni.effetto("pagina");
  }
  function chiudiPannello() {
    var nv = D.palco.querySelector(".aiuto-nuvola"); if (nv) nv.remove();
    pannelloCorrente = null;
    D.velo.classList.remove("aperto"); D.pannello.classList.remove("aperto");
  }

  function pannelloLingue(p) {
    p.appendChild(el("h2", "", T("ui.scegliLingua")));
    var g = el("div", "pn-lingue");
    Lingue.elenco().forEach(function (l) {
      var b = el("button", "pn-lingua" + (l.codice === Lingue.attiva() ? " attiva" : ""), l.nome);
      b.setAttribute("dir", l.dir); b.setAttribute("lang", l.codice);
      b.style.fontFamily = l.font;
      b.addEventListener("click", function () { cambiaLingua(l.codice); });
      g.appendChild(b);
    });
    p.appendChild(g);
    var d = el("button", "pn-interruttore" + (imp.doppi ? " acceso" : ""), '<span class="pallino"></span>' + T("ui.doppi"));
    d.addEventListener("click", function () { imp.doppi = !imp.doppi; salvaImp(); disegnaRiga(); disegnaPannello(); });
    p.appendChild(d);
    if (Lingue.attiva() !== "it") p.appendChild(el("p", "pn-nota", T("ui.bozzaSpiegazione")));
  }

  function pannelloQuaderno(p) {
    p.appendChild(el("h2", "", T("ui.quaderno")));
    var fig = (stato.figurine || []).filter(function (id) { return cap.figurine && cap.figurine[id]; });
    if (!stato.quaderno.length && !fig.length) p.appendChild(el("p", "", T("ui.quadernoVuoto")));
    if (fig.length) {
      p.appendChild(el("h3", "pn-sezione", T("ui.chiEra")));
      var g = el("div", "pn-figurine");
      fig.forEach(function (id) {
        var f = cap.figurine[id];
        var c = el("div", "figurina");
        c.appendChild(el("div", "fg-ritratto", f.ritratto.charAt(0) === "<" ? f.ritratto : '<svg viewBox="0 0 140 160"><use href="#' + f.ritratto + '"/></svg>'));
        c.appendChild(el("b", "fg-nome", T(f.nome)));
        c.appendChild(el("span", "fg-dati", '<bdi dir="ltr">' + T(f.anni) + "</bdi> · " + T(f.paese)));
        c.appendChild(el("p", "fg-testo", T(f.testo)));
        g.appendChild(c);
      });
      p.appendChild(g);
    }
    if (stato.quaderno.length) {
      p.appendChild(el("h3", "pn-sezione", T("ui.appunti")));
      var l = el("ul", "pn-elenco");
      stato.quaderno.forEach(function (k) { l.appendChild(el("li", "", T(k))); });
      p.appendChild(l);
    }
    // foto e suoni da archivi liberi: autore e licenza, come chiedono le licenze
    if (cap.crediti && cap.crediti.length) {
      p.appendChild(el("h3", "pn-sezione", T("ui.crediti")));
      var c = el("ul", "pn-elenco pn-crediti");
      cap.crediti.forEach(function (k) { c.appendChild(el("li", "", k)); });
      p.appendChild(c);
    }
  }

  function pannelloRileggi(p) {
    p.appendChild(el("h2", "", T("ui.storico")));
    var righe = stato.storico.slice(-12);
    if (!righe.length) { p.appendChild(el("p", "", "…")); return; }
    var l = el("div", "pn-storico");
    righe.forEach(function (r) {
      var pers = cap.personaggi[r.chi] || {};
      l.appendChild(el("p", "", '<b style="color:' + (pers.colore || "#ffd36b") + '">' + T(pers.nome) + "</b>: " + Lingue.html(r.chiave, r.param)));
    });
    p.appendChild(l);
    setTimeout(function () { l.scrollTop = l.scrollHeight; }, 0);
  }

  function pannelloImpostazioni(p) {
    p.appendChild(el("h2", "", T("ui.impostazioni")));
    var st = el("button", "pn-tasto principale", "🚉 " + T("ui.stazione"));
    st.addEventListener("click", function () { salva(); Piattaforma.tornaAllaStazione(); });
    p.appendChild(st);
    var g = el("button", "pn-interruttore" + (imp.testoGrande ? " acceso" : ""), '<span class="pallino"></span>' + T("ui.testoGrande"));
    g.addEventListener("click", function () { imp.testoGrande = !imp.testoGrande; salvaImp(); applicaImpostazioni(); disegnaPannello(); });
    p.appendChild(g);
    var a = el("button", "pn-interruttore" + (!imp.muto ? " acceso" : ""), '<span class="pallino"></span>' + T("ui.audioAcceso"));
    a.addEventListener("click", function () { cambiaAudio(); disegnaPannello(); });
    p.appendChild(a);
    var r = el("button", "pn-pericolo", T("ui.ricomincia"));
    r.addEventListener("click", function () {
      apriPannello(function (q) {
        q.appendChild(el("h2", "", T("ui.confermaRicomincia")));
        var si = el("button", "pn-pericolo", T("ui.si")), no = el("button", "pn-tasto", T("ui.no"));
        si.addEventListener("click", function () { Salvataggio.azzera(cap.gioco, chiavePartita(), cap.id); location.reload(); });
        no.addEventListener("click", chiudiPannello);
        q.appendChild(si); q.appendChild(no);
      });
    });
    p.appendChild(r);
  }

  function apriSchedaOggetto(id) {
    var o = cap.oggetti[id];
    apriPannello(function (p) {
      var c = el("div", "pn-scheda");
      c.appendChild(el("div", "pn-scheda-icona", Grafica.icona(o.icona)));
      var t = el("div", "pn-scheda-testo");
      t.appendChild(el("h2", "", T(o.nome)));
      t.appendChild(el("p", "", T(o.descrizione)));
      if (o.loSapevi) t.appendChild(el("div", "pn-losapevi", "<b>" + T("ui.loSapevi") + "</b> " + T(o.loSapevi)));
      c.appendChild(t);
      p.appendChild(c);
      var u = el("button", "pn-tasto principale", T("ui.usaOggetto"));
      // l'oggetto resta "in mano" e lo zaino si richiude, così la scena (porte e oggetti in basso) è tutta libera;
      // per combinarlo con un altro oggetto basta riaprire lo zaino e toccare il secondo
      u.addEventListener("click", function () { chiudiPannello(); seleziona(id); D.ui.classList.remove("zaino-aperto"); });
      p.appendChild(u);
    });
  }

  function pannelloFine(titolo, testo) {
    return function (p) {
      p.appendChild(el("h2", "", T(titolo)));
      p.appendChild(el("div", "pn-fine", T(testo)));
      if (stato.codiceCasa) {
        var g = Casa.giocatore() || {};
        var c = el("div", "pn-codice");
        c.appendChild(el("b", "", T("ui.casa.codiceTitolo")));
        c.appendChild(el("span", "pn-codice-valore", stato.codiceCasa));
        c.appendChild(el("p", "", T("ui.casa.codiceTesto", { classe: Piattaforma.nomeClasse(classe), numero: String(g.numero || "") })));
        p.appendChild(c);
      }
      var st = el("button", "pn-tasto principale", "🚉 " + T("ui.stazione"));
      st.addEventListener("click", function () { Piattaforma.tornaAllaStazione(); });
      p.appendChild(st);
      var r = el("button", "pn-tasto", T("ui.ricomincia"));
      r.addEventListener("click", function () { Salvataggio.azzera(cap.gioco, chiavePartita(), cap.id); location.reload(); });
      p.appendChild(r);
    };
  }

  /* ---------------- tasti dell'interfaccia ---------------- */
  function azioneTasto(a) {
    if (a === "lingua") return apriPannello(pannelloLingue);
    if (a === "rileggi") return apriPannello(pannelloRileggi);
    if (a === "audio") return cambiaAudio();
    if (a === "impostazioni") return apriPannello(pannelloImpostazioni);
    if (a === "lente") return lente();
    if (a === "aiuto") return chiediAiuto();                      // l'aiuto si può chiedere sempre, anche durante una domanda
    if (attesa || occupato || sceltaCorrente) return;          // questi solo quando non c'è una scenetta
    if (a === "quaderno") return apriPannello(pannelloQuaderno);
    if (a === "zaino") { D.ui.classList.toggle("zaino-aperto"); disegnaInventario(); return; }
  }

  function lente() {
    D.hotspot.classList.add("lente");
    clearTimeout(lente.t);
    lente.t = setTimeout(function () { D.hotspot.classList.remove("lente"); }, 2200);
  }

  /* aiuti a gradini: se il capitolo ha indicato un aiuto per la domanda in corso (api.aiutoQui) vale quello,
     altrimenti quello della stanza. Durante una domanda o una scelta l'aiuto compare come nuvoletta.
     Ogni aiuto chiesto si conta: finisce nel riepilogo e nel codice di fine capitolo.
     Si contano anche per tipo: con un aiuto della domanda in corso (aiutoQui) è un aiuto «didattico»
     (stato.aiutiDomande), altrimenti è un aiuto per gli enigmi con gli oggetti della stanza (stato.aiutiOggetti). */
  var aiutoContesto = null;
  function chiediAiuto() {
    var a = aiutoContesto || (cap.aiuti && cap.aiuti(api));
    if (!a) return;
    var liv = livelloAiuto[a.id] || 0;
    livelloAiuto[a.id] = liv + 1;
    stato.aiuti = (stato.aiuti || 0) + 1;
    if (aiutoContesto) stato.aiutiDomande = (stato.aiutiDomande || 0) + 1;
    else stato.aiutiOggetti = (stato.aiutiOggetti || 0) + 1;
    var chiave = a.chiavi[Math.min(liv, a.chiavi.length - 1)];
    if (occupato || pannelloCorrente || sceltaCorrente || attesa) { nuvolaAiuto(a.chi, chiave, a.param); salva(); return; }
    esegui(function (m) { return m.dice(a.chi, chiave, a.param); });
  }

  function cambiaAudio() {
    imp.muto = !imp.muto; Suoni.muto(imp.muto); salvaImp();
    D.ui.querySelector('[data-azione="audio"] .icona').innerHTML = imp.muto ? ICONE.audioNo : ICONE.audioSi;
  }

  function tastiera(e) {
    if (tastierinoCorrente) {
      var k = e.key === "Enter" ? "ok" : e.key === "Backspace" ? "canc" : e.key === "-" ? "−" : e.key === "." ? "," : e.key === "p" || e.key === "P" ? "π" : e.key;
      if (/^(\d|ok|canc|−|,|π)$/.test(k)) { e.preventDefault(); tastierinoCorrente.premi(k); }
      return;
    }
    if (e.key === "Escape") { if (pannelloCorrente && pannelloCorrente.chiudibile) chiudiPannello(); else deseleziona(); nascondiVentaglio(); }
    if ((e.key === " " || e.key === "Enter") && attesa && !pannelloCorrente) { e.preventDefault(); avanza(); }
    if (sceltaCorrente && /^[1-9]$/.test(e.key)) {
      var o = sceltaCorrente.opzioni[+e.key - 1];
      if (o) sceltaCorrente.fine(o.valore);
    }
  }

  /* ---------------- lingua e impostazioni ---------------- */
  function cambiaLingua(c) {
    Lingue.imposta(c); imp.lingua = c; salvaImp();
    applicaLingua();
  }

  /* biglietto della classe e titolo della scheda del browser, nella lingua attiva */
  var intestazione = null;
  function aggiornaIntestazione() {
    if (!intestazione) return;
    D.biglietto.innerHTML = "🎫 " + Lingue.html("ui.classe", { nome: intestazione.nomeClasse });
    if (intestazione.titolo) document.title = Lingue.semplice(intestazione.titolo) + " · " + intestazione.nomeClasse;
  }

  function applicaLingua() {
    var inf = Lingue.info();
    D.ui.setAttribute("dir", inf.dir);
    D.ui.setAttribute("lang", inf.codice);
    document.documentElement.lang = inf.codice;
    D.palco.style.setProperty("--font", inf.font);
    D.ui.querySelectorAll("[data-t]").forEach(function (n) { n.innerHTML = T(n.getAttribute("data-t")); });
    D.bozza.innerHTML = inf.codice === "it" ? "" : T("ui.bozza");
    D.bozza.classList.toggle("vuota", inf.codice === "it");
    aggiornaIntestazione();
    disegnaRiga(); disegnaScelte(); disegnaPannello(); disegnaInventario(); aggiornaScena();
    if (D.ventaglio.ventaglioDi) nascondiVentaglio();
    mostraRigaAzione(null);
  }

  function applicaImpostazioni() {
    D.palco.classList.toggle("testo-grande", !!imp.testoGrande);
    Suoni.muto(imp.muto);
    var ic = D.ui.querySelector('[data-azione="audio"] .icona');
    if (ic) ic.innerHTML = imp.muto ? ICONE.audioNo : ICONE.audioSi;
  }
  function salvaImp() { Salvataggio.salvaImpostazioni(imp); }

  /* ---------------- salvataggio ---------------- */
  /* la partita salvata: in classe, una per biglietto di classe; A CASA, una per classe + numero di registro,
     così due studenti che usano lo stesso dispositivo non mescolano partita, errori, aiuti e codice */
  function chiavePartita() {
    if (window.Casa && Casa.attiva()) {
      var g = Casa.giocatore();
      if (g && g.classe === classe && g.numero) return classe + "-n" + g.numero;
    }
    return classe;
  }
  function salva() {
    if (!stato || occupato) return;
    var p = protagonista();
    if (p) stato.posizione = { x: Math.round(p.x), y: Math.round(p.y), dir: p.dir, vista: p.vista };
    if (Salvataggio.salva(cap.gioco, chiavePartita(), cap.id, stato)) {
      D.avviso.innerHTML = T("ui.salvato");
      D.avviso.classList.remove("mostra"); void D.avviso.offsetWidth; D.avviso.classList.add("mostra");
    }
  }

  function statoNuovo() {
    return { versione: cap.versione || 1, capitolo: cap.id, stanza: cap.stanzaIniziale, inventario: [], flag: {}, quaderno: [], storico: [], posizione: null };
  }

  /* ---------------- ciò che i capitoli possono usare ---------------- */
  var api = {
    dice: dice,
    pensa: function (k, p) { return dice(cap.protagonista, k, p); },
    scegli: scegli,
    tastierino: tastierino,
    /* aiuti specifici per la domanda in corso: { id, chi, chiavi: [dal più vago alla soluzione], param }; null per toglierli */
    aiutoQui: function (a) { aiutoContesto = a; },
    numero: numero,
    numeroPi: numeroPi,
    cammina: function (x, y, chi) { return cammina(chi || cap.protagonista, x, y); },
    guarda: function (dir, chi) { var a = attori[chi || cap.protagonista]; if (a) { a.dir = dir; impostaVista(a, "profilo"); posiziona(a); } },
    vista: function (nome, chi) { var a = attori[chi || cap.protagonista]; if (a) impostaVista(a, nome); },
    aspetta: aspetta,
    ha: function (id) { return stato.inventario.indexOf(id) >= 0; },
    /* da: [x, y] facoltativo, il punto della scena da cui l'oggetto vola nello zaino */
    prendi: function (id, da) {
      if (da && cap.oggetti[id]) voloNelloZaino(id, da);
      if (stato.inventario.indexOf(id) < 0) stato.inventario.push(id);
      Suoni.effetto("prendi"); disegnaInventario(); aggiornaScena();
      D.ui.classList.add("zaino-lampeggia"); setTimeout(function () { D.ui.classList.remove("zaino-lampeggia"); }, 1200);
    },
    togli: function (id) { stato.inventario = stato.inventario.filter(function (x) { return x !== id; }); disegnaInventario(); },
    flag: function (n, v) { if (v === undefined) return !!stato.flag[n]; stato.flag[n] = v; aggiornaScena(); },
    annota: function (k) {
      if (stato.quaderno.indexOf(k) < 0) { stato.quaderno.push(k); Suoni.effetto("pagina"); D.ui.classList.add("quaderno-lampeggia"); setTimeout(function () { D.ui.classList.remove("quaderno-lampeggia"); }, 1400); }
    },
    suono: function (n) { Suoni.effetto(n); },
    /* conta gli errori tipici (solo numeri, nessun nome): servono al riepilogo del docente */
    errore: function (k) { stato.errori = stato.errori || {}; stato.errori[k] = (stato.errori[k] || 0) + 1; },
    attore: function (id) { return attori[id]; },
    elemento: function (id) { return D.elementi.querySelector('[data-id="' + id + '"]'); },
    /* aggiunge un effetto (alone di luce, scintille...) nel livello degli effetti; si toglie da solo dopo "durata" ms */
    effetto: function (classe, x, y, durata) {
      var e = el("div", "effetto " + classe);
      e.style.left = x + "px"; e.style.top = y + "px";
      D.effetti.appendChild(e);
      if (durata) setTimeout(function () { e.remove(); }, durata);
      return e;
    },
    vaiStanza: function (nome, arrivo) { return vaiStanza(nome, arrivo); },
    /* figurine "Chi era?" dei personaggi storici incontrati (finiscono nel quaderno) */
    figurina: function (id) {
      stato.figurine = stato.figurine || [];
      if (stato.figurine.indexOf(id) < 0) {
        stato.figurine.push(id); Suoni.effetto("magia");
        D.ui.classList.add("quaderno-lampeggia"); setTimeout(function () { D.ui.classList.remove("quaderno-lampeggia"); }, 1400);
      }
    },
    /* cartello grande al centro (titolo del capitolo, "fermata intermedia"...) */
    cartello: function (titolo, sotto, durata) {
      var c = el("div", "cartello", "<b>" + T(titolo) + "</b>" + (sotto ? "<span>" + T(sotto) + "</span>" : ""));
      c.setAttribute("dir", Lingue.info().dir);
      D.ui.appendChild(c);
      return aspetta(durata || 2600).then(function () { c.classList.add("via"); return aspetta(500); }).then(function () { c.remove(); });
    },
    fine: function (titolo, testo) {
      var pr = Salvataggio.progressi(cap.gioco, classe);
      if (pr.completati.indexOf(cap.id) < 0) pr.completati.push(cap.id);
      /* a casa: il codice personale di completamento (numero di registro + errori + aiuti per gli oggetti
         + aiuti per le domande), calcolato una volta sola */
      var chi = Casa.attiva() && Casa.chi(cap.gioco, cap.id);
      if (chi && !stato.codiceCasa) {
        var errori = 0;
        for (var k in stato.errori || {}) errori += stato.errori[k];
        var domande = stato.aiutiDomande || 0;
        // partite iniziate prima del conteggio per tipo: gli aiuti di allora (non divisi) vanno con quelli per gli oggetti
        var oggetti = Math.max(stato.aiutiOggetti || 0, (stato.aiuti || 0) - domande);
        stato.codiceCasa = Casa.codice(chi, errori, oggetti, domande);
        salva();
      }
      if (stato.codiceCasa) { pr.codici = pr.codici || {}; pr.codici[cap.id] = stato.codiceCasa; }
      Salvataggio.salvaProgressi(cap.gioco, classe, pr);
      apriPannello(pannelloFine(titolo, testo), { chiudibile: false });
    },
    /* apre un pannello costruito dal capitolo (per esempio il ripasso finale) */
    pannello: function (costruttore, opz) { return new Promise(function (fatto) {
      var o = opz || {};
      if (o.chiudibile === false && o.aiuto !== false) o.aiuto = true;      // le domande hanno sempre il pulsante Aiuto
      apriPannello(function (p) { costruttore(p, function () { chiudiPannello(); fatto(); }); }, o);
    }); },
    /* ---- animazioni ed effetti (per rendere visibile e "succoso" ogni enigma risolto) ---- */
    /* una posa del personaggio per un momento: m.posa("esulta", 900) */
    posa: function (nome, ms, chi) { return posa(attori[chi || cap.protagonista], nome, ms); },
    /* particelle: "scintille", "stelle", "schizzi", "polvere", "bolle", "foglie" */
    particelle: particelle,
    /* enigma risolto: stelle, suono di vittoria e la protagonista che esulta */
    festa: function (x, y, opz) {
      opz = opz || {};
      var p = protagonista();
      if (x == null && p) { x = p.x; y = p.y - p.def.altezza * scalaProfondita(p.y) * 0.6; }
      particelle("stelle", x, y, 22);
      var anello = api.effetto("anello", x, y, 900);
      Suoni.effetto(opz.suono || "successo");
      return p && opz.posa !== false ? posa(p, "esulta", 900) : aspetta(700);
    },
    /* lancio di un oggetto con l'arco: { icona, a: [x, y], da, arco, durata, giri, grandezza,
       suono, arrivo (suono), effetto (particelle all'arrivo), resta (l'oggetto resta dove cade) } */
    lancia: function (o) {
      var p = protagonista(), s = p ? scalaProfondita(p.y) : 1;
      var da = o.da || (p ? [p.x + 55 * p.dir * s, p.y - p.def.altezza * s * 0.7] : [800, 450]);
      if (p && o.a) { p.dir = o.a[0] >= p.x ? 1 : -1; impostaVista(p, "profilo"); posiziona(p); }
      return (p && o.posa !== false ? posa(p, "carica", 380) : Promise.resolve()).then(function () {
        if (p && o.posa !== false) posa(p, "lancia", 650);
        Suoni.effetto(o.suono || "lancio");
        return vola(o.icona, da, o.a, { arco: o.arco == null ? 220 : o.arco, durata: o.durata || 750, giri: o.giri == null ? 1.5 : o.giri, grandezza: o.grandezza || 64, resta: o.resta });
      }).then(function () {
        if (o.arrivo) Suoni.effetto(o.arrivo);
        if (o.effetto) particelle(o.effetto, o.a[0], o.a[1], 18);
      });
    },
    /* un oggetto che vola da un punto all'altro (senza lancio): per esempio verso un personaggio */
    vola: function (icona, da, a, opz) { return vola(icona, da, a, opz || {}); },
    /* scuote un elemento della scena (porta chiusa, animale che si sveglia…) */
    scuoti: function (id) {
      var n = D.elementi.querySelector('[data-id="' + id + '"]') || (attori[id] && attori[id].el);
      if (!n) return aspetta(0);
      n.classList.remove("scuoti"); void n.offsetWidth; n.classList.add("scuoti");
      return aspetta(600).then(function () { n.classList.remove("scuoti"); });
    },
    /* ---- foto vere (archivi liberi): sempre con autore e licenza ---- */
    /* mostra una foto grande: { src, credito, titolo, testo }; finisce quando si chiude */
    foto: function (o) {
      return new Promise(function (fatto) {
        apriPannello(function (p) {
          if (o.titolo) p.appendChild(el("h2", "", T(o.titolo, o.param)));
          var f = el("figure", "pn-foto");
          var im = el("img"); im.src = o.src; im.alt = ""; im.draggable = false;
          f.appendChild(im);
          f.addEventListener("click", function (e) { zoomFoto(f, e); });
          if (o.credito) f.appendChild(el("figcaption", "credito", o.credito));
          p.appendChild(f);
          if (o.testo) p.appendChild(el("p", "pn-foto-testo", T(o.testo, o.param)));
          var ok = el("button", "pn-tasto principale", T("ui.chiudi"));
          ok.addEventListener("click", function () { chiudiPannello(); fatto(); });
          p.appendChild(ok);
        }, { chiudibile: false });
      });
    },
    /* scelta tra foto: opzioni [{ src, credito, valore, testo? }]; opz: { mescola, multipla, param }.
       Con "multipla" si toccano più foto e poi si conferma: restituisce l'elenco dei valori scelti. */
    scegliFoto: function (opzioni, titolo, opz) {
      opz = opz || {};
      if (opz.mescola !== false) opzioni = mescola(opzioni);
      return new Promise(function (fatto) {
        var scelti = [];
        tastierinoCorrente = null;
        apriPannello(function (p) {
          p.appendChild(el("h2", "", T(titolo, opz.param)));
          var g = el("div", "pn-griglia-foto n" + opzioni.length);
          opzioni.forEach(function (o, i) {
            var b = el("button", "pn-scelta-foto" + (scelti.indexOf(o.valore) >= 0 ? " scelta" : ""));
            var im = el("img"); im.src = o.src; im.alt = ""; im.draggable = false;
            b.appendChild(el("span", "sc-n", String(i + 1)));
            b.appendChild(im);
            if (o.testo) b.appendChild(el("span", "pf-testo", T(o.testo, o.param)));
            if (o.credito) b.appendChild(el("span", "credito", o.credito));
            b.addEventListener("click", function (e) {
              e.stopPropagation();
              if (!opz.multipla) { chiudiPannello(); Suoni.effetto("clic"); fatto(o.valore); return; }
              var k = scelti.indexOf(o.valore);
              if (k >= 0) scelti.splice(k, 1); else scelti.push(o.valore);
              Suoni.effetto("clic"); disegnaPannello();
            });
            g.appendChild(b);
          });
          p.appendChild(g);
          if (opz.multipla) {
            var ok = el("button", "pn-tasto principale", T("ui.conferma"));
            ok.addEventListener("click", function (e) { e.stopPropagation(); if (!scelti.length) return; chiudiPannello(); fatto(scelti.slice()); });
            p.appendChild(ok);
          }
        }, { chiudibile: false, aiuto: true, largo: true });
      });
    },
    /* trova il dettaglio in una foto: { src, credito, titolo, zone: [{ x, y, r, valore }] } in percentuale
       dell'immagine. Restituisce il valore della zona toccata, oppure "fuori". */
    /* trascina e posa: pezzi (immagini o testi) da portare ciascuno al suo posto, con il mouse, il dito
       o la lavagna (anche toccando prima il pezzo e poi il posto).
       o = { titolo, testo, area: {l, a} (proporzioni), sfondo (immagine) o sfondoSvg,
             posti: [{ id, x, y, l, a (in % dell'area), etichetta, accetta: [id pezzi] }],
             pezzi: [{ id, src | svg | testo, giusto: idPosto }], pezzo: {l, a} (px),
             chiave (per salvare l'ordine casuale dei pezzi), spiega(pezzo, posto) → chiave del messaggio,
             errore(pezzo, posto) (per registrare l'errore) }.
       Finisce quando tutti i pezzi sono al loro posto; restituisce il numero di errori. */
    trascina: function (o) { return trascina(o); },
    trovaDettaglio: function (o) {
      return new Promise(function (fatto) {
        apriPannello(function (p) {
          p.appendChild(el("h2", "", T(o.titolo, o.param)));
          var f = el("figure", "pn-foto dettaglio");
          var im = el("img"); im.src = o.src; im.alt = ""; im.draggable = false;
          f.appendChild(im);
          if (o.credito) f.appendChild(el("figcaption", "credito", o.credito));
          im.addEventListener("click", function (e) {
            e.stopPropagation();
            var r = im.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
            var z = (o.zone || []).filter(function (z) { return Math.hypot((x - z.x) * r.width / r.height, y - z.y) <= z.r; })[0];
            var segno = el("span", "segno-dettaglio" + (z ? " preso" : ""));
            segno.style.left = x + "%"; segno.style.top = y + "%";
            f.appendChild(segno);
            Suoni.effetto(z ? "prendi" : "clic");
            setTimeout(function () { chiudiPannello(); fatto(z ? z.valore : "fuori"); }, 550);
          });
          p.appendChild(f);
        }, { chiudibile: false, aiuto: true, largo: true });
      });
    },
    get stato() { return stato; }
  };

  /* ---------------- trascina e posa ---------------- */
  var trascinaCorrente = null;
  function trascina(o) {
    var pezzi = o.pezzi.slice(), piazzati = {}, errori = 0, msg = "ui.trascinaGuida", msgParam = null, scelto = null, finito = false;
    // ordine casuale dei pezzi nel vassoio: mai uguale a quello dei posti, salvato nella partita
    var ordine = o.chiave && stato.flag[o.chiave];
    if (!ordine || ordine.length !== pezzi.length) {
      for (var t = 0; t < 20; t++) {
        ordine = mescola(pezzi.map(function (p) { return p.id; }));
        var stesso = ordine.every(function (id, i) { var g = pezzi.filter(function (p) { return p.id === id; })[0].giusto; return o.posti[i] && o.posti[i].id === g; });
        if (!stesso) break;
      }
      if (o.chiave) stato.flag[o.chiave] = ordine;
    }
    pezzi.sort(function (a, b) { return ordine.indexOf(a.id) - ordine.indexOf(b.id); });
    function accetta(posto, pezzo) { return posto.accetta ? posto.accetta.indexOf(pezzo.id) >= 0 : pezzo.giusto === posto.id; }
    // un posto può essere un «cassetto» con più pezzi (capienza), utile per classificare
    function occupato_(posto) { return Object.keys(piazzati).filter(function (k) { return piazzati[k] === posto.id; }).length >= (posto.capienza || 1); }
    return new Promise(function (fatto) {
      function prova(idPezzo, idPosto) {
        if (finito) return;
        var pezzo = pezzi.filter(function (p) { return p.id === idPezzo; })[0], posto = o.posti.filter(function (p) { return p.id === idPosto; })[0];
        scelto = null;
        if (!pezzo || !posto || piazzati[pezzo.id] || occupato_(posto)) { disegnaPannello(); return; }
        if (accetta(posto, pezzo)) {
          piazzati[pezzo.id] = posto.id; msg = null;
          Suoni.effetto("prendi");
          if (Object.keys(piazzati).length === pezzi.length) {
            finito = true; Suoni.effetto("successo");
            disegnaPannello();
            setTimeout(function () { trascinaCorrente = null; chiudiPannello(); fatto(errori); }, 1100);
            return;
          }
        } else {
          errori++; Suoni.effetto("errore");
          msg = o.spiega ? o.spiega(pezzo.id, posto.id) : "ui.trascinaNo"; msgParam = null;
          if (o.errore) o.errore(pezzo.id, posto.id);
          var sbaglio = posto.id;
          disegnaPannello();
          var n = D.pannello.querySelector('.tr-posto[data-id="' + sbaglio + '"]');
          if (n) { n.classList.add("sbagliato"); setTimeout(function () { n.classList.remove("sbagliato"); }, 600); }
          return;
        }
        disegnaPannello();
      }
      trascinaCorrente = { pezzi: pezzi, posti: o.posti, prova: prova, accetta: accetta, piazzati: piazzati };
      function creaPezzo(p) {
        var d = el("div", "tr-pezzo" + (p.testo ? " testo" : "") + (scelto === p.id ? " scelto" : ""));
        d.setAttribute("data-id", p.id);
        if (o.pezzo) { d.style.width = o.pezzo.l + "px"; d.style.height = o.pezzo.a + "px"; }
        if (p.src) { var im = el("img"); im.src = p.src; im.alt = ""; im.draggable = false; d.appendChild(im); }
        else if (p.svg) d.innerHTML = p.svg;
        else d.innerHTML = T(p.testo);
        return d;
      }
      apriPannello(function (pn) {
        pn.appendChild(el("h2", "", T(o.titolo, o.param)));
        if (o.testo) pn.appendChild(el("p", "tr-testo", T(o.testo, o.param)));
        var area = el("div", "tr-area");
        var al = o.area ? o.area.l : 16, aa = o.area ? o.area.a : 7;
        area.style.aspectRatio = al + " / " + aa;
        // l'area tiene le proporzioni del disegno: così i posti cadono sempre nel punto giusto
        area.style.width = "min(100%, " + Math.round(400 * al / aa) + "px)";
        if (o.sfondo) { var sf = el("img", "tr-sfondo"); sf.src = o.sfondo; sf.alt = ""; sf.draggable = false; area.appendChild(sf); }
        if (o.sfondoSvg) { var ss = el("div", "tr-sfondo"); ss.innerHTML = o.sfondoSvg; area.appendChild(ss); }
        o.posti.forEach(function (po) {
          var d = el("div", "tr-posto");
          d.setAttribute("data-id", po.id);
          d.style.left = po.x + "%"; d.style.top = po.y + "%"; d.style.width = po.l + "%"; d.style.height = po.a + "%";
          if (po.etichetta) d.appendChild(el("span", "tr-etichetta", T(po.etichetta)));
          var cassetto = po.capienza > 1 || po.cassetto;
          if (cassetto) d.classList.add("cassetto");
          var dentro = Object.keys(piazzati).filter(function (k) { return piazzati[k] === po.id; });
          if (dentro.length && !cassetto) d.classList.add("pieno");
          dentro.forEach(function (id) { var pz = creaPezzo(pezzi.filter(function (p) { return p.id === id; })[0]); pz.classList.add("posato"); pz.style.width = ""; pz.style.height = ""; d.appendChild(pz); });
          d.addEventListener("click", function (e) { e.stopPropagation(); if (scelto) prova(scelto, po.id); });
          area.appendChild(d);
        });
        pn.appendChild(area);
        var vas = el("div", "tr-vassoio");
        pezzi.forEach(function (p) { if (!piazzati[p.id]) { var d = creaPezzo(p); attivaTrascina(d, p.id, prova); vas.appendChild(d); } });
        pn.appendChild(vas);
        pn.appendChild(el("p", "tr-msg" + (msg && msg !== "ui.trascinaGuida" ? " no" : ""), msg ? T(msg, msgParam) : "&nbsp;"));
      }, { chiudibile: false, aiuto: true, largo: true });
      function attivaTrascina(d, id, prova) {
        var x0, y0, mosso = false, attivo = false, sc = 1;
        d.addEventListener("pointerdown", function (e) {
          e.preventDefault(); e.stopPropagation();
          attivo = true; mosso = false; x0 = e.clientX; y0 = e.clientY;
          sc = d.getBoundingClientRect().width / d.offsetWidth || 1;
          try { d.setPointerCapture(e.pointerId); } catch (er) {}
          d.classList.add("in-mano");
        });
        d.addEventListener("pointermove", function (e) {
          if (!attivo) return;
          var dx = e.clientX - x0, dy = e.clientY - y0;
          if (Math.abs(dx) + Math.abs(dy) > 6) mosso = true;
          d.style.transform = "translate(" + dx / sc + "px," + dy / sc + "px) scale(1.08)";
        });
        function fine(e) {
          if (!attivo) return;
          attivo = false; d.classList.remove("in-mano");
          if (!mosso) { scelto = scelto === id ? null : id; disegnaPannello(); return; }
          d.style.visibility = "hidden";
          var sotto = document.elementFromPoint(e.clientX, e.clientY), posto = sotto && sotto.closest(".tr-posto");
          d.style.visibility = ""; d.style.transform = "";
          if (posto) prova(id, posto.getAttribute("data-id"));
        }
        d.addEventListener("pointerup", fine);
        d.addEventListener("pointercancel", function () { attivo = false; d.style.transform = ""; d.classList.remove("in-mano"); });
        d.addEventListener("click", function (e) { e.stopPropagation(); });
      }
    });
  }

  /* ---------------- animazioni comuni ---------------- */
  function particelle(tipo, x, y, n) {
    var e = api.effetto("particelle " + tipo, x, y, 1600);
    n = n || 16;
    for (var i = 0; i < n; i++) {
      var s = document.createElement("i"), ang = i / n * Math.PI * 2 + Math.random() * 0.4, r = 60 + Math.random() * 70;
      var dy = Math.sin(ang) * r * 0.75;
      if (tipo === "schizzi") dy = -Math.abs(dy) - 40;          // gli schizzi salgono e poi ricadono
      if (tipo === "foglie" || tipo === "polvere") dy = Math.abs(dy) * 0.5 + 20;
      // vita della scena: bolle che salgono dritte, gocce che cadono, pulviscolo che fluttua
      if (tipo === "risalita") { s.style.setProperty("--dx", (Math.random() - 0.5) * 30 + "px"); dy = -(90 + Math.random() * 160); }
      if (tipo === "gocce") { s.style.setProperty("--dx", (Math.random() - 0.5) * 60 + "px"); dy = 30 + Math.random() * 50; }
      if (tipo === "pulviscolo") { s.style.setProperty("--dx", (Math.random() - 0.5) * 120 + "px"); dy = (Math.random() - 0.5) * 80; }
      s.style.setProperty("--dx", Math.cos(ang) * r + "px");
      s.style.setProperty("--dy", dy + "px");
      s.style.setProperty("--r", Math.round(Math.random() * 360) + "deg");
      s.style.animationDelay = Math.round(Math.random() * 120) + "ms";
      e.appendChild(s);
    }
    return e;
  }
  /* volo con arco (parabola) e rotazione; promessa risolta all'arrivo */
  function vola(icona, da, a, o) {
    return new Promise(function (fine) {
      var n = el("div", "proiettile", icona ? Grafica.icona(icona) : "");
      var g = o.grandezza || 64;
      n.style.width = n.style.height = g + "px";
      D.effetti.appendChild(n);
      var t0 = performance.now(), durata = o.durata || 700, arco = o.arco == null ? 160 : o.arco, giri = o.giri || 0;
      (function passo(t) {
        var f = Math.max(0, Math.min(1, (t - t0) / durata));
        var x = da[0] + (a[0] - da[0]) * f, y = da[1] + (a[1] - da[1]) * f - arco * 4 * f * (1 - f);
        var sc = o.scalaFine ? 1 + (o.scalaFine - 1) * f : 1;
        n.style.transform = "translate(" + (x - g / 2) + "px," + (y - g / 2) + "px) rotate(" + giri * 360 * f + "deg) scale(" + sc + ")";
        if (f < 1) { requestAnimationFrame(passo); return; }
        if (!o.resta) n.remove();
        fine();
      })(t0);
    });
  }
  /* un oggetto preso vola nello zaino */
  function voloNelloZaino(id, da) {
    var z = D.ui.querySelector(".zaino"), r = z.getBoundingClientRect(), rp = D.palco.getBoundingClientRect();
    var a = [(r.left + r.width / 2 - rp.left) / scala, (r.top + r.height / 2 - rp.top) / scala];
    return vola(cap.oggetti[id].icona, da, a, { arco: 140, durata: 650, grandezza: 90, scalaFine: 0.5 });
  }
  /* clic sulla foto: ingrandisce il punto toccato (un secondo clic torna normale) */
  function zoomFoto(f, e) {
    var im = f.querySelector("img"), r = im.getBoundingClientRect();
    if (f.classList.toggle("zoom")) im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
  }

  /* ---------------- avvio ---------------- */
  return {
    capitolo: function (def) { cap = def; cap.stanze = cap.stanze || {}; },
    /* le stanze di un capitolo possono stare in file separati */
    stanza: function (id, def) { cap.stanze[id] = def; },
    /* per arricchire una stanza già definita (per esempio il finale che torna nell'atrio) */
    stanzaDef: function (id) { return cap.stanze[id]; },
    /* ogni stanza può aggiungere al capitolo i suoi oggetti, personaggi, figurine, combinazioni */
    aggiungi: function (parte, voci) {
      if (Array.isArray(voci)) { cap[parte] = (cap[parte] || []).concat(voci); return; }
      cap[parte] = cap[parte] || {};
      for (var k in voci) cap[parte][k] = voci[k];
    },
    avvia: function (opz) {
      opz = opz || {};
      classe = opz.classe || "libera";
      // il nome del capitolo e del gioco li decide l'elenco della piattaforma (giochi/<materia>/gioco.js)
      if (opz.capitolo) cap.id = opz.capitolo;
      if (opz.gioco) cap.gioco = opz.gioco;
      costruisci();
      Lingue.imposta(imp.lingua || "it");
      var salvato = Salvataggio.carica(cap.gioco, chiavePartita(), cap.id);
      // a casa: una partita salvata con il sistema vecchio (solo classe) passa una volta sola al numero di registro
      if (!salvato && chiavePartita() !== classe) {
        salvato = Salvataggio.carica(cap.gioco, classe, cap.id);
        if (salvato) { Salvataggio.salva(cap.gioco, chiavePartita(), cap.id, salvato); Salvataggio.azzera(cap.gioco, classe, cap.id); }
      }
      stato = salvato && salvato.capitolo === cap.id && salvato.versione === (cap.versione || 1) ? salvato : statoNuovo();
      var pr = Salvataggio.progressi(cap.gioco, classe);
      pr.ultimo = cap.id; Salvataggio.salvaProgressi(cap.gioco, classe, pr);
      // biglietto della classe, sempre visibile: così non si gioca per sbaglio con il salvataggio di un'altra classe
      intestazione = { titolo: opz.titolo, nomeClasse: opz.nomeClasse || "" };
      aggiornaIntestazione();
      // clessidra indicativa (si accende dalla modalità docente): conta i minuti giocati, non punisce mai
      var durata = opz.durata || 30;
      setInterval(function () {
        if (document.hidden || pannelloCorrente) return;
        stato.tempo = (stato.tempo || 0) + 1;
        if (imp.timer) {
          var m = Math.floor(stato.tempo / 60);
          D.clessidra.innerHTML = "⏳ " + m + "′ / " + durata + "′";
          D.clessidra.classList.toggle("oltre", m >= durata);
        }
      }, 1000);
      D.clessidra.classList.toggle("vuota", !imp.timer);
      applicaImpostazioni();
      disegnaStanza();
      applicaLingua();
      disegnaInventario();
      if (!stato.flag._iniziato && cap.inizio) {
        esegui(function (m) { return Promise.resolve(cap.inizio(m)).then(function () { stato.flag._iniziato = true; }); });
      }
    },
    /* per le prove automatiche: lo stato attuale e le frasi mancanti */
    _debug: function () { return { stato: stato, occupato: occupato, attesa: !!attesa, mancanti: Lingue.mancanti(), scelta: sceltaCorrente, trascina: trascinaCorrente }; },
    _avanza: avanza,
    _avvisi: function () { return avvisi.slice(); },
    _api: function () { return api; },
    _haStanza: function (n) { return !!(cap && cap.stanze[n]); }
  };
})();
