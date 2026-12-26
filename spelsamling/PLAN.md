# Spelsamlingen – plan och beslut

Kort lista över beslut och status. Bara det som gäller nu, ingen historik.

## Beslut
- Ligger i kalenderrepot under `spelsamling/`, publiceras med GitHub Pages. Knappen "Efter Jul" i kalendern leder hit.
- PWA: kan läggas till på hemskärmen och fungerar offline (`sw.js`, höj `VERSION` när filer ändras).
- Kodlås: samma kod som i kalendern, kontrolleras mot familjens ark (åtgärden `vem`). Scriptet ändras inte.
- Resultat sparas bara i telefonen, nycklar `samling-…`. Avslutade partier loggas i `samling-resultat` med datum, spel och bana.
- Stil: blueprint runt omkring (rutpapper, rubriker, mätare, knappar). Själva spelen i färg som i kalendern.
- Startsidan: bara byggda spel får kort (två per rad, färgbild). Kommande spel står på en rad, "På ritbordet".
- Spel utan tidsgräns och utan datum. Inga dagliga banor om inget annat beslutas per spel.
- Länkspel: bara länkar, bock "i dag" när man tryckt på länken (byts vid midnatt i telefonens tidszon).
- Överraskningar i spelen beskrivs inte i reglerna.
- Varje nytt spel: plan och frågor först, bygg efter Behnoshs ok.

## Spel
| Spel | Status | Beslut |
|---|---|---|
| 2048 | Klar | Ingen tid. Överraskning vid 1024, 2048, 4096 … Bästa resultat och pågående parti sparas. |
| Minesweeper | Skiss | – |
| Minisudoku | Skiss | – |
| Snake | Skiss | – |
| Memory | Skiss | – |
| Labyrinten | Skiss | – |
| Femtonspel | Skiss | – |
| Simon säger | Skiss | – |
| Flygande tomten | Skiss | – |
| Snöflingor | Skiss | – |

Perfekt cirkel tas inte med (Behnosh 2026-12-26): samma uppgift varje gång, håller inte för att spelas många gånger. Lucka 8 i kalendern finns kvar.

## Länkspel
Globle, Nerdle, Revealed, TimeGuessr (mode=daily), Wikispeedruns, Wikitrivia. Samma adresser som i kalendern.
Wikispeedruns: egen daglig prompt ur arkivet (`js/wikispeedruns.js`, 1 880 nummer, går utan inloggning), vald utifrån datumet.
