# Spelsamlingen – plan och beslut

Kort lista över beslut och status. Bara det som gäller nu, ingen historik.

## Beslut
- Ligger i kalenderrepot under `spelsamling/`, publiceras med GitHub Pages. Knappen "Efter Jul" i kalendern leder hit.
- PWA: kan läggas till på hemskärmen och fungerar offline (`sw.js`, höj `VERSION` när filer ändras).
- Kodlås: samma kod som i kalendern, kontrolleras mot familjens ark (åtgärden `vem`). Scriptet ändras inte.
- Resultat sparas bara i telefonen, nycklar `samling-…`. Avslutade partier loggas i `samling-resultat` med datum, spel och bana.
- Stil: blueprint runt omkring (rutpapper, rubriker, mätare, knappar). Själva spelen i färg som i kalendern.
- Startsidan: bara byggda spel får kort (tre per rad, färgbild). Kommande spel står på en rad, "På ritbordet".
- Spel utan tidsgräns och utan datum. Inga dagliga banor om inget annat beslutas per spel.
- Länkspel: bara länkar, bock "i dag" när man tryckt på länken (byts vid midnatt i telefonens tidszon).
- Överraskningar i spelen beskrivs inte i reglerna.
- Varje nytt spel: plan och frågor först, bygg efter Behnoshs ok.

## Spel
| Spel | Status | Beslut |
|---|---|---|
| 2048 | Klar | Ingen tid. Överraskning vid 1024, 2048, 4096 … Bästa resultat och pågående parti sparas. |
| Snake | Klar | Ingen tid, inga försök eller medaljer, ingen överraskning. Ny bana varje parti. Tre storlekar: liten 15×15, mellan 20×20, stor 25×25 (byte startar nytt parti, valet sparas). Bästa längd sparas per storlek, kortet visar bästa tiden för senast spelade storlek (helst samma svårighet som pusslet på gång). Pausar själv när man lämnar appen (tryck för att fortsätta), pågående parti och bästa längd sparas. Fart 160 ms per steg, 1,9 ms snabbare per bit, högst 90 ms (nås vid längd 40). Det ormen äter väljs under mätarna (Mat): ☕ kaffe (från början), 🍓 jordgubbar, 🍄 svamp eller kalenderns julgranskula. Som i Memory och Över taken byts det till kulan av sig självt en gång i december, och 1 januari tillbaka till ens eget val. Byte mitt i ett parti ändrar bara bilden. Bästa längd gäller oavsett mat. |
| Memory | Klar | Ingen tid, inga medaljer, ingen överraskning. Ny blandning varje parti. 4 × 5 kort, 9 par och två busiga figurer som byter plats på fyra dolda kort. Avbrott vart tredje drag (fel = +1 drag) kan stängas av, gäller från nästa parti; bästa resultat sparas för sig med och utan avbrott, startsidan visar det med. Motiv att välja, bara bilderna byts: Djur (Skatan, Matdags i djurparken!), Fika (Råttan, Rusning i bageriet!), Rymden (Svarta hålet, Anrop från rymdstationen!). Jul (Grinchen, Tomteverkstaden!) finns året runt, sist i raden. I december väljs Jul automatiskt en gång; 1 januari tillbaka till det motiv man hade valt innan. |
| Sudoku | Klar | Ingen tidsgräns, inga medaljer, ingen överraskning. Två storlekar: Mini 6×6 (rutor 2×3) och Klassisk 9×9 (rutor 3×3). Tre svårigheter: lätt/medel/svår = 16/12/så få som möjligt (6×6) och 36/30/så få som möjligt, ca 23–25 (9×9); svår helst ett som kräver par. Samma motor som lucka 18, nytt slumpat pussel varje gång (alltid en lösning, utan gissning). Klocka som bara mäter: startar vid första tryck, står still när man lämnar appen. Bästa tid sparas per storlek och svårighet, bara utan ledtrådar; kortet visar bästa tiden för senast spelade storlek (helst samma svårighet som pusslet på gång). Ledtråd fyller i en rätt siffra, utan tidsstraff. "Visa lösningen" avslutar och visar facit. Ett pågående pussel sparas per storlek. Byte av svårighet startar nytt pussel (frågar först om man har skrivit något). Anteckna, Sudda, Rensa allt och röda krockar som i kalendern. Valen (6×6/9×9, Lätt/Medel/Svår, Nytt) på en rad under mätarna som i Memory; Visa lösning sitter i knappsatsen. |
| Femtonspel | Klar | Ingen tidsgräns, inga medaljer, ingen överraskning. Ny blandning varje gång (alltid lösbar). Tre storlekar: 3×3, 4×4 och 5×5. Klocka som bara mäter: startar vid första draget, står still när man lämnar appen. Bästa tid och minst antal drag sparas per storlek, kortet visar bästa tiden för senast spelade storlek. Ett pågående parti sparas per storlek. Små siffror i brickornas hörn. Varje storlek har tre egna bilder plus Jul (Twemoji, CC-BY 4.0, filer i `spel/femton/bilder/`): 3×3 Tiger, Fjäril, Soluppgång; 4×4 Påfågel, Vulkan, Soluppgång i bergen; 5×5 Papegoja, Nationalpark, Bro i natten. Djuren ligger på färgad bakgrund så att ingen bricka blir tom. Jul = Jenny Nyströms tomte från lucka 14, finns året runt, sist i raden, väljs automatiskt en gång i december för alla storlekar. Vald bild sparas per storlek och kan bytas mitt i ett parti. Månfest ströks (bara nio platser). |
| Över taken | Klar | Hette först Flygande tomten (bytt 2026-12-27, Behnosh: namnet passar bara jultemat). Ingen tidsgräns, inga försök eller medaljer. Samma fysik och skorstenar som lucka 23, ny bana varje flygtur. Bästa antal skorstenar och förra flygturen sparas. Två flygare (Twemoji): Tomten 🎅 och Biet 🐝, skorstenar, tak och bana är desamma men omgivningen följer flygaren: Tomten flyger en vinternatt (måne, stjärnor, snö på skorstenar och tak), Biet en sommardag (sol, moln, skorstenar utan snö, röda tegeltak, gräs med blommor). Biet är standard, Tomten väljs automatiskt en gång i december. Kod i `spel/over-taken/`, sparade nycklar heter fortfarande `samling-flygande-tomten-…`. Pausar när man lämnar appen (tryck för att fortsätta). |

Strukna 2026-12-27 (Behnosh): Minesweeper, Snöflingefångaren, Simon säger (håller inte långsiktigt) och Labyrinten. Vännernas veckospel tas inte med här (kanske i nästa års kalender). Spelsamlingen är sex spel, två rader på startsidan.

Perfekt cirkel tas inte med (Behnosh 2026-12-26): samma uppgift varje gång, håller inte för att spelas många gånger. Lucka 8 i kalendern finns kvar.

## Länkspel
Globle, Nerdle, Revealed, TimeGuessr (mode=daily), Wikispeedruns, Wikitrivia. Samma adresser som i kalendern.
Wikispeedruns: egen daglig prompt ur arkivet (`js/wikispeedruns.js`, 1 880 nummer, går utan inloggning), vald utifrån datumet.
