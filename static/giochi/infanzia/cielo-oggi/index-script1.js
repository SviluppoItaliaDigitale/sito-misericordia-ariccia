  (function(){
    var SVG_SOLE = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Sole splendente">\
        <rect width="240" height="180" fill="none"/>\
        <circle cx="120" cy="90" r="40" fill="#F4B700" stroke="#a67a00" stroke-width="3"/>\
        <g stroke="#F4B700" stroke-width="6" stroke-linecap="round">\
          <line x1="120" y1="20" x2="120" y2="40"/>\
          <line x1="120" y1="140" x2="120" y2="160"/>\
          <line x1="50" y1="90" x2="70" y2="90"/>\
          <line x1="170" y1="90" x2="190" y2="90"/>\
          <line x1="72" y1="42" x2="86" y2="56"/>\
          <line x1="154" y1="124" x2="168" y2="138"/>\
          <line x1="168" y1="42" x2="154" y2="56"/>\
          <line x1="86" y1="124" x2="72" y2="138"/>\
        </g>\
        <circle cx="108" cy="84" r="4" fill="#17324D"/>\
        <circle cx="132" cy="84" r="4" fill="#17324D"/>\
        <path d="M 106 98 Q 120 108 134 98" stroke="#17324D" stroke-width="3" fill="none" stroke-linecap="round"/>\
      </svg>';

    var SVG_PIOGGIA_LEGGERA = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Pioggia leggera">\
        <g class="nuvola">\
          <g fill="#6a7d95" stroke="#6a7d95" stroke-width="6" stroke-linejoin="round"><ellipse cx="120" cy="76" rx="70" ry="21.6"/><circle cx="88.5" cy="68.5" r="24"/><circle cx="116.5" cy="56.5" r="32.4"/><circle cx="149.4" cy="66.4" r="26.4"/></g>\
          <g fill="#b5c4d6"><ellipse cx="120" cy="76" rx="70" ry="21.6"/><circle cx="88.5" cy="68.5" r="24"/><circle cx="116.5" cy="56.5" r="32.4"/><circle cx="149.4" cy="66.4" r="26.4"/></g>\
          <ellipse cx="111.6" cy="51.4" rx="16.5" ry="9.6" fill="#d5dfec" opacity=".85"/>\
        </g>\
        <g fill="#3E7BC8">\
          <ellipse class="goccia" cx="90" cy="110" rx="4" ry="8"/>\
          <ellipse class="goccia" cx="130" cy="110" rx="4" ry="8"/>\
          <ellipse class="goccia" cx="160" cy="110" rx="4" ry="8"/>\
        </g>\
      </svg>';

    var SVG_PIOGGIA_FORTE = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Pioggia forte">\
        <g class="nuvola">\
          <g fill="#465568" stroke="#465568" stroke-width="6" stroke-linejoin="round"><ellipse cx="120" cy="66.4" rx="80" ry="23"/><circle cx="84" cy="58.4" r="25.6"/><circle cx="116" cy="45.6" r="34.6"/><circle cx="153.6" cy="56.2" r="28.2"/></g>\
          <g fill="#7a8a9f"><ellipse cx="120" cy="66.4" rx="80" ry="23"/><circle cx="84" cy="58.4" r="25.6"/><circle cx="116" cy="45.6" r="34.6"/><circle cx="153.6" cy="56.2" r="28.2"/></g>\
          <ellipse cx="110.4" cy="40.2" rx="17.6" ry="10.2" fill="#8b9bad" opacity=".85"/>\
        </g>\
        <g fill="#3E7BC8">\
          <ellipse class="goccia" cx="70" cy="110" rx="5" ry="10"/>\
          <ellipse class="goccia" cx="95" cy="115" rx="5" ry="10"/>\
          <ellipse class="goccia" cx="120" cy="110" rx="5" ry="10"/>\
          <ellipse class="goccia" cx="145" cy="115" rx="5" ry="10"/>\
          <ellipse class="goccia" cx="170" cy="110" rx="5" ry="10"/>\
        </g>\
      </svg>';

    var SVG_TEMPORALE = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Temporale con fulmini">\
        <g class="nuvola">\
          <g fill="#2d3748" stroke="#2d3748" stroke-width="6" stroke-linejoin="round"><ellipse cx="120" cy="67.8" rx="85" ry="24.5"/><circle cx="81.8" cy="59.3" r="27.2"/><circle cx="115.8" cy="45.7" r="36.7"/><circle cx="155.7" cy="56.9" r="29.9"/></g>\
          <g fill="#4a5568"><ellipse cx="120" cy="67.8" rx="85" ry="24.5"/><circle cx="81.8" cy="59.3" r="27.2"/><circle cx="115.8" cy="45.7" r="36.7"/><circle cx="155.7" cy="56.9" r="29.9"/></g>\
          <ellipse cx="109.8" cy="39.9" rx="18.7" ry="10.9" fill="#606b80" opacity=".85"/>\
        </g>\
        <polygon class="fulmine" points="110,100 130,100 118,130 135,130 105,170 115,140 100,140" fill="#F4B700" stroke="#a67a00" stroke-width="2"/>\
        <g fill="#3E7BC8">\
          <ellipse class="goccia" cx="60" cy="115" rx="5" ry="10"/>\
          <ellipse class="goccia" cx="170" cy="115" rx="5" ry="10"/>\
          <ellipse class="goccia" cx="190" cy="120" rx="5" ry="10"/>\
        </g>\
      </svg>';

    var SVG_VENTO = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Vento forte">\
        <circle cx="60" cy="60" r="22" fill="#F4B700" stroke="#a67a00" stroke-width="3"/>\
        <g stroke="#9ec8e0" stroke-width="6" fill="none" stroke-linecap="round" class="vento">\
          <path d="M 20 100 Q 80 90 140 100 Q 200 110 230 100"/>\
          <path d="M 30 130 Q 90 120 150 130 Q 210 140 240 130"/>\
          <path d="M 10 70 Q 70 60 130 70"/>\
        </g>\
        <g fill="#4E8B3E" stroke="#2F5A25" stroke-width="2" class="vento">\
          <path d="M 180 155 Q 182 140 178 120"/>\
          <ellipse cx="178" cy="120" rx="8" ry="14"/>\
        </g>\
      </svg>';

    var SVG_NEVE = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Neve abbondante">\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="6" stroke-linejoin="round"><ellipse cx="120" cy="61" rx="78" ry="21.6"/><circle cx="84.9" cy="53.5" r="24"/><circle cx="116.1" cy="41.5" r="32.4"/><circle cx="152.8" cy="51.4" r="26.4"/></g>\
          <g fill="#d5dfec"><ellipse cx="120" cy="61" rx="78" ry="21.6"/><circle cx="84.9" cy="53.5" r="24"/><circle cx="116.1" cy="41.5" r="32.4"/><circle cx="152.8" cy="51.4" r="26.4"/></g>\
        </g>\
        <g fill="#fff" stroke="#3E7BC8" stroke-width="1.5">\
          <circle class="fiocco" cx="55" cy="105" r="7"/>\
          <circle class="fiocco" cx="90" cy="120" r="7"/>\
          <circle class="fiocco" cx="125" cy="100" r="7"/>\
          <circle class="fiocco" cx="160" cy="115" r="7"/>\
          <circle class="fiocco" cx="195" cy="105" r="7"/>\
          <circle class="fiocco" cx="70" cy="135" r="6"/>\
          <circle class="fiocco" cx="145" cy="135" r="6"/>\
        </g>\
        <rect x="0" y="160" width="240" height="20" fill="#fff"/>\
      </svg>';

    var SVG_SOLE_NUVOLE = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Sole con qualche nuvola">\
        <circle cx="80" cy="60" r="28" fill="#F4B700" stroke="#a67a00" stroke-width="3"/>\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="4" stroke-linejoin="round"><ellipse cx="155" cy="84.8" rx="48" ry="17.3"/><circle cx="133.4" cy="78.8" r="19.2"/><circle cx="152.6" cy="69.2" r="25.9"/><circle cx="175.2" cy="77.1" r="21.1"/></g>\
          <g fill="#d5dfec"><ellipse cx="155" cy="84.8" rx="48" ry="17.3"/><circle cx="133.4" cy="78.8" r="19.2"/><circle cx="152.6" cy="69.2" r="25.9"/><circle cx="175.2" cy="77.1" r="21.1"/></g>\
          <ellipse cx="149.2" cy="65.1" rx="13.2" ry="7.7" fill="#eaf0f6" opacity=".85"/>\
        </g>\
      </svg>';

    var SVG_NEBBIA = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Nebbia fitta">\
        <rect x="0" y="0" width="240" height="180" fill="#dfe6ef"/>\
        <ellipse cx="60" cy="60" rx="50" ry="14" fill="#fff" opacity="0.8"/>\
        <ellipse cx="170" cy="80" rx="60" ry="14" fill="#fff" opacity="0.8"/>\
        <ellipse cx="80" cy="105" rx="55" ry="12" fill="#fff" opacity="0.7"/>\
        <ellipse cx="180" cy="130" rx="50" ry="12" fill="#fff" opacity="0.7"/>\
      </svg>';

    var SVG_GRANDINE = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Grandine">\
        <g class="nuvola">\
          <g fill="#465568" stroke="#465568" stroke-width="6" stroke-linejoin="round"><ellipse cx="120" cy="64.4" rx="80" ry="23"/><circle cx="84" cy="56.4" r="25.6"/><circle cx="116" cy="43.6" r="34.6"/><circle cx="153.6" cy="54.1" r="28.2"/></g>\
          <g fill="#7a8a9f"><ellipse cx="120" cy="64.4" rx="80" ry="23"/><circle cx="84" cy="56.4" r="25.6"/><circle cx="116" cy="43.6" r="34.6"/><circle cx="153.6" cy="54.1" r="28.2"/></g>\
          <ellipse cx="110.4" cy="38.1" rx="17.6" ry="10.2" fill="#8b9bad" opacity=".85"/>\
        </g>\
        <g fill="#fff" stroke="#465568" stroke-width="1.5">\
          <circle class="goccia" cx="70" cy="115" r="6"/>\
          <circle class="goccia" cx="100" cy="125" r="6"/>\
          <circle class="goccia" cx="130" cy="115" r="6"/>\
          <circle class="goccia" cx="160" cy="125" r="6"/>\
          <circle class="goccia" cx="190" cy="115" r="6"/>\
        </g>\
      </svg>';

    var SVG_CALDO = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Sole caldissimo">\
        <circle cx="120" cy="90" r="50" fill="#FF6B35" stroke="#a82c00" stroke-width="3"/>\
        <g stroke="#FF6B35" stroke-width="8" stroke-linecap="round">\
          <line x1="120" y1="10" x2="120" y2="32"/>\
          <line x1="120" y1="148" x2="120" y2="170"/>\
          <line x1="40" y1="90" x2="62" y2="90"/>\
          <line x1="178" y1="90" x2="200" y2="90"/>\
          <line x1="60" y1="32" x2="78" y2="50"/>\
          <line x1="162" y1="130" x2="180" y2="148"/>\
          <line x1="180" y1="32" x2="162" y2="50"/>\
          <line x1="78" y1="130" x2="60" y2="148"/>\
        </g>\
        <circle cx="105" cy="80" r="5" fill="#a82c00"/>\
        <circle cx="135" cy="80" r="5" fill="#a82c00"/>\
        <path d="M 100 100 Q 120 115 140 100" stroke="#a82c00" stroke-width="3" fill="none" stroke-linecap="round"/>\
        <text x="200" y="40" font-size="20" font-weight="800" fill="#a82c00">°C</text>\
      </svg>';

    var SVG_COPERTO = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Cielo coperto">\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="4" stroke-linejoin="round"><ellipse cx="60" cy="59" rx="40" ry="14.4"/><circle cx="42" cy="54" r="16"/><circle cx="58" cy="46" r="21.6"/><circle cx="76.8" cy="52.6" r="17.6"/></g>\
          <g fill="#cfd8e3"><ellipse cx="60" cy="59" rx="40" ry="14.4"/><circle cx="42" cy="54" r="16"/><circle cx="58" cy="46" r="21.6"/><circle cx="76.8" cy="52.6" r="17.6"/></g>\
        </g>\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="4" stroke-linejoin="round"><ellipse cx="120" cy="52.4" rx="48" ry="15.8"/><circle cx="98.4" cy="46.9" r="17.6"/><circle cx="117.6" cy="38.1" r="23.8"/><circle cx="140.2" cy="45.4" r="19.4"/></g>\
          <g fill="#bcc7d5"><ellipse cx="120" cy="52.4" rx="48" ry="15.8"/><circle cx="98.4" cy="46.9" r="17.6"/><circle cx="117.6" cy="38.1" r="23.8"/><circle cx="140.2" cy="45.4" r="19.4"/></g>\
        </g>\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="4" stroke-linejoin="round"><ellipse cx="190" cy="62" rx="42" ry="14.4"/><circle cx="171.1" cy="57" r="16"/><circle cx="187.9" cy="49" r="21.6"/><circle cx="207.6" cy="55.6" r="17.6"/></g>\
          <g fill="#cfd8e3"><ellipse cx="190" cy="62" rx="42" ry="14.4"/><circle cx="171.1" cy="57" r="16"/><circle cx="187.9" cy="49" r="21.6"/><circle cx="207.6" cy="55.6" r="17.6"/></g>\
        </g>\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="4" stroke-linejoin="round"><ellipse cx="80" cy="104.4" rx="50" ry="15.8"/><circle cx="57.5" cy="98.9" r="17.6"/><circle cx="77.5" cy="90.1" r="23.8"/><circle cx="101" cy="97.4" r="19.4"/></g>\
          <g fill="#d5dfec"><ellipse cx="80" cy="104.4" rx="50" ry="15.8"/><circle cx="57.5" cy="98.9" r="17.6"/><circle cx="77.5" cy="90.1" r="23.8"/><circle cx="101" cy="97.4" r="19.4"/></g>\
        </g>\
        <g class="nuvola">\
          <g fill="#8a99af" stroke="#8a99af" stroke-width="4" stroke-linejoin="round"><ellipse cx="170" cy="109.4" rx="55" ry="15.8"/><circle cx="145.2" cy="103.9" r="17.6"/><circle cx="167.2" cy="95.1" r="23.8"/><circle cx="193.1" cy="102.4" r="19.4"/></g>\
          <g fill="#d5dfec"><ellipse cx="170" cy="109.4" rx="55" ry="15.8"/><circle cx="145.2" cy="103.9" r="17.6"/><circle cx="167.2" cy="95.1" r="23.8"/><circle cx="193.1" cy="102.4" r="19.4"/></g>\
        </g>\
      </svg>';
    var SVG_GELO = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Gelo notturno">\
        <rect width="240" height="180" fill="#e5f0ff"/>\
        <g stroke="#3E7BC8" stroke-width="2" fill="none" stroke-linecap="round">\
          <line x1="60" y1="50" x2="60" y2="90"/>\
          <line x1="40" y1="70" x2="80" y2="70"/>\
          <line x1="46" y1="56" x2="74" y2="84"/>\
          <line x1="74" y1="56" x2="46" y2="84"/>\
        </g>\
        <g stroke="#3E7BC8" stroke-width="2" fill="none" stroke-linecap="round">\
          <line x1="180" y1="40" x2="180" y2="80"/>\
          <line x1="160" y1="60" x2="200" y2="60"/>\
          <line x1="166" y1="46" x2="194" y2="74"/>\
          <line x1="194" y1="46" x2="166" y2="74"/>\
        </g>\
        <g stroke="#3E7BC8" stroke-width="2" fill="none" stroke-linecap="round">\
          <line x1="120" y1="90" x2="120" y2="130"/>\
          <line x1="100" y1="110" x2="140" y2="110"/>\
          <line x1="106" y1="96" x2="134" y2="124"/>\
          <line x1="134" y1="96" x2="106" y2="124"/>\
        </g>\
        <rect x="0" y="150" width="240" height="30" fill="#fff" stroke="#8a99af" stroke-width="1"/>\
        <g fill="#fff" stroke="#3E7BC8" stroke-width="1">\
          <circle cx="40" cy="160" r="3"/>\
          <circle cx="90" cy="165" r="3"/>\
          <circle cx="140" cy="160" r="3"/>\
          <circle cx="190" cy="165" r="3"/>\
        </g>\
      </svg>';
    var SVG_AFA = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Caldo afoso">\
        <rect width="240" height="180" fill="#ffe9c2"/>\
        <circle cx="120" cy="80" r="38" fill="#FF6B35" stroke="#a82c00" stroke-width="3"/>\
        <g stroke="#9ec8e0" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7">\
          <path d="M 20 130 Q 80 120 140 130 Q 200 140 230 130"/>\
          <path d="M 30 150 Q 90 140 150 150 Q 210 160 240 150"/>\
        </g>\
        <text x="50" y="50" font-size="32" fill="#a82c00" font-weight="800">~</text>\
        <text x="170" y="60" font-size="32" fill="#a82c00" font-weight="800">~</text>\
        <circle cx="108" cy="74" r="3" fill="#a82c00"/>\
        <circle cx="132" cy="74" r="3" fill="#a82c00"/>\
        <path d="M 100 92 Q 120 86 140 92" stroke="#a82c00" stroke-width="2.5" fill="none" stroke-linecap="round"/>\
        <ellipse cx="105" cy="100" rx="4" ry="3" fill="#3E7BC8" opacity="0.7"/>\
        <ellipse cx="135" cy="100" rx="4" ry="3" fill="#3E7BC8" opacity="0.7"/>\
      </svg>';
    var SVG_NUBIFRAGIO = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Nubifragio">\
        <g class="nuvola">\
          <g fill="#1d2738" stroke="#1d2738" stroke-width="6" stroke-linejoin="round"><ellipse cx="120" cy="60.9" rx="95" ry="21.6"/><circle cx="77.2" cy="53.4" r="24"/><circle cx="115.2" cy="41.4" r="32.4"/><circle cx="159.9" cy="51.3" r="26.4"/></g>\
          <g fill="#3a4456"><ellipse cx="120" cy="60.9" rx="95" ry="21.6"/><circle cx="77.2" cy="53.4" r="24"/><circle cx="115.2" cy="41.4" r="32.4"/><circle cx="159.9" cy="51.3" r="26.4"/></g>\
          <ellipse cx="108.6" cy="36.3" rx="16.5" ry="9.6" fill="#4a5568" opacity=".85"/>\
        </g>\
        <g fill="#3E7BC8">\
          <rect x="40" y="90" width="3" height="20"/>\
          <rect x="60" y="95" width="3" height="22"/>\
          <rect x="80" y="92" width="3" height="20"/>\
          <rect x="100" y="98" width="3" height="22"/>\
          <rect x="120" y="92" width="3" height="20"/>\
          <rect x="140" y="98" width="3" height="22"/>\
          <rect x="160" y="92" width="3" height="20"/>\
          <rect x="180" y="98" width="3" height="22"/>\
          <rect x="200" y="92" width="3" height="20"/>\
          <rect x="50" y="120" width="3" height="20"/>\
          <rect x="70" y="125" width="3" height="22"/>\
          <rect x="90" y="122" width="3" height="20"/>\
          <rect x="110" y="128" width="3" height="22"/>\
          <rect x="130" y="122" width="3" height="20"/>\
          <rect x="150" y="128" width="3" height="22"/>\
          <rect x="170" y="122" width="3" height="20"/>\
          <rect x="190" y="128" width="3" height="22"/>\
        </g>\
        <rect x="0" y="160" width="240" height="20" fill="#3E7BC8" opacity="0.6"/>\
      </svg>';
    var SVG_FOSCHIA = '\
      <svg viewBox="0 0 240 180" role="img" aria-label="Foschia leggera">\
        <rect width="240" height="180" fill="#eaf0f6"/>\
        <circle cx="80" cy="60" r="22" fill="#F4B700" opacity="0.5" stroke="#a67a00" stroke-width="2"/>\
        <ellipse cx="40" cy="90" rx="40" ry="8" fill="#fff" opacity="0.7"/>\
        <ellipse cx="120" cy="100" rx="55" ry="9" fill="#fff" opacity="0.7"/>\
        <ellipse cx="200" cy="95" rx="40" ry="8" fill="#fff" opacity="0.7"/>\
        <ellipse cx="60" cy="120" rx="50" ry="8" fill="#fff" opacity="0.6"/>\
        <ellipse cx="160" cy="125" rx="55" ry="9" fill="#fff" opacity="0.6"/>\
        <ellipse cx="100" cy="145" rx="55" ry="8" fill="#fff" opacity="0.5"/>\
      </svg>';
    // Esempi inventati: il colore dipende dal bollettino simulato, MAI dalla scena visiva.
    // Fonti verificate 02/01/2027: DPC, Indicazioni operative 10/02/2016 (Allegato 1);
    // https://rischi.protezionecivile.gov.it/it/meteo-idro/allertamento/infografica-allerta-meteo-idro/
    var SCENE_ROUND_1 = [
      { svg: SVG_SOLE, nome: "Sole", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro.", tip: "Verde! Non vuol dire che ogni luogo sia sicuro. Chiedi a un adulto." },
      { svg: SVG_SOLE_NUVOLE, nome: "Sole con nuvole", col: "giallo", bollettino: "Allerta gialla: previsti possibili allagamenti in alcuni punti.", tip: "Giallo! Anche se vedi il sole, evita i punti dove si raccoglie l’acqua." },
      { svg: SVG_PIOGGIA_LEGGERA, nome: "Pioggia leggera", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro.", tip: "Verde! Piove lo stesso. Cammina con prudenza." },
      { svg: SVG_VENTO, nome: "Vento", col: "giallo", bollettino: "Allerta gialla: sono possibili temporali nella zona.", tip: "Giallo! Se soffia vento forte, stai lontano da alberi e oggetti che possono cadere." },
      { svg: SVG_PIOGGIA_FORTE, nome: "Pioggia forte", col: "arancione", bollettino: "Allerta arancione: sono previsti effetti importanti di alluvioni o frane.", tip: "Arancione! Non andare vicino ai corsi d’acqua e non entrare nelle strade allagate." }
    ];
    var SCENE_ROUND_2 = [
      { svg: SVG_NEBBIA, nome: "Nebbia fitta", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro.", tip: "Verde! Con la nebbia si vede poco: stai vicino a un adulto." },
      { svg: SVG_NEVE, nome: "Neve", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro in questo esempio.", tip: "Verde non significa neve sicura. Un adulto controlla anche gli avvisi per la neve." },
      { svg: SVG_GRANDINE, nome: "Grandine", col: "giallo", bollettino: "Allerta gialla per temporali.", tip: "Giallo! La grandine può fare male. Cerca un riparo sicuro al chiuso." },
      { svg: SVG_TEMPORALE, nome: "Temporale forte", col: "arancione", bollettino: "Allerta arancione per temporali.", tip: "Arancione! Con fulmini e tuoni raggiungi un riparo sicuro al chiuso, con un adulto." },
      { svg: SVG_CALDO, nome: "Caldo estremo", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro in questo esempio.", tip: "Il caldo può essere pericoloso anche col verde! Bevi acqua e cerca un posto fresco; un adulto controlla gli avvisi sul caldo." }
    ];
    var SCENE_ROUND_3 = [
      { svg: SVG_COPERTO, nome: "Cielo coperto", col: "rosso", bollettino: "Allerta rossa: sono previsti gravi e diffusi allagamenti.", tip: "Rosso! Il cielo può sembrare tranquillo. Segui gli avvisi del Comune e resta con un adulto." },
      { svg: SVG_FOSCHIA, nome: "Foschia leggera", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro.", tip: "Verde! Quando si vede poco, fai attenzione e resta con un adulto." },
      { svg: SVG_GELO, nome: "Gelo notturno", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro in questo esempio.", tip: "Verde! Il ghiaccio può essere scivoloso. Chiedi a un grande di controllare gli avvisi." },
      { svg: SVG_AFA, nome: "Caldo afoso", col: "verde", bollettino: "Verde: nessuna allerta meteo-idro in questo esempio.", tip: "Anche col verde, cerca un posto fresco. Un adulto controlla gli avvisi sul caldo." },
      { svg: SVG_NUBIFRAGIO, nome: "Nubifragio", col: "rosso", bollettino: "Allerta rossa per gravi e diffusi allagamenti.", tip: "Rosso! Non attraversare l’acqua. Rimani al sicuro con un adulto e segui le autorità." }
    ];
    var ROUNDS = [SCENE_ROUND_1, SCENE_ROUND_2, SCENE_ROUND_3];

    var scenaSvg = document.getElementById('meteo-svg');
    var scenaNome = document.getElementById('meteo-nome');
    var scenaBollettino = document.getElementById('meteo-bollettino');
    var nextScene = document.getElementById('next-scene');
    var feedback = document.getElementById('feedback');
    var endScreen = document.getElementById('end');
    var roundUp = document.getElementById('round-up');
    var gameCard = document.getElementById('game-card');
    var levelBadge = document.getElementById('level-badge');
    var bandiere = document.querySelectorAll('.bandiera-btn');
    var progressBolli = document.querySelectorAll('#progress .bollino');
    var queue = [], idx = 0, errori = 0, locked = false, roundIdx = 0;
    var stelleTotali = 0;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;

    // Quando il riquadro del gioco si chiude, la scheda che compare poteva finire sotto
    // la barra blu in alto: la si porta al centro dello schermo.
    function mostraInVista(el){
      try { el.scrollIntoView({ block: 'center' }); } catch (err) { el.scrollIntoView(); }
    }

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function mostra(){
      locked = false;
      var s = queue[idx];
      scenaSvg.innerHTML = s.svg;
      scenaNome.textContent = s.nome;
      scenaBollettino.textContent = s.bollettino;
      nextScene.classList.add('hide');
      feedback.textContent = 'Quale colore dice il bollettino?';
      feedback.style.color = 'var(--inf-testo)';
      bandiere.forEach(function(b){ b.classList.remove('correct','wrong'); b.disabled = false; });
      if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
    }

    function scegli(btn){
      if (locked || Date.now() < sbloccoAl) return;
      if (window.AudioSintetico) window.AudioSintetico.init();
      var col = btn.getAttribute('data-col');
      var s = queue[idx];
      if (col === s.col){
        locked = true;
        bandiere.forEach(function(b){ b.disabled = true; });
        btn.classList.add('correct');
        feedback.style.color = '#0f5132';
        feedback.textContent = '✅ ' + s.tip;
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        progressBolli[idx].classList.add('on');
        progressBolli[idx].innerHTML = '<i class="bi bi-check-lg"></i>';
        // La spiegazione resta finché il bambino decide di continuare.
        nextScene.classList.remove('hide');
        sbloccoAl = Date.now() + 500;
        mostraInVista(nextScene);
      } else {
        btn.classList.add('wrong');
        feedback.style.color = '#8B1F2E';
        feedback.textContent = '🐢 Non è questa, riprova!';
        if (window.InfInVista) window.InfInVista(feedback);
        errori++;
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        setTimeout(function(){ btn.classList.remove('wrong'); }, 500);
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Ascolta di nuovo il bollettino di esempio. Il colore non si indovina guardando il cielo. Anche col verde serve prudenza.', 'https://www.protezionecivilegenzano.it/allerte-meteo/');
        }
      }
    }

    function avviaRound(){
      queue = shuffle(ROUNDS[roundIdx].slice());
      idx = 0;
      sbloccoAl = Date.now() + 500;
      gameCard.classList.remove('hide');
      roundUp.classList.add('hide');
      endScreen.classList.add('hide');
      levelBadge.textContent = 'Round ' + (roundIdx + 1) + ' di ' + ROUNDS.length;
      progressBolli.forEach(function(b,i){
        b.classList.remove('on');
        b.textContent = (i+1);
      });
      mostra();
    }

    function fineRound(){
      if (roundIdx < ROUNDS.length - 1) {
        gameCard.classList.add('hide');
        roundUp.classList.remove('hide');
        document.getElementById('round-up-titolo').textContent = 'Round ' + (roundIdx + 1) + ' superato!';
        mostraInVista(roundUp);
        if (window.AudioSintetico){
          window.AudioSintetico.tono({freq:523,durata:.15});
          setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.15}); },180);
        }
      } else {
        fine();
      }
    }

    function fine(){
      endScreen.classList.remove('hide');
      gameCard.classList.add('hide');
      roundUp.classList.add('hide');
      mostraInVista(endScreen);
      if (window.AudioSintetico){
        window.AudioSintetico.tono({freq:523,durata:.2});
        setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.2}); },200);
        setTimeout(function(){ window.AudioSintetico.tono({freq:784,durata:.3}); },400);
      }
      var totale = ROUNDS.reduce(function(s,r){ return s + r.length; }, 0);
      var punti = Math.max(1, totale - Math.floor(errori/2));
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('cielo-oggi', punti, totale, '#end');
    }

    bandiere.forEach(function(b){ b.addEventListener('click', function(){ scegli(b); }); });
    nextScene.addEventListener('click', function(){
      if (!locked || nextScene.classList.contains('hide') || Date.now() < sbloccoAl) return;
      nextScene.classList.add('hide');
      idx++;
      if (idx >= queue.length) fineRound();
      else { sbloccoAl = Date.now() + 500; mostra(); }
    });

    document.getElementById('next-round').addEventListener('click', function(){
      // Doppio tocco: il secondo tocco non deve saltare un round né cercarne uno che non esiste.
      if (roundUp.classList.contains('hide') || roundIdx >= ROUNDS.length - 1) return;
      roundIdx++;
      avviaRound();
    });

    document.getElementById('restart').addEventListener('click', function(){
      if (endScreen.classList.contains('hide')) return;
      roundIdx = 0; errori = 0;
      avviaRound();
    });

    avviaRound();
  })();
  
