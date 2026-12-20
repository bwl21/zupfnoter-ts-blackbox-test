# Ablauf: unabhängige Blackbox-Abnahme

1. **Testziel festlegen**: Release-URL, Handbuchstand, fachliche Abnahmekriterien, Prompt-Revision.
2. **Isoliert ausführen**: unabhängiger KI-Agent oder Playwright, ohne Produktrepository und ohne interne Testorakel.
3. **Evidenz sichern**: unveränderten Bericht, Screenshots, Version, Testdaten, Ausführungsprotokoll; personenbezogene Inhalte entfernen.
4. **Triage**: Test-Soll-Fehler, bestätigte Produktfehler, Dokumentation/UX, nicht reproduzierte Befunde unterscheiden.
5. **Entwicklungsauftrag**: erst nach Triage eng begrenzte Issues im Produktrepository anlegen; Implementierung und Entwicklertests dort.
6. **Nachtest**: neuen Release/Build unabhängig prüfen, offene Fälle und nicht ausgeführte Tests offen ausweisen.

## Startmodus
Zunächst **manueller Start** durch Kopieren von [SATB-Testauftrag](../prompts/satb-tutorial-blackbox.md) in eine unabhängige Cloud-Agent-Umgebung mit Browserzugriff. Kein GitHub-Actions-Workflow und keine automatische KI-Ausführung sind derzeit eingerichtet.

## Trennung
Dieses öffentliche Repository enthält Testaufträge und später externe Playwright-Skripte, aber **keinen Produktquellcode**. Öffentliche Testberichte nur mit unkritischen Testdaten veröffentlichen. Das Produktissue zur ersten Auswertung: https://github.com/bwl21/zupfnoter-ts/issues/139 .
