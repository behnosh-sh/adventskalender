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
| Memory | Klar | Ingen tid, inga medaljer, ingen överraskning. Ny blandning varje parti. 4 × 5 kort, 9 par och två busiga figurer som byter plats på fyra dolda kort. Avbrott vart tredje drag (fel = +1 drag) kan stängas av, gäller från nästa parti; bästa resultat sparas för sig med och utan avbrott, startsidan visar det med. Motiv att välja, bara bilderna byts: Djur (Skatan, Matdags i djurparken!), Fika (Råttan, Rusning i bageriet!), Rymden (Svarta hålet, Anrop från rymdstationen!). I december finns även Jul (Grinchen, Tomteverkstaden!), som väljs automatiskt en gång per december; 1 januari tillbaka till senast valda året runt-motiv. |
| Minesweeper | Skiss | – |
| Minisudoku | Skiss | – |
| Snake | Skiss | – |
| Labyrinten | Skiss | – |
| Femtonspel | Skiss | – |
| Simon säger | Skiss | – |
| Flygande tomten | Skiss | – |
| Snöflingor | Skiss | – |
| Perfekt cirkel | Skiss | – |

## Länkspel
Globle, Nerdle, Revealed, TimeGuessr (mode=daily), Wikispeedruns, Wikitrivia. Samma adresser som i kalendern.
Wikispeedruns: egen daglig prompt ur arkivet (`js/wikispeedruns.js`, 1 880 nummer, går utan inloggning), vald utifrån datumet.
