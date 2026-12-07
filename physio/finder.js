(function () {
  var R = {
    kopf: { name: 'Kopf und Nacken', typical: 'Verspannter Nacken, Kopfschmerzen vom Sitzen, Schwindel nach einem Schleudertrauma.',
      how: ['Manuelle Therapie der Halswirbelsäule', 'Übungen für Haltung und Schulterblätter', 'Wärme und Massage gegen Verspannungen'],
      rx: 'Häufig verordnet: Krankengymnastik oder Manuelle Therapie, 6 Behandlungen.' },
    schulter: { name: 'Schulter', typical: 'Schmerzen beim Heben des Arms, eingeschränkte Beweglichkeit, nach einer Operation an der Schulter.',
      how: ['Mobilisation des Schultergelenks', 'Kräftigung der Rotatorenmanschette', 'Lymphdrainage nach Operationen'],
      rx: 'Häufig verordnet: Krankengymnastik, nach OP auch Lymphdrainage.' },
    ruecken: { name: 'Rücken', typical: 'Hexenschuss, Bandscheibenvorfall, Schmerzen nach langem Stehen oder Sitzen.',
      how: ['Krankengymnastik mit Übungen für zu Hause', 'Krankengymnastik am Gerät zum Muskelaufbau', 'Fango und Massage zur Lockerung'],
      rx: 'Häufig verordnet: Krankengymnastik, bei Bedarf mit Wärmetherapie.' },
    hand: { name: 'Arm, Ellbogen und Hand', typical: 'Tennisarm, Sehnenscheidenentzündung, Steifigkeit nach einem Bruch.',
      how: ['Dehnung und gezielte Kräftigung', 'Manuelle Therapie der Hand- und Ellbogengelenke', 'Übungen für Feinmotorik und Griffkraft'],
      rx: 'Häufig verordnet: Krankengymnastik oder Manuelle Therapie.' },
    huefte: { name: 'Hüfte und Becken', typical: 'Leistenschmerz, Arthrose, Reha nach einem künstlichen Hüftgelenk.',
      how: ['Gangschule und Gleichgewichtstraining', 'Kräftigung der Gesäß- und Rumpfmuskulatur', 'Krankengymnastik am Gerät nach OP'],
      rx: 'Häufig verordnet: Krankengymnastik am Gerät nach Hüft-OP.' },
    knie: { name: 'Knie', typical: 'Kreuzbandriss, Meniskus, Schmerzen beim Treppensteigen, nach einem neuen Kniegelenk.',
      how: ['Beweglichkeit wiederherstellen, Schwellung behandeln', 'Stabilitäts- und Koordinationstraining', 'Aufbautraining bis zur Rückkehr in den Sport'],
      rx: 'Häufig verordnet: Krankengymnastik, nach OP mit Lymphdrainage.' },
    fuss: { name: 'Fuß und Sprunggelenk', typical: 'Umknicktrauma, Fersensporn, Schmerzen nach einer Versteifung des Sprunggelenks.',
      how: ['Gangschule, auch mit Gehstützen', 'Mobilisation der Fußgelenke', 'Training für Gleichgewicht und Belastbarkeit'],
      rx: 'Häufig verordnet: Krankengymnastik oder Manuelle Therapie.' }
  };
  var keys = Object.keys(R);
  var list = document.getElementById('regions');
  var answer = document.getElementById('answer');
  var select = document.getElementById('region');
  var current = 'ruecken';

  list.innerHTML = keys.map(function (k) {
    return '<li><button type="button" data-k="' + k + '" aria-pressed="false">' + R[k].name + '</button></li>';
  }).join('');
  select.innerHTML = keys.map(function (k) { return '<option value="' + k + '">' + R[k].name + '</option>'; }).join('') + '<option value="anderes">Etwas anderes</option>';

  function show(k) {
    current = k;
    var r = R[k];
    list.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === k); });
    document.querySelectorAll('.body-map [data-region]').forEach(function (el) { el.classList.toggle('on', el.dataset.region === k); });
    answer.innerHTML = '<h2>' + r.name + '</h2><p class="typical">' + r.typical + '</p><h3>So behandeln wir</h3><ul>' +
      r.how.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul><p class="rx">' + r.rx + '</p>' +
      '<a class="btn" href="#termin" data-book="' + k + '">Termin für ' + r.name + ' buchen</a>';
  }

  list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.k); });
  document.querySelector('.body-map').addEventListener('click', function (e) {
    var g = e.target.closest('[data-region]'); if (g && R[g.dataset.region]) show(g.dataset.region);
  });
  answer.addEventListener('click', function (e) {
    var a = e.target.closest('[data-book]'); if (a) select.value = a.dataset.book;
  });
  show(current);


  /* Terminauswahl – Demo: freie Zeiten werden aus dem Datum erzeugt.
     In echt kämen sie aus dem Praxiskalender (z. B. Easy!Appointments oder Nextcloud). */
  var DAYN = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var MON = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'];
  var daysEl = document.getElementById('days'), timesEl = document.getElementById('times'), pickedEl = document.getElementById('picked');
  var chosen = null;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function seed(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function slotsFor(d) {
    var wd = d.getDay(); if (wd === 0 || wd === 6) return [];
    var end = wd === 5 ? 13 * 60 + 30 : 18 * 60 + 30, out = [];
    for (var m = 7 * 60 + 30; m <= end; m += 30) {
      var key = d.toDateString() + m;
      if (seed(key) % 100 < 58) continue; // belegt
      out.push(pad(Math.floor(m / 60)) + ':' + pad(m % 60));
    }
    return out;
  }
  var days = [], d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 1);
  while (days.length < 12) { if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d)); d.setDate(d.getDate() + 1); }
  function label(day) { return DAYN[day.getDay()] + ', ' + day.getDate() + '. ' + MON[day.getMonth()]; }
  daysEl.innerHTML = days.map(function (day, i) {
    var n = slotsFor(day).length;
    return '<button type="button" data-i="' + i + '" aria-pressed="false"' + (n ? '' : ' disabled') + ' aria-label="' + label(day) + ', ' + (n ? n + ' freie Termine' : 'ausgebucht') + '">' +
      '<small>' + DAYN[day.getDay()] + '</small><b>' + day.getDate() + '.</b><small>' + (n ? n + ' frei' : 'voll') + '</small></button>';
  }).join('');
  function showDay(i) {
    daysEl.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.i == i); });
    var day = days[i];
    timesEl.innerHTML = slotsFor(day).map(function (t) { return '<button type="button" data-t="' + t + '" aria-pressed="false">' + t + '</button>'; }).join('');
    timesEl.dataset.day = i;
  }
  daysEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && !b.disabled) showDay(+b.dataset.i); });
  timesEl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    timesEl.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    chosen = label(days[+timesEl.dataset.day]) + ', ' + b.dataset.t + ' Uhr';
    pickedEl.textContent = 'Gewählt: ' + chosen;
  });
  for (var k = 0; k < days.length; k++) { if (slotsFor(days[k]).length) { showDay(k); break; } }

  document.getElementById('termin-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var out = document.getElementById('termin-out');
    var v = function (id) { return document.getElementById(id).value.trim(); };
    out.hidden = false;
    if (!v('name') || !v('email') || !document.getElementById('email').checkValidity()) {
      out.textContent = 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an, damit wir den Termin bestätigen können.';
      return;
    }
    if (!chosen) { out.textContent = 'Bitte wählen Sie oben einen freien Termin aus.'; daysEl.querySelector('button:not(:disabled)').focus(); return; }
    var rezept = document.querySelector('input[name="rezept"]:checked').value;
    out.textContent = 'An: termin@physio-lindenplatz.example\nBetreff: Terminanfrage ' + select.options[select.selectedIndex].text + '\n\n' +
      'Rezept: ' + (rezept === 'ja' ? 'ja' : 'nein, Selbstzahler') + '\n' +
      'Termin: ' + chosen + '\n' +
      (v('notiz') ? '\n' + v('notiz') + '\n' : '') + '\n' + v('name') + '\n' + v('email') + '\n\n' +
      '— Dies ist eine Demo: Auf einer echten Seite wäre der Termin jetzt im Praxiskalender reserviert, und Sie bekämen eine Bestätigung per E-Mail. Es wurde nichts gebucht.';
  });
})();
