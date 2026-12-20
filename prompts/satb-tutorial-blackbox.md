# BB-SATB-001 – unabhängiger Blackbox-Abnahmetest

Stand: 2026-12-20 · Entwurf, **in diesem Repository nicht ausgeführt**.

## Auftrag
Prüfe die veröffentlichte Zupfnoter-TS-Webanwendung unter https://znts.zupfnoter.de anhand des öffentlichen Benutzerhandbuchs https://docs.zupfnoter.de und des SATB-Tutorials „Auszüge erstellen: A und B aus einem SATB-Stück“.

Du bist unabhängiger Anwenderprüfer. Verwende **ausschließlich** die sichtbare Benutzeroberfläche, das öffentliche Handbuch, selbst erstellte Testdaten und vom UI angebotene Exporte. Kein Zugriff auf Entwicklungsrepository, Quellcode, Entwicklertests, interne APIs, Speicherzustände oder Debug-Hooks. Nutze Playwright/Chromium für reale Benutzeraktionen und Screenshots. Wenn etwas nicht ausführbar ist, kennzeichne es ausdrücklich als NICHT AUSGEFÜHRT oder BLOCKIERT; keine erfundenen Erfolge.

## Fachliches Soll
- Auszug 0: gemeinsame Basis, vier Stimmen.
- Auszug A: Sopran + Alt (1,2), 25-saitige Harfe, Dateizusatz -A.
- Auszug B: **Sopran + Tenor + Bass (1,3,4)**, 37-saitige Harfe, Dateizusatz -B. Die gemeinsame Sopranstimme ist beabsichtigt; B ist **nicht** nur 3,4.
- Gemeinsame Beschriftung: T06-Legende auf Auszug 0; von großer Hauptüberschrift unterscheiden. Auszugsspezifische Kennzeichnung mit -A/-B.
- Gemeinsame Sopran-Flusslinie nach Tutorial bearbeiten, soweit über UI möglich.

## Prüffolge
1. Tutorial finden, frisches Übungsstück laden, vier Stimmen nachweisen. Eingebaute Vorgaben nicht als explizite Einrichtung missverstehen.
2. Auszug A gemäß Tutorial einrichten, Einstellungen **und** sichtbares Blatt prüfen.
3. Auszug B gemäß Tutorial einrichten, insbesondere Sopran 1 zusätzlich zu Tenor 3 und Bass 4; Einstellungen **und** Blatt prüfen.
4. Gemeinsame T06-Beschriftung ändern und auf beiden Auszügen prüfen; ggf. Position verändern.
5. Tutorial pausieren: Lernstand und Bearbeitungen festhalten.
6. Im pausierten Zustand Seite neu laden: kein unerwartetes automatisches Öffnen; Daten prüfen.
7. Tutorial manuell fortsetzen: gleicher Schritt, keine erneute Initialisierung des Stücks.
8. Bei aktivem Tutorial neu laden: dokumentiertes automatisches Fortsetzen prüfen.
9. Weitere gemeinsame Änderung vornehmen und A/B erneut kontrollieren.
10. Tutorial bewusst neu starten: Lernstand vs. Stückdaten getrennt prüfen.
11. Musikalisch prüfen, ob die richtigen Tonhöhen, Rhythmen und Stimmen auf A/B sichtbar sind. Wenn nicht sicher möglich: fachliche Sichtprüfung offenlassen.
12. Tutorialabschluss, PDF-Auswahl und Export soweit erreichbar prüfen; niemals als bestanden werten, wenn nicht durchgeführt.

## Zusätzliche explorative Fälle
- Pausieren und sofort fortsetzen.
- Eigenes ungespeichertes Stück beim Tutorialstart schützen; Abbruch prüfen.
- Eigenes Stück statt Übungsstück nutzen.
- Bewussten frischen Übungsstückstart in einem **separaten Browserkontext** prüfen.
- Eventuell störendes Blog-Popup nach „später lesen“ und „bereits gelesen“ unterscheiden.
- Tutorialkarte über vorgesehenen Weg verschieben, bevor Verdeckung als Defekt eingestuft wird.

## Bericht
Dokumentiere getestete URL, tatsächliche Version, Datum, Browser, Sprache, Viewport, Handbuchstand und Testdaten. Für jeden Schritt: Soll, Ist, Status (BESTANDEN / FEHLGESCHLAGEN / NICHT PRÜFBAR / NICHT AUSGEFÜHRT / BLOCKIERT), Reproduktionsweg, Screenshot/Trace-Referenz. Befunde nach Produktfehler, Dokumentation, Bedienbarkeit, Test-Soll-Fehler und offenem Sachverhalt unterscheiden. Kein Code ändern. Originalbelege unverändert ablegen. Ein interaktiver Playwright-Lauf ist **nicht** automatisch eine wiederholbar ausführbare Testsuite.
