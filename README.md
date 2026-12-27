# appar

Peters appar – https://peter.ekvardt.se

## Så jobbar vi

**Startsidan** (`index.html`) läser allt om apparna från `appar.json`: namn, beskrivning, version, kategori och raderna i Senaste nytt. En ny app eller ny version ändras där, inte i sidans kod.

**`/ny/` är provsidan för spel** (sedan 29 november 2026). Den visar bara spel som provspelas och ännu inte är publicerade – inte hela sajten. Sidan läser `ny/appar.json`, är dold för sökmotorer och kan skickas till utvalda personer, som då bara ser det nya. Spelen ligger i `ny/<spel>/`. När Peter är nöjd flyttas spelet till `/<spel>/`, läggs in i `appar.json` och tas bort ur `ny/appar.json` och `ny/`. `/test/` skickar vidare till `/ny/`.

**Utvecklingsmiljö för själva sajten** behövs bara när startsidans utseende eller struktur byggs om. Då görs en kopia av hela sidan i en tillfällig mapp (som `/spelbordet/` var), som provas innan den ersätter startsidan och sedan tas bort.

**Startsidan är "verkstaden"** (sedan 12 november 2026): överst en arbetsbänk med ett föremål per spel (kategorin `spel`). Appar och spel skiljs åt, se nästa stycke; föremålen ritas i `SAKER` i sidans skript, namn och texter läses från `/appar.json`. Samma föremål används i korten och inforutan längre ner. En app utan eget föremål visas med sin ikon. `/spelbordet/` skickar vidare till startsidan.

**Sajten heter "Din tur!"** (sedan 26 december 2026), med underrubriken "Spel, pyssel och skojigheter". Startsidan visar bara spel. Apparna (kategorin `idrott`, nu Americano) ligger på en egen sida, `/appar/`, som länkas från sidfoten. Båda sidorna läser `/appar.json`; `VISA_SPEL` i skriptet avgör vilka som visas. Knappen *Tipsa en kompis* på lappen öppnar telefonens delningsruta eller kopierar länken. Spelens länk tillbaka heter "← Fler spel på Din tur!". `/ny/startsida/` skickar vidare till startsidan.

**Ikonerna** (`icon-180/192/512.png` i varje app, `icon-r-…` i Americano) är samma föremål som på bänken, ritade på en träbricka. De görs från `SAKER` i `index.html`: föremålet läggs på 76 % av en 512-ruta med träbakgrund och skalas sedan ner. Ett nytt spel får sitt föremål i `SAKER` först, sedan ikonen. Glenn och Musikquiz i `/ny/` har kvar sina gamla ikoner tills de fått föremål.

### Småfix eller större ändring?

**Småfix – direkt i drift:**
- rätta fel: stavning, en felaktig uppgift, ett land som inte fungerar
- justera färger, texter och beskrivningar
- lägga till eller ta bort enstaka poster i ett spel
- uppdatera `appar.json` (versioner, Senaste nytt)

Gemensamt: ändrar inte hur man spelar och går att ångra på en minut.

**Större ändring – via `/ny/` först:**
- ny app eller nytt spel
- ny design eller ny struktur på startsidan
- ändrade spelregler, poängräkning eller nya funktioner
- allt som rör det som sparas i telefonen (t.ex. Americanos resultat)

För ett spel görs en provkopia i `/ny/`, t.ex. `/ny/sudoku/`, som provspelas innan den ersätter originalet. En ny design av startsidan provas i en tillfällig mapp, inte i `/ny/`.

**Alltid:** versionsnumret räknas upp. Är Claude osäker på om något är ett småfix eller en större ändring frågar Claude Peter innan.

## Versioner

### Idioten (`ny/idioten/`, provkopia)
- **1.0 (prov)** – 27 december 2026. Första versionen: fyra högar, kasta det lägre av två översta kort i samma färg (ess högst), valfritt översta kort till tom plats, leken gås igenom en gång. Tryck kastar eller flyttar, eller dra. Ångra (räknas som drag), tips och stopp när inget mer går att göra. Samma numrerade givar och utmaningslänk som Harpan (`?giv=&k=&t=&d=`): minst kort kvar vinner, sedan kortast tid. Ändra inte blandningen (`slump`/`nyGiv`), då stämmer varken `BAST` eller skickade utmaningar. `BAST` är bästa funna resultat per giv; 4 861 av 9 999 har en funnen lösning, övriga siffror är bästa funna, inte bevisat bästa möjliga. Pågående spel, val och statistik sparas i telefonen.

### Harpan (`harpan/`)
- **1.0** – 26 december 2026. Flyttad från `/ny/harpan/` till huvudsidan. Fick ett föremål i `SAKER` (tre spelkort); ikonen är oförändrad. `/ny/harpan/` skickar vidare hit. Pågående spel följer med (samma nycklar i telefonen).
- **1.0 (prov)** – 26 december 2026. Första versionen: Klondike med sju högar, vänd ett eller tre kort, fritt antal omvändningar. Tryck flyttar kortet dit det passar, eller dra. Ångra (räknas som drag), tips och *Lägg ut resten*. Givarna är numrerade 1–9999 och blandas av numret (`slump`/`nyGiv`) – ändra inte blandningen, då stämmer varken `LOSBAR` eller skickade utmaningar. `LOSBAR` är en bit per giv för dem som har en funnen lösning: 8 321 med ett kort, 7 603 med tre; övriga är okända, inte bevisat omöjliga. Utmaning skickas som länk (`?giv=&v=&k=&t=&d=`): flest utlagda kort vinner, sedan kortast tid. Pågående spel, val och statistik sparas i telefonen.

### Kalorigissen (`ny/kalori/`, provkopia)
- **1.0 (prov)** – 26 december 2026. Första versionen, Elisabeths idé: en bild på en tallrik mat, gissa kalorierna med ett reglage (0–1 500). En spelare, två eller två lag på samma skärm; den som gissar först växlar varje tallrik. Två: närmast får 1 poäng, 2 om gissningen är inom 10 %, lika nära ger båda poäng. En: inom 5/10/25 % ger 3/2/1. 5, 10 eller alla 16 tallrikar, osedda först (`kalorigissen-sedda`); pågående spel sparas i telefonen. Efter svaret visas kalorierna per del. Rätterna ligger i `T` i sidans skript med mängd och kcal per del, uppskattade från bilderna av Claude; summan räknas ut av spelet. Bilderna är Peters egna, beskurna så att inga personer syns och sparade utan metadata (plats). Ny rätt: lägg bilden i `bilder/`, en rad i `T` och filnamnet i `sw.js`. Arbetsnamn. Saknar ännu föremål i `SAKER`; ikonen är en egen ritad tallrik på träbricka.

### Fia med knuff (`fia/`)
- **1.0.1** – 26 december 2026. Flyttad från `/ny/fia/` till huvudsidan. Fick ett föremål i `SAKER` (Fiabräde med tärning); ikonen är oförändrad. `/ny/fia/` skickar vidare hit. Pågående spel följer med (samma nycklar i telefonen).
- **1.0.1 (prov)** – 4 december 2026. Rutan Nytt spel lägger sig över hela skärmen i stället för bara över brädet – på telefonen hamnade knappen Starta utanför och gick inte att nå.
- **1.0 (prov)** – 4 december 2026. Första versionen: klassiska Fia på ett 11×11-bräde med 40 rutor runt, fyra rutor in mot mål per färg. 2–4 spelare; varje färg är människa, dator eller av. Sexa (valbart: 1 eller 6) för att flytta ut, tre försök när ingen pjäs är ute, knuff skickar hem motståndaren, egen pjäs blockerar, exakt slag in i mål, sexa ger ett slag till (valbart). Ett enda möjligt drag görs automatiskt. Datorn väljer drag med en enkel bedömning (knuff, mål, ut ur boet, säkra rutor, hot från pjäser 1–6 steg bakom). Pågående spel sparas i telefonen. Saknar ännu föremål i `SAKER`; ikonen är ett eget ritat Fia-bräde med tärning på träbricka.

### Flaggspelet (`flagg/`)
- **1.0.1** – 1 december 2026. Namnrutorna är tomma (platshållare i stället för förifyllt "Spelare 1", som man skrev efter). Förra matchens namn fylls i med knappen *Samma som förra gången*.
- **1.0** – 1 december 2026. Publicerad direkt på huvudsidan utan provspelning (Peters beslut – justeras efter hand). Fick föremål i `SAKER` (två bordsflaggor i ställ). `/ny/flagg/` skickar vidare hit.
- **1.0 (prov)** – 1 december 2026. Första versionen: två spelare på samma skärm. 199 flaggor (FN-länderna plus Kosovo, Taiwan, Vatikanstaten, England, Skottland och Wales) indelade i fem nivåer. En tur börjar på nivå 1; rätt svar ger valet att stanna och ta poängen (1–2–4–7–10) eller chansa på nästa nivå, fel svar nollar turen. Fyra svarsalternativ – på nivå 3–5 väljs förväxlingsbara flaggor (`LOOKALIKE`) och länder i samma världsdel. Efter svaret visas världsdel, huvudstad och vilka flaggor den liknar. Först till 10, 20 eller 30; den andra spelaren gör alltid klart rundan, lika ger en extra runda. Ingen flagga upprepas i en match, den som börjar växlar mellan matcherna, pågående match sparas i telefonen. Flaggorna visas som emoji (bra på iPhone/iPad/Mac, inte i Windows). Ikonen: två bordsflaggor i ställ på träbricka; 

### Backgammon (`backgammon/`)
- **1.1** – 29 november 2026. Flyttad från `/ny/backgammon/` till huvudsidan. Fick ett föremål i `SAKER` (uppslaget bräde med pjäser och två tärningar); ikonen är oförändrad.
- **1.1 (prov)** – 29 november 2026. Demo-omgång (*Visa hur man spelar* i menyn): ett styrt parti i 13 steg med bestämda tärningar (`DEMO` i skriptet). Spelaren gör dragen själv – bara det tänkta draget går att göra – och visas hem, riktning, port, utslag, vallen och att datorn inte kommer in. Spetsarnas nummer syns under demon. Demon sparas inte; efteråt kan man spela vidare mot datorn från samma ställning eller börja nytt. Ett pågående parti ligger kvar om man avslutar demon.
- **1.0 (prov)** – 29 november 2026. Första versionen: backgammon mot datorn eller två spelare på samma skärm. Alla regler kontrolleras – båda tärningarna måste användas om det går, annars den högsta; vallen, utslag och avbärning. Tryck på en pjäs (guldring = kan flyttas) och sedan på en markerad spets. Ångra till Klar, pip-antal för båda, gammon (2) och backgammon (3) räknas, ställningen och pågående parti sparas i telefonen. Datorn väljer bästa draget med en enkel bedömning (pip, byggda spetsar, prime, ensamma pjäser, utslag). Ingen dubblingstärning ännu. Saknar ännu föremål i `SAKER`; ikonen är ett eget ritat bräde på träbricka.

### Familjefrågesporten 2.0 (`fragesport/`)
- **2.0** – 29 november 2026. Flyttad från `/ny/fragesport/` till huvudsidan och ersätter 1.3.
- **2.0 (prov)** – 29 november 2026. Efter familjens synpunkter (Åsa): mer variation och mindre golf, valbart att visa alternativen, mer sammanhang kring svaren och frågor som passar fler än män i 65–70-årsåldern. Varje fråga har nu ett femte fält med fakta, som visas efter svaret (`[fråga, rätt, fel, fel, fakta]`). Inställningen *Svarsalternativ*: *Visa direkt* eller *Gissa först själva* – då visas frågan utan alternativ, med knapparna Visa alternativ och Visa svaret (sedan Vi hade rätt/fel); valet sparas i telefonen (`ffs-alt`). Tolv golffrågor och sju vinfrågor borttagna (tre av varje finns kvar), 61 nya frågor om bland annat kvinnliga idrottare, nyare pop, tv-serier, böcker, kvinnor i historien, mat och vetenskap. 539 frågor: Lätt 102, Medel 238, Svår 199.

### Suguru (`suguru/`)
- **1.1** – 22 december 2026. Skydd mot feltryck: Lätt/Medel/Svår och *Nytt pussel* låg precis under sifferknapparna och startade nytt direkt. De ligger nu längre ner under egen rubrik, och spelet frågar innan ett påbörjat pussel avbryts eller töms (*Börja om*). Är inget ifyllt startar det nya direkt. Klockan står still medan frågan visas.
- **1.0** – 29 november 2026. Flyttad från `/ny/suguru/` till huvudsidan. Fick ett föremål i `SAKER` (pusselpapper med färgade områden och penna); ikonen är oförändrad.
- **1.0 (prov)** – 29 november 2026. Första versionen: sifferpusslet från lokaltidningen i Täby (Suguru/Tectonic). Områden på 1–5 rutor ska ha siffrorna 1 till områdets storlek; lika siffror får inte nudda varandra, inte ens snett. Tre storlekar – Lätt 5×6, Medel 7×9, Svår 9×11. Områden och lösning byggs samtidigt (så att det alltid finns en lösning), sedan tas givna siffror bort så länge pusslet går att lösa med bara logik (ensamma kandidater och dolda ensamma) – alltså exakt en lösning och inga gissningar. Lätt får 25 % och Medel 6 % av de tomma rutorna tillbaka som givna. Siffra eller anteckning, anteckningar städas bort när en siffra sätts, lika siffror som nuddar blir röda, valbar felmarkering, valbara färger, ångra, ledtråd (rättar först ett fel, annars nästa ruta som går att räkna ut), timer, tangentbord på dator; pågående spel sparas i telefonen. Ikonen är ett eget ritat pussel på träbricka.

### Tältbyggarna (`talt/`)
- **1.2** – 22 december 2026. Samma skydd mot feltryck som i Suguru 1.1: nivåknapparna och *Nytt pussel* ligger längre ner under egen rubrik, och spelet frågar innan ett påbörjat pussel avbryts. Klockan står still medan frågan visas. *Börja om* använder samma frågeruta.
- **1.1** – 29 november 2026. Flyttad från `/ny/talt/` till huvudsidan. Fick ett föremål i `SAKER` (rutpapper med träd och tält); ikonen är oförändrad.
- **1.1 (prov)** – 28 november 2026. Bocka av klara rader och kolumner, som Peter gör i kanten på papperet. Valbart: *Själv* (tryck på siffran när raden har rätt antal tält – resten fylls med gräs och siffran får grön bock; tryck igen för att ta bort bocken; ångra fungerar) eller *Automatiskt* (bocken kommer så fort antalet tält stämmer). Bockarna sparas med spelet.
- **1.0 (prov)** – 27 november 2026. Första versionen: pusslet från måndagstidningen (Tents and Trees). Fyra storlekar – Lätt 6×6, Medel 8×8, Svår 10×10, Jätte 12×12 – med cirka 19 % tält. Varje pussel slumpas fram och kontrolleras så att det har exakt en lösning. Tryck en gång för tält, två för gräs, tre för tom; dra för att fylla flera rutor; tryck på en siffra för att fylla resten av raden med gräs. Ångra, ledtråd (rättar först ett fel), "Gräs bort från träd", valbar felmarkering, timer; pågående spel sparas i telefonen. Saknar ännu föremål i `SAKER`.

### Sudoku (`sudoku/`)
- **1.2** – 22 december 2026. Samma skydd mot feltryck som i Suguru 1.1: nivåknapparna och *Nytt spel* ligger längre ner under egen rubrik, och spelet frågar innan ett påbörjat spel avbryts. Klockan står still medan frågan visas. Sifferknapparna ligger nu direkt under brädet.
- **1.1.1** – 29 november 2026. Marginalversionen flyttad från `/ny/sudoku/` till huvudsidan och ersätter 1.0.1.
- **1.1.1 (prov)** – 26 november 2026. Nedersta raden klipptes inte längre av på telefonen när marginalen är på.
- **1.1 (prov)** – 26 november 2026. Anteckningsmarginal ovanför och till höger om brädet för vilka siffror som saknas i varje kolumn och rad, ifylld själv eller automatiskt.
- **1.0.1** – 26 november 2026. Ikonen ligger nu på samma träbricka som de andra spelen i stället för blå botten.
- **1.0** – 26 november 2026. Första versionen, direkt i drift på Peters begäran: tre nivåer (Lätt 40, Medel 32, Svår 25 givna siffror), varje pussel slumpas fram och kontrolleras så att det har exakt en lösning. Anteckningar, ångra, sudda, ledtråd, valbar felmarkering, timer; pågående spel sparas i telefonen. En twist är planerad till senare, tänkt för paddan.

### Tjugo frågor (borttagen)
- **Borttagen** – 29 november 2026. Togs bort från `/ny/` på Peters begäran. Koden finns kvar i git-historiken.
- **1.0 (prov)** – 12 november 2026. Första versionen: spelet tänker på en person (71 st) eller en stad (32 st) och svarar ja eller nej på frågor som man väljer i en lista (33 frågor om personer, 23 om städer, i hopfällbara grupper). Gissa genom att skriva namnet – hela namnet, efternamn, förnamn eller ett annat namn räcker; finns flera med samma namn frågar spelet vilken. Fel gissning kostar en fråga, ett okänt namn gör det inte. Valbar räknare för hur många som är möjliga kvar. Personer och städer ligger i `SETS` i sidans skript; varje sak har egenskaper som avgör svaren. Kontrollera efter ändringar att alla par går att skilja åt med minst en fråga.

### Musikquiz 70–90 (`ny/musikquiz/`, provkopia)
- **1.0 (prov)** – 8 november 2026. Första versionen: alla spelar tillsammans. Spotify spelar spellistan "Musikquiz 70-90 Talets Hits" på telefonen som ligger med skärmen nedåt; musiken styrs med Siri, "Hey Google" på en Google-högtalare eller högtalarens knappar. På paddan bockar man av Rätt artist och Rätt titel, poängen räknas gemensamt ("14 av 20") och varje låt visas som en ruta. Facit: vänd på telefonen. Förberett för inbyggt facit via listan `TRACKS` i spelordning.

### Sant eller falskt (`sant/`)
- **1.0** – 8 november 2026. Första versionen, direkt i drift efter provspelning hemma: dragkamp för två lag på en skärm. Vänster lag låser sitt svar dolt, sedan svarar höger lag. Repet flyttas ett steg mot laget som hade rätt när det andra hade fel; tre steg vinner. 87 påståenden (40 sanna, 47 falska) med förklaring, varav 17 vanliga myter.

### Glenn läser Göteborgsvitsar (`ny/glenn/`, provkopia)
- **1.0 (prov)** – 5 november 2026. Första versionen: en vits i taget läses upp med telefonens svenska röst – frågan, kort paus, poängen (eller gissa först och tryck fram poängen). Stönmätare (Haha/Hmm/Åh nej), favoriter, egna vitsar och möjlighet att gömma vitsar, allt sparat i telefonen. 80 vitsar. Förberedd för inspelningar: lägg `ljud/<id>-f.mp3` och `ljud/<id>-s.mp3` och skriv id:t i `INSPELADE`.

### Floder och sjöar (`floder/`)
- **1.0** – 3 november 2026. Flyttad från `/ny/floder/` till huvudsidan.
- **1.0 (prov)** – 3 november 2026. Första versionen: en flod, älv eller sjö lyses upp på kartan och man säger eller skriver namnet. 143 floder och sjöar (Natural Earth 1:10m, förenklade): Sverige 40, Europa 38, Afrika 16, Asien och Oceanien 24, Amerika 25. Kortlekar Sverige, Hela världen (utom Sverige) och världsdelar, filter för bara floder eller bara sjöar, nivåerna Lätt och Svår. Tio kort per omgång, ledtråd som visar en bokstav i taget, röstinmatning som i Huvudstaden. Data byggs med ett Python-skript från Natural Earth och ligger inbäddad i sidan.

### Människokroppen (`manniskokroppen/`)
- **1.0 (prov)** – 3 november 2026. Första versionen: ett latinskt namn visas och man trycker där delen sitter på en kropp framifrån. System: skelett, muskler, organ och blodkärl (bara det aktuella systemet visas). Nivåer: Lätt, Svår och Supersvår (anatomiska punkter som Spina iliaca anterior superior). Läget Lär dig. Ska provas av någon medicinskt kunnig innan den flyttas till `/manniskokroppen/`.

### I gränslandet (`granslandet/`)
- **1.0** – 3 november 2026. Första versionen: kortlek med konturen av ett land, län eller en delstat. Vänd kortet så zoomar kartan ut och grannarna fylls i ett i taget med namn och antal. Lägen: hela världen (102 länder), en världsdel, Sveriges 21 län och USA:s 50 delstater. Bara landgränser räknas, med förklarande noter för specialfall. Startmeny med Byt spel och rätt/fel-räkning per omgång.

Vid ny version: ändra versionen i `appar.json` (och i `ny/appar.json` om spelet provspelas), `granslandet/index.html` (startmenyn) och cachenamnet i `granslandet/sw.js`, och lägg till en rad här.

### Närmast vinner (`narmast/`)
- **2.8** – 3 november 2026. Antal frågor 3, 5 eller 10 (5 förvalt). Röd börjar alltid varje fråga när man delar en telefon.
- **2.7** – 2 november 2026. Sverigekartan utökad från 51 till 160 platser (alla residensstäder, mellanstora orter, Gotland, Öland, fjäll, skärgård och kända platser). Bildläget för Sverige har nu 65 platser.
- **2.6** – 2 november 2026. Ljus karta är nu standard, den mörka är borttagen. Länsgränser (prickade) på Sverigekartan, bara gränserna mellan län, inte kusten.
- **2.5** – 2 november 2026. Nytt val Kartstil: Mörk karta eller Ljus karta (atlasstil med beige land, ljusblått vatten och tydliga gränser). Väljs på startskärmen eller med ◐-knappen på kartan; sparas per telefon. Den gula ringen för rätt svar har fått mörk kant så att den syns på båda.
- **2.4** – 2 november 2026. Ljusare land och mörka, lite tjockare streckade landsgränser för bättre kontrast. Älvarna en aning ljusare så att de syns lika bra på det ljusare landet.
- **2.3** – 2 november 2026. Gemensamt väntrum: bara en telefon skapar spelet och styr. Karta, ledtråd och antal frågor väljs i väntrummet och syns live på den andra telefonen, som inte kan ändra något. Spelet startar när den som styr trycker Starta spelet. Efter en match går båda tillbaka till väntrummet.
- **2.2** – 2 november 2026. Tvåtelefonsläget omgjort: telefonen som startar bestämmer över spelet och skickar hela läget till den andra efter varje händelse och var fjärde sekund, så telefonerna kan inte glida isär. Kontrollampa "Kopplad/Ingen kontakt" och koden visas i resultattavlan. Versionskontroll mellan telefonerna. Gamla kopplingar stängs när man startar eller går med på nytt.
- **2.1** – 2 november 2026. Platser upprepas inte mellan omgångar: spelet minns vilka platser som spelats (per karta) och tar osedda först. Knappen "Skicka inbjudan" skickar en länk med koden via sms/WhatsApp; den som öppnar länken har koden ifylld och trycker bara Gå med.
- **2.0** – 2 november 2026. Spelsätt "Två telefoner": den ena startar och får en fyrställig kod, den andra går med via koden. Båda gissar samtidigt på sin egen skärm, resultat och poäng visas på båda. Kopplingen går direkt mellan telefonerna (PeerJS). Tappas kontakten kan man ansluta igen och fortsätta. Bara telefonen som startade läser upp resultatet.
- **1.7** – 2 november 2026. Namnrutorna töms när man trycker i dem. Skriver man inget kommer det gamla namnet tillbaka.
- **1.6** – 2 november 2026. Rösten säger bara vem som var närmast och hur långt ifrån. Val av röst på startskärmen med testknapp; spelet väljer automatiskt den bästa svenska rösten (Premium/Förbättrad) om den finns i telefonen.
- **1.5** – 2 november 2026. Speakerröst (telefonens svenska talsyntes) som läser upp vem som var närmast och hur många kilometer det skilde, med lagens namn. Kan stängas av på startskärmen eller med högtalarknappen på kartan.
- **1.4** – 2 november 2026. Symbolerna ersatta med symboliska bilder (en byggnad, staty eller sak per ort, inga översiktsbilder) från Wikipedia, svenska Wikipedia för svenska orter. Nya platser: Stockholm, Göteborg, Malmö, Uppsala, Lund, Helsingborg, Gävle, Örebro, Läckö slott, Trollhättan, Varberg, Ölands södra udde, Bergs slussar, Drottningholm, Mariefred, Kebnekaise, Paris, London, Rom, Pisa, Barcelona, Berlin, Köpenhamn, Oslo, Bryssel, Moskva, Wien, New York, Sydney, Agra, Peking, San Francisco.
- **1.3** – 2 november 2026. Bildledtrådarna ersatta med symboler (emojis) som är typiska för orten, med förklaring när svaret visas. Kartan har nu sjöar, älvar, landgränser och mer detaljerade kuster (Natural Earth). I Europa och Sverige laddas även mindre sjöar.
- **1.2** – 2 november 2026. Nytt val "Ledtråd": Namn, Bild eller Blandat. I bildläget visas en bild från Wikipedia på något typiskt för platsen i stället för namnet. Hittas ingen bild visas namnet.
- **1.1** – 2 november 2026. Kan zooma mycket närmare (ca 9 ggr mer). Avstånden visas i en ruta i hörnet i stället för vid pilarna, pilarna har en prick i spetsen och lagen märks 1 och 2 om namnen börjar på samma bokstav.
- **1.0** – 2 november 2026. Första versionen: två lag, kartor för Europa, Sverige och Världen, 5/10/15 frågor, dold pil vid delad telefon.

Vid ny version: ändra versionen i `appar.json` (och i `ny/appar.json` om spelet provspelas), `narmast/index.html` (startskärmen) och cachenamnet i `narmast/sw.js`, och lägg till en rad här.

### Huvudstaden (`huvudstaden/`)
- **1.4 (prov, i `/ny/huvudstaden/`)** – 3 november 2026. Liggande layout: kartan till vänster, frågan och svaret till höger, större text. För telefon på tvären, iPad, dator och tv via skärmdelning. Stående läge oförändrat.
- **1.3** – 3 november 2026. Liechtenstein, Andorra och Malta borttagna – för små för att träffa med nålen. 162 länder.
- **1.2** – 3 november 2026. Havet på kartan är ljusblått i stället för vitt, och landet lite ljusare så att land och hav skiljer sig tydligt.
- **1.1** – 3 november 2026. Mikrofonknappen ligger kvar på varje kort även om taligenkänningen nekas en gång.
- **1.0** – 3 november 2026. Första versionen: ett land visas på kartan, spelaren säger (svensk taligenkänning) eller skriver huvudstaden och sätter en nål där den ligger. 50 poäng för rätt namn (små stavfel godkänns), upp till 50 för nålen räknat efter landets storlek. 165 länder, hela världen eller en världsdel. Länder med flera huvudstäder godkänner alla, med förklarande noter.

Vid ny version: ändra versionen i `appar.json` (och i `ny/appar.json` om spelet provspelas), `huvudstaden/index.html` (startmenyn) och cachenamnet i `huvudstaden/sw.js`, och lägg till en rad här.

### Vem tänker du på? (borttagen)
- **Borttagen** – 29 november 2026. Versionen med fast lista (`ny/vem/`) togs bort från `/ny/` på Peters begäran. AI-versionen ligger kvar i `ny/vem-ai/` och visas inte på /ny/. Koden finns kvar i git-historiken.
