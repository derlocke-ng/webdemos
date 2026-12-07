"""Erzeugt Kalender-Abos (.ics) für den Trainingsplan des TV Musterhausen (Demo)."""
import datetime as dt, pathlib, hashlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'turnverein' / 'kalender'
DEPTS = {'kinder': 'Kinderturnen', 'turnen': 'Turnen', 'volley': 'Volleyball', 'tt': 'Tischtennis', 'yoga': 'Yoga und Rücken'}
# Tag: 0 = Montag – identisch mit turnverein/plan.js
PLAN = [
    (0, '15:30', '16:30', 'kinder', 'Kinder 3–6 Jahre', 'Halle 1'),
    (0, '18:00', '19:15', 'yoga', 'Yoga für alle', 'Gymnastikraum'),
    (0, '19:00', '21:00', 'volley', 'Hobby-Mixed', 'Halle 1'),
    (1, '17:00', '18:30', 'turnen', 'Jugend 10–17', 'Halle 1'),
    (1, '19:00', '22:00', 'tt', 'Erwachsene', 'Halle 2'),
    (2, '15:30', '16:30', 'kinder', 'Kinder 6–10 Jahre', 'Halle 1'),
    (2, '19:30', '21:30', 'volley', 'Damen, Bezirksliga', 'Halle 1'),
    (3, '09:00', '10:15', 'yoga', 'Rücken fit, ab 60', 'Gymnastikraum'),
    (3, '17:00', '18:30', 'tt', 'Jugend', 'Halle 2'),
    (3, '18:30', '20:00', 'turnen', 'Erwachsene', 'Halle 1'),
    (4, '18:00', '19:30', 'volley', 'Jugend 12–17', 'Halle 1'),
    (5, '10:00', '12:00', 'tt', 'Offenes Training', 'Halle 2'),
]
START = dt.date(2027, 1, 11)  # erste Trainingswoche nach den Weihnachtsferien (Montag)
STAMP = '20261207T120000Z'
TZ = """BEGIN:VTIMEZONE
TZID:Europe/Berlin
BEGIN:DAYLIGHT
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:CEST
DTSTART:19700329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:CET
DTSTART:19701025T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE"""
DAYCODE = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA']


def esc(s):
    return s.replace('\\', '\\\\').replace(';', '\\;').replace(',', '\\,')


def fold(line):
    b = line.encode('utf-8')
    if len(b) <= 75:
        return line
    out, cur = [], ''
    for ch in line:
        if len((cur + ch).encode('utf-8')) > (75 if not out else 74):
            out.append(cur); cur = ch
        else:
            cur += ch
    out.append(cur)
    return '\r\n '.join(out)


def calendar(name, sessions):
    lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//derlocke.com//webdemos TV Musterhausen//DE',
             'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', f'X-WR-CALNAME:{esc(name)}', 'X-WR-TIMEZONE:Europe/Berlin',
             'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D']
    lines += TZ.split('\n')
    for d, a, b, dept, group, place in sessions:
        day = START + dt.timedelta(days=d)
        s = day.strftime('%Y%m%d') + 'T' + a.replace(':', '') + '00'
        e = day.strftime('%Y%m%d') + 'T' + b.replace(':', '') + '00'
        uid = hashlib.sha1(f'{d}{a}{dept}{group}'.encode()).hexdigest()[:16] + '@tv-musterhausen.example'
        lines += ['BEGIN:VEVENT', f'UID:{uid}', f'DTSTAMP:{STAMP}',
                  f'DTSTART;TZID=Europe/Berlin:{s}', f'DTEND;TZID=Europe/Berlin:{e}',
                  f'RRULE:FREQ=WEEKLY;BYDAY={DAYCODE[d]}',
                  f'SUMMARY:{esc(DEPTS[dept] + " – " + group)}',
                  f'LOCATION:{esc("Schulturnhalle Musterhausen, " + place + ", Schulstraße 5, 12345 Musterhausen")}',
                  f'DESCRIPTION:{esc("TV Musterhausen 1898 e.V. (Demo – erfundener Verein). In den Schulferien ruht das Training.")}',
                  'END:VEVENT']
    lines.append('END:VCALENDAR')
    return '\r\n'.join(fold(l) for l in lines) + '\r\n'


OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'alle.ics').write_text(calendar('TV Musterhausen – alle Trainings', PLAN), encoding='utf-8', newline='')
for k, n in DEPTS.items():
    (OUT / f'{k}.ics').write_text(calendar(f'TV Musterhausen – {n}', [p for p in PLAN if p[3] == k]), encoding='utf-8', newline='')
print(sorted(p.name for p in OUT.iterdir()))
