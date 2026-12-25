// Gemensam kod för Spelsamlingen. Laddas i <head> (utan defer) på alla sidor i spelsamling/:
//   <script src="js/samling.js"></script>            från startsidan
//   <script src="../../js/samling.js"></script>      från spel/<namn>/index.html
//
// Kodlåset: man loggar in med samma kod som i adventskalendern. Koden kontrolleras en gång mot
// familjens Google-ark (åtgärden "vem" i google/resultat.gs, som redan finns). Sedan kommer
// telefonen ihåg den, så att appen öppnas direkt även utan nät. Spelsidorna skickar den som inte
// är inloggad till startsidan, där kodrutan finns.
//
// Allt som Spelsamlingen sparar har nycklar som börjar med "samling-", så att kalenderns egen
// rensning (js/gemensam.js) aldrig rör det.
(function () {
  // Samma webbapp som kalenderns resultattavla (js/resultat.js). Adressen är inte hemlig.
  var ADRESS = 'https://script.google.com/macros/s/AKfycbz74yJoPNWyAhUPwBwA2-dFhQfr_6AgAZeKFXDW9MCLU-isx2EpocxdSqQdsK3Edgsd/exec';
  var KOD = 'samling-kod', NAMN = 'samling-namn';

  // Version för sparat data. Höjs om formatet ändras, så att gammalt data kan göras om.
  var DATAVERSION = 1;

  function lasa(nyckel, standard) {
    try {
      var v = localStorage.getItem(nyckel);
      return v === null ? standard : JSON.parse(v);
    } catch (e) { return standard; }
  }
  function spara(nyckel, varde) {
    try { localStorage.setItem(nyckel, JSON.stringify(varde)); } catch (e) { /* ignorera */ }
  }
  function glom(nyckel) {
    try { localStorage.removeItem(nyckel); } catch (e) { /* ignorera */ }
  }

  // Startsidans adress, räknad från var samling.js ligger.
  var skript = document.currentScript;
  var ROT = skript ? new URL('..', skript.src).href : new URL('./', location.href).href;
  var arStartsida = new URL('./', location.href).href === ROT;

  // Den som redan har loggat in i kalendern på samma telefon och i samma webbläsare släpps in direkt.
  if (!lasa(KOD, null) && lasa('advent-kod', null)) {
    spara(KOD, lasa('advent-kod', null));
    spara(NAMN, lasa('advent-namn', null));
  }

  function arInloggad() { return !!lasa(KOD, null); }
  function namn() { return lasa(NAMN, null); }

  // Spelsidor: utan inloggning direkt till startsidan. Startsidan döljs tills den har visat kodrutan.
  if (!arInloggad()) {
    if (!arStartsida) { location.replace(ROT); return; }
  }
  document.documentElement.classList.remove('last');

  // Frågar arket om koden stämmer. Ger ett Promise med namnet.
  function loggaIn(kod) {
    kod = String(kod || '').replace(/\D/g, '');
    if (kod.length !== 4) return Promise.reject(new Error('Koden ska vara 4 siffror.'));
    return fetch(ADRESS, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ atgard: 'vem', kod: kod })
    })
      .then(function (r) { return r.json(); }, function () { throw new Error('Kunde inte nå arket. Har du nät?'); })
      .then(function (svar) {
        if (!svar.ok) throw new Error(svar.fel || 'Något gick fel.');
        spara(KOD, kod);
        spara(NAMN, svar.namn || '');
        return svar.namn;
      });
  }

  function loggaUt() { glom(KOD); glom(NAMN); }

  // Dagens datum i telefonens egen tidszon, t.ex. "2027-01-03". Dagen byts vid midnatt där man är.
  function idag() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  // Egen fråga-ruta i stället för confirm(). Ger ett Promise med true/false.
  function fraga(o) {
    return new Promise(function (svara) {
      var bak = document.createElement('div');
      bak.className = 'fraga-bakgrund';
      var ruta = document.createElement('div');
      ruta.className = 'fraga';
      ruta.setAttribute('role', 'alertdialog');
      ruta.setAttribute('aria-modal', 'true');
      var h = document.createElement('h2');
      h.textContent = o.rubrik;
      ruta.appendChild(h);
      if (o.text) { var t = document.createElement('p'); t.textContent = o.text; ruta.appendChild(t); }
      var ja = document.createElement('button');
      ja.type = 'button'; ja.className = 'knapp fylld'; ja.textContent = o.ja || 'Ja';
      var nej = document.createElement('button');
      nej.type = 'button'; nej.className = 'knapp'; nej.textContent = o.nej || 'Avbryt';
      ruta.appendChild(ja);
      ruta.appendChild(nej);
      bak.appendChild(ruta);
      function klar(svar) {
        document.removeEventListener('keydown', tangent, true);
        bak.remove();
        svara(svar);
      }
      function tangent(e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); klar(false); }
        else e.stopPropagation();
      }
      ja.addEventListener('click', function () { klar(true); });
      nej.addEventListener('click', function () { klar(false); });
      bak.addEventListener('click', function (e) { if (e.target === bak) klar(false); });
      document.addEventListener('keydown', tangent, true);
      document.body.appendChild(bak);
      nej.focus();
    });
  }

  // Offline: service workern sparar sidorna så att appen fungerar utan nät.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(ROT + 'sw.js', { scope: ROT }).catch(function () { /* ignorera */ });
    });
  }

  window.Samling = {
    DATAVERSION: DATAVERSION,
    ROT: ROT,
    lasa: lasa,
    spara: spara,
    glom: glom,
    arInloggad: arInloggad,
    namn: namn,
    loggaIn: loggaIn,
    loggaUt: loggaUt,
    idag: idag,
    fraga: fraga
  };
})();
