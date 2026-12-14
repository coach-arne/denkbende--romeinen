# Leerstof Thema 3: De Griekse en Romeinse oudheid

**Inhoudelijke spec voor de oefenapp "Grieken en Romeinen"** (voor gebruik in Cursor)

Bron: werkboek *Labo 3, thema 3 'De Griekse en Romeinse oudheid'* (die Keure), correctiesleutel blz. 1 tot 72, inclusief toetswijzer Wereld (blz. 70-71), toetswijzer Taal (blz. 72) en beeldwoordenboek (blz. 64-69).

Doelgroep: één kind van 8 jaar (lagere school, 3de leerjaar), dat zelfstandig oefent op een gsm of tablet.

---

## 0. Hoe je dit document gebruikt

Dit document bevat **alle inhoud**: leerkaartjes, vragen, nieuwe oefenvormen en een woordenboek. Het is bedoeld om de bestaande app aan te vullen, niet om de techniek opnieuw te ontwerpen.

1. Lees eerst **§1** (wat er al bestaat) en **§2** (wat er fout of anders is dan in het werkboek). §2 heeft voorrang op de huidige inhoud van de app.
2. Bouw de nieuwe oefenvormen uit **§4**.
3. Vervang of vul de leerstof per les aan met **§5 tot en met §8**. Die inhoud is de nieuwe, volledige bron.
4. Voeg het woordenboek (**§9**) en de toetsopbouw (**§10**) toe.
5. Controleer alles met de checklist in **§13**.

### Labels in dit document

| Label | Betekenis |
|---|---|
| `[WB p.xx]` | Staat zo in het werkboek, op die pagina. Toetsstof. |
| `[EXTRA]` | Klopt historisch, maar staat niet in het werkboek. Mag als 'Weetje', nooit als toetsvraag in de grote toetsen. |
| `[TOETS]` | Hoort bij een leerdoel van de toetswijzer Wereld (blz. 70-71). |
| `[TAAL]` | Les uit de toetswijzer Taal. De inhoud ondersteunt Wereld, maar is geen Wereld-toetsstof. |
| `G3.1`, `R18.2`, … | Code van een leerdoel (zie §3). Elke vraag krijgt zo'n code, zodat je de dekking kunt controleren. |

---

## 1. Wat er nu al bestaat (huidige basis)

De app is **één zelfstandig HTML-bestand** (vanilla JS, geen framework). Hij staat als artifact op claude.ai. Hoofdlijnen:

- **Startscherm**: een illustratie (Akropolis, aquaduct, Vesuvius) met de mascotte **Pullus**, een kip met een Romeinse helm. Daaronder lescards in drie groepen: *De oude Grieken*, *De Romeinen* en *Grote oefentoetsen*.
- **Les** = een reeks **leerkaartjes** (`cards: [{h, t, x?, w?, s?, sx?}]`):
  - `h` titel, `t` tekst (HTML met `<b>` voor kernwoorden), `x` extra blok (lijstje, vergelijking, schema), `w` weetje, `s`/`sx` aangepaste voorleestekst.
- **Quiz per les**: 10 willekeurige vragen uit `qs`. Bestaande vraagtypes:
  - `mc` (meerkeuze, eerste antwoord = juist, wordt geschud)
  - `tf` (waar / niet waar)
  - `match` (koppelen, links tikken en dan rechts)
  - `order` (in de juiste volgorde tikken)
- **Spel Romeinse cijfers**: vragen worden gegenereerd (`numQ`).
- **Grote toetsen**: Grieken (12 vragen), Romeinen (16) en alles samen (19), met een resultaat per les.
- **Feedback**: na elk antwoord een uitleg (`e`), een knop "Oefen je foutjes", sterren (0 tot 3) en munten.
- **Voorlezen** via `speechSynthesis` (nl-BE), met een knop "Lees voor" op elk kaartje, elke vraag en elke feedback.
- **Voortgang** in `localStorage`, onder de sleutel `romeinen-oefenen-v1`.
  - **Behoud deze sleutel en de bestaande les-id's**: `g3, g7, g10, g12, l15, l18, l20, l26, l29, num, toets-g, toets, toets-all`. Nieuwe lessen krijgen nieuwe id's (zie §5 tot §8).
- **Stijl**: Pompeiaans rood `#a02c25` (Romeinen), blauw `#1f5f8b` (Grieken), oker `#f2b33d`. Lettertypes Andika (tekst) en Cinzel (titels). Knoppen minstens 44 tot 58 px hoog. Licht en donker thema.

---

## 2. Correcties: waar de app afwijkt van het werkboek (eerst doen)

Het kind wordt getoetst op de woorden en uitleg van **het werkboek**. Pas daarom deze punten aan, ook in de vragen die er nu al zijn.

| # | Nu in de app | Volgens het werkboek | Actie |
|---|---|---|---|
| 1 | Rijke Romeinen wonen in een **domus**, met een **atrium** | Rijke Romeinen wonen in een **villa** met een grote **binnentuin** `[WB p.33]` | "domus" en "atrium" vervangen door "villa" en "binnentuin" |
| 2 | Arme Romeinen wonen in een **insula** | Arme Romeinen wonen in een **woonkazerne** (appartementen boven winkels en snackbars) `[WB p.33]` | "insula" vervangen door "woonkazerne" |
| 3 | **bulla** (hangertje voor jongens) | Staat niet in het werkboek | Vraag verwijderen; mag hooguit als `[EXTRA]`-weetje |
| 4 | "plankje met was" | **wastablet** met een **schrijfstift** `[WB p.6, p.47]` | Woord aanpassen |
| 5 | "voor Christus / na Christus" | **voor onze tijd (v.o.t.)** en **onze tijd (o.t.)** `[WB p.61]` | Overal aanpassen |
| 6 | Kelten **ten westen**, Germanen **ten oosten** van de Rijn | De Rijn is een grens **in het noorden**. Ten **zuiden** ligt Gallië (de Kelten), ten **noorden** wonen de Germanen `[WB p.48-49]` | Kaartje en vraag aanpassen |
| 7 | Constantijn: "in het jaar 313" | Geen jaartal: "ongeveer 300 jaar na de dood van Jezus", na een **droom** met een **kruis op de schilden** `[WB p.60]` | Jaartal weg (of als `[EXTRA]`), verhaal van de droom toevoegen |
| 8 | Jezus: "in Judea", "volgelingen" | Geboren in **Bethlehem**, woont in **Nazareth** (Jezus van Nazareth). Zijn vrienden heten **leerlingen**. **Pilatus** laat hem kruisigen. De leerlingen vertellen dat hij **weer leeft** `[WB p.59]` | Kaartje herschrijven (§7, R29) |
| 9 | Solon: schulden kwijtschelden, rechtbank, … | Werkboek: Solon maakt **eerlijkere wetten**. Daardoor mogen **meer mensen meebeslissen**. Vóór Solon besliste de **aristocratie** (een kleine groep rijke mensen) `[WB p.8, p.10-11]` | Uitleg vereenvoudigen. Details over schulden enkel als `[EXTRA]` |
| 10 | Athene "had eerst een koning" | Werkboek: een **kleine groep rijke mensen (aristocratie)** bestuurt. In veel andere stadstaten heeft **één man** alle macht `[WB p.8, p.10]` | Volgorde-vraag aanpassen (§6, G3) |
| 11 | Sparta: "twee koningen en een raad" | Staat niet in het werkboek | Mag weg of `[EXTRA]` |
| 12 | Bouwwerken: **thermen** en **forum** | Werkboek: **badhuis**, **amfitheater**, **tempel**, **aquaduct**, villa, flatgebouw (woonkazerne), wegen, bruggen `[WB p.41-42]` | "thermen" wordt "badhuis"; "forum" weg of `[EXTRA]` |
| 13 | Romeinse cijfers tot 40 en enkele ronde getallen | Werkboek laat **jaartallen** lezen (MDCCLXIX = 1769, MDLXIII = 1563) en het **eigen geboortejaar** schrijven (bv. MMXVIII) `[WB p.41]` | Jaartal-modus toevoegen (§4.12) |
| 14 | Cornelia: "wilde niet trouwen met een koning van Egypte", "kende Grieks" | Werkboek: goede opleiding (zeldzaam voor een meisje), **12 kinderen**, veel kinderen sterven jong, man sterft vroeg, **hertrouwt nooit**, voedt kinderen **alleen** op, zonen leren denken aan **arme burgers**, invloed via **brieven en gesprekken**, **standbeeld na haar dood** (enkel de **sokkel** bestaat nog) `[WB p.37-38]` | Kaartjes herschrijven (§7, R17/R18). Egypte en Grieks enkel als `[EXTRA]` |
| 15 | Augustus: enkel "eerste keizer" | Ook: neef van Caesar, keizer 17 jaar na Caesars dood, **Pax Romana**, laat **wegen, tempels en theaters** bouwen, **betaalt lonen van soldaten**, **koopt graan voor het volk**, laat de **limes bewaken** `[WB p.36]` | Toevoegen |
| 16 | Landbouw: "graan" | **Tarwe** (brood), druiven en olijven (wijn, olijfolie). De **ploeg**, getrokken door **ossen**. Slaafgemaakten werken op de grote landgoederen `[WB p.40-41]` | Aanpassen |
| 17 | Slaafgemaakten: algemeen | Ongeveer **4 op 10** mensen. **Slavenmarkt**. **'Geluk'** (in huis: kok, schoonmaker, leraar) of **'pech'** (zwaar of gevaarlijk werk). **Twee manieren**: geboren als kind van slaafgemaakten, of gevangengenomen in een oorlog `[WB p.39-40]` | Toevoegen |
| 18 | Ontbreekt | **Standenmaatschappij** + piramide `[WB p.39, p.11]` | Toevoegen voor Grieken én Romeinen |
| 19 | Pompeï: brief van Plinius als geschreven bron | Staat niet in het werkboek. Werkboek: **1748** start opgraving, **1763** steen met de naam "Pompei", **Fiorelli** en gips, fresco van **Dionysus** `[WB p.56-58]` | Plinius als `[EXTRA]`; de naamsteen wordt het voorbeeld van een geschreven bron |
| 20 | Les 7 heeft een leertip "Vertel waarom Cornelia Africana bijzonder is" | Cornelia is een **Romeinse** vrouw (les 17-18) | Waarschijnlijk een fout in het boek. Cornelia blijft bij de Romeinen |

**Tegenstrijdigheid in het werkboek zelf (niet oplossen in de app, wel weten):** Les 2 `[WB p.6]` zegt dat een Spartaanse jongen **op zijn 7 jaar** van huis moet om soldaat te worden. Les 7 `[WB p.16]` zegt dat Spartaanse jongens **vanaf hun vijftiende** voor het leger trainen. Gebruik in vragen enkel "Spartaanse jongens worden van jongs af getraind als soldaat" en vraag niet naar een leeftijd.

---

## 3. Schrijfregels en woordkeuze

### Taal en toon (8 jaar)

- Belgisch Nederlands. Tegenwoordige tijd, zoals het werkboek ("De Romeinen **bouwen** …").
- Korte zinnen: liefst onder 12 woorden, één idee per zin.
- Een leerkaartje heeft **hoogstens zo'n 70 woorden** tekst, plus eventueel een lijstje en een weetje.
- Kernwoorden in **vet** (`<b>`). Dat zijn precies de woorden die in de toets kunnen komen.
- Geen letterlijke teksten uit het werkboek overnemen. Alles in dit document is herschreven in eigen woorden.
- Vriendelijk en bemoedigend, nooit spottend. Bij een fout antwoord: "Bijna!" of "Oei, net niet." en meteen de uitleg.
- Waar de Grieken of Romeinen iets oneerlijk vonden of deden, zeg je dat neutraal en voeg je de vergelijking met nu toe. Bijvoorbeeld: "De Grieken vonden toen dat mannen meer waard waren dan vrouwen. Nu vinden we dat iedereen evenveel waard is."

### Werkboektermen (gebruik exact deze woorden)

| Gebruik | Niet gebruiken |
|---|---|
| slaafgemaakten | slaven (behalve in "slavenmarkt" en "slavernij", zoals in het werkboek) |
| woonkazerne | insula, flat (als hoofdwoord) |
| villa | domus |
| heirbaan / heirweg | Romeinse snelweg |
| limes (= grenzen van het Romeinse Rijk) | |
| stadstaat / polis | stadsstaat |
| standenmaatschappij | klassenmaatschappij |
| nederzetting | kolonie (mag hooguit als synoniem in een weetje) |
| voor onze tijd (v.o.t.), onze tijd (o.t.) | v.Chr., n.Chr. |
| volksvergadering | parlement |
| archeoloog, historicus | geschiedkundige (mag als synoniem) |
| geschreven bron, ongeschreven bron | |
| Grieks alfabet, letternamen: Alpha, Beta, Gamma, … (zoals `[WB p.18]`) | |
| Kelten (ook **Galliërs** genoemd) | |

### Leerdoelcodes (toetswijzer Wereld, blz. 70-71)

| Code | Les | Leerdoel (kort) |
|---|---|---|
| G3.1 | Les 3 | Hoe stadstaten zoals Athene en Sparta ontstaan en bestuurd worden |
| G3.2 | Les 3 | Weten wat democratie is |
| G3.3 | Les 3 | Hoe de wetten van Solon tot democratie leiden |
| G7.1 | Les 7 | Rechten van mannen, vrouwen, slaafgemaakten en vreemdelingen |
| G7.2 | Les 7 | Hoe jongens en meisjes leven |
| G7.3 | Les 7 | Het Griekse alfabet |
| G7.4 | Les 7 | Handel met andere nederzettingen |
| G10.1 | Les 10 | Griekse uitvindingen en ideeën die nog verder leven: democratie, filosofie, wetenschap, wiskunde, geneeskunde, Olympische Spelen (en theater, uit de leertip) |
| G12.1 | Les 12 | Veel goden op de Olympos |
| G12.2 | Les 12 | Dat geloof leidt tot tempels en verhalen over goden en helden |
| G12.3 | Les 12 | Geschreven en ongeschreven bronnen |
| G12.4 | Les 12 | Wat archeologen en historici doen |
| R15.1 | Les 15 | Rome groeit van stadstaat tot wereldrijk |
| R15.2 | Les 15 | Hoe Romeinen wonen en hoe een kind leeft |
| R18.1 | Les 18 | Niet iedereen heeft dezelfde rechten (standenmaatschappij) |
| R18.2 | Les 18 | Waarom Cornelia Africana bijzonder is |
| R18.3 | Les 18 | Het werk van slaafgemaakten maakt het rijk groter en sterker |
| R18.4 | Les 18 | Belang van landbouw |
| R18.5 | Les 18 | Romeinse bouwwerken, ideeën en uitvindingen: wegen, bruggen, beton, geld, Romeinse cijfers |
| R20.1 | Les 20-21 | Veroveren met een sterk leger |
| R20.2 | Les 20-21 | Rome wint van Carthago (Hannibal) en wordt een grote macht |
| R20.3 | Les 20-21 | Caesar verovert Gallië |
| R20.4 | Les 20-21 | Augustus is de eerste keizer |
| R20.5 | Les 20-21 | Pax Romana |
| R20.6 | Les 20-21 | Strijd met de Germanen, daardoor ontstaan de limes |
| R20.7 | Les 20-21 | Overwonnen volkeren worden aangemoedigd om deel van het rijk te worden |
| R26.1 | Les 26 | Pompeï werd bedolven onder vulkanische as |
| R26.2 | Les 26 | Bronnen uit Pompeï over het dagelijks leven |
| R29.1 | Les 29 | De Romeinen vereren eerst veel goden |
| R29.2 | Les 29 | Hoe het christendom ontstaat en groeit |

Lessen zonder eigen Wereld-leerdoel (Les 1, 2, 5-6, 9, 11, 17, 19, 23, 25, 31) zijn ondersteunend. Hun vragen krijgen de code van het leerdoel dat ze ondersteunen (bv. Les 17 Cornelia → `R18.2`, Les 19 goden → `R29.1`).

---

## 4. Nieuwe oefenvormen

Bouw deze types bij in de quiz-engine. Ze moeten allemaal werken met tikken (geen slepen nodig), voorlezen en de knop "Oefen je foutjes". Ze tellen als **één vraag** voor de score.

### 4.1 Notatie in dit document

```
[mc · G3.1] Vraag?
+ juist antwoord
- afleider
- afleider
- afleider
= uitleg die na het antwoord verschijnt
```

```
[tf · G3.2] Stelling. → waar | niet waar
= uitleg
```

```
[match · G7.1] Opdracht
- links :: rechts
= uitleg
```

```
[order · R29.2] Opdracht (eerste bovenaan)
1. …
2. …
= uitleg
```

Nieuwe types volgen hieronder, telkens met een voorgestelde datastructuur.

### 4.2 `sort`: in bakjes leggen (2 of 3 bakjes)

Voor: Grieken / beide / Romeinen, geschreven / ongeschreven, gelijk / anders, arm / rijk, jongen / meisje, gekocht / verkocht, voor onze tijd / onze tijd.

```js
{t:'sort', q:'…', bins:['Grieken','beide','Romeinen'], items:[['de democratie',0],['de goden',1],['de keizers',2]], e:'…'}
```

UI: bovenaan de bakjes als gekleurde vakken; daaronder de kaartjes. Tik een kaartje en dan een bakje. Een juist geplaatst kaartje wordt groen en blijft staan. Een fout kaartje schudt kort en blijft in de stapel. Score: juist als er hoogstens één fout is.

Notatie:

```
[sort · G7.4] Opdracht
bakjes: A | B
- item → A
- item → B
= uitleg
```

### 4.3 `pyramid`: piramide van macht

```js
{t:'pyramid', q:'…', items:['de keizer','rijke burgers','arme mensen','slaafgemaakten'], top:'veel rechten', bottom:'geen rechten', e:'…'}
```

UI: een getekende piramide met 4 lagen (smal bovenaan, breed onderaan). Tik een woord en dan een laag. Het is in feite `order`, maar dan met een piramidevorm. Labels: "veel rechten" bovenaan, "geen rechten" onderaan.

### 4.4 `timeline`: tijdlijn met jaar 1

```js
{t:'timeline', q:'…', items:[['de piramiden van Egypte',0],['het paard van Troje',0],['de groei van het christendom',1],['de eerste maanlanding',1]], e:'…'}
```

UI: een horizontale balk met in het midden **"jaar 1 – de geboorte van Jezus"**, links "voor onze tijd" en rechts "onze tijd". Technisch is het een `sort` met 2 bakjes, maar het ziet eruit als een tijdlijn. Uitbreiding: historische periodes (prehistorie → oudheid → middeleeuwen → moderne tijd → hedendaagse tijd) als `order`.

### 4.5 `cause`: oorzaak en gevolg

```js
{t:'cause', q:'…', pairs:[['Solon maakt nieuwe wetten.','Meer mannen mogen meebeslissen: democratie.']], e:'…'}
```

UI: twee kolommen met de titels **Oorzaak** en **Gevolg**. Het werkt zoals `match`. Met 1 paar wordt het een `mc`: toon de oorzaak en kies het gevolg uit 3 opties (geef dan `opts` mee).

### 4.6 `group3`: welke drie woorden horen samen?

```js
{t:'group3', q:'…', words:['Remus','theater','Romulus','Gallië','Athene','Julius Caesar','Akropolis','koor','Parthenon','Olympos','berg','Rome','goden','masker','Kelten'], groups:[['Remus','Romulus','Rome'],['Gallië','Julius Caesar','Kelten'],['Akropolis','Athene','Parthenon'],['Olympos','goden','berg'],['theater','koor','masker']], e:'…'}
```

UI: een rooster met woordtegels. Tik drie tegels. Horen ze samen, dan krijgen ze dezelfde kleur en worden ze vastgezet. Zo niet, dan wordt de selectie gewist. Bij een kleiner scherm mag de vraag maar 2 of 3 groepen gebruiken. Kies dan willekeurig uit `groups`.

### 4.7 `odd`: wie hoort er niet bij?

Is een `mc` met een andere vraagzin ("Welk woord hoort er niet bij?"). Er is geen apart type nodig.

### 4.8 `riddle`: Wie ben ik?

Is een `mc` met een vraag in de ik-vorm en de mascotte erbij. Geef de naam-opties altijd uit dezelfde lijst: Solon, Archimedes, Socrates, Hippocrates, Hannibal, Julius Caesar, Augustus, Cornelia Africana, Constantijn, Jezus, Romulus, Theseus, Odysseus, Zeus.

### 4.9 `source`: bron-detective (2 stappen)

```js
{t:'source', q:'Een munt met een uil erop', img:null, kind:'ongeschreven', proves:['De Grieken betaalden met munten.','De Grieken hadden geen geld.','De Grieken hielden van katten.'], e:'…'}
```

UI: stap 1 is "Is dit een geschreven of een ongeschreven bron?" (twee knoppen). Stap 2 is "Wat bewijst deze bron?" (meerkeuze, eerste optie = juist). De vraag is juist als beide stappen juist zijn. Gebruik tekstbeschrijvingen of eenvoudige eigen SVG-tekeningen; neem geen foto's uit het werkboek over.

Notatie:

```
[source · G12.3] Bron: …
soort: geschreven | ongeschreven
+ wat het juist bewijst
- afleider
- afleider
= uitleg
```

### 4.10 `cloze`: zin aanvullen met een woordenbank

```js
{t:'cloze', text:'Solon maakt {0} wetten. Daardoor mogen meer mensen {1}.', bank:['eerlijkere','meebeslissen','strengere','zwemmen'], answers:['eerlijkere','meebeslissen'], e:'…'}
```

UI: de zin met lege vakjes. Tik een vakje en dan een woord uit de bank. Er zijn altijd minstens 2 afleiders in de bank.

### 4.11 `open`: zelf uitleggen, zelf nakijken

Voor de leertips "Leg uit in je eigen woorden …". Hier telt geen score; het is een oefenmoment.

```js
{t:'open', q:'Leg uit wat een stadstaat is. Gebruik de woorden stad en bestuur.', model:'Een stadstaat is een stad met het land eromheen. Ze heeft een eigen bestuur, met eigen wetten en regels.', keys:['stad','land eromheen','eigen bestuur','wetten'], e:''}
```

UI: (1) de vraag en een knop "Ik heb het hardop gezegd (of opgeschreven)". (2) Daarna het modelantwoord met de kernwoorden in vet, plus een checklist met de `keys` die het kind zelf aanvinkt. (3) Twee knoppen: "Ik wist het" (telt als juist) en "Nog oefenen" (gaat naar de foutjes). Optioneel: een tekstvak (16 px, `id` vast) waar het kind typt; tijdens het typen worden de `keys` groen als ze voorkomen. Een microfoon werkt niet in het artifact, dus die niet bouwen.

### 4.12 Romeinse cijfers: modus Jaartallen + "Mijn geboortejaar"

Bestaand spel uitbreiden met drie niveaus. Het kind kiest bovenaan:

- **Niveau 1 (Starter):** 1 tot 40 (zoals nu).
- **Niveau 2 (Grote tekens):** L, C, D, M en combinaties tot 1000 (bv. 60, 150, 500, 1000).
- **Niveau 3 (Jaartallen):** jaren tussen 1000 en 2030, bv. 1563 (MDLXIII), 1769 (MDCCLXIX), 1830, 1958, 2000 (MM), 2018 (MMXVIII), 2026 (MMXXVI). Bij de uitleg splits je het getal in stukken: `MDCCLXIX = M (1000) + D (500) + CC (200) + LX (60) + IX (9) = 1769`.

Extra scherm **"Jouw jaar in Romeinse cijfers"**: een invoerveld (type number, 16 px) "In welk jaar ben jij geboren?". Het toont het antwoord stap voor stap. Er is ook een knop "En dit jaar?", die het huidige jaar uit de lokale datum leest (niet via `toISOString`).

Tabel van de tekens, zoals `[WB p.41]`: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.

### 4.13 `meaning`: één woord, twee betekenissen

```js
{t:'mc', q:'"Op een bepaald moment ben ik zo rijk dat ik de lonen van duizenden soldaten betaal." Wat betekent "rijk" hier?', a:['veel geld hebben','een groot gebied']}
```

Dit is gewoon een `mc`. Maak er minstens 2 (zie R17).

### 4.14 `fiche`: infofiche van een god

Een reeks van 4 kleine `mc`-vragen over één god, die samen één fiche vullen: Naam, Familie, Beschermer van, Voorwerpen en symbolen. Na afloop zie je de ingevulde fiche als een mooi kaartje. Gebruik het voor Zeus (`[WB p.27]`) en optioneel voor Athena en Poseidon.

### 4.15 Woordenboek als flashcards

Een nieuw item op het startscherm: **"Woordenboek"**. Het toont de woorden uit §9 als flipkaartjes (voorkant het woord, achterkant de uitleg). Er zijn filters: Grieken / Romeinen / beide / per les, en een zoekveld. Een knop "Oefen 10 woorden" maakt van willekeurige woorden een `mc`: "Wat betekent …?" met 3 afleiders uit dezelfde groep. Kaartjes niet allemaal tegelijk met 3D-flip renderen (max ±30 per pagina).

### 4.16 `mc` met meerdere juiste antwoorden

```js
{t:'mc', multi:true, q:'Geef twee redenen …', a:['juist 1','juist 2','fout','fout'], n:2, e:'…'}
```

De eerste `n` antwoorden zijn juist. UI: aankruisvakjes en een knop "Klaar". Juist als precies de juiste `n` antwoorden aangeduid zijn. In dit document staat dit als `[open-mc]`, met meerdere `+`-regels.

### 4.17 Kaart (optioneel, laagste prioriteit)

Het werkboek heeft kaartopdrachten: Athene en Sparta aanduiden, de tocht van Hannibal, de Rijn met de Kelten en de Germanen, Tongeren en Velzeke. Teken **geen** gedetailleerde, nagemaakte kaarten. Als je dit bouwt, maak dan een **schematische** SVG met grote, duidelijk getekende tikzones en labels. Voorbeelden:

- Een blauwe golvende band "de Rijn", met erboven het vak "Germanen" en eronder "Kelten (Gallië) – Romeinse Rijk". Tik het juiste vak.
- Een eenvoudige route met 4 bolletjes: Carthago → Spanje → Alpen → Italië (Rome). Zet ze in volgorde (dat is `order` met een kaart als achtergrond).

Vermeld onder elke kaart: "Schets, niet op schaal. Bekijk ook de kaart in je werkboek."


---

## 5. Leerstof per les: inleiding en de oude Grieken

> Elke les heeft: id, leerdoelen, kernwoorden, leerkaartjes (klaar om over te nemen), vragen en open leertips. Een lesquiz trekt 10 willekeurige vragen uit de les, `open`-vragen niet meegerekend. Toon de `open`-vragen als aparte knop **"Kan ik het uitleggen?"** onderaan de les.

### INTRO · Les 1 – De oudheid in de tijd `id: intro` · blz. 2-3 · ondersteunend

**Kernwoorden:** de oudheid, voor onze tijd, onze tijd, historische periode

**Kaartje 1: De grote tijdlijn**
De geschiedenis delen we op in **periodes**. Van oud naar nieuw: de **prehistorie**, de **oudheid**, de **middeleeuwen**, de **moderne tijd** en de **hedendaagse tijd** (nu). De oude Grieken en de Romeinen leven in **de oudheid**. In die periode leven ook de Egyptenaren met hun piramiden. `[WB p.2, p.7]`
*Extra blok:* stappen `prehistorie → oudheid → middeleeuwen → moderne tijd → hedendaagse tijd`, met "Grieken en Romeinen" onder de oudheid.

**Kaartje 2: Eerst de Grieken, dan de Romeinen**
Eerst zijn de **oude Grieken** heel belangrijk. Ongeveer 2500 jaar geleden zijn ze op hun hoogtepunt. Daarna worden de **Romeinen** het machtigste volk, ongeveer 2000 jaar geleden. De Romeinen nemen veel over van de Grieken, zoals hun goden. `[WB p.5, p.31, p.43]`

**Vragen**

```
[order · G3.1] Zet de periodes in de juiste volgorde, van oud naar nieuw.
1. de prehistorie
2. de oudheid
3. de middeleeuwen
4. de moderne tijd
5. de hedendaagse tijd
= De Grieken en Romeinen leven in de oudheid.

[mc · G3.1] In welke periode leven de oude Grieken en de Romeinen?
+ in de oudheid
- in de prehistorie
- in de middeleeuwen
- in de hedendaagse tijd
= De oudheid is de periode van de Egyptenaren, de Grieken en de Romeinen.
```

---

### G2 · Les 2 – Welkom bij de oude Grieken `id: g2` · blz. 4-6 · `[TAAL]`, ondersteunt G3 en G7

**Kernwoorden:** Athene, de Akropolis, het Parthenon, de zuil, de stadstaat, de agora, het overblijfsel, het aardewerk, spartaans

**Kaartje 1: Op reis naar Athene**
**Athene** is nu de hoofdstad van Griekenland. Op een hoge rots, de **Akropolis**, staat een oude tempel: het **Parthenon**. Het dak is weg, maar de sterke **zuilen** staan er al meer dan 2000 jaar. Vanaf de Akropolis zie je de **Egeïsche Zee**. `[WB p.4]`
*Weetje:* Een zuil is een dikke stenen paal die een gebouw ondersteunt.

**Kaartje 2: Elke stad een eigen land**
Griekenland heeft heuvels, bergen, rotsen, de zee en honderden eilandjes. Lang geleden is elke stad een apart landje, met eigen regels en wetten: een **stadstaat**. Alle stadstaten **spreken Grieks** en geloven in **dezelfde goden**. Soms drijven ze **handel** met elkaar, soms voeren ze **oorlog**. De twee grootste zijn **Athene** en **Sparta**. `[WB p.5]`

**Kaartje 3: Wat er overblijft**
Hoe weten we vandaag nog zoveel over de oude Grieken? Door de **overblijfselen**: **tempels** (in Griekenland, Turkije en Italië), **beelden** en **aardewerk**. Op dat aardewerk tekenden de Grieken verhalen over hun goden, oorlogen en het dagelijks leven. `[WB p.5]`

**Kaartje 4: Athene en Sparta: naar school**
*Extra blok:* vergelijking in twee kolommen.
- **Athene:** alleen **jongens** gaan naar school, vanaf ongeveer 7 jaar. Ze oefenen op een **wastablet**. Meisjes leren meestal het huishouden. In de stad: pleinen, tempels, sportscholen, badhuizen, een theater en de **agora** (het marktplein).
- **Sparta:** **jongens én meisjes** gaan naar school (lezen, schrijven, muziek). Jongens worden van jongs af getraind als **soldaat**. Wie niet dapper is, wordt uitgelachen.
*Weetje:* Een heel strenge opvoeding noemen we nog altijd een **spartaanse** opvoeding. `[WB p.6]`

**Vragen**

```
[mc · G3.1] Hoe heet de beroemde tempel op de Akropolis van Athene?
+ het Parthenon
- het Colosseum
- het Pantheon
- de agora
= Het Parthenon staat al meer dan 2000 jaar op de Akropolis.

[mc · G3.1] Wat hebben alle Griekse stadstaten gemeen?
+ Ze spreken Grieks en geloven in dezelfde goden.
- Ze hebben allemaal dezelfde koning.
- Ze maken nooit ruzie.
- Ze liggen allemaal op een eiland.
= Elke stadstaat is anders, maar de taal en de goden zijn hetzelfde.

[sort · G12.3] Welke overblijfselen vertellen ons over de oude Grieken?
bakjes: overblijfsel van de Grieken | niet van de Grieken
- tempels → overblijfsel van de Grieken
- beelden → overblijfsel van de Grieken
- aardewerk met tekeningen → overblijfsel van de Grieken
- een gsm → niet van de Grieken
- een auto → niet van de Grieken
= Tempels, beelden en aardewerk zijn overblijfselen uit de oudheid.

[mc · G7.2] Wat is het Griekse woord voor marktplein?
+ de agora
- de polis
- de Akropolis
- de zuil
= Op de agora kopen en verkopen mensen. Ze praten er ook met elkaar.

[sort · G7.2] Athene of Sparta?
bakjes: Athene | Sparta
- Alleen jongens gaan naar school. → Athene
- Jongens én meisjes gaan naar school. → Sparta
- Jongens worden van jongs af getraind als soldaat. → Sparta
- Er is een groot theater en een agora. → Athene
= Een strenge opvoeding noemen we nog altijd spartaans.

[match · G7.2] Wat betekent het woord?
- de tempel :: een gebouw waarin een god wordt vereerd
- de zuil :: een stenen paal die een gebouw ondersteunt
- het aardewerk :: voorwerpen gemaakt van klei
- het overblijfsel :: wat ergens van overgebleven is
= Die woorden kom je in heel het thema tegen.

[mc · G7.2] Een Griekse vrouw maakt kleding en dekens. Welke drie werkwoorden horen daarbij?
+ weven, spinnen, borduren
- zwemmen, lopen, springen
- koken, bakken, braden
- lezen, schrijven, rekenen
= Griekse vrouwen maken thuis kleding en dekens van wol.
```

---

### G3 · Les 3 – Leven in een stadstaat `id: g3` · blz. 7-11 · `[TOETS]` G3.1, G3.2, G3.3

**Kernwoorden:** de stadstaat (de polis), het platteland, de Akropolis, de agora, de aristocratie, de haven, de democratie, Solon, de volksvergadering, de burger

**Kaartje 1: Steden op slimme plekken** (G3.1)
De oude Grieken bouwen hun steden op slimme plekken, met:
- **water**: dicht bij een rivier of de zee
- **voedsel**: grond om te boeren
- **veiligheid**: op een heuvel of rots, zodat vijanden er moeilijk bij kunnen
`[WB p.7]`

**Kaartje 2: Wat is een stadstaat?** (G3.1)
Griekenland is geen één groot land. Het bestaat uit **honderden stadstaten**. Een **stadstaat** of **polis** is een **stad met het land eromheen**. Elke stadstaat heeft een **eigen leider**, eigen **wetten** en eigen regels. In de stad wonen vooral rijke mensen, zoals handelaars. Op het **platteland** wonen de **boeren**. Zij zorgen voor voedsel voor iedereen. `[WB p.7-8]`
*Weetje:* Uit het woord "polis" komen onze woorden **politiek** en **politie**. `[EXTRA]`

**Kaartje 3: Athene, rijk en machtig** (G3.1)
**Athene** is de rijkste en machtigste stadstaat. De stad ligt aan de **Egeïsche Zee** en heeft een belangrijke **haven**. In de buurt zijn **zilvermijnen**: de handel in zilver maakt Athene rijk. Als er vijanden komen, vluchten de mensen naar de **Akropolis**, het hoogste en veiligste deel van de stad. Midden in de stad ligt de **agora**, het marktplein. `[WB p.8]`
*Extra blok, 3 vakjes "Waarom ligt Athene daar?":*
- **water**: aan de zee, met een haven voor de handel
- **voedsel**: tegen de heuvels groeien gewassen
- **veiligheid**: de Akropolis
`[WB p.10]`

**Kaartje 4: Boeren op het platteland** (G3.1)
In Griekenland valt **weinig regen**, de zomers zijn **heet** en er zijn veel **bergen**. Daarom kweken de boeren gewassen die weinig water nodig hebben: **gerst**, **olijven** en **druiven**. In de bergen grazen **geiten en schapen**. Graan kopen ze in het buitenland. `[WB p.9]`
*Extra blok, stappen:* `De boer sterft → zijn land wordt verdeeld onder zijn zonen → de stukken land worden steeds kleiner → de boeren worden armer → sommigen worden slaafgemaakt` `[WB p.9]`

**Kaartje 5: Wie heeft de macht in Athene?** (G3.1, G3.3)
Eerst bestuurt een **kleine groep rijke mensen** de stad. Dat noemen we de **aristocratie**. Zij maken de regels. Gewone mensen hebben weinig te zeggen. In veel andere stadstaten heeft zelfs **één man** alle macht. `[WB p.8, p.10]`
*Extra blok:* piramide, van veel macht naar weinig of geen rechten: **aristocraten → mannen → vrouwen → slaafgemaakten en vreemdelingen** `[WB p.11]`

**Kaartje 6: Solon en de democratie** (G3.2, G3.3)
**Solon** is een belangrijke leider van Athene. Hij maakt **nieuwe, eerlijkere wetten**. Daardoor mogen **meer mensen meebeslissen** over de stad. Zo legt hij de basis van de **democratie**. Dat Griekse woord betekent: **het volk is de baas**. Alle **vrije, volwassen mannen** mogen naar de **volksvergadering**. **Vrouwen, slaafgemaakten en vreemdelingen** mogen niet meedoen. `[WB p.10]`
*Weetje:* De volksvergadering komt 40 keer per jaar samen, soms met 8000 mannen. Ze stemmen door hun **hand op te steken**. Het is er vaak luid. Soms draaien ze een beslissing de volgende dag weer terug, als iedereen wat kalmer is. `[WB p.10]`

**Kaartje 7: Democratie toen en nu** (G3.2)
Bij ons is er ook **democratie**. Bij de **gemeenteraadsverkiezingen** kiezen volwassenen wie de gemeente bestuurt. Het grote verschil: nu mogen **mannen én vrouwen** stemmen. In het oude Athene mochten enkel mannen. `[WB p.71, leertip]`
*Extra blok, vergelijking:*
- **Athene toen:** alleen vrije volwassen mannen; ze steken hun hand op in de volksvergadering.
- **Bij ons nu:** mannen en vrouwen; ze kiezen wie hen bestuurt.

**Vragen**

```
[sort · G3.1] Waarom bouwen de Grieken een stad op die plek?
bakjes: water | voedsel | veiligheid
- dicht bij de zee of een rivier → water
- grond om gewassen te kweken → voedsel
- op een hoge heuvel of rots → veiligheid
- een haven voor de schepen → water
- geiten en schapen in de bergen → voedsel
- een Akropolis om naartoe te vluchten → veiligheid
= Water, voedsel en veiligheid: daarom ontstaan steden op slimme plekken.

[mc · G3.1] Wat is een stadstaat of polis?
+ een stad met het land eromheen, met een eigen bestuur en eigen wetten
- een heel groot land met één koning
- een dorp zonder regels
- een tempel voor de goden
= Elke stadstaat maakt zijn eigen regels en wetten.

[tf · G3.1] Het oude Griekenland is één groot land met één koning. → niet waar
= Het bestaat uit honderden stadstaten, elk met een eigen bestuur.

[mc · G3.1] Waarom wordt Athene zo rijk?
+ door de handel in zilver uit de zilvermijnen
- door goud dat uit de lucht valt
- door de verkoop van auto's
- omdat de goden geld geven
= Athene heeft een haven en zilvermijnen. De zilverhandel maakt de stad rijk.

[mc · G3.1] Waar vluchten de inwoners van Athene naartoe als er vijanden komen?
+ naar de Akropolis
- naar de agora
- naar de haven
- naar Sparta
= De Akropolis is het hoogste en veiligste deel van de stad.

[match · G3.1] Spreek je al een woordje Grieks?
- de polis :: een stad met het land eromheen die zichzelf bestuurt
- de akropolis :: het hoogste en veiligste deel van een stad
- de agora :: het plein waar mensen kopen, verkopen en praten
- de aristocratie :: een kleine groep rijke mensen die de macht heeft
= Polis is een ander woord voor stadstaat.

[mc · G3.1] Welke gewassen kweken de Griekse boeren vooral?
+ gerst, olijven en druiven
- rijst, bananen en cacao
- aardappelen en wortelen
- maïs en tomaten
= Gerst, olijven en druiven groeien goed met weinig water.

[mc · G3.1] Waarom kweken de Griekse boeren juist gerst, olijven en druiven?
+ Er valt weinig regen, en die gewassen hebben weinig water nodig.
- Ze houden niet van andere groenten.
- De goden verbieden andere gewassen.
- Het regent er heel veel.
= Griekenland is warm en droog, met veel bergen.

[order · G3.1] Waarom worden veel boeren steeds armer? Zet in volgorde.
1. Een boer sterft.
2. Zijn land wordt verdeeld onder zijn zonen.
3. De stukken land worden steeds kleiner.
4. De boeren worden armer, en sommigen worden slaafgemaakt.
= Met een klein stukje land kun je niet genoeg voedsel kweken.

[pyramid · G3.1] Wie heeft de meeste macht in het oude Griekenland? Bouw de piramide.
1. aristocraten
2. mannen
3. vrouwen
4. slaafgemaakten en vreemdelingen
= Bovenaan staan de rijke aristocraten. Onderaan staan de mensen die bijna geen rechten hebben.

[mc · G3.2] Wat betekent democratie?
+ Het volk is de baas.
- De koning is de baas.
- De soldaten zijn de baas.
- De goden zijn de baas.
= Democratie is een Grieks woord.

[mc · G3.3] Wie is Solon?
+ een leider van Athene die eerlijkere wetten maakt
- de koning van Sparta
- een Romeinse keizer
- een Griekse god
= Dankzij Solon mogen meer mensen meebeslissen.

[cause · G3.3] Wat is het gevolg?
- Solon maakt nieuwe, eerlijkere wetten. :: Meer mensen mogen meebeslissen. Athene wordt een democratie.
= Zo legt Solon de basis van de democratie.
opts (als 1 paar): Meer mensen mogen meebeslissen. Athene wordt een democratie. | Alleen de rijken mogen nog beslissen. | Athene krijgt een koning.

[mc · G3.2] Wie mag meedoen aan de volksvergadering in Athene?
+ vrije, volwassen mannen
- iedereen, ook kinderen
- alleen vrouwen
- slaafgemaakten en vreemdelingen
= Vrouwen, slaafgemaakten en vreemdelingen mogen niet meedoen.

[mc · G3.2] Hoe stemmen de mannen in de volksvergadering?
+ door hun hand op te steken
- met een briefje in een computer
- door te zingen
- door hard te roepen
= Soms zijn er wel 8000 mannen tegelijk.

[order · G3.3] Hoe wordt Athene een democratie? Zet in volgorde.
1. Een kleine groep rijke mensen (de aristocratie) beslist alles.
2. Veel boeren worden armer en sommigen worden slaafgemaakt.
3. Solon maakt nieuwe, eerlijkere wetten.
4. Alle vrije, volwassen mannen mogen meebeslissen: democratie.
= Van de macht voor een paar rijken naar meebeslissen voor veel meer mensen.

[cloze · G3.3] Vul aan.
tekst: Solon maakt wetten die {eerlijker} zijn. Nu mogen meer mensen {meebeslissen}. In de {volksvergadering} mogen alleen volwassen {mannen} stemmen.
bank: eerlijker, meebeslissen, volksvergadering, mannen, strenger, zwemmen, vrouwen, agora
= Dat is het begin van de democratie.

[tf · G3.2] In een democratie bij ons mogen mannen én vrouwen stemmen. → waar
= In het oude Athene mochten alleen mannen stemmen. Nu mag iedereen die volwassen is.
```

**Open leertips (`open`)**

```
[open · G3.1] Waarom liggen Athene en Sparta daar? Denk aan water, voedsel en veiligheid.
model: Steden ontstaan waar er water is (een rivier of de zee), waar er voedsel is (grond om te boeren) en waar het veilig is (op een heuvel of rots).
keys: water, voedsel, veiligheid

[open · G3.1] Leg uit wat een stadstaat is. Gebruik de woorden stad en bestuur.
model: Een stadstaat is een stad met het land eromheen. Ze heeft een eigen bestuur met eigen wetten en regels.
keys: stad, land eromheen, eigen bestuur, wetten

[open · G3.2] Leg in je eigen woorden uit wat democratie is.
model: Democratie betekent: het volk is de baas. De mensen mogen meebeslissen en stemmen, zoals bij de gemeenteraadsverkiezingen.
keys: volk, baas, meebeslissen, stemmen

[open · G3.3] Wie is Solon? Hoe zorgen zijn wetten ervoor dat meer mensen inspraak krijgen?
model: Solon is een leider van Athene. Hij maakt eerlijkere wetten. Daardoor mogen alle vrije, volwassen mannen meebeslissen in de volksvergadering. Zo begint de democratie.
keys: leider van Athene, eerlijkere wetten, meebeslissen, volksvergadering
```

---

### G5 · Les 5-6 – De mythe van de Minotaurus `id: g5` · blz. 13-15 · `[TAAL]`, ondersteunt G12.2

**Kernwoorden:** de mythe, het labyrint (= doolhof), de wraak, de moraal, Theseus, Ariadne, de Minotaurus, koning Aegeus, koning Minos

**Kaartje 1: Wie is wie?**
*Extra blok:* lijstje
- **Aegeus**: de koning van Athene
- **Theseus**: de zoon van koning Aegeus
- **Minos**: de koning van Kreta
- **Ariadne**: de dochter van koning Minos
- **de Minotaurus**: een monster, half mens en half stier
`[WB p.13]`

**Kaartje 2: Het verhaal (deel 1)**
Koning Minos van Kreta stuurt een brief naar Athene: Athene moet jongens en meisjes naar Kreta sturen, voor de **Minotaurus**. Koning Aegeus is daar heel droevig om. Zijn zoon **Theseus** wil het monster verslaan. Op Kreta wordt **Ariadne** verliefd op Theseus. Ze geeft hem een **bol toverdraad**. Zo vindt hij de weg in het **labyrint**, een groot doolhof. Theseus **belooft** dat hij met haar zal trouwen. `[WB p.13-14]`

**Kaartje 3: Het verhaal (deel 2)**
Theseus vindt de Minotaurus, vecht met hem en wint. Hij leidt de jongens en meisjes veilig uit het labyrint. Op de terugweg overnacht hij met Ariadne op het eiland Naxos. Maar hij **houdt zijn belofte niet**. De god **Dionysus** spreekt daarom een **vloek** uit. Door die vloek **vergeet** Theseus om een **wit zeil** te hijsen (wit betekent: "ik leef nog"). Koning Aegeus ziet een **zwart zeil** en denkt dat zijn zoon dood is. Hij is zo verdrietig dat hij sterft. `[WB p.13-15]`
*Weetje:* Volgens de mythe heet de zee bij Griekenland daarom de **Egeïsche Zee**, naar koning Aegeus. `[EXTRA]`
*(Zie §12: dit einde bewust zacht verwoorden.)*

**Kaartje 4: Wat is een mythe?**
Een **mythe** is een heel oud verhaal over goden, godinnen en helden. Een mythe eindigt met een **wijze les** of **moraal**. De moraal van dit verhaal: **je mag nooit een belofte verbreken**. `[WB p.13, p.67]`

**Vragen**

```
[match · G12.2] Wie is wie?
- Aegeus :: de koning van Athene
- Theseus :: de zoon van koning Aegeus
- Minos :: de koning van Kreta
- Ariadne :: de dochter van koning Minos
- de Minotaurus :: een monster, half mens en half stier
= Dat zijn de personages uit de mythe.

[mc · G12.2] Wat is een labyrint?
+ een doolhof
- een monster
- een schip
- een tempel
= In het labyrint woont de Minotaurus.

[mc · G12.2] Wat helpt Theseus om de weg terug te vinden in het labyrint?
+ een bol toverdraad van Ariadne
- een kaart van Minos
- een fakkel van Zeus
- een kompas
= Hij volgt de draad terug naar de uitgang.

[mc · G12.2] Wat belooft Theseus aan Ariadne?
+ dat hij met haar zal trouwen
- dat hij haar een schip geeft
- dat hij de Minotaurus spaart
- dat hij nooit meer terugkomt
= Maar hij houdt zich niet aan die belofte.

[mc · G12.2] Wat is de moraal (wijze les) van de mythe van de Minotaurus?
+ Je mag nooit een belofte verbreken.
- Meedoen is belangrijker dan winnen.
- Haast en spoed is zelden goed.
- Je moet niet sterk zijn, maar slim.
= Theseus verbreekt zijn belofte en dat loopt slecht af.

[order · G12.2] Zet het verhaal in de juiste volgorde.
1. Koning Aegeus is droevig door de brief van koning Minos.
2. Theseus besluit de Minotaurus te verslaan.
3. Ariadne wordt verliefd op Theseus.
4. De toverdraad toont Theseus de weg in het labyrint.
5. Theseus vecht met de Minotaurus en wint.
6. Theseus leidt de jongens en meisjes uit het labyrint.
7. Theseus overnacht met Ariadne op het eiland Naxos.
8. Dionysus spreekt een vloek uit.
9. Door de vloek vergeet Theseus het witte zeil.
10. Koning Aegeus ziet het zwarte zeil.
= Tip: neem voor de quiz telkens 5 opeenvolgende stappen, zodat het niet te lang wordt.

[cause · G12.2] Oorzaak en gevolg
- Ariadne geeft Theseus een bol toverdraad. :: Theseus vindt de weg in het labyrint.
- Theseus houdt zijn belofte aan Ariadne niet. :: Er wordt een vloek uitgesproken.
- Theseus vergeet het witte zeil. :: Koning Aegeus denkt dat zijn zoon dood is.
= In een mythe heeft alles een gevolg.

[mc · G12.2] Wat is een mythe?
+ een oud verhaal over goden en helden, met een wijze les
- een nieuwsbericht van gisteren
- een recept om te koken
- een wet van Solon
= Mythen vertellen ook waarom mensen zich gedragen zoals ze doen.
```

**Open**

```
[open · G12.2] Wie is voor jou de held van dit verhaal? Waarom?
model: Er is geen fout antwoord. Bijvoorbeeld: Ariadne, want zonder haar draad vond Theseus de weg niet terug.
keys: (geen; geen score)
```

---

### G7 · Les 7 – Het dagelijks leven van de oude Grieken `id: g7` · blz. 16-19 · `[TOETS]` G7.1 tot G7.4

**Kernwoorden:** de burger, het stemrecht, het gezinshoofd, de vreemdeling, de slaafgemaakte, het Griekse alfabet, het wastablet, de handel, de nederzetting, de zeevaarder, de amfoor (kruik)

**Kaartje 1: Wie heeft welke rechten?** (G7.1)
Mannen die in de stadstaat **geboren** zijn, heten **burgers**. Zij hebben **stemrecht**. **Vrouwen**, **vreemdelingen** en **slaafgemaakten** hebben bijna geen rechten. Ze mogen niet stemmen en moeten het **gezinshoofd** gehoorzamen. `[WB p.16]`
*Extra blok:* 4 vakjes (component `groups` van de huidige app), met per groep "vrij?", "mag stemmen?", "mag" en "moet":

| Groep | Vrij? | Stemmen? | Mag / moet |
|---|---|---|---|
| Man (burger) | ja | ja | mag meebeslissen in de volksvergadering; moet als soldaat het land verdedigen |
| Vrouw | ja | nee | moet het gezinshoofd gehoorzamen; zorgt voor het huishouden en de kinderen |
| Vreemdeling | ja | nee | mag in de stad wonen en handel drijven; heeft bijna geen rechten |
| Slaafgemaakte | nee | nee | moet werken voor een meester; mag niets zelf beslissen |

*Weetje:* De Grieken vonden toen dat mannen meer waard waren dan vrouwen. Nu vinden we dat iedereen evenveel waard is en dezelfde rechten heeft. `[WB p.7]`

**Kaartje 2: Rijke en arme vrouwen** (G7.1, G7.2)
De meeste vrouwen blijven **thuis** en regelen het **huishouden**. *Extra blok, vergelijking:*
- **Rijke vrouw:** woont in een apart deel van het huis, zorgt voor de kinderen en geeft bevelen aan **slaafgemaakten** die helpen.
- **Arme vrouw:** heeft geen hulp en doet alles zelf. Ze **spint wol** en **weeft** stoffen. Vaak werkt ze ook nog op het veld of op de markt.
`[WB p.16]`

**Kaartje 3: Een jongen in Athene** (G7.2)
Vanaf ongeveer **7 jaar** gaan jongens in Athene **naar school**. Ze leren:
- het **Griekse alfabet** lezen en schrijven, en **rekenen**
- lange **gedichten** uit het hoofd, over helden en de geschiedenis van Griekenland
- over de **sterren** aan de hemel en over de **natuur** (planten en dieren)
- **muziek**: zingen en dansen
- **sport**: elke dag trainen, want winnen is belangrijk
`[WB p.17]`
Ze schrijven op een **wastablet**. Is het vol, dan vegen ze het uit en beginnen ze opnieuw. `[WB p.6]`

**Kaartje 4: Een meisje in Athene** (G7.2)
De meeste meisjes gaan **niet naar school**. Ze blijven bij hun **moeder** en leren helpen in het **huishouden**: spinnen, weven, kleding en dekens maken. Een enkel meisje leert lezen. In Sparta is het anders: daar gaan ook meisjes naar school. De meeste Griekse kinderen moeten **snel volwassen** zijn. `[WB p.6, p.16-17]`
*Extra blok, vergelijking jongen/meisje:*
- **Jongen:** gaat naar school, sport elke dag, wordt later burger en mag stemmen
- **Meisje:** blijft thuis bij de moeder, leert het huishouden, mag later niet stemmen

**Kaartje 5: Het Griekse alfabet** (G7.3)
De oude Grieken hebben hun **eigen schrift**: het **Griekse alfabet**. Het lijkt een beetje op ons alfabet, maar sommige letters zien er anders uit. Ze gebruiken **geen spaties** tussen de woorden, en **punten en komma's** bestaan nog niet. `[WB p.18]`
*Extra blok:* een raster met letters (hoofdletter, kleine letter, naam), zoals `[WB p.18]`: Α α Alpha, Β β Beta, Γ γ Gamma, Δ δ Delta, Ε ε Epsilon, Ζ ζ Zeta, Η η Eta, Θ θ Theta, Ι ι Iota, Κ κ Kappa, Λ λ Lambda, Μ μ Mu, Ν ν Nu, Ξ ξ Xi, Ο ο Omicron, Π π Pi, Ρ ρ Rho, Σ σ Sigma, Τ τ Tau, Υ υ Upsilon, Φ φ Phi, Χ χ Chi, Ψ ψ Psi, Ω ω Omega.
*Weetje:* Ons woord **alfabet** komt van de eerste twee letters: **alpha** en **beta**. `[EXTRA]`
*Mini-spel (optioneel):* "Welke letters van jouw naam herken je?" Het kind typt zijn naam; letters die (bijna) hetzelfde zijn in het Grieks lichten op (A, B, E, Z, H, I, K, M, N, O, P, T, Y, X). `[WB p.18]`

**Kaartje 6: Handel over zee** (G7.4)
De Grieken zijn goede **zeevaarders**. Ze gaan ook buiten Griekenland wonen en bouwen nieuwe dorpen en steden: **nederzettingen**. Die liggen rond de **Middellandse Zee** en de **Egeïsche Zee**, in landen die nu Italië, Spanje, Turkije en Libië heten. De nederzettingen drijven **handel** met elkaar. `[WB p.18-19]`
*Extra blok, twee kolommen:*
- **Dit verkopen ze:** wijn, olijfolie (in grote kruiken), olijven, druiven
- **Dit kopen ze:** metalen, graan, hout
*Waarom?* Het warme, droge Griekenland is niet goed voor landbouw. Alleen gerst, druiven en olijven groeien er goed. Van druiven maken ze **wijn**, van olijven **olijfolie**, en van gerst brood, pap en bier. `[WB p.9, p.18-19]`

**Vragen**

```
[mc · G7.1] Wie heeft stemrecht in een Griekse stadstaat?
+ mannen die in de stadstaat geboren zijn (burgers)
- alle vrouwen
- vreemdelingen
- slaafgemaakten
= Vrouwen, vreemdelingen en slaafgemaakten mogen niet stemmen.

[sort · G7.1] Mag deze persoon stemmen?
bakjes: mag stemmen | mag niet stemmen
- een man die burger is → mag stemmen
- een vrouw → mag niet stemmen
- een vreemdeling → mag niet stemmen
- een slaafgemaakte → mag niet stemmen
= Alleen burgers, en dat zijn mannen, hebben stemrecht.

[tf · G7.1] Vrouwen, vreemdelingen en slaafgemaakten moeten het gezinshoofd gehoorzamen. → waar
= Ze hebben bijna geen rechten.

[match · G7.1] Welke rechten heeft deze groep?
- man (burger) :: mag stemmen
- vrouw :: zorgt voor het huishouden, mag niet stemmen
- vreemdeling :: woont in de stad, mag niet stemmen
- slaafgemaakte :: is niet vrij en werkt voor een meester
= Elke groep heeft andere rechten.

[sort · G7.1] Rijke of arme vrouw?
bakjes: rijke vrouw | arme vrouw
- geeft bevelen aan slaafgemaakten → rijke vrouw
- doet al het werk zelf → arme vrouw
- woont in een apart deel van het huis → rijke vrouw
- werkt ook op het veld of de markt → arme vrouw
= Wat ze gemeen hebben: de meeste vrouwen regelen het huishouden.

[mc · G7.2] Wat doen de meeste Griekse vrouwen?
+ Ze blijven thuis en regelen het huishouden.
- Ze besturen de stad.
- Ze vechten in het leger.
- Ze stemmen in de volksvergadering.
= Ze maken ook kleding en dekens en zorgen voor de kinderen.

[sort · G7.2] Jongen of meisje in Athene?
bakjes: jongen | meisje
- gaat vanaf 7 jaar naar school → jongen
- leert lange gedichten uit het hoofd → jongen
- leert spinnen en weven → meisje
- blijft thuis bij de moeder → meisje
- traint elke dag om te winnen → jongen
- helpt in het huishouden → meisje
= Noem minstens twee verschillen: naar school of niet, en sport of huishouden.

[mc · G7.2] Waarop oefenen Griekse schoolkinderen met schrijven?
+ op een wastablet
- op een tablet met een scherm
- in een schrift met een balpen
- op een krijtbord
= Is het wastablet vol, dan vegen ze het uit en beginnen ze opnieuw.

[mc · G7.2] Wat leren jongens in Athene NIET op school?
+ autorijden
- lezen en schrijven
- muziek, zingen en dansen
- over de sterren aan de hemel
= Ze leren ook rekenen, gedichten en sport.

[mc · G7.3] Hoe heet het schrift van de oude Grieken?
+ het Griekse alfabet
- de Romeinse cijfers
- de hiërogliefen
- het spijkerschrift
= Sommige letters lijken op de onze, andere zien er heel anders uit.

[tf · G7.3] De oude Grieken zetten spaties tussen hun woorden. → niet waar
= Ze gebruiken geen spaties en ook geen punten of komma's.

[mc · G7.3] Welke letter is een Griekse letter?
+ Ω (Omega)
- &
- €
- @
= Ω is de laatste letter van het Griekse alfabet.

[mc · G7.4] Wat is een nederzetting?
+ een nieuw dorp of nieuwe stad die de Grieken buiten Griekenland bouwen
- een soort schip
- een tempel voor Zeus
- een markt in Athene
= In de nederzettingen drijven de Grieken handel.

[mc · G7.4] Waarom drijven de Grieken veel handel?
+ Griekenland is niet goed voor landbouw, dus moeten ze graan en andere dingen kopen.
- Ze hebben te veel geld.
- Ze houden niet van hun eigen land.
- De Romeinen verplichten het.
= Ze ruilen wijn en olijfolie voor metalen, graan en hout.

[sort · G7.4] Wat verkopen de Grieken en wat kopen ze?
bakjes: verkopen | kopen
- wijn → verkopen
- olijfolie → verkopen
- graan → kopen
- hout → kopen
- metalen → kopen
= De Grieken ruilen hun eigen producten voor wat ze tekortkomen.

[match · G7.4] Wat maken de Grieken van hun oogst?
- druiven :: wijn
- olijven :: olijfolie
- gerst :: brood, pap en bier
= Gerst, druiven en olijven groeien goed in het droge Griekenland.

[tf · G7.4] De Grieken zijn goede zeevaarders. → waar
= Met hun schepen varen ze naar nederzettingen rond de Middellandse Zee.
```

**Open**

```
[open · G7.1] Maak een schema: mannen, vrouwen, slaafgemaakten, vreemdelingen. Welke rechten hebben ze?
model: Mannen die burger zijn, mogen stemmen. Vrouwen, vreemdelingen en slaafgemaakten mogen niet stemmen. Slaafgemaakten zijn ook niet vrij.
keys: mannen stemmen, vrouwen niet, vreemdelingen niet, slaafgemaakten niet vrij

[open · G7.2] Vergelijk een jongen en een meisje in het oude Griekenland. Noem twee verschillen.
model: Een jongen gaat naar school en sport elke dag. Een meisje blijft thuis en leert het huishouden. Een jongen mag later stemmen, een meisje niet.
keys: school, thuis, huishouden, stemmen

[open · G7.4] Waarom drijven de Grieken veel handel? Noem producten die ze kopen of verkopen.
model: In Griekenland groeit niet genoeg, omdat het er droog en bergachtig is. Ze verkopen wijn en olijfolie en kopen graan, hout en metalen.
keys: droog, bergen, wijn, olijfolie, graan, hout, metalen
```

---

### G9 · Les 9 – Het houten paard `id: g9` · blz. 20-23 · `[TAAL]`, ondersteunt G12.2

**Kernwoorden:** Troje, Odysseus, Menelaos, Helena, Paris, Sinon, het houten paard, de legerdivisie, het gevaarte, wantrouwig, de aanvoerder, plunderen

**Kaartje 1: Wie is wie?**
- **Odysseus**: koning van **Ithaka**, slim
- **Menelaos**: koning van **Sparta**
- **Helena**: koningin van Sparta
- **Paris**: prins van **Troje**
- **Sinon**: een Griekse soldaat
`[WB p.20]`

**Kaartje 2: Een slim plan**
Helena en Paris worden verliefd en vluchten naar **Troje**. De Grieken vallen Troje **tien jaar** aan, maar ze raken de stad niet binnen. Dan bedenkt **Odysseus** een plan. De soldaten bouwen een groot **houten paard**. Odysseus en een paar soldaten **verstoppen zich** erin. De andere Grieken doen alsof ze wegvaren. `[WB p.20-21]`

**Kaartje 3: Een "geschenk"**
**Sinon** blijft achter. Hij liegt tegen de Trojanen: "Het paard is een **geschenk** voor de godin Athena." De Trojanen trekken het paard **de stad in** en vieren feest. 's Nachts tikt Sinon drie keer op de poot van het paard. De soldaten sluipen naar buiten en **openen de poorten**. Het Griekse leger stormt binnen en verovert Troje. Menelaos neemt Helena mee terug naar Griekenland. `[WB p.21-23]`
*Weetje:* Daarom zeggen we nog altijd: **"Pas op voor een Trojaans paard"**: iets wat er mooi uitziet, maar gevaarlijk is. `[EXTRA]`

**Vragen**

```
[order · G12.2] Zet het verhaal in de juiste volgorde.
1. Helena en Paris worden verliefd en vluchten naar Troje.
2. De Grieken vallen Troje tien jaar lang aan.
3. Odysseus bedenkt een plan en laat een houten paard bouwen.
4. De Grieken verstoppen soldaten in het paard en doen alsof ze vertrekken.
5. De Trojanen brengen het paard de stad in.
6. De soldaten sluipen 's nachts uit het paard en openen de poorten.
7. De Grieken veroveren en verwoesten de stad.
8. Menelaos neemt Helena mee terug naar Griekenland.
= Tip: in de quiz telkens 5 opeenvolgende stappen.

[mc · G12.2] Wie bedenkt het plan van het houten paard?
+ Odysseus
- Paris
- Menelaos
- Theseus
= Odysseus is de slimme koning van Ithaka.

[mc · G12.2] Wat zegt Sinon over het paard?
+ dat het een geschenk is voor de godin Athena
- dat het een gewoon speelgoedpaard is
- dat er soldaten in zitten
- dat het van de Romeinen komt
= Sinon liegt, zodat de Trojanen het paard binnenhalen.

[cause · G12.2] Oorzaak en gevolg
- De Trojanen denken dat de oorlog voorbij is. :: Ze vieren feest.
- De wachters aan de poort slapen diep. :: De soldaten sluipen ongezien uit het paard.
- De Griekse soldaten openen de poorten. :: Het Griekse leger stormt de stad binnen.
= Het plan lukt in stappen.

[match · G12.2] Wat betekent het woord?
- de legerdivisie :: een grote groep soldaten die samen vechten
- het gevaarte :: iets heel groots en indrukwekkends
- wantrouwig :: iemand niet helemaal geloven
- de aanvoerder :: de leider van een groep
- plunderen :: spullen stelen tijdens een oorlog
= Die woorden staan in het verhaal.

[match · G12.2] Wie is wie?
- Odysseus :: koning van Ithaka
- Menelaos :: koning van Sparta
- Paris :: prins van Troje
- Helena :: koningin van Sparta
= Troje ligt in het huidige Turkije. [EXTRA]
```

---

### G10 · Les 10 – Hoe de oude Grieken bij ons nog verder leven `id: g10` · blz. 24-26 · `[TOETS]` G10.1

**Kernwoorden:** de filosofie, de filosoof, Socrates, Hippocrates, de geneeskunde, Archimedes, de wetenschap, de wiskunde, het theater, de tragedie, de komedie, het koor, het orchestra, het masker, de Olympische Spelen, Olympia

**Kaartje 1: Socrates, de filosoof** (G10.1)
**Socrates** is een Griekse **filosoof**: iemand die nadenkt over het leven en zich afvraagt wat écht waar is. Socrates stelt heel veel **vragen**. Zijn ideeën: **denk zelf na**, **geloof niet zomaar alles**, en door vragen te stellen begrijp je het beter. `[WB p.24]`
*Vandaag nog:* We stellen vragen om na te gaan of iets echt waar is, bijvoorbeeld of een nieuwsbericht klopt. `[WB p.24]`

**Kaartje 2: Hippocrates, de vader van de geneeskunde** (G10.1)
**Hippocrates** is een Griekse **arts**. Hij heet "de vader van de **geneeskunde**". Zijn ideeën: ziektes komen **niet door magie** en zijn **geen straf van de goden**; **gezond leven** is belangrijk; en dokters moeten mensen **helpen**. `[WB p.24, p.66]`
*Vandaag nog:* Dokters moeten mensen helpen, op hygiëne letten en heel nauwkeurig werken. `[WB p.24]`

**Kaartje 3: Archimedes, wetenschapper en uitvinder** (G10.1)
**Archimedes** is een Griekse **wetenschapper**, **wiskundige** en **uitvinder**. Hij ontdekt waarom dingen **drijven of zinken** (de wet van Archimedes). Hij bedenkt de **schroef van Archimedes**, waarmee je **water omhoog** kunt pompen, en **katrollen** om zware dingen op te tillen. `[WB p.24]`
*Vandaag nog:* Schepen en machines gebruiken zijn ideeën nog altijd. `[WB p.24]`
*Weetje:* Archimedes zou in bad "**Eureka!**" geroepen hebben: "Ik heb het gevonden!" `[EXTRA]`

**Kaartje 4: Het Grieks theater** (G10.1)
De Grieken zijn dol op toneel, muziek en dans. Hun **theaters** worden **tegen een heuvel** gebouwd, in een **halve cirkel**. Het publiek zit op **stenen bankjes**. Door die vorm kan iedereen goed **horen**. Toneelstukken worden gespeeld **ter ere van de goden**. Er zijn **tragedies** (droevige stukken) en **komedies** (grappige stukken). Alle rollen worden door **mannen** gespeeld. `[WB p.25]`
*Extra blok, de delen van het theater:*
- **het podium**: hoogstens 3 acteurs tegelijk, een beetje hoger
- **het orchestra**: het ronde stuk in het midden, waar het **koor** (12 tot 15 spelers) zingt en soms een stuk van het verhaal vertelt
- **het masker**: daaraan zie je welke rol iemand speelt; de mond is groot, zodat je de acteur ook achteraan hoort
- **de toegang**: een letter op je toegangsbewijs toont waar je moet zitten
`[WB p.25]`

**Kaartje 5: Theater toen en nu** (G10.1)
*Extra blok, vergelijking:*
- **Hetzelfde:** een verhoogd podium met acteurs; droevige en grappige stukken; een toegangsbewijs dat zegt waar je zit
- **Anders:** tegen een heuvel, in een halve cirkel; stenen bankjes; ter ere van de goden; alleen mannen spelen; een koor op het orchestra; maskers
`[WB p.25]`

**Kaartje 6: De Olympische Spelen** (G10.1)
De oude Grieken organiseren **om de vier jaar** de **Olympische Spelen** in **Olympia**. De eerste sport is een **hardloopwedstrijd**. Later komen er andere sporten bij: boksen, speerwerpen, verspringen, worstelen, discuswerpen en paardenrennen. De **winnaars** zijn helden. Ze krijgen een **krans van olijfbladeren** en linten om hun armen. Alleen **mannen** mogen meedoen. `[WB p.26]`
*Weetje:* De sporters doen meestal mee **zonder kleren**, zodat ze vrij kunnen bewegen. Bij de **wapenloop** lopen ze juist met hun hele soldatenuitrusting aan. `[WB p.26]`

**Kaartje 7: Olympische Spelen toen en nu** (G10.1)
*Extra blok, vergelijking:*
- **Hetzelfde:** om de vier jaar; verschillende sporten
- **Anders:** altijd in Olympia; sporters zonder kleren; een krans van olijfbladeren in plaats van een medaille; alleen mannen; getrouwde vrouwen mogen meestal niet eens kijken
*Waarom een Griekse uitvinding?* De oude Grieken organiseren de allereerste Olympische Spelen, in Olympia. `[WB p.26]`
*Weetje:* In 1896 begonnen de moderne Olympische Spelen, in Athene. `[EXTRA]`

**Kaartje 8: Wat we nog gebruiken** (G10.1)
Veel ideeën van de Grieken leven nog: **democratie**, **filosofie**, **wetenschap**, **wiskunde**, **geneeskunde**, **theater** en de **Olympische Spelen**. `[WB p.70]`

**Vragen**

```
[mc · G10.1] Wat doet een filosoof?
+ Hij denkt na over het leven en vraagt zich af wat echt waar is.
- Hij bouwt tempels.
- Hij geneest zieken.
- Hij wint de Olympische Spelen.
= Socrates is een bekende Griekse filosoof.

[riddle · G10.1] Wie ben ik? "Ik stel heel veel vragen. Denk zelf na en geloof niet zomaar alles!"
+ Socrates
- Hippocrates
- Archimedes
- Solon
= Socrates zet mensen aan het denken door vragen te stellen.

[riddle · G10.1] Wie ben ik? "Ik ben arts. Ziekte is geen straf van de goden."
+ Hippocrates
- Socrates
- Archimedes
- Zeus
= Hippocrates is de vader van de geneeskunde.

[riddle · G10.1] Wie ben ik? "Ik ontdek waarom dingen drijven of zinken, en ik bedenk een schroef om water op te pompen."
+ Archimedes
- Socrates
- Hippocrates
- Odysseus
= Archimedes is wetenschapper, wiskundige en uitvinder.

[match · G10.1] Hoe leven hun ideeën vandaag nog verder?
- Socrates :: we stellen vragen om na te gaan of iets waar is
- Hippocrates :: dokters moeten mensen helpen
- Archimedes :: schepen en machines gebruiken zijn ideeën
= Hun ideeën zijn meer dan 2000 jaar oud.

[tf · G10.1] Volgens Hippocrates komen ziektes door magie. → niet waar
= Hippocrates zegt: ziekte is geen magie en geen straf van de goden.

[mc · G10.1] Waarom heeft een Grieks theater een halfronde vorm?
+ Zo kan iedereen goed horen wat er op het podium gezegd wordt.
- Zo past het in een tempel.
- Omdat de goden van cirkels houden.
- Zodat het niet regent.
= Het theater wordt tegen een heuvel gebouwd, met stenen bankjes.

[match · G10.1] Wat hoort bij het Griekse theater?
- de tragedie :: een droevig toneelstuk
- de komedie :: een grappig toneelstuk
- het koor :: zingt op het orchestra
- het masker :: toont welke rol een acteur speelt
= Alle rollen worden door mannen gespeeld.

[sort · G10.1] Grieks theater en ons theater: wat is hetzelfde, wat is anders?
bakjes: hetzelfde | anders
- een verhoogd podium met acteurs → hetzelfde
- droevige en grappige stukken → hetzelfde
- je hebt een toegangsbewijs → hetzelfde
- alleen mannen spelen → anders
- de acteurs dragen maskers → anders
- gebouwd tegen een heuvel → anders
- gespeeld ter ere van de goden → anders
= Het Griekse theater lijkt al een beetje op het onze.

[mc · G10.1] Waarom hebben de maskers een heel grote mond?
+ zodat de mensen op de achterste banken de acteurs ook horen
- om veel te kunnen eten
- om de goden bang te maken
- omdat het mode is
= Aan het masker zie je ook meteen welke rol iemand speelt.

[mc · G10.1] Waar worden de Olympische Spelen in het oude Griekenland gehouden?
+ in Olympia
- op de Olympos
- in Rome
- in Sparta
= De goden wonen op de Olympos, maar de Spelen zijn in Olympia.

[mc · G10.1] Wat krijgt een winnaar van de Olympische Spelen?
+ een krans van olijfbladeren en linten
- een gouden medaille
- een auto
- een zak geld
= De winnaars zijn helden.

[mc · G10.1] Wat is de eerste sport op de Olympische Spelen?
+ een hardloopwedstrijd
- voetbal
- zwemmen
- tennis
= Later komen er boksen, speerwerpen, verspringen en worstelen bij.

[sort · G10.1] Olympische Spelen toen en nu: wat is hetzelfde, wat is anders?
bakjes: hetzelfde | anders
- om de vier jaar → hetzelfde
- verschillende sporten → hetzelfde
- altijd in Olympia → anders
- alleen mannen mogen meedoen → anders
- een krans van olijfbladeren → anders
= Bij ons doen vrouwen en mannen mee, en de winnaars krijgen een medaille.

[tf · G10.1] De Olympische Spelen zijn een Griekse uitvinding. → waar
= De oude Grieken hielden de eerste Olympische Spelen, in Olympia.

[mc · G10.1] Welk van deze dingen is GEEN idee van de oude Grieken?
+ de computer
- de democratie
- de Olympische Spelen
- het theater
= Democratie, filosofie, wetenschap, wiskunde, geneeskunde, theater en de Olympische Spelen komen wel van de Grieken.

[sort · G10.1] Wat komt van de oude Grieken?
bakjes: Griekse uitvinding | niet van de Grieken
- de democratie → Griekse uitvinding
- de filosofie → Griekse uitvinding
- de geneeskunde → Griekse uitvinding
- de Olympische Spelen → Griekse uitvinding
- de heirbaan → niet van de Grieken
- het amfitheater → niet van de Grieken
= Heirbanen en amfitheaters zijn Romeins.
```

**Open**

```
[open · G10.1] Noem een Griekse denker. Hoe leven zijn ideeën vandaag nog verder?
model: Hippocrates: dokters moeten mensen helpen. Socrates: we stellen vragen om te weten of iets waar is. Archimedes: schepen en machines gebruiken zijn ideeën.
keys: Socrates, Hippocrates, Archimedes

[open · G10.1] Noem een kenmerk van het Grieks theater en vergelijk met het theater van nu.
model: Bij de Grieken spelen alleen mannen, met maskers, in een theater tegen een heuvel. Nu spelen mannen en vrouwen, meestal zonder maskers en binnen.
keys: mannen, maskers, heuvel

[open · G10.1] Waarom zijn de Olympische Spelen een Griekse uitvinding?
model: De oude Grieken organiseren de eerste Olympische Spelen, om de vier jaar in Olympia.
keys: Grieken, Olympia, vier jaar
```

---

### G11-G12 · Les 11-12 – Griekse goden, kunst en cultuur `id: g12` · blz. 27-29 · `[TOETS]` G12.1 tot G12.4

> Les 11 (infofiche Zeus) is een taalles. Voeg ze toe aan `g12` als `fiche`-oefening (§4.14).

**Kernwoorden:** de god, de godin, de Olympos, onsterfelijk, de mythe, de held, de tempel, het offer, het Parthenon, Athena, de bron, de geschreven bron, de ongeschreven bron, de archeoloog, de historicus, het bewijs

**Kaartje 1: De goden van de Olympos** (G12.1)
De oude Grieken geloven in **veel goden en godinnen**. Elke god heeft een eigen taak, zoals zorgen voor de zee, de natuur of de mensen. De belangrijkste goden wonen volgens de Grieken op de hoogste berg van Griekenland: de **Olympos**. `[WB p.28]`
*Extra blok:* lijstje met de goden uit les 19 `[WB p.43]`: Zeus (oppergod, donder en bliksem), Hera (huwelijk), Poseidon (zee), Athena (wijsheid), Apollo (licht en muziek), Artemis (jacht), Ares (oorlog), Hermes (reizigers en handelaars), Aphrodite (liefde en schoonheid), Demeter (landbouw), Hestia (huis en haard), Hephaistos (smeden).

**Kaartje 2: Goden lijken op mensen** (G12.1)
De Griekse goden lijken een beetje op **mensen**. Ze praten, lachen, maken ruzie en zijn soms jaloers. Maar er is één groot verschil: goden zijn **onsterfelijk**, ze leven voor altijd. Ze zijn ook heel **machtig**: ze kunnen mensen **helpen of straffen**. `[WB p.28]`

**Kaartje 3: Infofiche: Zeus** (G12.1) `[WB p.27]`
- **Familie:** getrouwd met zijn zus, de godin **Hera**
- **Beschermer van:** hij is de **oppergod** en let op de mensen op aarde
- **Voorwerpen:** een **staf** en **bliksems**: hij beïnvloedt het weer en gooit bliksems naar de aarde
- **Meer:** zijn lievelingsdier is de **adelaar**, zijn speciale boom is de **eik**

**Kaartje 4: Tempels en offers** (G12.2)
De Grieken doen er alles aan om hun goden **blij** te maken. Ze bouwen **tempels** op de mooiste plekken. Ze brengen **offers**: wijn, olie, bloemen en soms dieren. Vaak wordt een offer **verbrand**, zodat de rook naar de goden opstijgt. `[WB p.28]`
*Weetje:* De stad **Athene** is genoemd naar de godin **Athena**, de godin van de wijsheid. Voor haar bouwen de Atheners het **Parthenon** op de **Akropolis**. Binnen stond een groot gouden beeld van Athena. `[WB p.28]`

**Kaartje 5: Mythen: verhalen over goden en helden** (G12.2)
De Grieken vertellen verhalen over **goden** en **dappere helden**: **mythen**. Met die verhalen verklaren ze hoe mensen zich gedragen en hoe de wereld ontstaan is. Een mythe heeft een **wijze les**. Voorbeelden: **Theseus en de Minotaurus**, en **het houten paard** van **Odysseus**. `[WB p.13, p.28, p.67]`

**Kaartje 6: Bronnen** (G12.3)
Alles wat ons iets vertelt over het verleden, is een **bron**. Er zijn twee soorten:
- **Geschreven bronnen**: boeken, brieven en andere teksten van lang geleden
- **Ongeschreven bronnen**: potten, gebouwen, munten, botten en beelden
`[WB p.29]`

**Kaartje 7: Archeoloog en historicus** (G12.4)
*Extra blok, vergelijking:*
- **De archeoloog** graaft oude voorwerpen op, werkt vooral met **ongeschreven** bronnen (scherven van potten, sieraden, munten) en zoekt uit waarvoor ze dienden.
- **De historicus** leest oude teksten, werkt vooral met **geschreven** bronnen en probeert te begrijpen wat er vroeger gebeurd is.
**Samen** vergelijken ze bronnen. Als meerdere bronnen hetzelfde vertellen, hebben we een **bewijs**. `[WB p.29]`

**Kaartje 8: Wat bewijst deze bron?** (G12.3)
*Extra blok:* 4 voorbeelden `[WB p.29]`:
- **een munt**: de Grieken drijven handel en betalen met munten
- **een tempel**: ze bouwen indrukwekkende tempels voor hun goden
- **een steen met Griekse letters**: ze hebben een eigen schrift, het Griekse alfabet
- **een vaas met een schildering**: ze schilderen verhalen en het dagelijks leven op vazen
Griekse tempels staan nog in Griekenland, Turkije, Cyprus en Italië. `[WB p.29]`

**Vragen**

```
[mc · G12.1] Waar wonen de Griekse goden volgens de oude Grieken?
+ op de berg Olympos
- in de zee
- in Rome
- op de maan
= De Olympos is de hoogste berg van Griekenland.

[mc · G12.1] Wat is het grote verschil tussen goden en mensen?
+ Goden zijn onsterfelijk: ze leven voor altijd.
- Goden kunnen niet praten.
- Goden maken nooit ruzie.
- Goden zijn kleiner dan mensen.
= Goden lijken op mensen, maar ze sterven nooit.

[mc · G12.1] Wie is de oppergod van de Grieken?
+ Zeus
- Apollo
- Poseidon
- Hermes
= Zeus gooit bliksems en beïnvloedt het weer.

[fiche · G12.1] Infofiche Zeus
- Met wie is Zeus getrouwd? + Hera - Athena - Aphrodite
- Welke voorwerpen horen bij Zeus? + een staf en bliksems - een drietand - een boog en pijlen
- Wat is zijn lievelingsdier? + de adelaar - de uil - de pauw
- Wat is zijn speciale boom? + de eik - de olijfboom - de den
= Nu ken je Zeus goed!

[match · G12.1] Welke god hoort bij welke taak?
- Zeus :: oppergod, donder en bliksem
- Poseidon :: de zee
- Athena :: de wijsheid
- Hera :: het huwelijk
= Elke god heeft een eigen taak.

[mc · G12.2] Waarom bouwen de Grieken tempels?
+ om hun goden te eren en blij te maken
- om er zelf in te wonen
- om er te sporten
- om er graan te bewaren
= Ze brengen er ook offers, zoals wijn, olie en bloemen.

[mc · G12.2] Waarom verbranden de Grieken soms een offer?
+ zodat de rook opstijgt naar de goden
- omdat het koud is
- om eten te koken
- om licht te maken in de nacht
= Zo hopen ze de goden blij te maken.

[mc · G12.2] Naar welke godin is de stad Athene genoemd?
+ Athena
- Hera
- Aphrodite
- Artemis
= Voor Athena bouwen de Atheners het Parthenon.

[mc · G12.2] Wat is een mythe?
+ een oud verhaal over goden en helden, met een wijze les
- een soort tempel
- een Griekse munt
- een sport op de Olympische Spelen
= Theseus en de Minotaurus is een bekende mythe.

[tf · G12.2] Het geloof in goden leidt tot tempels én tot verhalen over goden en helden. → waar
= Tempels en mythen bestaan dankzij dat geloof.

[sort · G12.3] Geschreven of ongeschreven bron?
bakjes: geschreven | ongeschreven
- een oud boek → geschreven
- een brief van lang geleden → geschreven
- een steen met Griekse letters → geschreven
- een pot van aardewerk → ongeschreven
- een tempel → ongeschreven
- een munt → ongeschreven
- een beeld → ongeschreven
- een bot → ongeschreven
= Een geschreven bron heeft tekst. Een ongeschreven bron niet.

[source · G12.3] Bron: een munt uit het oude Griekenland
soort: ongeschreven
+ De Grieken drijven handel en betalen met munten.
- De Grieken hebben geen geld.
- De Grieken eten munten.
= Een munt is een ongeschreven bron.

[source · G12.3] Bron: een vaas met een schildering van een held
soort: ongeschreven
+ De Grieken schilderen verhalen op vazen.
- De Grieken kunnen niet tekenen.
- De Grieken drinken geen water.
= Op aardewerk staan verhalen over goden, oorlogen en het dagelijks leven.

[source · G12.3] Bron: een steen met Griekse letters
soort: geschreven
+ De Grieken hebben een eigen schrift.
- De Grieken spreken Nederlands.
- De Grieken schrijven met een balpen.
= Er staat tekst op, dus het is een geschreven bron.

[mc · G12.4] Wat doet een archeoloog?
+ Hij graaft oude voorwerpen op en zoekt uit waarvoor ze dienden.
- Hij maakt nieuwe wetten.
- Hij geneest zieken.
- Hij bouwt tempels.
= Een archeoloog werkt vooral met ongeschreven bronnen.

[mc · G12.4] Wat doet een historicus?
+ Hij leest oude teksten om te begrijpen wat er vroeger gebeurd is.
- Hij onderzoekt vulkanen.
- Hij speelt toneel.
- Hij traint voor de Olympische Spelen.
= Een historicus werkt vooral met geschreven bronnen.

[sort · G12.4] Archeoloog of historicus?
bakjes: archeoloog | historicus
- graaft in de grond → archeoloog
- vindt scherven van potten → archeoloog
- leest oude teksten → historicus
- werkt vooral met geschreven bronnen → historicus
= Samen vergelijken ze bronnen en zoeken ze bewijs.

[mc · G12.4] Wanneer spreken historici en archeologen van een bewijs?
+ als meerdere bronnen hetzelfde vertellen
- als één persoon het zegt
- als het in een droom gebeurt
- als het op tv komt
= Eén bron is niet altijd genoeg.
```

**Open**

```
[open · G12.2] Leg uit waarom de Grieken tempels bouwen.
model: De Grieken bouwen tempels om hun goden te eren en blij te maken. Ze brengen er offers, zoals wijn, olie en bloemen.
keys: goden, eren, blij maken, offers

[open · G12.4] Wat doen een archeoloog en een historicus? Wat is het verschil?
model: Een archeoloog graaft voorwerpen op en werkt vooral met ongeschreven bronnen. Een historicus leest oude teksten en werkt vooral met geschreven bronnen.
keys: graaft, ongeschreven, teksten, geschreven
```

---

## 6. Leerstof per les: de Romeinen

### R15 · Les 15 – Welkom bij de Romeinen `id: l15` · blz. 31-34 · `[TOETS]` R15.1, R15.2

**Kernwoorden:** het Romeinse Rijk, het wereldrijk, de stadstaat Rome, de Tiber, het leger, veroveren, het imperialisme, de legende, Romulus en Remus, de historicus, de woonkazerne, de villa, het mozaïek, het badhuis

**Kaartje 1: Een groot en machtig rijk** (R15.1)
Ongeveer **2000 jaar geleden** zijn de **Romeinen** een van de machtigste volken ter wereld. Ze heersen over grote delen van **West-Europa**, de **Balkan**, het **Midden-Oosten**, **Noord-Afrika** en het gebied rond de **Middellandse Zee**. Ook ons land hoort erbij. `[WB p.31]`

**Kaartje 2: Van dorp tot wereldrijk** (R15.1)
In het midden van het rijk ligt **Rome**. Eerst is Rome een klein **landbouwdorp** op **zeven heuvels** in Italië. Het wordt een **stadstaat**. Met een **sterk en goed georganiseerd leger** verovert Rome steeds meer gebieden. De mensen daar moeten naar de Romeinen luisteren. Zo groeit het Romeinse Rijk uit tot een **wereldrijk**. Gebieden veroveren om je rijk groter te maken noemen we **imperialisme**. `[WB p.31]`
*Extra blok, stappen:* `landbouwdorp → stadstaat Rome → sterk leger verovert gebieden → wereldrijk`

**Kaartje 3: De legende van Romulus en Remus** (R15.1)
Een **legende** is een oud verhaal dat lang wordt doorverteld. In een mandje op de rivier de **Tiber** drijven twee baby's: **Romulus** en **Remus**. Een **wolvin** vindt hen en geeft hen melk. Later zorgen een herder en zijn vrouw voor de jongens. Als ze groot zijn, willen de broers een stad bouwen. Maar ze krijgen ruzie, en Remus sterft. Romulus wordt de leider en noemt de stad naar zichzelf: **Rome**. `[WB p.32]`

**Kaartje 4: Wat zeggen historici?** (R15.1)
**Historici** (mensen die de geschiedenis onderzoeken) weten iets anders. Rome begon als een groep **kleine boerendorpjes** langs de Tiber. Die dorpjes groeiden langzaam naar elkaar toe en werden **één stad**. `[WB p.32]`
*Extra blok, vergelijking:*
- **Legende:** Romulus bouwt de stad Rome.
- **Historici:** kleine boerendorpjes groeien samen tot één stad.
*Weetje:* De Romeinse schrijver **Titus Livius** schreef de legende ongeveer 2000 jaar geleden op. Dat verhaal is een **geschreven bron**. In 2007 vonden archeologen in Rome een grot met mozaïeken en schelpen. Die bewijst niet dat Romulus en Remus er woonden, wel dat het een belangrijke plek was. `[WB p.32]`

**Kaartje 5: Wonen als een arme Romein** (R15.2)
De meeste Romeinen in de stad wonen in een **woonkazerne**: een soort appartementsgebouw boven winkels en snackbars. Ze hebben maar **twee kleine kamertjes**. Er is **geen stromend water**, **geen verwarming**, **geen toilet** en **geen keuken**. Koken is te gevaarlijk in de houten huizen. Daarom **eten ze buitenshuis**. Water halen ze aan een **fontein** in de stad. `[WB p.33]`
*Weetje:* In de **openbare toiletten** zitten soms twintig mensen naast elkaar, en ze vertellen elkaar het laatste nieuws. In plaats van wc-papier gebruiken ze een **spons aan een stok**! `[WB p.33]`

**Kaartje 6: Wonen als een rijke Romein** (R15.2)
Rijke Romeinen wonen in een grote **villa**, met dakpannen en een grote **binnentuin**. Er is een **wc**, **stromend water**, een **keuken** en een **eetkamer**. Iedereen heeft een eigen slaapkamer. In de ramen zit **glas**, en er is **verwarming**, soms zelfs vloerverwarming. Op de muren staan kleurrijke **schilderingen**. De vloer is een **mozaïek** van duizenden kleine steentjes. De **slaafgemaakten** van de familie wonen mee in de villa. `[WB p.33]`
*Extra blok, vergelijking (5 verschillen):*

| Arme Romein | Rijke Romein |
|---|---|
| woonkazerne | villa |
| geen stromend water | wel stromend water |
| geen toilet | wel een toilet |
| geen keuken | wel een keuken |
| eet buitenshuis | eet in de eetkamer |

**Kaartje 7: Naar het badhuis** (R15.2)
In de meeste huizen is er **geen bad**. Daarom gaan de Romeinen naar een **openbaar badhuis**. Sommige zijn zo groot dat er duizenden mensen in kunnen. Ze wassen zich, praten, sporten en spelen er spelletjes. Er is een **koud** dompelbad en een **heel heet** bad met stoom. Zeep is heel duur. Daarom smeren ze zich in met **olijfolie en zand**, en schrapen ze dat eraf met een metalen **krabbertje**. `[WB p.34]`

**Kaartje 8: Een kind in Rome** (R15.2)
*Extra blok, 3 vakjes:*
- **Rijke jongen:** leert **rekenen, lezen en schrijven**, in het Grieks en het Latijn; speelt spelletjes en leert muziek.
- **Arme jongen:** gaat **niet naar school**; helpt zijn **vader** met zijn werk.
- **Meisje:** helpt haar **moeder** in het huishouden; leert **koken en weven**.
`[WB p.34]`

**Vragen**

```
[mc · R15.1] Hoe lang geleden zijn de Romeinen een van de machtigste volken ter wereld?
+ ongeveer 2000 jaar geleden
- ongeveer 20 jaar geleden
- ongeveer 200 jaar geleden
- ongeveer 20 000 jaar geleden
= De Grieken waren op hun hoogtepunt nog wat eerder, zo'n 2500 jaar geleden.

[mc · R15.1] Hoe kunnen de Romeinen hun rijk zo groot maken?
+ met een sterk en goed georganiseerd leger
- door alles te kopen
- door heel vriendelijk te vragen
- met vliegtuigen
= Ze veroveren gebied na gebied.

[order · R15.1] Hoe groeit Rome? Zet in volgorde.
1. Rome is een klein landbouwdorp op zeven heuvels.
2. Rome wordt een stadstaat.
3. Het leger verovert steeds meer gebieden.
4. Het Romeinse Rijk wordt een wereldrijk.
= Gebieden veroveren om je rijk groter te maken noemen we imperialisme.

[mc · R15.1] Hoe noemen we het veroveren van gebieden om een rijk groter te maken?
+ imperialisme
- democratie
- filosofie
- landbouw
= Het Romeinse Rijk groeit door imperialisme.

[tf · R15.1] Ook het gebied waar België nu ligt, hoort bij het Romeinse Rijk. → waar
= Het Romeinse Rijk is heel groot: van Europa tot Afrika en het Midden-Oosten.

[sort · R15.1] Legende of historici?
bakjes: legende | historici
- Een wolvin zorgt voor de baby's Romulus en Remus. → legende
- Romulus bouwt de stad en noemt ze Rome. → legende
- Kleine boerendorpjes groeien samen tot één stad. → historici
= Een legende is een oud verhaal. Historici onderzoeken wat echt gebeurd is.

[mc · R15.1] Waar komt de naam Rome vandaan, volgens de legende?
+ van Romulus
- van Remus
- van de rivier de Tiber
- van een Griekse god
= Romulus wordt de leider van de nieuwe stad.

[order · R15.1] Zet de legende in de juiste volgorde.
1. Twee baby's drijven in een mandje op de Tiber.
2. Een wolvin geeft hen melk.
3. Een herder en zijn vrouw zorgen voor de jongens.
4. De broers krijgen ruzie over hun nieuwe stad.
5. Romulus noemt de stad Rome.
= Het verhaal wordt al eeuwen doorverteld.

[mc · R15.1] Waarom is het verhaal van Titus Livius een bron?
+ Het is een geschreven tekst van lang geleden.
- Het is een pot van klei.
- Het is een munt.
- Het is een tempel.
= Een tekst van lang geleden is een geschreven bron.

[sort · R15.2] Arme of rijke Romein?
bakjes: arme Romein | rijke Romein
- woont in een woonkazerne → arme Romein
- woont in een villa → rijke Romein
- heeft geen keuken en eet buitenshuis → arme Romein
- heeft een mozaïek op de vloer → rijke Romein
- heeft geen stromend water → arme Romein
- heeft verwarming en glas in de ramen → rijke Romein
= Het leven van een rijke en een arme Romein ziet er heel anders uit.

[mc · R15.2] Waarom hebben arme Romeinen geen keuken?
+ Koken is te gevaarlijk in de houten huizen die dicht bij elkaar staan.
- Ze houden niet van eten.
- Keukens bestaan nog niet.
- De keizer verbiedt het.
= Daarom eten ze meestal buitenshuis.

[mc · R15.2] Waar wassen de meeste Romeinen zich?
+ in een openbaar badhuis
- in hun eigen badkamer
- in de rivier de Tiber
- in de tempel
= In het badhuis praten, sporten en spelen ze ook.

[mc · R15.2] Waarmee maken de Romeinen zich proper in het badhuis?
+ met olijfolie en zand, en een metalen krabbertje
- met dure zeep
- met douchegel
- met melk
= Zeep is heel duur in de Romeinse tijd.

[sort · R15.2] Wie zegt dit?
bakjes: rijke jongen | arme jongen | meisje
- Ik leer rekenen, lezen en schrijven in het Grieks en Latijn. → rijke jongen
- Ik speel spelletjes en leer muziek. → rijke jongen
- Ik help mijn vader met zijn werk. → arme jongen
- Ik ga niet naar school. → arme jongen
- Ik help mijn moeder in het huishouden. → meisje
- Ik leer koken en weven. → meisje
= Alleen kinderen van rijke ouders gaan naar school.

[tf · R15.2] Alle Romeinse kinderen gaan naar school. → niet waar
= Arme jongens helpen hun vader, en meisjes leren het huishouden.
```

**Open**

```
[open · R15.1] Vertel hoe Rome uitgroeit van een stadstaat tot een wereldrijk.
model: Rome is eerst een klein dorp en daarna een stadstaat. Met een sterk leger verovert Rome steeds meer gebieden. Zo wordt het een wereldrijk.
keys: dorp, stadstaat, sterk leger, veroveren, wereldrijk

[open · R15.2] Vergelijk het leven van een rijke en een arme Romein. Hoe zien hun huizen eruit?
model: Een rijke Romein woont in een villa met een tuin, water, een toilet, een keuken en verwarming. Een arme Romein woont in een woonkazerne met twee kleine kamertjes, zonder water, toilet of keuken.
keys: villa, woonkazerne, water, toilet, keuken

[open · R15.2] Vergelijk het leven van een Romeinse jongen en een Romeins meisje.
model: Een rijke jongen gaat naar school en leert lezen, schrijven en rekenen. Een meisje helpt haar moeder in het huishouden en leert koken en weven.
keys: school, huishouden, koken, weven

[open · R15.2] Wat vind jij: zijn de Romeinen propere mensen of niet? Waarom?
model: Er is geen fout antwoord, als je het uitlegt met info uit de tekst. Bijvoorbeeld: Ja, want ze gaan vaak naar het badhuis. Of: Nee, want ze gebruiken geen zeep en delen een spons.
keys: (geen; geen score)
```

---

### R17 · Les 17 – Belangrijke Romeinen `id: l17` · blz. 35-38 · `[TAAL]`, ondersteunt R18.2, R20.3, R20.4, R20.5

**Kernwoorden:** de generaal, heersen, de strijd, het bestuur, de regering, de limes, de burger, officieel, de dictator, de keizer, Pax Romana, de sokkel

**Kaartje 1: "Avé! Ik ben Julius Caesar."** (R20.3)
Ik ben een Romeinse **generaal** en leider. Met mijn soldaten trek ik naar **Gallië**: het gebied waar nu **Frankrijk en België** liggen. Daar wonen de **Kelten**. De oorlog is lang en zwaar, maar wij **winnen**. Gallië wordt een deel van het Romeinse Rijk. Daardoor word ik heel **populair en machtig**. Maar sommige belangrijke mannen zijn bang dat ik **alleen wil heersen**. In het jaar **44 voor onze tijd** wordt Caesar vermoord. Daarna komt er veel onrust en oorlog in Rome. `[WB p.35]`
*Weetje:* Later wordt de naam **"Caesar"** gebruikt als titel voor keizers. `[WB p.35]`

**Kaartje 2: "Avé! Ik ben Augustus."** (R20.4, R20.5)
Julius Caesar is mijn **oom**. Na zijn dood is er veel ruzie: verschillende leiders willen de macht. Ik win, en 17 jaar na de dood van mijn oom word ik de **eerste keizer** van het Romeinse Rijk. Nu is er **één leider** voor het hele rijk. Ik zorg voor rust en orde: een lange periode van vrede, de **Pax Romana** (Romeinse vrede). `[WB p.36]`
*Extra blok, "Waarom vinden veel mensen Augustus een goede keizer?":*
- hij laat **wegen, tempels en theaters** bouwen
- hij betaalt de **lonen van soldaten**
- hij koopt **graan** voor de gewone mensen, met zijn eigen geld
- hij laat de **limes** (de grenzen) bewaken
*Weetje:* De maand **augustus** is genoemd naar keizer Augustus. `[WB p.36]`

**Kaartje 3: "Avé! Ik ben Cornelia Africana."** (R18.2)
Ik groei op in een **rijke, belangrijke familie**. Mijn vader is een bekende **generaal**. Ik krijg een **goede opleiding**: ik leer lezen, schrijven en nadenken. Dat is bijzonder, want de meeste meisjes krijgen dat niet. Ik krijg **twaalf kinderen**, maar veel van hen sterven jong, en ook mijn man sterft vroeg. Ik **hertrouw nooit** en voed mijn kinderen **alleen** op. Mijn zonen leren dat ze ook aan **arme burgers** moeten denken. Later worden zij belangrijke leiders. `[WB p.37]`

**Kaartje 4: Waarom is Cornelia bijzonder?** (R18.2)
- Ze krijgt een **goede opleiding**, en dat is zeldzaam voor een meisje.
- Ze voedt haar kinderen **alleen** op, na de dood van haar man.
- Ze heeft geen officiële macht, maar ze heeft toch **invloed**, door **brieven** te schrijven en met belangrijke mensen te **praten**.
- Na haar dood krijgt ze een **standbeeld**. Dat is heel uitzonderlijk voor een vrouw.
`[WB p.37]`
*Weetje:* Het Romeinse beeld zelf is verdwenen. Alleen de **sokkel** (de steen waarop het stond) bestaat nog. Die steen is een **bron**: hij bewijst dat Cornelia een belangrijke vrouw was. `[WB p.37-38]`
*Weetje:* Volgens een oud verhaal wees Cornelia naar haar kinderen en zei ze: "Dit zijn mijn juwelen." `[EXTRA]`

**Vragen**

```
[mc · R20.3] Welk gebied verovert Julius Caesar?
+ Gallië, waar nu Frankrijk en België liggen
- Egypte
- Griekenland
- Carthago
= In Gallië wonen de Kelten.

[mc · R20.3] Waarom zijn sommige Romeinen bang voor Julius Caesar?
+ Ze denken dat hij alleen wil heersen.
- Hij is heel klein.
- Hij spreekt geen Latijn.
- Hij houdt niet van badhuizen.
= Caesar wordt heel populair en machtig.

[cause · R20.3] Oorzaak en gevolg
- Julius Caesar wil meer en meer macht. :: Julius Caesar wordt vermoord.
- Julius Caesar wordt vermoord. :: Er komt onrust in Rome en er ontstaat oorlog.
= Dat gebeurt in het jaar 44 voor onze tijd.

[mc · R20.4] Wie is de eerste keizer van het Romeinse Rijk?
+ Augustus
- Julius Caesar
- Hannibal
- Romulus
= Let op: Julius Caesar is een generaal en dictator, maar geen keizer.

[mc · R20.5] Wat betekent Pax Romana?
+ Romeinse vrede
- Romeinse soldaat
- Romeinse munt
- Romeinse weg
= Onder Augustus begint een lange periode van vrede.

[sort · R20.4] Waarom vinden veel mensen Augustus een goede keizer?
bakjes: klopt | klopt niet
- Hij bouwt wegen, tempels en theaters. → klopt
- Hij bewaakt de grenzen van het rijk. → klopt
- Hij koopt graan voor het volk. → klopt
- Hij betaalt de lonen van soldaten. → klopt
- Hij voert heel veel oorlog. → klopt niet
- Hij geeft geld aan de rijken. → klopt niet
= Augustus zorgt voor rust, orde en vrede.

[meaning · R20.4] "Ik ben zo rijk dat ik de lonen van duizenden soldaten betaal." Wat betekent "rijk" hier?
+ veel geld hebben
- een groot gebied
= In "het Romeinse Rijk" betekent rijk juist: een groot gebied.

[meaning · R20.4] "Het rijk heeft geen geld om graan te kopen." Wat betekent "rijk" hier?
+ een groot gebied (het Romeinse Rijk)
- veel geld hebben
= Hier gaat het over het land, niet over iemand met veel geld.

[mc · R18.2] Waarom is Cornelia Africana een bijzondere vrouw?
+ Ze krijgt een goede opleiding, voedt haar kinderen alleen op en krijgt een standbeeld.
- Ze is de eerste keizerin.
- Ze wint de Olympische Spelen.
- Ze verovert Gallië.
= Een standbeeld voor een vrouw is in die tijd heel uitzonderlijk.

[tf · R18.2] De meeste meisjes in Rome krijgen een uitgebreide opleiding. → niet waar
= Daarom is het zo bijzonder dat Cornelia goed opgeleid is.

[source · R18.2] Bron: een stenen sokkel in Rome, waarop ooit het standbeeld van Cornelia stond
soort: ongeschreven (er staat ook tekst op, maar het is vooral een voorwerp)
+ Cornelia Africana was een belangrijke vrouw.
- Cornelia was een keizerin.
- Cornelia woonde in Griekenland.
= Het beeld is verdwenen, maar de sokkel is een bewijs.
NB: laat de vraag "geschreven of ongeschreven?" hier weg (de sokkel heeft een opschrift). Toon enkel stap 2.

[riddle · R18.2] Wie ben ik? "Ik ben een Romeinse vrouw en moeder van beroemde zonen. Ik ben bekend om mijn wijsheid en opvoeding."
+ Cornelia Africana
- Helena
- Athena
- Ariadne
= Cornelia voedt haar zonen op om ook aan arme burgers te denken.

[match · R20.4] Wat betekent het woord?
- de generaal :: de baas in het leger
- heersen :: de macht hebben, de baas zijn
- de strijd :: een gevecht, soms tussen legers
- de limes :: de grenzen van het Romeinse Rijk
- de burger :: een inwoner van een land, stad of staat
= Die woorden staan in de teksten over Caesar, Augustus en Cornelia.

[match · R20.4] Wat betekent het woord?
- het bestuur :: het geven van leiding
- de regering :: de belangrijkste leiders die beslissen
- officieel :: volgens de regels, goedgekeurd door de leiders
= Ook deze woorden staan in de teksten.
```

**Open**

```
[open · R18.2] Welke vraag zou jij stellen aan Julius Caesar, Augustus of Cornelia?
model: Bijvoorbeeld: "Caesar, waarom wilde je zoveel gebieden veroveren?" of "Cornelia, wat leerden je kinderen van jou?"
keys: (geen; geen score)
```

---

### R18 · Les 18 – Leven in het Romeinse Rijk `id: l18` · blz. 39-42 · `[TOETS]` R18.1 tot R18.5

**Kernwoorden:** de standenmaatschappij, de stand, vrij zijn, de rechten, de plichten, de slaafgemaakte, de slavenmarkt, de meester, de landbouw, de tarwe, de ploeg, het gewas, de tempel, het amfitheater, de gladiator, het badhuis, het aquaduct, de weg, de brug, het beton, de Romeinse cijfers

**Kaartje 1: Een standenmaatschappij** (R18.1)
In het Romeinse Rijk is **niet iedereen gelijk**. De mensen leven in verschillende groepen of **standen**. Niet iedereen heeft dezelfde **rechten**. Zo'n samenleving heet een **standenmaatschappij**. `[WB p.39]`
*Extra blok:* piramide, van veel rechten naar geen rechten: **de keizer → rijke burgers → arme mensen → slaafgemaakten** `[WB p.39]`

**Kaartje 2: Mannen en vrouwen** (R18.1)
- **Rijke mannen** hebben de meeste macht en nemen belangrijke beslissingen.
- **Arme mannen** zijn ook **vrij**, maar ze moeten hard werken, als **soldaat**, **handelaar** of **boer**.
- **Vrouwen** hebben **minder rechten** dan mannen. Rijke vrouwen kunnen behoorlijk vrij zijn, zeker als hun man gestorven is. Sommigen hebben een eigen zaak of zijn vroedvrouw, kapster of dokter. De meeste vrouwen zijn **arm** en zorgen voor het **huishouden** en de **kinderen**.
`[WB p.39]`
**Vrij zijn** betekent: je mag zelf beslissen over je leven. Vrij zijn: rijke mannen en vrouwen en arme mannen. **Slaafgemaakten zijn niet vrij.** `[WB p.40]`

**Kaartje 3: Rechten en plichten** (R18.1)
*Extra blok:* 4 vakjes (component `groups`):

| Groep | Vrij? | Mag | Moet |
|---|---|---|---|
| Rijke man (burger) | ja | belangrijke beslissingen nemen | het rijk mee besturen |
| Arme man | ja | zelf beslissen over zijn leven | hard werken als soldaat, handelaar of boer |
| Vrouw | ja | soms een eigen zaak hebben | meestal zorgen voor het huishouden en de kinderen |
| Slaafgemaakte | nee | niets zelf beslissen | hard werken voor de meester |

`[WB p.39-40]` *(De leertip vraagt "rechten en plichten". Het werkboek beschrijft vooral wat elke groep doet of moet doen. Houd het bij deze punten.)*

**Kaartje 4: Slaafgemaakten** (R18.3)
Ongeveer **4 op de 10** mensen in het Romeinse Rijk zijn **slaafgemaakten**. Ze zijn **niet vrij**. Ze worden verkocht op een **slavenmarkt** en moeten hard werken voor hun **meester**. Iemand wordt op **twee manieren** slaafgemaakt:
1. Je wordt **geboren** als kind van slaafgemaakte ouders.
2. Je wordt **gevangengenomen**, bijvoorbeeld door het Romeinse leger tijdens een **oorlog**.
`[WB p.39-40]`

**Kaartje 5: "Geluk" of "pech"** (R18.3)
*Extra blok, twee kolommen:*
- **"Geluk":** werken in het huis van een vrije burger, als **kok**, **schoonmaker** of **leraar** voor de kinderen.
- **"Pech":** **zwaar of gevaarlijk werk**: op het land, in mijnen, of als gladiator.
De aanhalingstekens staan er omdat het voor niemand echt geluk is om slaafgemaakt te zijn. `[WB p.39-40, p.42]`

**Kaartje 6: Landbouw: eten voor het hele rijk** (R18.4)
**Landbouw** is heel belangrijk. De meeste mensen wonen op het **platteland** en werken op het land. Het belangrijkste gewas is **tarwe**, want **brood** wordt elke dag gegeten. Verder kweken de Romeinen **druiven** en **olijven**. Daarvan maken ze **wijn** en **olijfolie**. Ze gebruiken die zelf en **verkopen** ze op de markt. `[WB p.40]`

**Kaartje 7: Waarom zoveel voedsel?** (R18.3, R18.4)
Twee redenen:
1. Op de grote stukken land van rijke Romeinen doen **slaafgemaakten** het zwaarste werk: zaaien, oogsten, dieren verzorgen, kaas, wijn en olijfolie maken.
2. De **ploeg**, getrokken door **ossen**, maakt het werk sneller en makkelijker.
`[WB p.40-41]`
*Extra blok, schema:* `landbouw → voedsel (de productie groeit) + handel (producten worden verkocht) → genoeg eten voor de steden en het leger → het rijk kan groeien` `[WB p.41]`

**Kaartje 8: Romeinse bouwwerken** (R18.5)
Veel Romeinse gebouwen staan na 2000 jaar nog overeind. Overal waar de Romeinen gebieden veroveren, bouwen ze **steden**, met:
- **tempels**: om de goden te vereren
- **amfitheaters**: om het volk te vermaken
- **villa's**: voor de rijken
- **flatgebouwen (woonkazernes)**: voor de armen
- een **badhuis**: in elke stad, om je te wassen en te ontspannen
Ze zijn ook knap in **techniek**. Ze bouwen **aquaducten** om water naar de stad te brengen, en ze leggen **wegen** en **bruggen** aan die we soms nu nog gebruiken. `[WB p.41]`
*Weetje:* Een Romeins aquaduct in Spanje werd tot in de vorige eeuw nog gebruikt! `[WB p.41]`

**Kaartje 9: Waarvoor dient het?** (R18.5)
- **Het amfitheater:** een groot, rond gebouw met zitplaatsen rond de **arena**. Daar kijken de Romeinen naar **gladiatoren** die vechten tegen elkaar of tegen wilde dieren. Veel gladiatoren zijn slaafgemaakten, criminelen of krijgsgevangenen.
- **De tempel:** een heilig gebouw. De Romeinen bidden er, brengen **offers** en vragen de goden om hulp, geluk of bescherming.
- **Het badhuis:** om je te wassen, te ontspannen, vrienden te ontmoeten en te sporten, met warme en koude baden.
- **Het aquaduct:** een lange **waterbrug** die water van bronnen buiten de stad naar de stad brengt, om te drinken, je te wassen en de badhuizen te vullen.
`[WB p.42]`

**Kaartje 10: Beton, een geniale uitvinding** (R18.5)
De Romeinen bedenken **beton**. Het **cement** dat ze daarvoor nodig hebben, maken ze door **vulkanische as** te mengen met **puin**. Met beton maken ze hun gebouwen sterker, met **zuilen**, **bogen** en **koepels**. `[WB p.42]`

**Kaartje 11: Ideeën die we nog gebruiken** (R18.5)
- **wegen** en **bruggen**
- **beton**
- **geld**: munten om mee te betalen
- **Romeinse cijfers**: getallen geschreven met hoofdletters. Je ziet ze nog op gebouwen, klokken en oude stenen.
`[WB p.41, p.70]`
*Extra blok:* I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Link naar het spel Romeinse cijfers (§4.12).

**Vragen**

```
[mc · R18.1] Wat is een standenmaatschappij?
+ een samenleving waarin mensen in groepen verdeeld zijn en niet iedereen dezelfde rechten heeft
- een samenleving waarin iedereen gelijk is
- een stad met veel trappen
- een groep soldaten
= Het Romeinse Rijk is een standenmaatschappij.

[pyramid · R18.1] Bouw de piramide van het Romeinse Rijk.
1. de keizer
2. rijke burgers
3. arme mensen
4. slaafgemaakten
= Bovenaan veel rechten, onderaan geen rechten.

[mc · R18.1] Wat betekent "vrij zijn"?
+ zelf mogen beslissen over je leven
- niets moeten betalen
- altijd vakantie hebben
- in een villa wonen
= Slaafgemaakten zijn niet vrij.

[sort · R18.1] Wie is vrij in de Romeinse samenleving?
bakjes: vrij | niet vrij
- een rijke man → vrij
- een arme man → vrij
- een rijke vrouw → vrij
- een slaafgemaakte → niet vrij
= Arme mannen zijn vrij, maar moeten wel hard werken.

[mc · R18.1] Welk werk doen arme Romeinse mannen bijvoorbeeld?
+ soldaat, handelaar of boer
- keizer
- generaal
- senator
= Ze zijn vrij, maar ze moeten hard werken.

[tf · R18.1] Vrouwen hebben in het Romeinse Rijk evenveel rechten als mannen. → niet waar
= Vrouwen hebben minder rechten. De meeste zorgen voor het huishouden en de kinderen.

[mc · R18.3] Hoeveel mensen in het Romeinse Rijk zijn slaafgemaakt?
+ ongeveer 4 op de 10
- bijna niemand
- 1 op de 100
- iedereen
= Dat zijn heel veel mensen.

[mc · R18.3] Op welke twee manieren word je slaafgemaakt?
+ als je ouders slaafgemaakt zijn, of als je gevangengenomen wordt in een oorlog
- als je te laat komt, of als je niet kunt zwemmen
- als je arm bent, of als je een meisje bent
- als je in Gallië woont, of als je Grieks spreekt
= Slaafgemaakten worden verkocht op een slavenmarkt.

[sort · R18.3] Werk van slaafgemaakten: "geluk" of "pech"?
bakjes: "geluk" | "pech"
- kok in het huis van een rijke familie → "geluk"
- leraar voor de kinderen → "geluk"
- zwaar werk op het land → "pech"
- werken in een mijn → "pech"
- vechten als gladiator → "pech"
= Niemand kiest ervoor om slaafgemaakt te zijn.

[mc · R18.3] Hoe maken slaafgemaakten het Romeinse Rijk groter en sterker?
+ Ze doen het zwaarste werk, waardoor er genoeg voedsel en rijkdom is.
- Ze kiezen de keizer.
- Ze maken de wetten.
- Ze betalen veel belastingen.
= Zonder hun werk is er niet genoeg voedsel voor de steden en het leger.

[mc · R18.4] Wat is het belangrijkste gewas van de Romeinen?
+ tarwe, voor brood
- rijst
- aardappelen
- maïs
= Brood wordt elke dag gegeten.

[match · R18.4] Wat maken de Romeinen ervan?
- tarwe :: brood
- druiven :: wijn
- olijven :: olijfolie
= Ze gebruiken het zelf en verkopen het op de markt.

[mc · R18.4] Welk werktuig maakt het werk op het land sneller?
+ een ploeg, getrokken door ossen
- een tractor
- een computer
- een fiets
= Zo kunnen boeren meer land bewerken in minder tijd.

[order · R18.4] Waarom is landbouw zo belangrijk? Zet in volgorde.
1. Er is landbouw.
2. Er komt meer voedsel, en producten worden verkocht.
3. Er is genoeg eten voor de steden en het leger.
4. Het Romeinse Rijk kan groeien en sterker worden.
= Landbouw zorgt voor voedsel en handel.

[open-mc · R18.4] Geef twee redenen waarom de Romeinen zoveel voedsel kunnen maken. (mc met 2 juiste antwoorden; kies er twee)
+ Veel slaafgemaakten doen het zware werk.
+ De ploeg maakt het werk sneller en makkelijker.
- Het regent er elke dag.
- De goden laten eten uit de lucht vallen.
= Twee juiste antwoorden. NB voor Cursor: implementeer als `mc` met `multi:true`, juist = beide aangeduid.

[match · R18.5] Welk bouwwerk dient waarvoor?
- het amfitheater :: kijken naar gladiatoren
- de tempel :: de goden vereren en offers brengen
- het badhuis :: je wassen en ontspannen
- het aquaduct :: water naar de stad brengen
= Veel van die bouwwerken staan er nu nog.

[mc · R18.5] Wat is een aquaduct?
+ een lange waterbrug die water naar de stad brengt
- een badkuip
- een rond theater
- een soort tempel
= Zo hebben de Romeinen altijd vers water.

[mc · R18.5] Wie zijn gladiatoren?
+ vechters in het amfitheater, vaak slaafgemaakten, criminelen of krijgsgevangenen
- priesters in de tempel
- boeren op het land
- leraren voor rijke kinderen
= Het publiek kijkt en juicht.

[mc · R18.5] Waarmee maken de Romeinen het cement voor beton?
+ vulkanische as gemengd met puin
- suiker en water
- klei en melk
- zand en olijfolie
= Met beton kunnen ze bogen, zuilen en koepels bouwen.

[sort · R18.5] Welke Romeinse ideeën gebruiken we vandaag nog?
bakjes: kennen we nog | kennen de Romeinen nog niet
- wegen en bruggen → kennen we nog
- beton → kennen we nog
- geld (munten) → kennen we nog
- Romeinse cijfers → kennen we nog
- de fiets → kennen de Romeinen nog niet
- elektriciteit → kennen de Romeinen nog niet
= Wegen, bruggen, beton, geld en Romeinse cijfers zijn Romeinse ideeën.

[mc · R18.5] Welk getal is MDLXIII?
+ 1563
- 1663
- 1513
- 2563
= M (1000) + D (500) + L (50) + X (10) + III (3) = 1563

[mc · R18.5] Welk getal is MDCCLXIX?
+ 1769
- 1771
- 1669
- 1769000
= M (1000) + D (500) + CC (200) + LX (60) + IX (9) = 1769
```

**Open**

```
[open · R18.1] Maak een schema van de groepen in de Romeinse samenleving. Wat mogen of moeten ze?
model: Bovenaan staat de keizer. Rijke burgers nemen belangrijke beslissingen. Arme mannen zijn vrij, maar werken hard als soldaat, handelaar of boer. Vrouwen hebben minder rechten. Slaafgemaakten zijn niet vrij en werken voor hun meester.
keys: keizer, rijke burgers, arme mensen, slaafgemaakten, vrij

[open · R18.3] Leg uit waarom slaafgemaakten belangrijk zijn voor het Romeinse Rijk.
model: Slaafgemaakten doen het zwaarste werk, zoals op het land. Daardoor is er genoeg voedsel voor de steden en het leger, en kan het rijk groter en sterker worden.
keys: zwaar werk, voedsel, leger, groter, sterker

[open · R18.4] Vertel waarom landbouw belangrijk is voor de Romeinen.
model: Landbouw zorgt voor voedsel, zoals brood van tarwe, en voor handel. Met genoeg voedsel voor de steden en het leger kan het rijk groeien.
keys: voedsel, handel, leger, groeien

[open · R18.5] Kies een Romeins bouwwerk. Hoe heet het en waarvoor dient het?
model: Bijvoorbeeld: het aquaduct brengt water naar de stad. Of: in het amfitheater kijken mensen naar gladiatoren.
keys: aquaduct, amfitheater, badhuis, tempel
```

---

### R19 · Les 19 – Romeinse goden `id: l19` · blz. 43 · `[TAAL]`, ondersteunt R29.1 en G12.1

**Kaartje 1: Goden met twee namen** (R29.1)
In het begin geloven de Romeinen in **veel goden**. De goden brengen geluk, gezondheid en wijsheid. Bijna elke dag brengen de Romeinen **geschenken** naar een **tempel**. Veel Romeinse goden lijken op de **Griekse goden**, maar ze krijgen een **andere naam**. Je herkent elke god aan zijn **voorwerpen**, zoals een bliksemschicht of een drietand. `[WB p.43]`

**Kaartje 2: De godentabel** (R29.1) `[WB p.43]`

| Griekse naam | God(in) van … | Voorwerpen | Romeinse naam |
|---|---|---|---|
| Zeus | donder en bliksem, oppergod | staf en bliksemschichten | Jupiter |
| Hera | het huwelijk | scepter en een pauw | Juno |
| Apollo | licht en muziek | muziekinstrument en boog | Apollo |
| Artemis | de jacht | boog en pijlen | Diana |
| Ares | de oorlog | helm, schild en speer | Mars |
| Hermes | reizigers en handelaars | hoed en sandalen met vleugels | Mercurius |
| Hestia | huis en haard | vuur en ezel | Vesta |
| Aphrodite | liefde en schoonheid | lauwerkrans en schelp | Venus |
| Poseidon | de zee | drietand | Neptunus |
| Demeter | de landbouw | graanhalmen | Ceres |
| Athena | de wijsheid | uil, speer en schild | Minerva |
| Hephaistos | de smeden | hamer | Vulcanus |

*Weetje:* Zes planeten zijn genoemd naar Romeinse goden. In de tabel vind je er vijf: **Mercurius, Venus, Mars, Jupiter** en **Neptunus**. De zesde is **Saturnus**. `[WB p.43]` (Saturnus: `[EXTRA]`)

**Nieuw spel (aanrader): "Godenkwartet"**
Een `match` in 3 rondes, telkens met 4 willekeurige goden uit de tabel: (1) Grieks ↔ Romeins, (2) Romeins ↔ "god van …", (3) Romeins ↔ voorwerp.

**Vragen** (genereer extra vragen uit de tabel; dit zijn vaste voorbeelden)

```
[match · R29.1] Griekse naam en Romeinse naam
- Zeus :: Jupiter
- Poseidon :: Neptunus
- Ares :: Mars
- Aphrodite :: Venus
= De Romeinen nemen de Griekse goden over, met een andere naam.

[match · R29.1] Griekse naam en Romeinse naam
- Hera :: Juno
- Athena :: Minerva
- Hermes :: Mercurius
- Artemis :: Diana
= Apollo heet bij de Grieken en de Romeinen hetzelfde.

[mc · R29.1] Welke god herken je aan een drietand?
+ Neptunus (bij de Grieken Poseidon)
- Jupiter
- Mars
- Mercurius
= Neptunus is de god van de zee.

[mc · R29.1] Welke god heeft een hoed en sandalen met vleugels?
+ Mercurius, de god van reizigers en handelaars
- Vulcanus
- Mars
- Apollo
= Bij de Grieken heet hij Hermes.

[mc · R29.1] Welke godin hoort bij de uil?
+ Minerva (bij de Grieken Athena), godin van de wijsheid
- Venus
- Diana
- Juno
= De uil staat voor wijsheid.

[mc · R29.1] Welke planeet is NIET genoemd naar een Romeinse god?
+ de Aarde
- Mars
- Venus
- Jupiter
= Mercurius, Venus, Mars, Jupiter, Saturnus en Neptunus zijn naar Romeinse goden genoemd.

[mc · R29.1] Wat brengen de Romeinen bijna elke dag naar de tempel?
+ geschenken voor de goden
- hun huiswerk
- hun hond
- hun bed
= Zo hopen ze op geluk, gezondheid en wijsheid.
```

---

### R20 · Les 20 en 21 – De Romeinen zijn de baas `id: l20` · blz. 44-49 · `[TOETS]` R20.1 tot R20.7

**Kernwoorden:** het leger, de schildpad, veroveren, Carthago, Hannibal, de olifanten, de Alpen, Gallië, de Kelten (Galliërs), de dictator, Augustus, de keizer, Pax Romana, de heirbaan (heirweg), het legerkamp, het fort, de migratie, Tongeren, Velzeke, Ambiorix, de limes, de Rijn, de Germanen, de wachttoren

**Kaartje 1: Een sterk leger** (R20.1)
De Romeinen bouwen hun grote rijk op dankzij een **sterk en goed georganiseerd leger**. De soldaten **werken heel goed samen** en gebruiken **slimme technieken**. Ze houden hun schilden vóór, naast en boven zich. Zo zijn ze bijna helemaal beschermd. Dat noemen ze **"een schildpad maken"**. Dankzij de **rechte, goede wegen** kunnen soldaten ook **snel** overal naartoe. `[WB p.45-46]`

**Kaartje 2: Bouwen en blijven** (R20.1, R20.7)
Romeinse soldaten maken lange reizen om gebieden te veroveren, en ze **blijven** er. Ze bouwen **steden, wegen en bruggen**. Soms bouwen ze op een belangrijke plek een **legerkamp**. Zo'n kamp wordt later vaak een **fort** of zelfs een **stad**, zoals **Tongeren**. `[WB p.46]`
*Weetje:* **"Heir"** is een oud Nederlands woord voor **leger**. Daarom noemen we de Romeinse wegen **heirbanen** of **heirwegen**. Over sommige heirbanen kun je nu nog lopen of fietsen. `[WB p.46]`

**Kaartje 3: Hannibal en zijn olifanten** (R20.2)
**Carthago** is een machtige stad in Noord-Afrika, in het huidige **Tunesië**. Rome en Carthago voeren vaak oorlog om de macht rond de **Middellandse Zee**. De generaal van Carthago heet **Hannibal**. Hij trekt met zijn leger en **37 olifanten** via **Spanje** en **Frankrijk** over de **Alpen** naar **Italië**, om Rome aan te vallen. Bijna geen enkel dier overleeft de tocht. Uiteindelijk **wint Rome** de oorlog en wordt het een **grote macht**. `[WB p.44, p.70]`
*Extra blok, route:* `Carthago → Spanje → Frankrijk → de Alpen → Italië (Rome)`

**Kaartje 4: Een olifantenbot als bewijs** (R20.2)
In **2020** vinden archeologen in de buurt van **Córdoba**, in Spanje, een **olifantenbot** van zo'n 2300 jaar oud. Ze vinden er ook **potten (keramiek)**, **munten** en **stenen kogels**. In Europa vind je bijna nooit olifantenbotten uit die tijd. Die bronnen tonen dat het leger van Hannibal met olifanten door Spanje trok. `[WB p.44]`

**Kaartje 5: Caesar verovert Gallië** (R20.3)
**Julius Caesar** verovert met zijn leger **Gallië**: dat is nu **Frankrijk**, **België** en stukken van Nederland, Duitsland en Zwitserland. Daar wonen de **Kelten**. Ze leven in verschillende **stammen**. De Romeinen noemen hen ook **Galliërs**. Caesar is een **dictator**: een leider die **alle macht** heeft en **alles alleen beslist**. `[WB p.45, p.49]`

**Kaartje 6: Augustus en de Pax Romana** (R20.4, R20.5)
**Augustus** is de **eerste keizer** van het Romeinse Rijk. Met hem begint de **Pax Romana**: de **Romeinse vrede**, een lange periode van vrede en orde binnen het rijk. Mensen kunnen veilig reizen en handel drijven. `[WB p.36, p.68]`
*(Zie ook R17 voor meer over Augustus.)*

**Kaartje 7: Migratie** (R20.7)
Door de goede wegen kunnen mensen zich makkelijk door het rijk verplaatsen. Veel mensen gaan op een **nieuwe plaats wonen**. Dat heet **migratie**. Zo verspreiden **kennis**, **gewoontes** en **producten** zich over het hele rijk. De gebieden raken met elkaar verbonden, en het Romeinse Rijk wordt **steeds sterker**. `[WB p.46]`
*Extra blok, schema:* `De Romeinen bouwen nieuwe, rechte wegen → migratie: mensen gaan op nieuwe plaatsen wonen → het Romeinse Rijk wordt steeds groter en sterker`

**Kaartje 8: Geven en nemen** (R20.7)
*Extra blok, twee kolommen:*
- **Wat de Romeinen meebrengen:** **munten** om te betalen, de **Latijnse taal**, gebouwen zoals **badhuizen, tempels en theaters**
- **Wat de Romeinen overnemen:** **nieuwe goden**, **eten**, ideeën over **kunst en wetenschap**
Zo ontstaat een **mengeling van culturen**: Romeinse en plaatselijke gewoontes smelten samen. `[WB p.46-47]`

**Kaartje 9: Romeinen bij ons: Tongeren en Velzeke** (R20.7)
Ook in Vlaanderen vind je nog sporen van de Romeinen. **Tongeren** (in Limburg) en **Velzeke** (in Oost-Vlaanderen) waren belangrijke Romeinse nederzettingen.
- **Tongeren:** stukken van de Romeinse **stadsmuur**, een **tempel** en gebruiksvoorwerpen
- **Velzeke:** resten van een Romeins **legerkamp**, **wegen** en voorwerpen
`[WB p.47]`
*Extra blok, "Wat bewijst het?":*
- **een Romeinse munt**: de Romeinen betaalden overal in het rijk met munten
- **een kookpot**: hier woonden mensen en ze kookten er eten
- **wastabletten en schrijfstiften**: de mensen schreven
`[WB p.47]`

**Kaartje 10: De muntschat van Ambiorix** (R20.3)
Ongeveer 25 jaar geleden vindt een fruitteler in zijn boomgaard in **Heers**, vlak bij Tongeren, een schat van **gouden munten** uit de tijd van **Ambiorix**. Deze munten werden geslagen voor de strijd tegen **Julius Caesar** en in allerijl **begraven**. De schat ligt nu in het **Gallo-Romeins Museum** in Tongeren. `[WB p.48]`
*Weetje:* **Ambiorix** was een leider van de Kelten die tegen Caesar vocht. Op de markt van Tongeren staat zijn standbeeld. `[EXTRA]`

**Kaartje 11: De limes en de Rijn** (R20.6)
De grenzen van het Romeinse Rijk heten de **limes**. **Soldaten** bewaken ze, zodat vijanden niet zomaar binnenkomen. Ze bouwen sterke **forten** en **wachttorens** langs de grens. In het noorden vormt de rivier **de Rijn** een belangrijke grens. `[WB p.48]`
*Extra blok:* schematische kaart (zie §4.17) of drie rijen:
- **Ten noorden van de Rijn:** de **Germanen**, sterk en dapper, moeilijk te verslaan
- **De Rijn:** de grens (limes), met forten en wachttorens
- **Ten zuiden van de Rijn:** **Gallië**, waar de **Kelten (Galliërs)** wonen; veroverd door de Romeinen
`[WB p.48-49]`

**Kaartje 12: Twee soorten limes** (R20.6)
Een grens kan gemaakt zijn **door de natuur** of **door de mens**:
- **door de natuur:** de **woestijn** in Afrika, de rivier **de Rijn**
- **door de mens:** een hoge, dikke **muur**
Later wordt het Romeinse Rijk **zwakker**. Dan steken de **Germanen** de Rijn over. Ze plunderen en veroveren steeds meer land. `[WB p.48-49]`
*Weetje:* De Rijn is ook nu nog belangrijk, bijvoorbeeld voor water voor de **landbouw** en voor **drinkwater**. `[WB p.49]`

**Vragen**

```
[mc · R20.1] Waarom is het Romeinse leger zo sterk?
+ De soldaten werken goed samen en gebruiken slimme technieken.
- Ze hebben kanonnen en geweren.
- Ze hebben de meeste olifanten.
- Ze vechten nooit.
= En dankzij de rechte wegen zijn ze snel overal.

[mc · R20.1] Wat is "een schildpad maken"?
+ De soldaten houden hun schilden vóór, naast en boven zich.
- Ze verstoppen zich onder de grond.
- Ze rijden op schildpadden.
- Ze bouwen een tempel.
= Zo zijn ze bijna helemaal beschermd.

[mc · R20.1] Wat wordt een Romeins legerkamp later vaak?
+ een fort of zelfs een stad, zoals Tongeren
- een amfitheater
- een vulkaan
- een tempel voor Zeus
= De Romeinen blijven in de veroverde gebieden.

[mc · R20.2] Waar ligt Carthago?
+ in Noord-Afrika, in het huidige Tunesië
- in Griekenland
- in België
- in Spanje
= Carthago en Rome vechten om de macht rond de Middellandse Zee.

[mc · R20.2] Met welke dieren trekt Hannibal over de Alpen?
+ olifanten
- kamelen
- paarden met vleugels
- leeuwen
= Hij neemt 37 olifanten mee. Bijna geen enkel dier overleeft het.

[order · R20.2] Welke weg neemt Hannibal? Zet in volgorde.
1. Carthago
2. Spanje
3. Frankrijk
4. de Alpen
5. Italië
= Zo wil hij Rome aanvallen.

[source · R20.2] Bron: een olifantenbot van 2300 jaar oud, gevonden bij Córdoba in Spanje
soort: ongeschreven
+ Het leger van Hannibal trok met olifanten door Spanje.
- In Spanje leven nu nog wilde olifanten.
- De Romeinen aten olifanten.
= Archeologen vonden er ook potten, munten en stenen kogels.

[mc · R20.2] Wie wint de oorlog tussen Rome en Carthago?
+ Rome
- Carthago
- niemand
- Sparta
= Daardoor wordt Rome een grote macht.

[mc · R20.3] Wie wonen er in Gallië?
+ de Kelten, ook Galliërs genoemd
- de Germanen
- de Grieken
- de Egyptenaren
= Ze leven in verschillende stammen.

[mc · R20.3] Wat is een dictator?
+ een leider die alle macht heeft en alles alleen beslist
- een leider die samen met anderen beslist
- een leider van het leger die niets mag beslissen
- een priester in de tempel
= Julius Caesar was een dictator.

[source · R20.3] Bron: een schat met gouden munten, gevonden in een boomgaard in Heers
soort: ongeschreven
+ De Kelten moesten hun geld verstoppen tijdens de strijd tegen de Romeinen.
- De Kelten hadden geen geld.
- De munten zijn vorig jaar gemaakt.
= Het is de muntschat uit de tijd van Ambiorix.

[mc · R20.4] Wie is de eerste keizer van het Romeinse Rijk?
+ Augustus
- Julius Caesar
- Hannibal
- Ambiorix
= Julius Caesar was dictator, maar geen keizer.

[match · R20.4] Belangrijke personen: waarom is hij belangrijk?
- Hannibal :: generaal van Carthago, trekt met olifanten over de Alpen
- Julius Caesar :: verovert Gallië
- Augustus :: eerste keizer, zorgt voor vrede
= Hannibal, Caesar en Augustus: drie namen om te onthouden.

[mc · R20.5] Wat is de Pax Romana?
+ een lange periode van vrede en orde in het Romeinse Rijk
- een Romeins gerecht
- een fort aan de grens
- de oorlog tegen Carthago
= Pax Romana betekent Romeinse vrede.

[tf · R20.5] Tijdens de Pax Romana is er een lange tijd van vrede en orde in het Romeinse Rijk. → waar
= Ze begint onder keizer Augustus.

[mc · R20.6] Wat betekent "limes"?
+ grenzen (van het Romeinse Rijk)
- citroenen
- soldaten
- wegen
= Langs de limes staan forten en wachttorens.

[mc · R20.6] Welke rivier is in het noorden een belangrijke grens van het Romeinse Rijk?
+ de Rijn
- de Tiber
- de Schelde
- de Nijl
= Ten noorden van de Rijn wonen de Germanen.

[sort · R20.6] Waar wonen ze?
bakjes: ten noorden van de Rijn | ten zuiden van de Rijn
- de Germanen → ten noorden van de Rijn
- de Kelten (Galliërs) → ten zuiden van de Rijn
- de Romeinen, na de verovering van Gallië → ten zuiden van de Rijn
= De Rijn is de grens. Gallië is veroverd door de Romeinen.

[mc · R20.6] Waarom ontstaan de limes?
+ De Romeinen willen hun rijk beschermen tegen vijanden, zoals de Germanen.
- De Romeinen willen er markt houden.
- De Romeinen willen er zwemmen.
- De keizer wil een mooi uitzicht.
= De Germanen zijn sterk en dapper, en moeilijk te verslaan.

[sort · R20.6] Twee soorten limes
bakjes: door de natuur | door de mens
- een rivier, zoals de Rijn → door de natuur
- een woestijn in Afrika → door de natuur
- een hoge, dikke muur → door de mens
- forten en wachttorens → door de mens
= Een grens kan een rivier zijn, of iets wat mensen bouwen.

[tf · R20.6] Later, als het Romeinse Rijk zwakker wordt, steken de Germanen de Rijn over. → waar
= Ze plunderen en veroveren steeds meer land.

[mc · R20.7] Wat is migratie?
+ Mensen gaan op een nieuwe plaats wonen.
- Mensen gaan op reis en komen meteen terug.
- Soldaten vechten tegen elkaar.
- Boeren oogsten graan.
= Door migratie verspreiden kennis, gewoontes en producten zich.

[cause · R20.7] Oorzaak en gevolg
- De Romeinen bouwen nieuwe, rechte wegen. :: Mensen verplaatsen zich makkelijk en gaan op nieuwe plaatsen wonen.
- Er is veel migratie. :: Kennis, gewoontes en producten verspreiden zich, en het rijk wordt sterker.
= Wegen verbinden het hele rijk.

[sort · R20.7] Meebrengen of overnemen?
bakjes: de Romeinen brengen mee | de Romeinen nemen over
- munten om te betalen → de Romeinen brengen mee
- de Latijnse taal → de Romeinen brengen mee
- badhuizen, tempels en theaters → de Romeinen brengen mee
- nieuwe goden → de Romeinen nemen over
- nieuw eten → de Romeinen nemen over
- ideeën over kunst en wetenschap → de Romeinen nemen over
= Zo ontstaat een mengeling van culturen.

[mc · R20.7] Hoe gaan de Romeinen om met overwonnen volkeren?
+ Ze brengen hun manier van leven mee en nemen ook gewoontes over.
- Ze laten de mensen helemaal alleen.
- Ze verbieden alle gebouwen.
- Ze sturen iedereen naar Rome.
= Zo worden die volkeren een deel van het Romeinse Rijk.

[source · R20.7] Bron: wastabletten en schrijfstiften, gevonden in Velzeke
soort: ongeschreven
+ De mensen in Velzeke schreven.
- De mensen in Velzeke konden niet lezen.
- Er woonde niemand in Velzeke.
= Velzeke ligt in Oost-Vlaanderen.

[mc · R20.1] Wat is een heirbaan?
+ een Romeinse weg (heir = leger)
- een Romeins badhuis
- een grens met torens
- een Romeinse munt
= Over sommige heirbanen kun je nu nog lopen of fietsen.

[match · R20.7] Wat betekent het begrip?
- de dictator :: een leider die alles alleen beslist
- de heirbaan :: een Romeinse weg
- de migratie :: op een nieuwe plaats gaan wonen
- de limes :: de grenzen van het Romeinse Rijk
- de keizer :: de leider van het hele Romeinse Rijk
= Dit zijn de begrippen uit de leertip.
```

**Open**

```
[open · R20.1] Leg uit waarom een sterk leger belangrijk is voor de Romeinen.
model: Met een sterk leger kunnen de Romeinen gebieden veroveren en hun rijk groter maken. Het leger bewaakt ook de grenzen.
keys: veroveren, groter, grenzen bewaken

[open · R20.4] Maak een schema: Hannibal, Caesar, Augustus. Waarom is elk van hen belangrijk?
model: Hannibal is de generaal van Carthago die met olifanten over de Alpen trekt, maar Rome wint. Caesar verovert Gallië. Augustus is de eerste keizer en zorgt voor vrede (Pax Romana).
keys: Hannibal, olifanten, Caesar, Gallië, Augustus, eerste keizer

[open · R20.5] Wat betekent Pax Romana? Leg uit in je eigen woorden.
model: Pax Romana betekent Romeinse vrede. Onder keizer Augustus is er een lange tijd van vrede en orde in het rijk.
keys: Romeinse vrede, Augustus, lange tijd

[open · R20.6] Wat zijn limes en waarom ontstaan ze? Waar wonen de Germanen en de Kelten?
model: Limes zijn de grenzen van het Romeinse Rijk, met forten en wachttorens. Ze beschermen tegen vijanden. De Germanen wonen ten noorden van de Rijn, de Kelten ten zuiden, in Gallië.
keys: grenzen, beschermen, Rijn, Germanen noorden, Kelten zuiden

[open · R20.7] Vertel hoe de Romeinen omgaan met overwonnen volkeren.
model: De Romeinen bouwen er steden, wegen, badhuizen en tempels. Ze brengen munten en het Latijn mee. Ze nemen ook nieuwe goden, eten en ideeën over.
keys: bouwen, munten, Latijn, overnemen

[open · R20.2] Wat als Hannibal Rome wel had verslagen? Bedenk wat er anders zou zijn.
model: Er is geen fout antwoord. Bijvoorbeeld: dan was Carthago misschien de baas geworden, en spraken we hier nu geen woorden die van het Latijn komen.
keys: (geen; geen score)
```

---

### R25 · Les 25 – Romeinen in de Lage Landen `id: l25` · blz. 53-55 · `[TAAL]`, ondersteunt R20.6, R20.7

**Kaartje 1: Het dobbelspel (samenvatting)**
**Livia** en **Noud** zijn beste vrienden. Ze wonen in een dorp in de **Lage Landen**, vlak bij een groot **Romeins fort** aan de **Rijn**. Livia is de dochter van een **Romeinse handelaar**. Noud is de zoon van een **Keltische boer**. Ze dobbelen: wie verliest, moet een zware **amfoor** naar het fort brengen. `[WB p.53]`
*(Niet de tekst uit het werkboek overnemen. Dit is een eigen samenvatting.)*

**Kaartje 2: Wat is er veranderd door de Romeinen?**
Sinds de Romeinen er zijn, is er in het dorp veel veranderd:
- **winkels** en **werkplaatsen** van **ambachtslieden**
- een **tempel** en een groot **badhuis**
- schepen brengen **nieuwe producten**: perziken, kippen, walnoten, olijven en wijn
- mensen betalen met **munten** van koper of zilver
- **stevige huizen**, **brede wegen** (heirbanen), **stromend water**, **riolen** en **toiletten**
- **forten** en **wachttorens** langs de **limes** (de Rijn)
- eerst was er oorlog, nu leeft iedereen in **vrede** samen
`[WB p.53-54]`

**Vragen**

```
[cause · R20.6] Oorzaak en gevolg
- De Romeinen willen de grenzen van hun rijk bewaken. :: Ze bouwen forten en wachttorens aan de grenzen.
- De Romeinen leggen brede heirbanen aan. :: Handelaars, soldaten en reizigers kunnen zich snel verplaatsen.
= Zo blijft het rijk veilig en verbonden.

[match · R20.7] Stel de juiste vraag bij de uitleg: wat is het?
- een grote kruik met twee oren, van aardewerk, voor wijn, olie of water :: de amfoor
- iemand die producten koopt en verkoopt :: de handelaar
- mensen die met hun handen dingen maken, zoals potten of kleding :: de ambachtslieden
- stukjes metaal om mee te betalen :: de munten
- brede, stevige wegen van de Romeinen :: de heirbanen
= Die woorden staan in het verhaal van Livia en Noud.

[sort · R20.7] Wat brengen de Romeinen naar het dorp van Livia en Noud?
bakjes: door de Romeinen | niet door de Romeinen
- stromend water en riolen → door de Romeinen
- munten van koper of zilver → door de Romeinen
- een badhuis → door de Romeinen
- nieuwe producten, zoals perziken en wijn → door de Romeinen
- elektrisch licht → niet door de Romeinen
- een gsm → niet door de Romeinen
= De Romeinen veranderen het leven in de Lage Landen.

[mc · R20.7] Livia is de dochter van een Romeinse handelaar, Noud de zoon van een Keltische boer. Wat toont dat?
+ Romeinen en Kelten leven samen en worden zelfs vrienden.
- Romeinen en Kelten mogen elkaar niet zien.
- Er wonen geen Kelten meer.
- Iedereen spreekt Grieks.
= Na de oorlog leeft iedereen in vrede samen.
```

---

### R26 · Les 26 – Pompeï, stad onder de as `id: l26` · blz. 56-58 · `[TOETS]` R26.1, R26.2

**Kernwoorden:** Pompeï, de Vesuvius, de vulkaan, de uitbarsting, de as, Napels, opgraven, het fresco (de muurschildering), Dionysus, het afgietsel, de archeoloog, de historicus, de bron, de stapsteen, de maalsteen

**Kaartje 1: Een stad onder de as** (R26.1)
**Pompeï** is een oude Romeinse stad in **Zuid-Italië**, dicht bij de grote stad **Napels**. In het jaar **79 van onze tijd** barst de vulkaan **de Vesuvius** uit. De stad wordt plots bedolven onder **as en stenen**. Alles wordt heel snel bedekt. Daardoor blijven huizen, straten en winkels **bijna helemaal bewaard**. `[WB p.56-57]`

**Kaartje 2: De stad wordt teruggevonden** (R26.1, R26.2)
Eeuwenlang ligt Pompeï verborgen. In **1748** begint men met **opgraven**. Eerst zoeken mensen vooral naar schatten en beelden. Later werken **archeologen** heel **voorzichtig**, om meer te leren over het verleden. In **1763** vinden ze een steen met de naam van de stad erop: **Pompei**. `[WB p.57]`

**Kaartje 3: Waarom is Pompeï zo belangrijk?** (R26.2)
Pompeï is een heel bijzondere **bron**. Je ziet er hoe de Romeinen **woonden, werkten en leefden**. Je ziet hoe mooi en goed georganiseerd een Romeinse stad was. Pompeï toont ook hoe **gevaarlijk** het is om dicht bij een vulkaan te wonen. Sommige mensen konden op tijd vluchten. Anderen niet: ze waren te laat, wilden niet weg, of wisten niet hoe groot het gevaar was. `[WB p.57]`
*Weetje (zacht verwoorden, zie §12):* Een onderzoeker, **Fiorelli**, vulde de holtes in de as met **gips**. Zo zien we de vorm van mensen op het moment van de ramp. Dat maakt de geschiedenis heel echt, en soms ook verdrietig. `[WB p.57]`

**Kaartje 4: Wie doet wat?** (R26.2)
*Extra blok, vergelijking:*
- **De archeoloog** zoekt in Pompeï **voorwerpen in de grond**. Hij graaft voorzichtig huizen, straten en potten op.
- **De historicus** gebruikt die vondsten, maar ook **teksten en verhalen**. Hij denkt na over **wat er gebeurde en waarom**, en maakt er een duidelijk verhaal van.
`[WB p.57]`

**Kaartje 5: Bronnen uit Pompeï** (R26.2)
*Extra blok, "Wat zie je? Wat bewijst het?":*
- **versteende lichamen (afgietsels):** de mensen werden plots verrast en konden niet op tijd vluchten
- **een muurschildering (fresco):** de Romeinen versierden hun huizen
- **een bakkerij met een oven en maalstenen:** er werkten bakkers, en mensen kochten brood
- **een straat met stapstenen:** de Romeinen legden hun straten slim aan, zodat je kon oversteken zonder in vuil of water te stappen
- **een steen met de naam "Pompei":** een geschreven bron die zegt welke stad dit is
`[WB p.57-58]`
*Weetje:* In een feestzaal in Pompeï staat een meer dan 2000 jaar oud **fresco** van **Dionysus**, de god van **wijn en feest**. `[WB p.56]`
*Weetje:* Plinius de Jongere zag de uitbarsting en schreef er een brief over. Dat is ook een geschreven bron. `[EXTRA]`

**Vragen**

```
[mc · R26.1] Wat gebeurt er met Pompeï?
+ De stad wordt bedolven onder as en stenen van een vulkaan.
- De stad wordt overspoeld door de zee.
- De stad wordt veroverd door Hannibal.
- De stad verdwijnt onder de sneeuw.
= In het jaar 79 barst de Vesuvius uit.

[mc · R26.1] Hoe heet de vulkaan bij Pompeï?
+ de Vesuvius
- de Olympos
- de Alpen
- de Akropolis
= De Vesuvius ligt dicht bij Napels.

[mc · R26.1] In welk jaar barst de Vesuvius uit?
+ in het jaar 79 van onze tijd
- in het jaar 79 voor onze tijd
- in het jaar 1748
- in het jaar 2026
= In 1748 begint men met opgraven.

[mc · R26.1] Waar ligt Pompeï?
+ in Zuid-Italië, dicht bij Napels
- in Griekenland, dicht bij Athene
- in België, dicht bij Tongeren
- in Spanje, dicht bij Córdoba
= Rome ligt ook in Italië, maar verder naar het noorden.

[tf · R26.1] Omdat alles zo snel bedekt werd, bleef veel in Pompeï bewaard. → waar
= Huizen, straten, winkels en zelfs de vorm van mensen bleven bewaard.

[order · R26.2] Zet in de juiste volgorde.
1. De Vesuvius barst uit en Pompeï verdwijnt onder de as.
2. Eeuwenlang ligt de stad verborgen.
3. In 1748 begint men met opgraven.
4. In 1763 vinden ze een steen met de naam Pompei.
= Archeologen graven nu nog altijd in Pompeï. [EXTRA]

[mc · R26.2] Waarom is Pompeï een belangrijke bron?
+ We leren er hoe de Romeinen woonden, werkten en leefden.
- Er wonen nog Romeinen.
- Het is de hoofdstad van het Romeinse Rijk.
- Hannibal woonde er.
= De stad bleef onder de as bijna helemaal bewaard.

[sort · R26.2] Archeoloog of historicus?
bakjes: archeoloog | historicus
- graaft voorzichtig huizen en potten op → archeoloog
- zoekt voorwerpen in de grond → archeoloog
- gebruikt ook teksten en verhalen → historicus
- denkt na over wat er gebeurde en waarom → historicus
= Samen begrijpen ze het verleden beter.

[source · R26.2] Bron: een bakkerij met een oven en maalstenen
soort: ongeschreven
+ In Pompeï werkten bakkers, en mensen kochten brood.
- De Romeinen aten nooit brood.
- In Pompeï woonden geen mensen.
= Maalstenen gebruikten ze om graan te malen.

[source · R26.2] Bron: een straat met grote stapstenen
soort: ongeschreven
+ De Romeinen legden hun straten slim aan, zodat je droog kon oversteken.
- De Romeinen speelden hinkelen op straat.
- Er reden auto's door Pompeï.
= Zo stapte je niet in vuil of water.

[source · R26.2] Bron: een muurschildering (fresco) in een huis
soort: ongeschreven
+ De Romeinen versierden hun huizen.
- De Romeinen hadden geen muren.
- De Romeinen konden niet schilderen.
= In Pompeï is er een fresco van Dionysus, de god van wijn en feest.

[source · R26.2] Bron: een steen met de naam "Pompei" erop
soort: geschreven
+ Deze stad heette Pompeï.
- De stad heette Rome.
- Er woonde niemand.
= Er staat tekst op, dus het is een geschreven bron.

[mc · R26.2] Waarom konden niet alle mensen vluchten?
+ Ze waren te laat, wilden niet weg, of wisten niet hoe groot het gevaar was.
- Er waren geen wegen.
- De keizer verbood het.
- Ze konden niet lopen.
= Sommige mensen konden wel op tijd vluchten.

[mc · R26.2] Wie is Dionysus, op het fresco in Pompeï?
+ de god van wijn en feest
- een Romeinse keizer
- een bakker uit Pompeï
- de god van de zee
= Het fresco is meer dan 2000 jaar oud.
```

**Open**

```
[open · R26.2] Leg uit waarom Pompeï belangrijk is voor historici en archeologen.
model: Pompeï werd plots bedolven onder as. Daardoor bleef de stad bijna helemaal bewaard. Zo leren we hoe de Romeinen woonden, werkten en leefden.
keys: as, bewaard, woonden, leefden

[open · R26.2] Kies een vondst uit Pompeï. Wat vertelt ze over het leven van de Romeinen?
model: Bijvoorbeeld: de bakkerij met een oven toont dat er bakkers waren en dat mensen brood kochten.
keys: bakkerij, fresco, stapstenen
```

---

### R29 · Les 29 – De Romeinen en het christendom `id: l29` · blz. 59-61 · `[TOETS]` R29.1, R29.2

**Kernwoorden:** vereren, de goden, de keizer als god, Jezus van Nazareth, Bethlehem, Nazareth, de leerlingen, Jeruzalem, Pilatus, kruisigen, het christendom, de christenen, Constantijn, de droom, het kruis, de tijdrekening, voor onze tijd (v.o.t.), onze tijd (o.t.)

**Kaartje 1: Veel goden en de keizer** (R29.1)
Eerst geloven de Romeinen in **veel goden** (zie de godentabel van les 19). Wie in het Romeinse Rijk woont:
- **mag** geloven in zijn **eigen goden**
- **moet** geloven dat de **Romeinse keizer** een **god** is
De Romeinen geloven ook dat keizers na hun dood goden worden. `[WB p.59]`

**Kaartje 2: Het verhaal van Jezus van Nazareth** (R29.2)
Ongeveer **2000 jaar geleden** wordt in **Bethlehem** een jongen geboren: **Jezus**. Later woont hij in **Nazareth**, daarom heet hij **Jezus van Nazareth**. Als volwassene trekt hij rond en praat hij met mensen. Hij vertelt dat mensen **goed en lief** voor elkaar moeten zijn, elkaar moeten **helpen** en **vergeven**. Hij vertelt ook over het **rijk van God**. Zijn vrienden die hem overal volgen, heten zijn **leerlingen**. `[WB p.59]`

**Kaartje 3: Voorstanders en tegenstanders** (R29.2)
*Extra blok, twee kolommen:*
- **Voorstanders:** de mensen die Jezus volgen. Ze luisteren graag naar zijn verhalen, omdat die **hoop** geven.
- **Tegenstanders:** de **Joodse en Romeinse leiders** van de streek. Ze vinden hem **gevaarlijk**, omdat hij zegt dat er maar **één God** is.
Op een dag maakt Jezus ruzie in de tempel van **Jeruzalem**. De leiders laten hem gevangennemen. De Romeinse leider **Pilatus** laat hem **kruisigen**. Na zijn dood vertellen zijn leerlingen iets heel bijzonders: ze zeggen dat **Jezus weer leeft**. `[WB p.59]`
*(Zie §12: kort en feitelijk houden.)*

**Kaartje 4: Het christendom groeit** (R29.2)
*Extra blok, tijdlijn van de 200 jaar na Jezus:*
`De verhalen van Jezus worden in veel landen verteld → christenen worden gestraft, gevangengezet of zelfs gedood → toch horen steeds meer mensen bij de christenen`
Waarom laten de Romeinse keizers christenen oppakken? Christenen geloven **niet** dat de keizer een god is. Ze geloven in **één God**. `[WB p.60]`

**Kaartje 5: De droom van keizer Constantijn** (R29.2)
Ongeveer **300 jaar** na Jezus is het Romeinse Rijk niet meer zo sterk. Er zijn veel ruzies, soms zelfs **vier keizers tegelijk**. De **Germanen** steken de grenzen over. Keizer **Constantijn** wil weer één sterk rijk. Voor een grote veldslag heeft hij een **droom**: engelen zeggen dat zijn soldaten het teken van Jezus Christus op hun **schilden** moeten tekenen. Constantijn laat een **kruis** op de schilden zetten, en hij **wint**. `[WB p.60]`

**Kaartje 6: Twee grote veranderingen** (R29.2)
Als dank wordt Constantijn **zelf christen**. Daarna:
1. Hij **laat het christendom toe**: christenen worden niet meer gedood.
2. **Iedereen mag zelf kiezen** in welke god hij gelooft.
Daarna **groeit** het christendom snel. `[WB p.60]`
*Weetje:* Dit gebeurt in het jaar 313. `[EXTRA]`

**Kaartje 7: Hoe tellen we de jaren?** (R29.2)
In de middeleeuwen maakt de monnik **Dionysius Exiguus** een kalender. Hij kiest de **geboorte van Jezus** als **jaar 1**. Zo tellen we nog altijd:
- alle jaren **vóór** jaar 1: **voor onze tijd(rekening)**, kort **v.o.t.**
- vanaf jaar 1 tot nu: **onze tijd(rekening)**, kort **o.t.**
Nu leven we in het jaar 2026 (o.t.). `[WB p.61]`
*Extra blok:* tijdlijn met jaar 1 in het midden. Links: de piramiden van Egypte, het paard van Troje. Rechts: de groei van het christendom, de eerste maanlanding. `[WB p.61]`
*(Het werkboek schrijft "Dionysus Exiguus"; de juiste spelling is Dionysius. Gebruik in de app "Dionysius Exiguus".)*

**Vragen**

```
[mc · R29.1] Waarin geloven de Romeinen eerst?
+ in veel goden
- in één God
- in geen enkele god
- alleen in de zon
= Ze vereren goden zoals Jupiter, Mars en Venus.

[sort · R29.1] Wat mag en wat moet je in het Romeinse Rijk?
bakjes: je mag | je moet
- geloven in je eigen goden → je mag
- geloven dat de keizer een god is → je moet
= Daarom komen de christenen in de problemen.

[mc · R29.2] Waar wordt Jezus geboren?
+ in Bethlehem
- in Rome
- in Athene
- in Pompeï
= Later woont hij in Nazareth.

[mc · R29.2] Waarom noemen we hem Jezus van Nazareth?
+ omdat hij later in de stad Nazareth woont
- omdat hij er koning is
- omdat hij er een tempel bouwt
- omdat het een god is
= Hij wordt geboren in Bethlehem.

[mc · R29.2] Wat vertelt Jezus aan de mensen?
+ dat ze goed en lief voor elkaar moeten zijn, elkaar moeten helpen en vergeven
- dat ze veel oorlog moeten voeren
- dat de keizer een god is
- dat ze naar het badhuis moeten
= Hij vertelt ook over het rijk van God.

[mc · R29.2] Hoe noemen we de vrienden van Jezus die hem overal volgen?
+ zijn leerlingen
- zijn soldaten
- zijn slaafgemaakten
- zijn gladiatoren
= Zij vertellen later zijn verhalen verder.

[sort · R29.2] Voorstander of tegenstander van Jezus?
bakjes: voorstander | tegenstander
- de mensen die naar zijn verhalen luisteren → voorstander
- zijn leerlingen → voorstander
- de Joodse en Romeinse leiders van de streek → tegenstander
= De leiders vinden hem gevaarlijk.

[mc · R29.2] Waarom vinden de leiders Jezus gevaarlijk?
+ Hij zegt dat er maar één God is.
- Hij wil keizer worden.
- Hij steelt graan.
- Hij spreekt geen Latijn.
= De Romeinen geloven in veel goden, en in de keizer als god.

[mc · R29.2] Welke Romeinse leider laat Jezus kruisigen?
+ Pilatus
- Augustus
- Constantijn
- Julius Caesar
= Na zijn dood zeggen zijn leerlingen dat Jezus weer leeft.

[mc · R29.2] Waarom laten Romeinse keizers christenen oppakken?
+ Christenen geloven niet dat de keizer een god is; ze geloven in één God.
- Christenen betalen geen belasting.
- Christenen zijn allemaal soldaten.
- Christenen wonen in Gallië.
= Toch worden het er steeds meer.

[order · R29.2] Hoe groeit het christendom? Zet in volgorde.
1. Jezus trekt rond en vertelt over God.
2. Zijn leerlingen vertellen zijn verhalen in veel landen.
3. Christenen worden gestraft en gevangengezet.
4. Keizer Constantijn wordt christen en laat het christendom toe.
5. Het christendom groeit snel.
= Van een kleine groep tot een groot geloof.

[mc · R29.2] Wat moet er volgens de droom van Constantijn op de schilden van zijn soldaten?
+ het teken van Jezus Christus, een kruis
- een adelaar
- een olifant
- een bliksem van Jupiter
= Constantijn wint daarna de grote veldslag.

[sort · R29.2] Wat verandert er onder keizer Constantijn?
bakjes: klopt | klopt niet
- Constantijn wordt zelf christen. → klopt
- Christenen worden niet meer gedood. → klopt
- Iedereen mag zelf kiezen in welke god hij gelooft. → klopt
- Iedereen moet in Jupiter geloven. → klopt niet
= Daarna groeit het christendom snel.

[riddle · R29.2] Wie ben ik? "Ik ben een Romeinse keizer. Na een droom laat ik het christendom toe, en ik word zelf christen."
+ Constantijn
- Augustus
- Julius Caesar
- Pilatus
= Constantijn wil weer één groot en sterk Romeins Rijk.

[timeline · R29.2] Voor onze tijd of onze tijd?
- de piramiden van het oude Egypte → voor onze tijd
- het paard van Troje → voor onze tijd
- Julius Caesar wordt vermoord (44) → voor onze tijd
- de Vesuvius barst uit (79) → onze tijd
- de groei van het christendom → onze tijd
- de eerste maanlanding → onze tijd
= Jaar 1 is de geboorte van Jezus.

[mc · R29.2] Welk moment kiest Dionysius Exiguus als jaar 1?
+ de geboorte van Jezus
- de bouw van Rome
- de eerste Olympische Spelen
- de uitbarsting van de Vesuvius
= Zo tellen we de jaren nog altijd.

[mc · R29.2] Wat betekent "v.o.t."?
+ voor onze tijd(rekening)
- volgens oude teksten
- van oude tempels
- vandaag ook toen
= Alle jaren vóór jaar 1 zijn "voor onze tijd".
```

**Open**

```
[open · R29.2] Maak een schema over het geloof van de Romeinen: veel goden en de keizer → het christendom ontstaat → het christendom verspreidt zich.
model: Eerst geloven de Romeinen in veel goden en in de keizer als god. Dan vertelt Jezus over één God; zijn leerlingen vertellen zijn verhalen verder. Christenen worden eerst gestraft, maar Constantijn laat het christendom toe. Daarna groeit het snel.
keys: veel goden, keizer, Jezus, leerlingen, Constantijn, groeit

[open · R29.2] Leg in je eigen woorden uit wie Jezus Christus is.
model: Jezus wordt ongeveer 2000 jaar geleden geboren in Bethlehem en woont in Nazareth. Hij vertelt dat mensen goed voor elkaar moeten zijn en over één God. Het christendom is gebaseerd op zijn ideeën.
keys: Bethlehem, Nazareth, goed voor elkaar, één God, christendom

[open · R29.2] Waarom zorgt keizer Constantijn ervoor dat het christendom kan groeien?
model: Constantijn wordt zelf christen. Hij zorgt ervoor dat christenen niet meer gedood worden en dat iedereen mag kiezen in welke god hij gelooft.
keys: christen, niet meer gedood, zelf kiezen
```

---

## 7. Herhaling

### H23 · Les 23 – Een heleboel woorden `id: h23` · blz. 51-52 · `[TAAL]`, herhaalt alles

```
[group3 · herhaling] Welke drie woorden horen samen?
- Remus · Romulus · Rome
- Gallië · Julius Caesar · Kelten
- Akropolis · Athene · Parthenon
- Olympos · goden · berg
- theater · koor · masker
= Telkens drie woorden over hetzelfde onderwerp.

[match · herhaling] Wat betekent het begrip?
- de democratie :: het volk heeft inspraak en er zijn verkiezingen
- de standenmaatschappij :: mensen zijn in groepen verdeeld en niet iedereen heeft dezelfde rechten
- de slaafgemaakten :: mensen die gevangengenomen worden en voor anderen moeten werken
- Pax Romana :: een lange tijd van vrede in het Romeinse Rijk
- de stadstaat :: een stad met dorpen eromheen, met eigen regels en wetten
= Belangrijke woorden uit het hele thema.

[sort · herhaling] Waar hoort het woord bij?
bakjes: Griekse uitvindingen | Romeinse bouwwerken | bronnen
- de democratie → Griekse uitvindingen
- de geneeskunde → Griekse uitvindingen
- de filosofie → Griekse uitvindingen
- de Olympische Spelen → Griekse uitvindingen
- het badhuis → Romeinse bouwwerken
- het amfitheater → Romeinse bouwwerken
- het aquaduct → Romeinse bouwwerken
- de heirbaan → Romeinse bouwwerken
- de beelden → bronnen
- het aardewerk → bronnen
- de verhalen → bronnen
= Gebouwen en voorwerpen uit de oudheid zijn ook bronnen.

[match · herhaling] Grieks of Latijns woord: wat betekent het?
- de agora :: het marktplein
- het aquaduct :: het waterkanaal
- het amfitheater :: de ronde arena
- de polis :: de stadstaat
- de mythe :: het verhaal
- de gladiator :: de zwaardvechter
= Veel woorden komen uit het Grieks of het Latijn.
```

### H31 · Les 31 – Herhaling `id: h31` · blz. 62-63 · ondersteunt alle doelen

```
[mc · R18.1] Wat is het overkoepelende woord? keizer · vrije burgers · slaafgemaakten
+ standen
- bronnen
- stadstaten
- goden
= In een standenmaatschappij hebben niet alle standen dezelfde rechten.

[mc · G12.3] Wat is het overkoepelende woord? tempels · vazen · beelden
+ bronnen
- standen
- stadstaten
- goden
= Het zijn allemaal ongeschreven bronnen.

[mc · G3.1] Wat is het overkoepelende woord? Athene · Sparta · Rome
+ stadstaten
- bronnen
- standen
- goden
= Rome begon ook als stadstaat.

[sort · herhaling] Oude Grieken, Romeinen of allebei?
bakjes: oude Grieken | allebei | Romeinen
- de democratie → oude Grieken
- de mythen → oude Grieken
- de Olympische Spelen → oude Grieken
- de goden → allebei
- de slavernij → allebei
- de handel → allebei
- een sterk leger → Romeinen
- de keizers → Romeinen
- de heirbaan → Romeinen
= Grieken en Romeinen lijken op elkaar, maar ze zijn ook anders.

[cause · herhaling] Wat is het gevolg?
- Solon maakt nieuwe wetten. :: Athene wordt een democratie: alle vrije, volwassen mannen mogen meebeslissen.
- De Romeinen leggen verharde wegen aan. :: Handelaars, soldaten en burgers reizen snel door het grote rijk.
= Oorzaak en gevolg uit het hele thema.

[riddle · herhaling] Wie ben ik? "Ik ben een Romeinse veldheer. Met mijn leger win ik de oorlog tegen de Kelten."
+ Julius Caesar
- Augustus
- Constantijn
- Hannibal
= Caesar verovert Gallië.

[riddle · herhaling] Wie ben ik? "Ik ben een Griekse wetgever. Ik maak nieuwe wetten en verdeel de macht eerlijker onder de burgers."
+ Solon
- Socrates
- Archimedes
- Hippocrates
= Solon legt de basis van de democratie.

[riddle · herhaling] Wie ben ik? "Ik ben de eerste Romeinse keizer en zorg voor vrede na een tijd van oorlog."
+ Augustus
- Julius Caesar
- Constantijn
- Romulus
= Met Augustus begint de Pax Romana.

[riddle · herhaling] Wie ben ik? "Ik ben een Griekse wetenschapper. Ik ontdek dingen over water en wiskunde."
+ Archimedes
- Solon
- Socrates
- Hippocrates
= Denk aan de schroef van Archimedes.

[mc · G7.3] Wat zie je? Α Β Γ Δ Ε Ζ Η Θ
+ het Griekse alfabet
- Romeinse cijfers
- het Romeinse leger
- de limes
= Zo zien de eerste Griekse letters eruit.
```

---

## 8. Romeinse cijfers: vaste en gegenereerde vragen

- **Behoud** het bestaande generator-spel (§1) en voeg de niveaus en het scherm "Jouw jaar" toe (§4.12).
- Vaste vragen voor de toets: zie R18 (MDLXIII = 1563, MDCCLXIX = 1769).
- Voorbeeld van "Jouw jaar":
  - 2018 = MM (2000) + X (10) + VIII (8) = **MMXVIII**
  - 2026 = MM (2000) + XX (20) + VI (6) = **MMXXVI**
- Regels in kindertaal (kaartje):
  1. **Groot vóór klein: optellen.** VI = 5 + 1 = 6
  2. **Klein vóór groot: aftrekken.** IV = 5 − 1 = 4, IX = 10 − 1 = 9, XL = 40, XC = 90, CD = 400, CM = 900
  3. **Hetzelfde teken mag hoogstens 3 keer na elkaar.** III = 3, maar 4 = IV.
  4. **Lange getallen:** lees van links naar rechts in stukjes: eerst duizenden (M), dan honderden (C, D), dan tientallen (X, L), dan eenheden (I, V).


---

## 9. Woordenboek (voor flashcards, §4.15)

Eigen omschrijvingen in kindertaal, gebaseerd op het beeldwoordenboek `[WB p.64-69]` en de lessen. Groep: **G** = Grieken, **R** = Romeinen, **G+R** = allebei.

| Woord | Uitleg | Groep | Les |
|---|---|---|---|
| het aardewerk | voorwerpen gemaakt van klei, zoals potten, vazen en kruiken | G+R | G2, G12 |
| de agora | het marktplein van een Griekse stad, waar mensen kopen, verkopen en praten | G | G2, G3 |
| de Akropolis | de hoge, veilige heuvel in Athene met belangrijke tempels | G | G2, G3 |
| het amfitheater | een groot, rond gebouw met een arena, waar Romeinen naar gladiatoren kijken | R | R18 |
| de amfoor | een grote kruik met twee oren, van aardewerk, voor wijn, olie of water | G+R | R25 |
| het aquaduct | een lange waterbrug die water van ver naar de stad brengt | R | R18 |
| de archeoloog | iemand die oude voorwerpen opgraaft en onderzoekt | G+R | G12, R26 |
| Archimedes | een Griekse wetenschapper en uitvinder; hij ontdekt waarom dingen drijven | G | G10 |
| de aristocratie | een kleine groep rijke mensen die veel macht heeft | G | G3 |
| Athene | de rijkste en machtigste Griekse stadstaat; nu de hoofdstad van Griekenland | G | G2, G3 |
| Augustus | de eerste Romeinse keizer; hij zorgt voor een lange tijd van vrede | R | R17, R20 |
| het badhuis | een openbaar gebouw om je te wassen, te ontspannen en vrienden te zien | R | R15, R18 |
| de beschaving | de manier waarop een volk samenleeft | G+R | G2 |
| de bron | alles wat ons iets vertelt over het verleden | G+R | G12 |
| de burger | een inwoner van een stad of land; in Athene een vrije man die mag meestemmen | G+R | G7, R17 |
| Carthago | een machtige stad in Noord-Afrika, de vijand van Rome | R | R20 |
| het christendom | het geloof dat gebaseerd is op de ideeën van Jezus Christus | R | R29 |
| Constantijn | de Romeinse keizer die na een droom christen wordt en het christendom toelaat | R | R29 |
| Cornelia Africana | een wijze Romeinse vrouw, bekend om de opvoeding van haar zonen; ze krijgt een standbeeld | R | R17, R18 |
| de democratie | het volk is de baas: de mensen mogen meebeslissen en stemmen | G | G3 |
| de dictator | een leider die alle macht heeft en alles alleen beslist | R | R20 |
| de filosoof | iemand die nadenkt over het leven en zich afvraagt wat echt waar is | G | G10 |
| het fort | een sterk gebouw waar soldaten de grens bewaken | R | R20 |
| Gallië | het gebied waar nu Frankrijk en België liggen; daar wonen de Kelten | R | R20 |
| de Germanen | een sterk volk ten noorden van de Rijn; vijanden van de Romeinen | R | R20 |
| de geschreven bron | een bron met tekst, zoals een boek of een brief | G+R | G12 |
| de gladiator | een vechter in het amfitheater (zwaardvechter) | R | R18 |
| het Griekse alfabet | het schrift van de oude Grieken, met letters als alpha, beta en gamma | G | G7 |
| de god, de godin | een machtig wezen dat de Grieken en Romeinen vereren | G+R | G12, R19 |
| de handel | goederen kopen, verkopen en ruilen | G+R | G7 |
| Hannibal | de generaal van Carthago die met olifanten over de Alpen trekt | R | R20 |
| de heirbaan (heirweg) | een Romeinse weg; "heir" is een oud woord voor leger | R | R20 |
| Hippocrates | een Griekse arts, de vader van de geneeskunde | G | G10 |
| de historicus | iemand die het verleden onderzoekt, vooral met oude teksten | G+R | G12, R26 |
| het imperialisme | gebieden veroveren om je rijk groter te maken | R | R15 |
| Jezus Christus | hij trekt rond en vertelt dat mensen goed voor elkaar moeten zijn; christenen volgen zijn ideeën | R | R29 |
| Julius Caesar | een Romeinse veldheer die Gallië verovert; hij is een dictator | R | R17, R20 |
| de keizer | de leider van het hele Romeinse Rijk | R | R17, R20 |
| de Kelten | het volk dat in Gallië woont; ze heten ook Galliërs | R | R20 |
| de komedie | een grappig toneelstuk | G | G10 |
| het koor | de groep die zingt in een Grieks toneelstuk | G | G10 |
| het labyrint | een doolhof | G | G5 |
| de landbouw | gewassen kweken en dieren houden voor voedsel | G+R | G3, R18 |
| de legende | een heel oud verhaal dat lang wordt doorverteld, zoals dat van Romulus en Remus | R | R15 |
| de limes | de grenzen van het Romeinse Rijk, bewaakt door soldaten | R | R20 |
| de migratie | met mensen naar een andere plaats trekken om daar te wonen | R | R20 |
| het mozaïek | een afbeelding gemaakt van duizenden kleine steentjes | R | R15 |
| de mythe | een oud verhaal over goden en helden, met een wijze les | G | G5, G12 |
| de nederzetting | een nieuw dorp of nieuwe stad die een volk buiten zijn eigen land bouwt | G | G7 |
| het offer | een geschenk aan de goden, zoals wijn, olie of bloemen | G+R | G12, R18 |
| de Olympische Spelen | sportwedstrijden die de Grieken om de vier jaar in Olympia houden | G | G10 |
| de Olympos | de hoge berg waar volgens de Grieken de goden wonen | G | G12 |
| de ongeschreven bron | een bron zonder tekst, zoals een pot, een gebouw of een munt | G+R | G12 |
| de oudheid | de periode waarin de oude Grieken en de Romeinen leven | G+R | intro |
| het overblijfsel | wat ergens van overgebleven is | G+R | G2 |
| het Parthenon | de grote tempel voor de godin Athena, op de Akropolis | G | G2, G12 |
| Pax Romana | "Romeinse vrede": een lange tijd van vrede onder keizer Augustus | R | R20 |
| de ploeg | een werktuig om de grond los te maken, vaak getrokken door ossen | G+R | G3, R18 |
| de polis | het Griekse woord voor stadstaat | G | G3 |
| Pompeï | een Romeinse stad die bedolven werd onder de as van de Vesuvius | R | R26 |
| de Rijn | een grote rivier, in het noorden de grens van het Romeinse Rijk | R | R20 |
| Rome | de hoofdstad van het Romeinse Rijk | R | R15 |
| de Romeinse cijfers | getallen geschreven met hoofdletters, zoals I, V, X, L, C, D en M | R | R18 |
| het Romeinse Rijk | het grote rijk van de Romeinen, van Europa tot Afrika en het Midden-Oosten | R | R15 |
| Romulus en Remus | de tweelingbroers uit de legende over het ontstaan van Rome | R | R15 |
| de slaafgemaakte | iemand die niet vrij is en voor een meester moet werken | G+R | G7, R18 |
| Socrates | een Griekse filosoof die mensen aan het denken zet met veel vragen | G | G10 |
| Solon | een leider van Athene die eerlijkere wetten maakt; zo begint de democratie | G | G3 |
| Sparta | een grote Griekse stadstaat waar jongens als soldaat worden opgevoed | G | G2, G3 |
| de stadstaat | een stad met het land eromheen, met een eigen bestuur en eigen wetten | G+R | G3 |
| de standenmaatschappij | een samenleving waarin niet iedereen dezelfde rechten heeft | G+R | R18 |
| de tempel | een gebouw om de goden te vereren | G+R | G12, R18 |
| Tongeren | een stad in België met veel resten uit de Romeinse tijd | R | R20 |
| de tragedie | een droevig toneelstuk | G | G10 |
| de veldslag | een gevecht tussen twee legers | R | R20, R29 |
| Velzeke | een plaats in Oost-Vlaanderen waar Romeinse voorwerpen gevonden worden | R | R20 |
| de Vesuvius | de vulkaan bij Napels die Pompeï bedolf | R | R26 |
| de villa | het grote huis van een rijke Romein | R | R15 |
| de volksvergadering | de bijeenkomst waar de mannen van Athene samen beslissen | G | G3 |
| de vreemdeling | iemand die in een stad woont, maar er niet geboren is | G | G7 |
| het wastablet | een plankje met was waarop je schrijft met een stift | G+R | G7, R20 |
| de woonkazerne | een gebouw met kleine appartementen waar arme Romeinen wonen | R | R15 |
| de zuil | een dikke stenen paal die een gebouw ondersteunt | G+R | G2 |
| voor onze tijd (v.o.t.) | alle jaren vóór jaar 1, de geboorte van Jezus | G+R | R29 |
| onze tijd (o.t.) | de jaren vanaf jaar 1 tot nu | G+R | R29 |

**Personen uit de verhalen (G):** Theseus (verslaat de Minotaurus), Ariadne (geeft de toverdraad), Aegeus (koning van Athene), Minos (koning van Kreta), de Minotaurus (half mens, half stier), Odysseus (bedenkt het houten paard), Menelaos (koning van Sparta), Helena (koningin van Sparta), Paris (prins van Troje), Zeus (oppergod).

---

## 10. Toetsen en zelfcontrole

### 10.1 Nieuw scherm: "Ken of kan ik het?"

Zoals de laatste kolom van de toetswijzer `[WB p.70-71]`:
- Toon alle leerdoelen uit §3, per les gegroepeerd, als "Ik kan …"- of "Ik weet …"-zinnen in kindertaal. Bijvoorbeeld: "Ik kan uitleggen wat democratie is."
- Per doel drie smileys om aan te tikken (nog niet / een beetje / ja!). Bewaar dit in `localStorage` (zelfde sleutel, veld `kk: {code: 0|1|2}`).
- Per doel twee knoppen: **"Leer het"** (opent het juiste kaartje) en **"Test het"** (2 snelle vragen met die code).
- Bovenaan: "Je kent al 14 van de 30 doelen." Gebruik een balk, geen cirkel.
- Onderaan dezelfde boodschap als in het werkboek: "Maak nu je oefentoets op Kabas." (gewone tekst, geen link).

### 10.2 Grote oefentoetsen (bestaande id's behouden)

| id | Titel | Opbouw |
|---|---|---|
| `toets-g` | De oude Grieken | 1 vraag per G-doel (12 doelen); G10.1 krijgt 2 vragen → **13 vragen** |
| `toets` | De Romeinen | 1 vraag per R-doel (18 doelen) + 1 Romeinse cijfers → **19 vragen** |
| `toets-all` | Grieken én Romeinen | 20 willekeurige doelen (minstens 8 G en 8 R), 1 vraag per doel → **20 vragen** |

Regels voor de grote toetsen:
- Neem geen `open`-vragen en geen vragen waarvan het antwoord alleen in een `[EXTRA]`-weetje staat.
- `order` hoogstens 5 items, `sort` hoogstens 6 items.
- Resultaatscherm: score, sterren, en per **leerdoel** een rode of groene stip met de doelzin. Bij rood een knop naar het juiste kaartje.
- Optionele **toetsmodus**: geen uitleg na elke vraag, wel alles samen op het einde. Standaard blijft de oefenmodus (met uitleg) aan.

### 10.3 Dekking

Elk van de 30 doelen uit §3 heeft in dit document minstens 3 vragen (G3.1, G10.1, G12.2 en R29.2 hebben er 15 of meer). In totaal staan er zo'n 235 vragen in, plus de `open`-vragen. Laat Cursor een klein script schrijven dat per code het aantal vragen telt en een waarschuwing geeft onder 3.

---

## 11. Taalhoek (optioneel, uit de toetswijzer Taal, blz. 72)

Een apart item op het startscherm, met een andere kleur, en **los van de sterren voor Wereld**. Thema-zinnen om te oefenen.

**11.1 Woordsoorten kleuren** (Les 4) `[WB p.12]`
Tik een woord en kies een kleur: **groen** = lidwoord, **geel** = zelfstandig naamwoord, **blauw** = bijvoeglijk naamwoord. Andere woorden laat je wit.
- De huizen zijn eenvoudig. → *De* (groen), *huizen* (geel), *eenvoudig* (blauw)
- We staan op een hoge rots. → *een* (groen), *hoge* (blauw), *rots* (geel)
- Dit oude gebouw is een tempel. → *oude* (blauw), *gebouw* (geel), *een* (groen), *tempel* (geel)
- Een kleine groep rijke mensen bestuurt de stad. → *Een* (groen), *kleine* (blauw), *groep* (geel), *rijke* (blauw), *mensen* (geel), *de* (groen), *stad* (geel)
- De Romeinen bouwen sterke bruggen. → *De* (groen), *Romeinen* (geel), *sterke* (blauw), *bruggen* (geel)
- Het volk is de baas. → *Het* (groen), *volk* (geel), *de* (groen), *baas* (geel)

**11.2 Zinsdelen zoeken** (Les 14) `[WB p.30]`
Elk zinsdeel geeft antwoord op een vraag (Wie doet er iets? Wat doet hij? Wat? Wanneer? Voor wie? …). Het kind tikt tussen de woorden om strepen te zetten.
- / De acteurs / dragen / maskers / .
- / Ze / vertellen / soms / delen van het verhaal / .
- / De Griekse soldaten / openen / in de nacht / de poorten / voor hun leger / .

**11.3 Zinsdelen van plaats wisselen** (Les 22) `[WB p.50]`
De zinsdelen staan als blokjes. Het kind tikt ze in een nieuwe volgorde en kiest een leesteken (. of ?).
Controle: alle blokjes gebruikt; de **persoonsvorm** staat op plaats 2 (gewone zin, met punt) of op plaats 1 (vraagzin, met vraagteken); de eerste letter is een hoofdletter (automatisch aanpassen).
- / Julius Caesar / trekt / met zijn soldaten / naar Gallië / .
  - Juist zijn bv.: "Met zijn soldaten trekt Julius Caesar naar Gallië." / "Naar Gallië trekt Julius Caesar met zijn soldaten." / "Trekt Julius Caesar met zijn soldaten naar Gallië?"
- / De Romeinen / gaan / naar het badhuis / om zich te wassen / .
- / Romeinse soldaten / bewaken / de grenzen / tegen vijanden / .
- / In het Romeinse Rijk / is / landbouw / heel belangrijk / .

**11.4 Leestips** (Les 2, 9, 17, 25) als korte hulpkaartjes bij de verhalen:
- Markeer belangrijke woorden tijdens het lezen.
- Stop af en toe en vraag je af: wie, waar, wanneer, wat gebeurt er en waarom?
- Vraag je af: over wie of wat gaat deze tekst, en waarom is dat belangrijk?

---

## 12. Gevoelige onderwerpen: zo verwoorden

| Onderwerp | In het werkboek | In de app |
|---|---|---|
| Het einde van koning Aegeus (Minotaurus) | Staat er expliciet in (blz. 13) | "Koning Aegeus is zo verdrietig dat hij sterft." Niet beschrijven hoe. Geen vraag over de manier. |
| Lichamen in Pompeï | Gipsafgietsels, "soms ook verdrietig" | Eén keer vermelden, als weetje. Geen afbeeldingen van lichamen. In de bron-vraag: "afgietsels van mensen". |
| Kruisiging van Jezus | Eén zin | Eén feitelijke zin ("Pilatus laat hem kruisigen."), zonder details. |
| Slavernij | Slaafgemaakten, slavenmarkt, "geluk/pech" | Altijd "slaafgemaakten". "Geluk" en "pech" tussen aanhalingstekens, met de zin dat het voor niemand echt geluk is. |
| Gladiatoren | Gevechten tegen elkaar of tegen dieren | "vechten", geen bloed of verwondingen tonen. |
| Moord op Caesar, verwoesting van Troje | Kort | Eén zin, geen geweld uitwerken. |
| Atleten zonder kleren | Staat erin, met de reden | Feitelijk vermelden met de reden, geen afbeelding. |
| "Mannen zijn meer waard dan vrouwen" | Video-aantekeningen blz. 7 | Altijd: "De Grieken vonden toen dat … Nu vinden we dat iedereen evenveel waard is." |
| Geloof | Verhaal van Jezus, droom van Constantijn | Neutraal vertellen ("Christenen geloven dat …", "Volgens het verhaal …"). |

---

## 13. Checklist voor Cursor (acceptatie)

**Inhoud**
- [ ] Alle lessen uit §5 tot §7 zitten in de app met de gegeven `id`, in deze volgorde:
  - Grieken: `intro`, `g2`, `g3`, `g5`, `g7`, `g9`, `g10`, `g12`
  - Romeinen: `l15`, `l17`, `l18`, `l19`, `l20`, `l25`, `l26`, `l29`, `num`
  - Herhaling: `h23`, `h31`
- [ ] Ondersteunende lessen (`[TAAL]`) krijgen een klein label "extra oefening" op hun lescard.
- [ ] Alle correcties uit §2 zijn doorgevoerd. Zoek in de code: er komt **geen** "domus", "insula", "atrium", "bulla", "voor Christus", "na Christus", "thermen" of "forum" meer voor (behalve in een `[EXTRA]`-weetje).
- [ ] Elke vraag heeft een leerdoelcode; het dekkingsscript (§10.3) geeft geen waarschuwingen.
- [ ] Geen `[EXTRA]`-weetjes in de grote toetsen.

**Oefenvormen**
- [ ] Alle types uit §4 werken met alleen tikken, op 360 px breed, zonder horizontaal scrollen.
- [ ] "Lees voor" leest bij elk type de vraag plus de keuzes, kaartjes of zinnen voor.
- [ ] "Oefen je foutjes" werkt voor elk type.
- [ ] `open`-vragen tellen niet mee in de score van een lesquiz.
- [ ] Knoppen zijn minstens 44 px hoog, invoervelden 16 px, en de focus is zichtbaar.
- [ ] Animaties staan uit bij `prefers-reduced-motion`.

**Techniek**
- [ ] `localStorage`-sleutel `romeinen-oefenen-v1` blijft; bestaande sterren en munten laden nog na de update. Nieuwe velden (`kk`, niveau van de Romeinse cijfers) worden toegevoegd zonder oude data te wissen.
- [ ] Alle lees- en schrijfacties in `localStorage` staan in `try/catch`.
- [ ] Licht en donker thema zijn allebei goed leesbaar.
- [ ] Geen externe afbeeldingen (de artifact-omgeving blokkeert ze). Alle tekeningen zijn inline SVG.
- [ ] Een headless test doorloopt elke lesquiz en elke grote toets volledig, zonder fouten in de console.

---

*Einde van het document. De inhoud is herschreven in eigen woorden en volgt de werkboektermen; paginaverwijzingen zijn er om snel te kunnen vergelijken met het werkboek.*
