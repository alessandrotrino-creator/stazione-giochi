/* Gioco di Scienze · Capitolo 1 · Gli esemplari nuovi delle casse dell'atrio (porta delle tre targhe):
   chiocciola (mollusco), sanguisuga in un barattolo (anellide), medusa in un barattolo (celenterato). */
Grafica.definizioni(`
  <radialGradient id="g-guscio" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#f6d9a0"/><stop offset=".55" stop-color="#c88a44"/><stop offset="1" stop-color="#7a4a1e"/>
  </radialGradient>
  <linearGradient id="g-chiocciola-corpo" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c9b48e"/><stop offset="1" stop-color="#8e7656"/>
  </linearGradient>
  <linearGradient id="g-formalina" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e8f4c8" stop-opacity=".55"/><stop offset="1" stop-color="#b8d890" stop-opacity=".7"/>
  </linearGradient>
  <radialGradient id="g-medusa-campana" cx="50%" cy="30%" r="70%">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".5" stop-color="#d8c8ff" stop-opacity=".75"/><stop offset="1" stop-color="#9a84e0" stop-opacity=".8"/>
  </radialGradient>

  <symbol id="ogg-chiocciola" viewBox="0 0 140 140">
    <ellipse cx="70" cy="122" rx="48" ry="5" fill="#000" opacity=".25"/>
    <g stroke="#1d1428" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <!-- corpo molle con il piede -->
      <path d="M14 116 Q12 104 28 102 L104 100 Q118 96 120 80 Q122 66 112 60 L106 62 Q112 76 102 86 L40 92 Q18 94 14 116 Z" fill="url(#g-chiocciola-corpo)"/>
      <path d="M22 110 Q60 104 108 98" fill="none" stroke="#6e5a3e" stroke-width="1.5"/>
      <!-- quattro tentacoli: occhi in cima ai due lunghi -->
      <path d="M112 62 Q114 42 108 30 M118 66 Q130 50 134 36" fill="none" stroke-width="3.5"/>
      <path d="M120 78 Q130 76 136 82 M116 84 Q122 88 128 94" fill="none" stroke-width="2.5"/>
      <circle cx="108" cy="29" r="4.5" fill="#3a2a1a"/><circle cx="134" cy="35" r="4.5" fill="#3a2a1a"/>
      <!-- conchiglia a spirale -->
      <path d="M34 92 Q22 52 58 36 Q94 26 104 58 Q110 86 80 94 Z" fill="url(#g-guscio)"/>
      <path d="M68 90 Q90 84 92 64 Q92 46 72 44 Q54 46 54 62 Q56 76 70 76 Q80 74 80 64 Q78 56 70 58" fill="none" stroke="#5a3412" stroke-width="3"/>
    </g>
    <path d="M44 62 Q48 46 62 40" fill="none" stroke="#fff3d8" stroke-width="4" stroke-linecap="round" opacity=".75"/>
    <!-- la scia di muco -->
    <path d="M2 118 Q8 116 14 117" fill="none" stroke="#e8f4ff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  </symbol>

  <symbol id="ogg-sanguisuga" viewBox="0 0 140 140">
    <ellipse cx="70" cy="126" rx="38" ry="5" fill="#000" opacity=".25"/>
    <g stroke="#1d1428" stroke-width="3.5" stroke-linejoin="round">
      <rect x="34" y="30" width="72" height="94" rx="14" fill="url(#g-formalina)"/>
      <rect x="30" y="18" width="80" height="16" rx="5" fill="url(#g-ottone)"/>
    </g>
    <!-- la sanguisuga: corpo ad anelli, ventosa davanti e dietro -->
    <g stroke="#1d1428" stroke-linecap="round">
      <path d="M52 108 Q42 88 56 76 Q72 64 62 50 Q58 42 66 40" fill="none" stroke-width="15"/>
      <path d="M52 108 Q42 88 56 76 Q72 64 62 50 Q58 42 66 40" fill="none" stroke="#3a2a22" stroke-width="10"/>
      <path d="M52 108 Q42 88 56 76 Q72 64 62 50 Q58 42 66 40" fill="none" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="1 5"/>
      <ellipse cx="54" cy="110" rx="8" ry="5" fill="#2a1e18" stroke-width="2"/>
      <circle cx="67" cy="39" r="4" fill="#2a1e18" stroke-width="2"/>
    </g>
    <path d="M42 40 L42 112" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/>
    <rect x="72" y="92" width="28" height="18" rx="2" fill="#fffdf4" stroke="#1d1428" stroke-width="1.5" transform="rotate(6 86 101)"/>
  </symbol>

  <symbol id="ogg-medusa" viewBox="0 0 140 140">
    <ellipse cx="70" cy="126" rx="38" ry="5" fill="#000" opacity=".25"/>
    <g stroke="#1d1428" stroke-width="3.5" stroke-linejoin="round">
      <rect x="34" y="30" width="72" height="94" rx="14" fill="url(#g-formalina)"/>
      <rect x="30" y="18" width="80" height="16" rx="5" fill="url(#g-ottone)"/>
    </g>
    <!-- la medusa: ombrello trasparente e tentacoli -->
    <g stroke="#4a3a8a" stroke-linecap="round" stroke-linejoin="round">
      <path d="M48 70 Q50 42 70 42 Q90 42 92 70 Q82 66 76 70 Q70 66 64 70 Q58 66 48 70 Z" fill="url(#g-medusa-campana)" stroke-width="2.5"/>
      <path d="M58 52 Q70 46 82 52" fill="none" stroke="#ffffff" stroke-width="3" opacity=".8"/>
      <path d="M64 58 Q70 62 76 58" fill="none" stroke="#b0a0f0" stroke-width="2.5"/>
      <path d="M52 70 q-4 14 2 26 q4 10 -2 18 M60 70 q4 16 -2 30 M70 70 q-3 18 3 36 M80 70 q4 14 -2 28 M88 70 q4 12 0 24" fill="none" stroke="#9a84e0" stroke-width="2"/>
      <path d="M66 70 q-6 12 0 22 q4 8 -1 14 M74 70 q6 12 0 22" fill="none" stroke="#d8c8ff" stroke-width="4" opacity=".8"/>
    </g>
    <path d="M42 40 L42 112" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/>
  </symbol>
`);
