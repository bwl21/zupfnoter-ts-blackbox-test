# Zupfnoter TS – unabhängige Blackbox-Tests

Öffentliches Repository für externe Abnahmeaufträge und Browserprüfungen gegen den veröffentlichten Zupfnoter. Kein Zugriff auf das Produktrepository oder seine Entwicklertests erforderlich.

## GitHub Action manuell starten

1. Im Repository **Actions** öffnen.
2. **Blackbox browser smoke (manual)** wählen.
3. **Run workflow** anklicken, URLs bestätigen, starten.
4. Nach Abschluss das Artefakt **blackbox-browser-report** herunterladen.

Die Action installiert Playwright und Chromium auf einem frischen Runner. Sie prüft ausschließlich, ob die öffentliche Anwendung und das Handbuch im Browser erreichbar sind. Sie erzeugt einen HTML-Bericht und Screenshots. **Kein KI-Agent wird automatisch gestartet.**

**Wichtig:** Der vollständige SATB-Tutorial-Abnahmetest ist noch **nicht automatisiert**. Die zwölf fachlichen Prüfpunkte sind in der Testsuite ausdrücklich als **skipped** geführt. Ein grüner Smoke-Test bedeutet keine bestandene SATB-Abnahme.

## KI-Test separat starten

Den [fachlichen SATB-Auftrag](prompts/satb-tutorial-blackbox.md) in eine unabhängige Copilot-/Browser-Agent-Sitzung geben. Der Agent soll die veröffentlichte Anwendung und das öffentliche Handbuch nutzen, aber weder Produktquellcode noch Entwicklertests. Berichte und Screenshots extern sichern und anhand des [Testprozesses](docs/testprozess.md) bewerten.

## Lokal

```bash
npm install
npx playwright install chromium
npm test
```

Optionale Variablen: `ZN_BASE_URL` und `ZN_HANDBOOK_URL`.

## Stand

- Browser-Smoke-Tests implementiert, **nicht ausgeführt**.
- SATB-Abnahmeschritte dokumentiert, **nicht automatisiert und skipped**.
- GitHub Action eingerichtet, **noch nicht gestartet**.
- Erste Produktbefunde: https://github.com/bwl21/zupfnoter-ts/issues/139
