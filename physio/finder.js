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
      '<a class="btn" href="#termin" data-book="' + k + '">Termin für ' + r.name + ' anfragen</a>';
  }

  list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.k); });
  document.querySelector('.body-map').addEventListener('click', function (e) {
    var g = e.target.closest('[data-region]'); if (g && R[g.dataset.region]) show(g.dataset.region);
  });
  answer.addEventListener('click', function (e) {
    var a = e.target.closest('[data-book]'); if (a) select.value = a.dataset.book;
  });
  show(current);

  document.getElementById('termin-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var out = document.getElementById('termin-out');
    var v = function (id) { return document.getElementById(id).value.trim(); };
    out.hidden = false;
    if (!v('name') || !v('email') || !document.getElementById('email').checkValidity()) {
      out.textContent = 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an, damit wir Ihnen Termine vorschlagen können.';
      return;
    }
    var zeiten = Array.prototype.map.call(document.querySelectorAll('input[name="zeit"]:checked'), function (c) { return c.value; });
    var rezept = document.querySelector('input[name="rezept"]:checked').value;
    out.textContent = 'An: termin@physio-lindenplatz.example\nBetreff: Terminanfrage ' + select.options[select.selectedIndex].text + '\n\n' +
      'Rezept: ' + (rezept === 'ja' ? 'ja' : 'nein, Selbstzahler') + '\n' +
      'Passende Zeiten: ' + (zeiten.length ? zeiten.join(', ') : 'flexibel') + '\n' +
      (v('notiz') ? '\n' + v('notiz') + '\n' : '') + '\n' + v('name') + '\n' + v('email') + '\n\n' +
      '— Dies ist eine Demo: Auf einer echten Seite ginge die Anfrage jetzt an die Praxis. Es wurde nichts verschickt.';
  });
})();
