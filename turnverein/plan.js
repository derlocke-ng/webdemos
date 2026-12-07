(function () {
  var DEPTS = {
    kinder: 'Kinderturnen', turnen: 'Turnen', volley: 'Volleyball', tt: 'Tischtennis', yoga: 'Yoga und Rücken'
  };
  var DAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  // Tag: 0 = Montag
  var PLAN = [
    { d: 0, from: '15:30', to: '16:30', dept: 'kinder', group: 'Kinder 3–6 Jahre', place: 'Halle 1' },
    { d: 0, from: '18:00', to: '19:15', dept: 'yoga', group: 'Yoga für alle', place: 'Gymnastikraum' },
    { d: 0, from: '19:00', to: '21:00', dept: 'volley', group: 'Hobby-Mixed', place: 'Halle 1' },
    { d: 1, from: '17:00', to: '18:30', dept: 'turnen', group: 'Jugend 10–17', place: 'Halle 1' },
    { d: 1, from: '19:00', to: '22:00', dept: 'tt', group: 'Erwachsene', place: 'Halle 2' },
    { d: 2, from: '15:30', to: '16:30', dept: 'kinder', group: 'Kinder 6–10 Jahre', place: 'Halle 1' },
    { d: 2, from: '19:30', to: '21:30', dept: 'volley', group: 'Damen, Bezirksliga', place: 'Halle 1' },
    { d: 3, from: '09:00', to: '10:15', dept: 'yoga', group: 'Rücken fit, ab 60', place: 'Gymnastikraum' },
    { d: 3, from: '17:00', to: '18:30', dept: 'tt', group: 'Jugend', place: 'Halle 2' },
    { d: 3, from: '18:30', to: '20:00', dept: 'turnen', group: 'Erwachsene', place: 'Halle 1' },
    { d: 4, from: '18:00', to: '19:30', dept: 'volley', group: 'Jugend 12–17', place: 'Halle 1' },
    { d: 5, from: '10:00', to: '12:00', dept: 'tt', group: 'Offenes Training', place: 'Halle 2' }
  ];
  var active = {};
  Object.keys(DEPTS).forEach(function (k) { active[k] = true; });

  var jsToday = new Date().getDay();           // 0 = Sonntag
  var today = jsToday === 0 ? -1 : jsToday - 1; // -1 = Sonntag

  function item(s) {
    return '<li class="session dept dept-' + s.dept + '"><b>' + s.from + '–' + s.to + ' · ' + DEPTS[s.dept] + '</b><span>' + s.group + ', ' + s.place + '</span></li>';
  }

  function renderFilters() {
    var ul = document.getElementById('filters');
    ul.innerHTML = Object.keys(DEPTS).map(function (k) {
      return '<li><button type="button" class="chip dept dept-' + k + '" data-dept="' + k + '" aria-pressed="' + active[k] + '">' + DEPTS[k] + '</button></li>';
    }).join('');
    ul.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var k = b.dataset.dept; active[k] = !active[k];
      b.setAttribute('aria-pressed', active[k]);
      renderWeek();
    });
  }

  function renderWeek() {
    document.getElementById('week').innerHTML = DAYS.map(function (name, i) {
      var list = PLAN.filter(function (s) { return s.d === i && active[s.dept]; });
      return '<div class="day' + (i === today ? ' is-today' : '') + '"><h3>' + name + (i === today ? ' <small>heute</small>' : '') + '</h3>' +
        (list.length ? '<ul>' + list.map(item).join('') + '</ul>' : '<p class="empty">Kein Training in den gewählten Abteilungen.</p>') + '</div>';
    }).join('');
  }

  function renderToday() {
    var box = document.getElementById('today-list');
    var list = PLAN.filter(function (s) { return s.d === today; });
    if (list.length) { box.innerHTML = '<ul>' + list.map(item).join('') + '</ul>'; return; }
    var next = PLAN.filter(function (s) { return s.d === 0; });
    box.innerHTML = '<p>Sonntags ist die Halle zu. Am Montag geht es weiter:</p><ul style="margin-top:8px">' + next.map(item).join('') + '</ul>';
  }

  renderFilters(); renderWeek(); renderToday();

  document.getElementById('join-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, out = document.getElementById('join-out');
    var g = function (id) { return document.getElementById(id).value.trim(); };
    out.hidden = false;
    if (!g('vorname') || !g('nachname') || !document.getElementById('email').checkValidity() || !g('email')) {
      out.textContent = 'Bitte gib Vor- und Nachname und eine gültige E-Mail-Adresse an.';
      return;
    }
    out.textContent = 'An: info@tv-musterhausen.example\nBetreff: Mitgliedsantrag ' + g('abt') + '\n\n' +
      g('vorname') + ' ' + g('nachname') + (g('jahr') ? ', Jahrgang ' + g('jahr') : '') + '\n' + g('email') + '\n\n' +
      '— Dies ist eine Demo: Auf einer echten Seite ginge der Antrag jetzt an die Geschäftsstelle. Es wurde nichts verschickt.';
  });
})();
