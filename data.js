/*  TONI'S ARENA – Datendatei
    Diese Datei wird automatisch aktualisiert. Alle Zeiten als ISO mit Zeitzone.
    Neue Vereine / Events: einfach ein weiteres Objekt in "sections" ergänzen.  */
window.ARENA_DATA = {
  updated: "2026-12-31T06:35:00+01:00",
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
        { label: "Bundesliga", value: "2:0 gegen Bremen", detail: "Wiedergutmachung zum Jahresabschluss – 29 Punkte aus 14 Spielen zur Winterpause – Platz 4, nur 1 Punkt hinter Dortmund (laut Sportschau)" },
        { label: "Champions League", value: "8 Punkte", detail: "6 Spiele · 3:5 gegen Slavia Prag – die direkte Qualifikation fürs Achtelfinale ist fast außer Reichweite" },
        { label: "DFB-Pokal", value: "Viertelfinale", detail: "6:1 gegen Hertha BSC – in der Auslosung am 13.12. zieht Bayern ein Auswärtsspiel beim FC Augsburg (Termin noch offen)" }
      ],
      fixtures: [
        { start: "2027-01-05T18:15:00+01:00", tbc: true, comp: "Testspiel", home: "FC Bayern", away: "Ajax Amsterdam", venue: "Raila Odinga Stadion, Nairobi (Kenia)", tv: ["ProSieben", "Joyn (kostenlos)", "FC Bayern.tv plus"], note: "Anstoß laut Quellen 18:00 oder 18:15 Uhr – bitte kurz vorher nochmal prüfen" },
        { start: "2027-01-09T18:30:00+01:00", comp: "Bundesliga · 15. Spieltag", home: "Borussia Mönchengladbach", away: "FC Bayern", venue: "Borussia-Park", tv: ["Sky"], note: "Samstagabend-Spiel um 18:30" },
        { start: "2027-01-13T20:30:00+01:00", comp: "Bundesliga · 16. Spieltag", home: "FC Bayern", away: "Bayer Leverkusen", venue: "Allianz Arena", tv: [], note: "Mittwochabend-Spiel · Sender noch offen" },
        { start: "2027-01-16T18:30:00+01:00", comp: "Bundesliga · 17. Spieltag", home: "Eintracht Frankfurt", away: "FC Bayern", venue: "Deutsche Bank Park, Frankfurt", tv: ["Sky"], note: "Letztes Spiel der Hinrunde · Samstagabend-Spiel um 18:30" },
        { start: "2027-01-20T21:00:00+01:00", comp: "Champions League", home: "Manchester United", away: "FC Bayern", venue: "Old Trafford, Manchester", tv: [], note: "Anstoß 21:00 Uhr (Sky und Sportschau nennen dieselbe Zeit) · Sender noch offen" },
        { start: "2027-01-23T15:30:00+01:00", comp: "Bundesliga · 18. Spieltag", home: "VfB Stuttgart", away: "FC Bayern", venue: "MHPArena, Stuttgart", tv: [], note: "Sender noch offen" },
        { start: "2027-01-27T21:00:00+01:00", comp: "Champions League", home: "FC Bayern", away: "Real Betis", venue: "Allianz Arena", tv: [], note: "Anstoß 21:00 Uhr · Sender noch offen" },
        { start: "2027-01-30T18:30:00+01:00", comp: "Bundesliga · 19. Spieltag", home: "FC Bayern", away: "FC Schalke 04", venue: "Allianz Arena", tv: ["Sky"], note: "Samstagabend-Spiel um 18:30" }
      ],
      results: [
        { start: "2026-12-18T20:30:00+01:00", comp: "Bundesliga · 14. Spieltag", home: "FC Bayern", away: "Werder Bremen", score: "2:0", outcome: "S", note: "Tore: Luis Díaz (13.) und Upamecano (66.) – Urbig hält die Null, Heimsieg zum Jahresabschluss vor 75.000 Fans" },
        { start: "2026-12-13T17:30:00+01:00", comp: "Bundesliga · 13. Spieltag", home: "TSG Hoffenheim", away: "FC Bayern", score: "3:1", outcome: "N", note: "Hoffenheims Hložek trifft doppelt, Ulreich patzt vor dem 3:1 – Bayern verliert nach dem 3:5 gegen Prag schon wieder" },
        { start: "2026-12-08T21:00:00+01:00", comp: "Champions League · 6. Spieltag", home: "FC Bayern", away: "Slavia Prag", score: "3:5", outcome: "N", note: "Tore: Ito, Karl, Olise · Slavia führt zur Pause 3:1 und gewinnt in München – eine bittere Heimniederlage" },
        { start: "2026-12-04T20:30:00+01:00", comp: "Bundesliga · 12. Spieltag", home: "FC Bayern", away: "SC Paderborn 07", score: "1:0", outcome: "S", note: "Tor: Olise (11. Minute) – Torwart Ulreich hält den Sieg fest, Bayern steht wieder ganz oben" },
        { start: "2026-12-01T20:45:00+01:00", comp: "DFB-Pokal · Achtelfinale", home: "FC Bayern", away: "Hertha BSC", score: "6:1", outcome: "S", note: "Olise, Pavlovic (3 Tore), Bischof und ein Eigentor – Bayern steht im Viertelfinale! Upamecano humpelt spät vom Platz" },
      ],
      tables: [
        {
          title: "Bundesliga 2026/27 · Stand nach dem 14. Spieltag (Winterpause, nur gesicherte Plätze)",
          cols: ["Pkt", "Diff"],
          preview: 2,
          rows: [
            { pos: 3, name: "Borussia Dortmund", v: [30, "+10"] },
            { pos: 4, name: "FC Bayern", v: [29, "+21"], me: true }
          ]
        }
      ],
      news: [
        { title: "Heimsieg zum Jahresabschluss: Bayern schlägt Werder Bremen 2:0 – Díaz und Upamecano treffen, Urbig hält die Null", date: "2026-12-18", source: "fcbayern.com" },
        { title: "Bayern verliert 1:3 bei der TSG Hoffenheim – Hložek trifft doppelt, Ulreich patzt vor dem 3:1", date: "2026-12-13", source: "fcbayern.com" },
        { title: "Blamage in der Champions League: Bayern verliert zu Hause 3:5 gegen Slavia Prag", date: "2026-12-09", source: "ZDFheute" }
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
        { label: "Torneo Clausura", value: "Aus im Halbfinale", detail: "0:2 bei Rosario Central – River gewann das Finale am 12.12. gegen Rosario Central 4:2 im Elfmeterschießen (0:0)" },
        { label: "Copa Sudamericana", value: "Sieger! 🏆", detail: "2:0 im Finale gegen Atlético Mineiro" },
        { label: "Copa Argentina", value: "Sieger! 🏆", detail: "3:0 im Finale gegen Platense · schon der 3. Titel in etwa 25 Tagen" }
      ],
      fixtures: [
        { start: "2027-01-24T00:00:00+01:00", tbc: true, comp: "Torneo Apertura · 1. Spieltag", home: "Estudiantes de La Plata", away: "Boca Juniors", venue: "La Plata", tv: [], note: "Start der neuen Liga-Saison 2027 · Datum laut ESPN, Uhrzeit und Sender noch offen" },
        { start: "2027-01-31T00:00:00+01:00", tbc: true, comp: "Torneo Apertura · 2. Spieltag", home: "Boca Juniors", away: "Talleres", venue: "La Bombonera, Buenos Aires", tv: [], note: "Datum laut ESPN, Uhrzeit und Sender noch offen" },
        { start: "2027-02-07T00:00:00+01:00", tbc: true, comp: "Torneo Apertura · 3. Spieltag", home: "Boca Juniors", away: "San Lorenzo", venue: "La Bombonera, Buenos Aires", tv: [], note: "Datum laut ESPN, Uhrzeit und Sender noch offen" },
        { start: "2027-02-14T00:00:00+01:00", tbc: true, comp: "Torneo Apertura · 4. Spieltag", home: "Barracas Central", away: "Boca Juniors", venue: "Buenos Aires", tv: [], note: "Datum laut ESPN, Uhrzeit und Sender noch offen" },
        { start: "2027-02-19T01:30:00+01:00", tbc: true, comp: "Recopa Sudamericana · Hinspiel", home: "Boca Juniors", away: "Palmeiras", venue: "La Bombonera, Buenos Aires", tv: [], note: "Sudamericana-Sieger gegen Libertadores-Sieger · Anpfiff 18.2. um 21:30 Uhr argentinischer Zeit = 19.2. um 01:30 deutscher Zeit · Termin laut Quellen noch vorläufig (17./18. Feb.) · Sender in Argentinien und Deutschland noch offen" },
        { start: "2027-02-26T01:30:00+01:00", tbc: true, comp: "Recopa Sudamericana · Rückspiel", home: "Palmeiras", away: "Boca Juniors", venue: "Stadion von Palmeiras, São Paulo", tv: [], note: "Anpfiff 25.2. um 21:30 Uhr argentinischer Zeit = 26.2. um 01:30 deutscher Zeit · Termin noch vorläufig (24./25. Feb.) · Sender noch offen (in Brasilien zeigt Globo)" },
        { start: "2027-04-04T00:00:00+02:00", tbc: true, comp: "Torneo Apertura · 10. Spieltag · Superclásico", home: "Boca Juniors", away: "River Plate", venue: "La Bombonera, Buenos Aires", tv: [], note: "Das Derby gegen River am ersten April-Wochenende (Quellen nennen den 4. oder 11. April – noch unklar) · Uhrzeit und Sender noch offen" }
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
        { title: "River Plate wird Clausura-Meister: 0:0 gegen Rosario Central, 4:2 im Elfmeterschießen – Boca war im Halbfinale an Rosario gescheitert", date: "2026-12-12", source: "Buenos Aires Herald" }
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
        { start: "2027-02-08T12:00:00+01:00", tbc: true, comp: "Auto-Präsentation", title: "Williams zeigt das neue Auto", venue: "online", tv: [], note: "Termin laut Williams · Uhrzeit offen, andere Teams folgen noch" },
        { start: "2027-02-18T20:00:00+01:00", tbc: true, comp: "Saisoneröffnung 2027", title: "Show in Mailand", venue: "Mailand", tv: [], note: "Alle Teams starten gemeinsam in die neue Saison · geplant 18.–20.2. · Uhrzeit noch offen" },
        { start: "2027-02-24T09:00:00+01:00", tbc: true, comp: "Testfahrten (24.–27.2.)", title: "Vorsaison-Test Bahrain", venue: "Sakhir (Bahrain)", tv: [], note: "Der einzige Test vor der Saison, 4 Tage · Uhrzeit und TV noch offen" },
        { start: "2027-03-14T16:00:00+01:00", tbc: true, comp: "Rennen · Saisonstart 2027", title: "Großer Preis von Bahrain", venue: "Sakhir (Bahrain)", tv: [], note: "Wochenende 12.–14.3. mit Sprint · Uhrzeit und TV noch offen · Wegen der Lage im Nahen Osten wird bis Jahresende endgültig entschieden, ob hier gestartet wird" },
        { start: "2027-04-04T06:00:00+02:00", tbc: true, comp: "Rennen · GP Australien (mit Sprint)", title: "Großer Preis von Australien", venue: "Albert Park, Melbourne", tv: [], note: "Rennwoche ca. 1.–4. April, erstmals mit Sprint · Datum laut Veranstalter vorläufig, Uhrzeit und TV noch offen" }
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
