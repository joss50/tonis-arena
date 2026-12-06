/*  TONI'S ARENA – Datendatei
    Diese Datei wird automatisch aktualisiert. Alle Zeiten als ISO mit Zeitzone.
    Neue Vereine / Events: einfach ein weiteres Objekt in "sections" ergänzen.  */
window.ARENA_DATA = {
  updated: "2026-12-06T06:33:32+01:00",
  owner: "Toni",
  sections: [
    {
      id: "bayern",
      name: "FC Bayern München",
      short: "FCB",
      kind: "football",
      tagline: "Mia san mia",
      colors: { primary: "#DC052D", secondary: "#0066B2", glow: "rgba(220,5,45,.35)" },
      status: [
        { label: "Bundesliga", value: "Platz 1", detail: "26 Pkt · 12 Spiele · 1:0 gegen Paderborn – vorerst Tabellenführer vor Leverkusen (25) und Freiburg (24)" },
        { label: "Champions League", value: "8 Punkte", detail: "5 Spiele · 1:2 in Lille – erste Niederlage der Saison" },
        { label: "DFB-Pokal", value: "Viertelfinale", detail: "6:1 gegen Hertha BSC – Gegner im Viertelfinale wird noch ausgelost" }
      ],
      fixtures: [
        { start: "2026-12-08T21:00:00+01:00", comp: "Champions League · 6. Spieltag", home: "FC Bayern", away: "Slavia Prag", venue: "Allianz Arena", tv: ["Prime Video"] },
        { start: "2026-12-13T17:30:00+01:00", comp: "Bundesliga · 13. Spieltag", home: "TSG Hoffenheim", away: "FC Bayern", venue: "PreZero Arena", tv: ["DAZN"] },
        { start: "2026-12-18T20:30:00+01:00", comp: "Bundesliga · 14. Spieltag", home: "FC Bayern", away: "Werder Bremen", venue: "Allianz Arena", tv: ["Sky", "SAT.1"] },
        { start: "2027-01-05T18:15:00+01:00", comp: "Testspiel", home: "FC Bayern", away: "Ajax Amsterdam", venue: "Nairobi (Kenia)", tv: ["ProSieben", "FC Bayern.tv plus"] }
      ],
      results: [
        { start: "2026-12-04T20:30:00+01:00", comp: "Bundesliga · 12. Spieltag", home: "FC Bayern", away: "SC Paderborn 07", score: "1:0", outcome: "S", note: "Tor: Olise (11. Minute) – Torwart Ulreich hält den Sieg fest, Bayern steht wieder ganz oben" },
        { start: "2026-12-01T20:45:00+01:00", comp: "DFB-Pokal · Achtelfinale", home: "FC Bayern", away: "Hertha BSC", score: "6:1", outcome: "S", note: "Olise, Pavlovic (3 Tore), Bischof und ein Eigentor – Bayern steht im Viertelfinale! Upamecano humpelt spät vom Platz" },
        { start: "2026-11-28T15:30:00+01:00", comp: "Bundesliga", home: "Hamburger SV", away: "FC Bayern", score: "0:0", outcome: "U", note: "Kimmich sieht kurz vor der Pause Rot – Bayern spielt die 2. Halbzeit zu zehnt" },
        { start: "2026-11-25T21:00:00+01:00", comp: "Champions League", home: "LOSC Lille", away: "FC Bayern", score: "2:1", outcome: "N", note: "Tor: Upamecano · Lille dreht das Spiel durch Ueda und ein unglückliches Eigentor" },
        { start: "2026-11-20T20:30:00+01:00", comp: "Bundesliga", home: "FC Bayern", away: "1. FC Köln", score: "1:1", outcome: "U", note: "Tor: Nathaniel Brown · Harry Kane verletzt ausgewechselt" }
      ],
      tables: [
        {
          title: "Bundesliga 2026/27 · Stand nach dem 11. Spieltag (12. noch nicht eingearbeitet)",
          cols: ["Pkt", "Diff"],
          preview: 6,
          rows: [
            { pos: 1, name: "Borussia Dortmund", v: [24, "+9"] },
            { pos: 2, name: "FC Bayern", v: [23, "+20"], me: true },
            { pos: 3, name: "SC Freiburg", v: [23, "+11"] },
            { pos: 4, name: "RB Leipzig", v: [22, "+18"] },
            { pos: 5, name: "Bayer Leverkusen", v: [22, "+8"] },
            { pos: 6, name: "Werder Bremen", v: [19, "+6"] },
            { pos: 7, name: "Eintracht Frankfurt", v: [16, "-4"] },
            { pos: 8, name: "FC Augsburg", v: [15, "+6"] },
            { pos: 9, name: "VfB Stuttgart", v: [14, "0"] },
            { pos: 10, name: "1. FC Köln", v: [13, "+1"] },
            { pos: 11, name: "SC Paderborn", v: [13, "0"] },
            { pos: 12, name: "Mainz 05", v: [13, "-2"] },
            { pos: 13, name: "SV Elversberg", v: [13, "-7"] },
            { pos: 14, name: "Hamburger SV", v: [13, "-14"] },
            { pos: 15, name: "TSG Hoffenheim", v: [12, "-6"] },
            { pos: 16, name: "FC Schalke 04", v: [7, "-13"] },
            { pos: 17, name: "Union Berlin", v: [7, "-19"] },
            { pos: 18, name: "Mönchengladbach", v: [5, "-14"] }
          ]
        }
      ],
      news: [
        { title: "Bayern gewinnt im DFB-Pokal 6:1 gegen Hertha BSC – Pavlovic schießt drei Tore, Bayern ist im Viertelfinale", date: "2026-12-02", source: "Sportschau" },
        { title: "Leverkusen gewinnt 2:1 in Dortmund – erste Liga-Niederlage für den BVB. Bayern bleibt nur 1 Punkt hinter Platz 1", date: "2026-11-29", source: "SRF" },
        { title: "Bayern gewinnt 1:0 gegen Paderborn: Olise trifft früh, Ulreich hält den Sieg fest – Bayern ist wieder Tabellenführer", date: "2026-12-05", source: "Sky Sport" }
      ]
    },

    {
      id: "boca",
      name: "Boca Juniors",
      short: "CABJ",
      kind: "football",
      tagline: "La Mitad Más Uno",
      colors: { primary: "#F2C230", secondary: "#0B3D91", glow: "rgba(242,194,48,.30)" },
      status: [
        { label: "Torneo Clausura", value: "Halbfinale", detail: "gegen Rosario Central in Rosario (So 6.12., 22 Uhr argentinische Zeit) · Finale am 12.12. in La Plata" },
        { label: "Copa Sudamericana", value: "Sieger! 🏆", detail: "2:0 im Finale gegen Atlético Mineiro" },
        { label: "Copa Argentina", value: "Sieger! 🏆", detail: "3:0 im Finale gegen Platense · schon der 3. Titel in etwa 25 Tagen" }
      ],
      fixtures: [
        { start: "2026-12-07T02:00:00+01:00", comp: "Torneo Clausura · Halbfinale", home: "Rosario Central", away: "Boca Juniors", venue: "Gigante de Arroyito, Rosario", tv: ["TV Argentinien: noch offen"], note: "Anpfiff Sonntag 6.12. um 22:00 Uhr argentinischer Zeit = Montag 7.12. um 2:00 Uhr nachts bei uns (Liga hat den Termin bestätigt) · nur ein Spiel, bei Gleichstand Verlängerung und Elfmeterschießen · Finale am Sa 12.12. in La Plata · in Deutschland kein TV-Sender" },
      ],
      results: [
        { start: "2026-12-03T00:00:00+01:00", comp: "Copa Argentina · FINALE", home: "Boca Juniors", away: "Platense", score: "3:0", outcome: "S", note: "Tore: Villa, Velasco, Bareiro – Boca gewinnt die Copa Argentina und spielt 2027 in der Copa Libertadores!" },
        { start: "2026-11-30T00:30:00+01:00", comp: "Torneo Clausura · Viertelfinale", home: "Boca Juniors", away: "Gimnasia La Plata", score: "1:0 n.V.", outcome: "S", note: "Kopfballtor von Enner Valencia in der Verlängerung – Boca steht im Halbfinale!" },
        { start: "2026-11-26T01:00:00+01:00", comp: "Torneo Clausura · Achtelfinale", home: "Boca Juniors", away: "Independiente Rivadavia", score: "2:0", outcome: "S", note: "Tore: Paredes (Elfmeter), Merentiel – Boca steht im Viertelfinale!" },
        { start: "2026-11-21T23:30:00+01:00", comp: "Copa Sudamericana · FINALE", home: "Boca Juniors", away: "Atlético Mineiro", score: "2:0", outcome: "S", note: "Tore: Ascacíbar, Merentiel – Boca gewinnt zum 3. Mal die Copa Sudamericana!" },
        { start: "2026-11-14T23:00:00+01:00", comp: "Copa Argentina · Halbfinale", home: "Boca Juniors", away: "Banfield", score: "3:0", outcome: "S", note: "Tore: Ascacíbar, Villa, Lozano – Boca steht im Finale!" },
      ],
      tables: [
        {
          title: "Tabla Anual 2026 · Endstand",
          cols: ["Pkt"],
          preview: 3,
          rows: [
            { pos: 1, name: "Boca Juniors", v: [63], me: true },
            { pos: 2, name: "Rosario Central", v: [62] },
            { pos: 3, name: "Argentinos Juniors", v: [60] }
          ]
        },
        {
          title: "Torneo Clausura · Zona A (Hauptrunde)",
          cols: ["Info"],
          preview: 3,
          rows: [
            { pos: 1, name: "Instituto", v: ["→ Achtelfinale"] },
            { pos: 2, name: "Boca Juniors", v: ["→ Achtelfinale"], me: true },
            { pos: 4, name: "Defensa y Justicia", v: ["28 Pkt"] }
          ]
        }
      ],
      news: [
        { title: "Boca schlägt Gimnasia 1:0 nach Verlängerung – Enner Valencia trifft per Kopf, im Halbfinale wartet Rosario Central", date: "2026-11-29", source: "La Nación" },
        { title: "Boca ist Copa-Argentina-Sieger: 3:0 gegen Platense in Santiago del Estero – Tore von Villa, Velasco und Bareiro", date: "2026-12-03", source: "La Nación" },
        { title: "Halbfinale in Rosario ist angesetzt: Sonntag 22 Uhr argentinische Zeit (Montag 2 Uhr bei uns). Das andere Halbfinale: River gegen Independiente im Monumental", date: "2026-11-30", source: "Cadena 3" }
      ]
    },

    {
      id: "f1",
      name: "Formel 1",
      short: "F1",
      kind: "racing",
      tagline: "Saison 2026 · nur noch das Finale",
      colors: { primary: "#E10600", secondary: "#C9CED6", glow: "rgba(225,6,0,.30)" },
      status: [
        { label: "Weltmeister 2026", value: "K. Antonelli", detail: "Mercedes · 427 Punkte · 10 Saisonsiege" },
        { label: "Konstrukteure", value: "Mercedes", detail: "Weltmeister · 709 Punkte" },
        { label: "Kampf um Platz 2", value: "Verstappen", detail: "316 Pkt · 34 vor Russell · Finale in Abu Dhabi" }
      ],
      fixtures: [
        { start: "2026-12-06T14:00:00+01:00", comp: "Rennen · Saisonfinale", title: "Großer Preis von Abu Dhabi", venue: "Yas Marina Circuit", tv: ["Sky"], note: "Heute! Hadjar startet von der Pole, daneben Antonelli und Russell" },
        { start: "2027-02-18T20:00:00+01:00", tbc: true, comp: "Saisoneröffnung 2027", title: "Show in Mailand", venue: "Mailand", tv: [], note: "Alle Teams starten gemeinsam in die neue Saison · Uhrzeit noch offen" },
        { start: "2027-02-24T09:00:00+01:00", tbc: true, comp: "Testfahrten (4 Tage bis 27.2.)", title: "Vorsaison-Test Bahrain", venue: "Sakhir (Bahrain)", tv: [], note: "Uhrzeit und TV noch offen" },
        { start: "2027-03-14T16:00:00+01:00", tbc: true, comp: "Rennen · Saisonstart 2027", title: "Großer Preis von Bahrain", venue: "Sakhir (Bahrain)", tv: [], note: "Uhrzeit und TV noch offen" }
      ],
      results: [
        { start: "2026-12-05T15:00:00+01:00", comp: "Qualifying Abu Dhabi", title: "1. Hadjar · 2. Antonelli · 3. Russell · 4. Verstappen · 5. Piastri · 6. Hamilton", outcome: "R", note: "Isack Hadjar holt seine erste Pole in 1:23,956 – Norris 7., Leclerc 8." },
        { start: "2026-11-29T17:00:00+01:00", comp: "GP Katar", title: "1. Antonelli · 2. Russell · 3. Piastri · 4. Verstappen · 5. Norris · 6. Hamilton", outcome: "R", note: "Russell führt lange, verliert aber durch ein Trümmerteil am Auto beim Boxenstopp den Sieg" },
        { start: "2026-11-28T19:00:00+01:00", comp: "Qualifying Katar", title: "1. Russell · 2. Antonelli · 3. Norris · 4. Piastri · 5. Hadjar · 6. Verstappen", outcome: "R", note: "Russell holt die Pole in 1:21,695 – Leclerc 7., Hamilton 9." },
        { start: "2026-11-22T05:00:00+01:00", comp: "GP Las Vegas", title: "1. Verstappen · 2. Norris · 3. Piastri · 4. Antonelli", outcome: "R", note: "Russell crasht in die Mauer, Ferrari-Duo kollidiert" },
        { start: "2026-11-08T18:00:00+01:00", comp: "GP São Paulo", title: "1. Norris · 2. Verstappen · 4. Russell · 5. Antonelli", outcome: "R", note: "Mercedes holt den Konstrukteurs-Titel" }
      ],
      tables: [
        {
          title: "Fahrer-WM 2026 · nach Katar",
          cols: ["Team", "Pkt"],
          preview: 6,
          rows: [
            { pos: 1, name: "Kimi Antonelli", v: ["Mercedes", 427], me: true },
            { pos: 2, name: "Max Verstappen", v: ["Red Bull", 316] },
            { pos: 3, name: "George Russell", v: ["Mercedes", 282] },
            { pos: 4, name: "Lewis Hamilton", v: ["Ferrari", 275] },
            { pos: 5, name: "Lando Norris", v: ["McLaren", 274] },
            { pos: 6, name: "Charles Leclerc", v: ["Ferrari", 256] },
            { pos: 7, name: "Oscar Piastri", v: ["McLaren", 182] },
            { pos: 8, name: "Isack Hadjar", v: ["Red Bull", 126] },
            { pos: 9, name: "Liam Lawson", v: ["Racing Bulls", 91] },
            { pos: 10, name: "Pierre Gasly", v: ["Alpine", 52] }
          ]
        },
        {
          title: "Konstrukteurs-WM 2026 · nach Katar",
          cols: ["Pkt"],
          preview: 5,
          rows: [
            { pos: 1, name: "Mercedes", v: [709], me: true },
            { pos: 2, name: "Ferrari", v: [531] },
            { pos: 3, name: "Red Bull Racing", v: [456] },
            { pos: 4, name: "McLaren", v: [456] },
            { pos: 5, name: "Racing Bulls", v: [116] },
            { pos: 6, name: "Alpine", v: [87] },
            { pos: 7, name: "Haas", v: [31] },
            { pos: 8, name: "Audi", v: [29] },
            { pos: 9, name: "Williams", v: [16] },
            { pos: 10, name: "Aston Martin", v: [7] },
            { pos: 11, name: "Cadillac", v: [0] }
          ]
        }
      ],
      news: [
        { title: "Weltmeister Antonelli gewinnt in Katar – sein 10. Saisonsieg! Mercedes feiert einen Doppelsieg", date: "2026-11-29", source: "formula1.com" },
        { title: "Pech für Russell: Ein Trümmerteil klemmt im Unterboden, der Boxenstopp dauert über 10 Sekunden – so verliert er die Führung", date: "2026-11-29", source: "Sky Sports" },
        { title: "Erste Pole für Isack Hadjar! Der Red-Bull-Fahrer schlägt Weltmeister Antonelli im Qualifying von Abu Dhabi", date: "2026-12-05", source: "the-race.com" }
      ]
    }
  ]
};
