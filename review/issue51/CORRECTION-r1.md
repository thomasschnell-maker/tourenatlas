# Issue 51 · correction candidate r1
Code/test candidate 009fda0d97a8df147e69c5f690a67d383c9a686b; audit blob 89796df85f80267e8b750dda775976eb262542b0, test blob 2932a705da9fa075438013ffb65b98767c50946e. Original baseline 44fe143; two mechanisms fixed. Node v24.22.3, only synthetic offline test suite. Red: 4 pass, 2 fail, exit 1. Green: ✔ classifyWay: Rad – Stufen, Radverbot, Bergweg T3+, MTB S3 warnen; T2 und Fussweg sind Hinweise (1.301631ms)
✔ classifyWay: Wandern – T4+ und Klettersteig warnen, T3 Hinweis, T1/T2 unbedenklich (0.325871ms)
✔ sample: gleichmässige Punkte entlang der Linie (0.280652ms)
✔ auditLine: Bergweg-Abschnitt auf E-Bike-Route wird mit Länge und Ort gemeldet, Kreuzung nicht (3.368804ms)
✔ Issue 51: zusammenhängende Warnung erhält alle OSM-Wegreferenzen (0.284058ms)
✔ Issue 51: Rasterindex erfasst ein langes Segment ohne Zwischenvertex (0.314995ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 119.576606

Scope only: two audit logic defects. Full project suite, independent external review, real Freibergsee route, coverage, current access and deployment still open. No claim of route legality or production release. Independent review required; same issue #51, no new claim.