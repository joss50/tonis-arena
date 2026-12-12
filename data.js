/*  TONI'S ARENA – Datendatei
    Diese Datei wird automatisch aktualisiert. Alle Zeiten als ISO mit Zeitzone.
    Neue Vereine / Events: einfach ein weiteres Objekt in "sections" ergänzen.  */
window.ARENA_DATA = {
  updated: "2026-12-12T06:33:41+01:00",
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
        { label: "Bundesliga", value: "Platz 2", detail: "26 Pkt · 12 Spiele · Tordifferenz +21 (beste der Liga) · nur 1 Punkt hinter Dortmund (27)" },
        { label: "Champions League", value: "8 Punkte", detail: "6 Spiele · 3:5 gegen Slavia Prag – die direkte Qualifikation fürs Achtelfinale ist fast außer Reichweite" },
        { label: "DFB-Pokal", value: "Viertelfinale", detail: "6:1 gegen Hertha BSC – Gegner im Viertelfinale wird noch ausgelost" }
      ],
      fixtures: [
        { start: "2026-12-13T17:30:00+01:00", comp: "Bundesliga · 13. Spieltag", home: "TSG Hoffenheim", away: "FC Bayern", venue: "SNP Arena, Sinsheim", tv: ["DAZN"], note: "Sonntag 17:30 · Bei Bayern fehlen Kimmich (gesperrt) und Kane (Knöchel)" },
        { start: "2026-12-13T17:20:00+01:00", tbc: true, comp: "DFB-Pokal · Auslosung Viertelfinale", title: "Wer wird Bayerns Gegner?", venue: "Dortmund", tv: ["Das Erste", "Joyn"], note: "Spiele am 2./3. oder 9./10. Februar 2027" },
        { start: "2026-12-18T20:30:00+01:00", comp: "Bundesliga · 14. Spieltag", home: "FC Bayern", away: "Werder Bremen", venue: "Allianz Arena", tv: [], note: "Freitag 20:30 · Sender noch offen (Freitag meist Sky)" },
        { start: "2027-01-05T18:15:00+01:00", comp: "Testspiel", home: "FC Bayern", away: "Ajax Amsterdam", venue: "Nairobi (Kenia)", tv: ["ProSieben", "FC Bayern.tv plus"] },
        { start: "2027-01-09T15:30:00+01:00", tbc: true, comp: "Bundesliga · 15. Spieltag", home: "Borussia Mönchengladbach", away: "FC Bayern", venue: "Borussia-Park", tv: [], note: "Uhrzeit und Sender noch offen" },
        { start: "2027-01-13T20:30:00+01:00", tbc: true, comp: "Bundesliga · 16. Spieltag", home: "FC Bayern", away: "Bayer Leverkusen", venue: "Allianz Arena", tv: [] }
      ],
      results: [
        { start: "2026-12-08T21:00:00+01:00", comp: "Champions League · 6. Spieltag", home: "FC Bayern", away: "Slavia Prag", score: "3:5", outcome: "N", note: "Tore: Ito, Karl, Olise · Slavia führt zur Pause 3:1 und gewinnt in München – eine bittere Heimniederlage" },
        { start: "2026-12-04T20:30:00+01:00", comp: "Bundesliga · 12. Spieltag", home: "FC Bayern", away: "SC Paderborn 07", score: "1:0", outcome: "S", note: "Tor: Olise (11. Minute) – Torwart Ulreich hält den Sieg fest, Bayern steht wieder ganz oben" },
        { start: "2026-12-01T20:45:00+01:00", comp: "DFB-Pokal · Achtelfinale", home: "FC Bayern", away: "Hertha BSC", score: "6:1", outcome: "S", note: "Olise, Pavlovic (3 Tore), Bischof und ein Eigentor – Bayern steht im Viertelfinale! Upamecano humpelt spät vom Platz" },
        { start: "2026-11-28T15:30:00+01:00", comp: "Bundesliga", home: "Hamburger SV", away: "FC Bayern", score: "0:0", outcome: "U", note: "Kimmich sieht kurz vor der Pause Rot – Bayern spielt die 2. Halbzeit zu zehnt" },
        { start: "2026-11-25T21:00:00+01:00", comp: "Champions League", home: "LOSC Lille", away: "FC Bayern", score: "2:1", outcome: "N", note: "Tor: Upamecano · Lille dreht das Spiel durch Ueda und ein unglückliches Eigentor" }
      ],
      tables: [
        {
          title: "Bundesliga 2026/27 · Stand nach dem 12. Spieltag (nur die gesicherten Top-Plätze)",
          cols: ["Pkt", "Diff"],
          preview: 5,
          rows: [
            { pos: 1, name: "Borussia Dortmund", v: [27, "+10"] },
            { pos: 2, name: "FC Bayern", v: [26, "+21"], me: true },
            { pos: 3, name: "Bayer Leverkusen", v: [25, "+10"] },
            { pos: 4, name: "SC Freiburg", v: [24, "+11"] },
            { pos: 5, name: "RB Leipzig", v: [22, "?"] }
          ]
        }
      ],
      news: [
        { title: "Blamage in der Champions League: Bayern verliert zu Hause 3:5 gegen Slavia Prag", date: "2026-12-09", source: "ZDFheute" },
        { title: "Bayern gewinnt im DFB-Pokal 6:1 gegen Hertha BSC – Pavlovic schießt drei Tore, Bayern ist im Viertelfinale", date: "2026-12-02", source: "Sportschau" },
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
        { label: "Torneo Clausura", value: "Aus im Halbfinale", detail: "0:2 bei Rosario Central – das Finale spielt Rosario gegen River am 12.12. in La Plata" },
        { label: "Copa Sudamericana", value: "Sieger! 🏆", detail: "2:0 im Finale gegen Atlético Mineiro" },
        { label: "Copa Argentina", value: "Sieger! 🏆", detail: "3:0 im Finale gegen Platense · schon der 3. Titel in etwa 25 Tagen" }
      ],
      fixtures: [
        { start: "2027-02-17T01:00:00+01:00", tbc: true, comp: "Recopa Sudamericana · Hinspiel", home: "Boca Juniors", away: "Palmeiras", venue: "La Bombonera, Buenos Aires", tv: [], note: "Sudamericana-Sieger gegen Libertadores-Sieger · Termin vorläufig (Mi 17.2.), Uhrzeit und Sender offen" },
        { start: "2027-02-24T01:00:00+01:00", tbc: true, comp: "Recopa Sudamericana · Rückspiel", home: "Palmeiras", away: "Boca Juniors", venue: "Allianz Parque, São Paulo", tv: [], note: "Termin vorläufig (Mi 24.2.), Uhrzeit und Sender offen" }
      ],
      results: [
        { start: "2026-12-07T02:00:00+01:00", comp: "Torneo Clausura · Halbfinale", home: "Rosario Central", away: "Boca Juniors", score: "2:0", outcome: "N", note: "Di María trifft per Elfmeter (10. Minute), Pizarro legt nach – Boca verpasst das Finale, die Copa-Titel bleiben" },
        { start: "2026-12-03T00:00:00+01:00", comp: "Copa Argentina · FINALE", home: "Boca Juniors", away: "Platense", score: "3:0", outcome: "S", note: "Tore: Villa, Velasco, Bareiro – Boca gewinnt die Copa Argentina und spielt 2027 in der Copa Libertadores!" },
        { start: "2026-11-30T00:30:00+01:00", comp: "Torneo Clausura · Viertelfinale", home: "Boca Juniors", away: "Gimnasia La Plata", score: "1:0 n.V.", outcome: "S", note: "Kopfballtor von Enner Valencia in der Verlängerung – Boca steht im Halbfinale!" },
        { start: "2026-11-26T01:00:00+01:00", comp: "Torneo Clausura · Achtelfinale", home: "Boca Juniors", away: "Independiente Rivadavia", score: "2:0", outcome: "S", note: "Tore: Paredes (Elfmeter), Merentiel – Boca steht im Viertelfinale!" },
        { start: "2026-11-21T23:30:00+01:00", comp: "Copa Sudamericana · FINALE", home: "Boca Juniors", away: "Atlético Mineiro", score: "2:0", outcome: "S", note: "Tore: Ascacíbar, Merentiel – Boca gewinnt zum 3. Mal die Copa Sudamericana!" },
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
        { title: "Rosario Central gewinnt 2:0 gegen Boca und trifft im Finale auf River (Sa 12.12., La Plata) – River schlug Independiente 6:1", date: "2026-12-07", source: "ESPN / Los Andes" }
      ]
    },

    {
      id: "f1",
      name: "Formel 1",
      short: "F1",
      kind: "racing",
      tagline: "Saison 2026 beendet · Pause bis 2027",
      colors: { primary: "#E10600", secondary: "#C9CED6", glow: "rgba(225,6,0,.30)" },
      status: [
        { label: "Weltmeister 2026", value: "K. Antonelli", detail: "Mercedes · 442 Punkte · Verstappen wird Zweiter (341)" },
        { label: "Konstrukteure", value: "Mercedes", detail: "Weltmeister · 734 Punkte · Ferrari Zweiter (545)" },
        { label: "Finale Abu Dhabi", value: "Verstappen siegt", detail: "Piastri 2., Antonelli 3. · Russell wird Gesamt-Dritter" }
      ],
      fixtures: [
        { start: "2027-02-18T20:00:00+01:00", tbc: true, comp: "Saisoneröffnung 2027", title: "Show in Mailand", venue: "Mailand", tv: [], note: "Alle Teams starten gemeinsam in die neue Saison · geplant 18.–20.2. · Uhrzeit noch offen" },
        { start: "2027-02-24T09:00:00+01:00", tbc: true, comp: "Testfahrten (4 Tage bis 27.2.)", title: "Vorsaison-Test Bahrain", venue: "Sakhir (Bahrain)", tv: [], note: "Uhrzeit und TV noch offen" },
        { start: "2027-03-14T16:00:00+01:00", tbc: true, comp: "Rennen · Saisonstart 2027", title: "Großer Preis von Bahrain", venue: "Sakhir (Bahrain)", tv: [], note: "Uhrzeit und TV noch offen · Wegen der Lage im Nahen Osten wird bis Jahresende endgültig entschieden, ob hier gestartet wird" }
      ],
      results: [
        { start: "2026-12-06T14:00:00+01:00", comp: "GP Abu Dhabi · Saisonfinale", title: "1. Verstappen · 2. Piastri · 3. Antonelli · 5. Russell", outcome: "R", note: "Verstappen überholt Piastri in der vorletzten Runde und gewinnt in Abu Dhabi zum 6. Mal – sein 5. Sieg 2026" },
        { start: "2026-12-05T15:00:00+01:00", comp: "Qualifying Abu Dhabi", title: "1. Hadjar · 2. Antonelli · 3. Russell · 4. Verstappen · 5. Piastri · 6. Hamilton", outcome: "R", note: "Isack Hadjar holt seine erste Pole in 1:23,956 – Norris 7., Leclerc 8." },
        { start: "2026-11-29T17:00:00+01:00", comp: "GP Katar", title: "1. Antonelli · 2. Russell · 3. Piastri · 4. Verstappen · 5. Norris · 6. Hamilton", outcome: "R", note: "Russell führt lange, verliert aber durch ein Trümmerteil am Auto beim Boxenstopp den Sieg" },
        { start: "2026-11-28T19:00:00+01:00", comp: "Qualifying Katar", title: "1. Russell · 2. Antonelli · 3. Norris · 4. Piastri · 5. Hadjar · 6. Verstappen", outcome: "R", note: "Russell holt die Pole in 1:21,695 – Leclerc 7., Hamilton 9." },
        { start: "2026-11-22T05:00:00+01:00", comp: "GP Las Vegas", title: "1. Verstappen · 2. Norris · 3. Piastri · 4. Antonelli", outcome: "R", note: "Russell crasht in die Mauer, Ferrari-Duo kollidiert" },
      ],
      tables: [
        {
          title: "Fahrer-WM 2026 · Endstand (Top 5 gesichert)",
          cols: ["Team", "Pkt"],
          preview: 5,
          rows: [
            { pos: 1, name: "Kimi Antonelli", v: ["Mercedes", 442], me: true },
            { pos: 2, name: "Max Verstappen", v: ["Red Bull", 341] },
            { pos: 3, name: "George Russell", v: ["Mercedes", 292] },
            { pos: 4, name: "Lando Norris", v: ["McLaren", 286] },
            { pos: 5, name: "Lewis Hamilton", v: ["Ferrari", 283] }
          ]
        },
        {
          title: "Konstrukteurs-WM 2026 · Endstand (Platz 3/4 Red Bull und McLaren nur ca. 1 Punkt auseinander, noch umstritten)",
          cols: ["Pkt"],
          preview: 2,
          rows: [
            { pos: 1, name: "Mercedes", v: [734], me: true },
            { pos: 2, name: "Ferrari", v: [545] }
          ]
        }
      ],
      news: [
        { title: "Weltmeister Antonelli gewinnt in Katar – sein 10. Saisonsieg! Mercedes feiert einen Doppelsieg", date: "2026-11-29", source: "formula1.com" },
        { title: "Verstappen gewinnt das Finale in Abu Dhabi: Überholmanöver gegen Piastri in der vorletzten Runde", date: "2026-12-06", source: "formula1.com" },
        { title: "Erste Pole für Isack Hadjar! Der Red-Bull-Fahrer schlägt Weltmeister Antonelli im Qualifying von Abu Dhabi", date: "2026-12-05", source: "the-race.com" }
      ]
    }
  ]
};
