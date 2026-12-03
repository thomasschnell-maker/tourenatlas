# Issue 51 · unabhängige Gegenprobe der zwei synthetischen Audit-Mechanismen

**Entscheid:** ACCEPT SCOPED für den reproduzierten QA-Befund; keine Abnahme einer Korrektur und keine Veröffentlichungs- oder Rechtssicherheitsfreigabe.

- Plattformlauf: `700cd554-4714-8321-9825-37272aa01f02`
- Zeitpunkt: 2026-12-03T10:14:15Z
- Exakter Kandidat: `44fe14347914f7b620fafe6e9ea1c44b15e2f949`
- Geprüfter Quellblob: `tools/audit-tours.mjs` = `d3c2035529f9f88af32b347c9acf04021b4ba62b`
- Hilfsblob: `js/geo.js` = `b716b28ea0348481ad70c1fda848d3deb44cd062`
- Umgebung: Node v24.22.3, kein Netz, ausschließlich synthetische Koordinaten

## Abdeckung

Vorgesehen waren zwei fachlich eindeutige Gegenproben. Ergebnis: **2 bestanden, 0 abweichend, 0 unbekannt**. Keine Wiederholungen und keine ungeplanten Kennungen.

1. **Mehrere OSM-Wege, gleicher Warnschlüssel:** Zwei aufeinanderfolgende `bicycle=no`-Wege ergeben einen zusammengefassten `radverbot`-Befund. Beide Namen erscheinen, aber `osm` enthält nur die Referenz des ersten Weges. Damit sind Zählungen eindeutiger ausgegebener Referenzen keine vollständige Zahl aller betroffenen Wege.
2. **Langes Segment ohne Zwischenvertex:** Der Rasterindex enthält nur Zellen vorhandener Vertices. Ein langer gerader Weg kreuzt die Abfragezelle, bleibt dort aber ohne Kandidat; mit einem Vertex am Kreuzungspunkt wird er gefunden. Damit kann die Kandidatensuche echte Segmente auslassen.

## Reale Wirkung und Grenzen

Die Gegenproben bestätigen zwei Mechanismen im Auditcode. Sie belegen weder die Ursache des realen Freibergsee-Falls noch die Vollständigkeit des bisherigen 13-Touren-Audits. Live-Browser, Cache, tatsächliche Routenlinie, aktuelle OSM-Lage und rechtliche Zulässigkeit wurden nicht geprüft.

## Gate

Der vorhandene Korrekturauftrag in Issue #51 bleibt offen. Eine spätere Lieferung muss vollständige Wegreferenzen erhalten, die Rasterkandidaten über Segmentabdeckung oder eine gleichwertig vollständige Methode bilden und beide Fälle als Regressionstests bestehen. Vorher kein Deploy und keine pauschale grüne Routenfreigabe.

Rohbeleg: `review/issue51/RAW-20261203-101415Z.log`
Test: `review/issue51/issue51-regression.test.mjs`
