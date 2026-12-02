[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Free Residential Construction Estimating Excel Template: Home Building Cost Calculator, Material Takeoff (BOQ) & Job Costing Spreadsheet

<img width="1047" height="790" alt="Voorbeeld van de Excel-sjabloon voor bouwkostenraming in de residentiële bouw" src="https://github.com/user-attachments/assets/bbbf18ff-9749-4d98-a021-5d347d8280c1" />

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Editions](https://img.shields.io/badge/Editions-Free%20Core%20(%240)%20%2B%20Pro%20Contractor-brightgreen.svg)](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating)
[![Platform](https://img.shields.io/badge/Platform-Web%20Browser%20%2B%20Excel%20365%20%2F%202021%2B-informational.svg)](#)
[![Standard](https://img.shields.io/badge/Structure-16%20CSI%20Divisions-orange.svg)](#)
[![Skill Level](https://img.shields.io/badge/Skill%20Level-Beginner%20Friendly%20%2F%20Zero%20Formulas-success.svg)](#)

Een **gratis Excel-sjabloon voor bouwkostenraming in de residentiële bouw** en een **interactieve, browsergebaseerde kostencalculator voor woningbouw**, ontworpen voor **kleine aannemers, zelfbouwers die voor het eerst bouwen, woningrenovateurs en vastgoedbeleggers die woningen opknappen en doorverkopen** die bankklare cijfers willen zonder `$500+/month` te betalen voor opgeblazen bouw-ERP-software.

Gebaseerd op de industriestandaard van de **16 CSI MasterFormat-divisies** verandert deze kant-en-klare **hoeveelheidsopname (BOQ) en kostenadministratie** uw plattegrondmaten, eenheidsprijzen, zaagverliesfactoren en lokale omzetbelasting automatisch in een nauwkeurig **budget per vierkante voet (`$/sq ft`)**, een **vergelijking van offertes van onderaannemers** en een **tracker voor budget versus werkelijke kosten**—zonder ook maar één formule te schrijven en zonder VBA-macro's.

> **Twee duidelijke versies op één pagina (Core voor altijd gratis + optionele Pro-upgrade):**
> - **Free Core Edition (`$0`):** Een voor 100 % ontgrendelde, voortdurend bijgewerkte Excel-werkboek met 7 werkbladen dat uw volledige interne bouwbudget afhandelt—hoeveelheidsopnames, verlies, omzetbelasting, samenvoeging van de 16 divisies, nivellering van offertes van onderaannemers en live budget-versus-werkelijk-tracking. Geen proefbeperkingen, geen watermerken.
> - **Pro Contractor Edition (eenmalige upgrade):** Gebouwd op exact dezelfde 7-blads-engine, met **5 commerciële modules voor winstbescherming** (Engine voor overheadkosten en marge, 1-klik PDF-voorstel voor klanten, wijzigingsopdrachten-log en ondertekenformulier, opnameplan van de geldverstrekker en kasstroomwaarschuwingen, Good/Better/Best Value Engineering-simulator en converteerders voor hoeveelheidsopname voor 8 vakgebieden + herbruikbare prijsbibliotheek).

### Sneltoegang: online proberen, voorbeeld bekijken of downloaden

- 🌐 [**Start de gratis webgebaseerde kostencalculator voor woningbouw (directe browsertool — zonder aanmelding)**](https://hyvoid.github.io/residential-boq-template/)
  *Test live hoeveelheidsopnames, pas verlies- en belastingregels aan en bekijk het executive KPI-dashboard direct in uw browser.*
- 📥 [**Download de gratis Free Core Edition (`$0`) of upgrade naar Pro bij Theseus Workshop (`.xlsx`)**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating)
  *Kies **Free Core Edition (`$0`)** voor directe interne kostenraming, of **Pro Contractor Edition** voor klantklare voorstellen, wijzigingsopdrachten en opnameplannen.*
- 👀 [**Bekijk de opmaak van het werkblad in Google Sheets**](https://docs.google.com/spreadsheets/d/1tdW6S108rLNGHM1scdiwruNoZ08HrQ2U/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)
  *(Compatibiliteitsopmerking: Google Sheets kan af en toe `#NAME?`-waarschuwingen tonen door verschillen in dynamische matrixformules van Microsoft Excel 365. Open het gedownloade `.xlsx`-bestand in Microsoft Excel 365 of Excel 2021+ voor het volledige geautomatiseerde gedrag.)*

---

## Bouwkostenraming 101: De 4 blinde vlekken in de branche die beginnende budgetten vernietigen (en hoe dit werkblad ze oplost)

De meeste zelfbouwers, beginnende renovateurs en kleine aannemers verliezen geen geld omdat ze slecht kunnen optellen. Ze verliezen geld omdat residentiële bouw wordt beheerst door **vier structurele financiële wetten** die niemand u leert totdat u er zelf voor betaalt.

U heeft geen graad in hoeveelheidsopname nodig om deze regels onder de knie te krijgen—dit sjabloon bedraadt alle vier direct in zijn architectuur, zodat u vanaf dag een professionele kostenbeheersing krijgt:

### 1. De blinde vlek „Plattegrond versus kasboek" (Het verborgen 13,4%-materiaallek)
- **De beginnersfout:** `1,000 sq ft` vloerafwerking meten op een plattegrond, vermenigvuldigen met `$4.00/sq ft` en `$4,000` budgetteren.
- **De branchewet:** In de fysieke bouw worden materialen gezaagd, bijgesneden en gebroken (`5%–15%` zaagverlies), en de leverancier rekent lokale omzetbelasting (`6%–10%`) over de *gehele gekochte materiaalhoeveelheid*—niet over de netto plattegrondoppervlakte. Onderwijl wordt arbeid van de ploeg meestal anders belast (of is belastingvrij), afhankelijk van het rechtsgebied.
- **De werkelijke impact:** Met een standaard verliesfactor van `5%` en `8%` omzetbelasting is uw werkelijke rekening van de leverancier `$4,536` (`1,000 * 1.05 * $4.00 * 1.08`), niet `$4,000`. **Dat is een onzichtbaar lek van 13,4% voordat ook maar één hamer is geheven.** Bij `$100,000` aan materiaal wist het vergeten van de gecombineerde verlies- en belastingwiskunde stilzwijgend `$13,400` aan winst of persoonlijke spaargelden.
- **Hoe dit werkblad u beschermt:** Voer alleen uw ruwe plattegrondhoeveelheid (`Base Qty`) en schapprijzen in. `02_BOQ_Takeoff` past automatisch globale of regelspecifieke verliesfactoren toe, belast **alleen materialen** en houdt arbeids- en apparatuurtarieven netjes gescheiden.

### 2. De val „Blind offerte-forfait" (Te veel betalen in het hoogseizoen versus lokkertje met goedkope wijzigingsopdrachten)
- **De beginnersfout:** Drie forfaitaire offertes van onderaannemers verzamelen (`$38,000`, `$48,500`, `$52,000`) en blind de goedkoopste kiezen—of de middelste nemen en op het beste hopen.
- **De branchewet:** Zonder uw eigen bottom-up interne basislijn kunt u niet weten of de goedkoopste inschrijver een koopje is of een val (hij laat ruwleidingkleppen, armaturen of afvoerkosten weg om u midden in de bouw te confronteren met `$12,000` aan verplichte wijzigingsopdrachten)—en evenmin of alle drie de offertes in het drukke bouwseizoen met `20%` zijn opgeblazen.
- **Hoe dit werkblad u beschermt:** Omdat uw hoeveelheidsopname een onafhankelijke, volledig belaste basislijn per vakgebied opbouwt (zeg `$42,000`), maakt het plakken van `Sub A`, `Sub B` en `Sub C` in `04_Subcontractor_Comparison` de waarheid direct zichtbaar: `$38,000` ligt `-9.5%` onder de basislijn (*rode vlag: controleer ontbrekende scope!*), terwijl `$48,500` een toeslag van `+$6,500 (+15.5%)` draagt. U onderhandelt met harde cijfers in plaats van met gissingen.

### 3. De wet van „80/20-concentratie van vakgebieden" (Op de verkeerde regels onderhandelen)
- **De beginnersfout:** Alle regels gelijk behandelen—dagen besteden aan het jagen op `$300` korting op badkraantjes of verf, terwijl u over de structurele eenheidsprijzen heen leest.
- **De branchewet:** In vrijwel elke residentiële bouw **verbruiken slechts 3 van de 16 CSI-bouwdivisies (doorgaans houtskelet, beton/fundering en MEP—mechaniek, elektra, sanitair) 50% tot 65% van uw totale harde kosten.** Een kleine ramingsfout van `5%` in het houtskelet vernietigt meer liquiditeit dan het halveren van uw verlichtingsbudget.
- **Hoe dit werkblad u beschermt:** `06_Dashboard` rangschikt automatisch uw **Top 3 kostensturende divisies** naar geldaandeel en **`$/sq ft`**. In minder dan 60 seconden ziet u precies welke drie vakgebieden bepalen of uw project winstgevend blijft—zo richt u uw onderhandelingsenergie op waar het echte geld zit.

### 4. De blinde vlek „Schoendoos-bonnetjes-postmortem" (Overschrijdingen te laat ontdekken)
- **De beginnersfout:** Een raming in het ene werkblad maken en dan leveranciersbonnetjes en facturen van aannemers in een map of de bankfeed gooien om ze na afloop van de klus op te tellen.
- **De branchewet:** Bouwuitgaven verlopen sequentieel. Als graafwerk en fundering in maand 1 `$8,000` over het budget gaan en u dat pas in maand 6 merkt, is dat geld voor altijd verloren. Vangt u het in maand 1 op, dan heeft u nog vijf maanden om downstream afwerkingen (keukens, tegels, landschapsarchitectuur) aan te passen en binnen budget te eindigen.
- **Hoe dit werkblad u beschermt:** `05_Budget_Cost_Control` houdt **Geraamde basislijn, Goedgekeurd budget en Werkelijke facturen** naast elkaar per vakgebied in exact hetzelfde werkboek. Zodra een vakgebied zijn goedgekeurde toelage met `$1` overschrijdt, markeert een automatische `⚠️ OVER BUDGET`-waarschuwing dit direct.

---

### De branchelogica in actie: een voorbeeld in 1 minuut doorgerekend

Stel dat u een residentiële bouw ramt van **`2,000 sq ft`** met `5%` standaardverlies, `10%` risicoreserve en `8%` omzetbelasting, eenmaal ingesteld in `00_Parameters`.

U voert één regel vloerafwerking in in `02_BOQ_Takeoff`:
- **Basis hoeveelheid:** `1,000 sq ft` | **Regelverlies:** *(leeg gelaten -> erft 5%)* | **Materiaaltarief:** `$4.00` | **Arbeidstarief:** `$2.50` | **Apparatuur/onderaannemer-tarief:** `$0.50`

Het werkboek voert automatisch de volledige commerciële opbouw uit:

```text
1. Adjusted Purchase Qty : 1,000 * (1 + 5%)             = 1,050 sq ft
2. Taxed Material Cost   : 1,050 * $4.00 * (1 + 8%)     = $4,536
3. Labour Cost (no tax)  : 1,050 * $2.50                = $2,625
4. Equip / Sub Cost      : 1,050 * $0.50                = $525
---------------------------------------------------------------------
   Total Line-Item Cost  : $4,536 + $2,625 + $525       = $7,686
```

Over alle 16 divisies heen nemen we aan dat uw basis harde kosten uitkomen op **`$300,000`**:
- **Risicoreserve (`10%`):** `$30,000`
- **Totale raming van het project:** `$330,000`
- **Projectbenchmark (`$/sq ft`):** `$330,000 / 2,000 sq ft = $165 / sq ft`

In plaats van te staren naar één geheimzinnig forfait ziet u direct **welke vakgebieden de `$165/sq ft` sturen**, de exacte **verdeling materiaal versus arbeid versus apparatuur**, hoe **offertes van onderaannemers zich verhouden tot uw basislijn** en of **de live uitgaven op de bouwplaats nog veilig zijn**.

---

## Kies uw editie: Free Core (`$0`) versus Pro Contractor Edition

We maken onze gratis tools nooit onbruikbaar. **De Free Core Edition lost interne kostenbeheersing volledig op.** Wanneer u klaar bent om dat interne budget om te zetten in winnende klantvoorstellen, ondertekende wijzigingsopdrachten en door de geldverstrekker geaccepteerde opnameplannen, breidt de **Pro Contractor Edition** precies hetzelfde werkboek uit met 5 commercieel sterke modules:

| Fase van de commerciële workflow | Free Core Edition (`$0` voor altijd — 7 bladen) | Pro Contractor Edition (eenmalige upgrade — 14 bladen) |
| :--- | :--- | :--- |
| **Interne kostenraming & BOQ** (`00`–`03`)<br>*16 CSI-divisies, automatisch verlies en omzetbelasting, `$/sq ft`-uitsplitsing* | ✅ **Inbegrepen (volledig & ontgrendeld)** | ✅ **Inbegrepen** |
| **Nivellering van offertes van onderaannemers** (`04`)<br>*Benchmark `Sub A / B / C` tegen uw interne basislijn* | ✅ **Inbegrepen (volledig & ontgrendeld)** | ✅ **Inbegrepen** |
| **Budget-versus-werkelijk-kostenbeheersing & KPI-dashboard** (`05`–`06`)<br>*Live `⚠️ OVER BUDGET`-signalen & Top 3 kostensturende divisies* | ✅ **Inbegrepen (volledig & ontgrendeld)** | ✅ **Inbegrepen** |
| **Module 1: Winst-engine & PDF-voorstel voor klant** (`07`–`08`)<br>*Toewijzing van overheadkosten, converter van opslag naar marge & 1-klik klantofferte waarbij interne kosten verborgen blijven* | — | ✅ **Alleen Pro** |
| **Module 2: Wijzigingsopdrachten-log & ondertekenformulier** (`09`)<br>*Track upgrades tijdens de bouw, print ondertekenbare CO-formulieren van één pagina en synchroniseer herziene budgetten automatisch* | — | ✅ **Alleen Pro** |
| **Module 3: Mijlpaal-opnameplan & kasstroom** (`10`)<br>*Koppel 16 vakgebieden aan banklening-opnames en activeer `⚠️ CASH FLOW NEGATIVE`-waarschuwingen voordat het geld op raakt* | — | ✅ **Alleen Pro** |
| **Module 4: Simulator Good / Better / Best & VE** (`11`)<br>*Drieniveau-opties naast elkaar, budgetbesparings-sandbox met selectievakjes en stresstest voor materiaalinflatie* | — | ✅ **Alleen Pro** |
| **Module 5: Converteerders voor hoeveelheidsopname voor 8 vakgebieden & slimme prijsbibliotheek** (`12`–`13`)<br>*Zet kamermaten om in bestellingen voor beton/gipsplaat/stijlen/verf + herbruikbare `XLOOKUP`-eenheidsprijsbibliotheek* | — | ✅ **Alleen Pro** |

> 👉 [**Download de Free Core Edition (`$0`) of pak de Pro Contractor Edition bij Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating) — *Beide versies staan op dezelfde productpagina. Begin gratis om de workflow te testen, of ontgrendel vandaag alle 14 bladen voor minder dan de prijs van een lunch.*

---

## Waarom lege werkbladen breken – en wat dit sjabloon automatiseert

Veel beginners beginnen met een leeg Excel-blad of een eenvoudige tabel met drie kolommen—en verliezen dan duizenden wanneer een statisch `=SUM()`-bereik nieuw ingevoegde rijen mist of de omzetbelasting ongelijkmatig wordt toegepast:

| Uitdaging bij bouwbudgettering | Typisch risico bij DIY / leeg werkblad | Dit geautomatiseerde 16-divisies-Excel-sjabloon |
| :--- | :--- | :--- |
| **Hoeveelheidsopname (QTO) & verliesberekening** | `=1000*1.05` hard coderen in cellen maakt bestellingen bij de houthandel onmogelijk te controleren of globaal bij te werken. | Voer alleen netto plattegrondhoeveelheden in (`Base Qty`). Lege verliescellen erven automatisch uw globale standaard uit `00_Parameters`, terwijl u specifieke vakgebieden netjes kunt overschrijven (`10%–15%`). |
| **Scheidingslijn omzetbelasting versus arbeidskosten** | Lokale omzetbelasting vergeten (verlies `6%–10%`) of per ongeluk arbeid en apparatuurhuur belasten. | Scheidt automatisch **belaste materiaalkosten**, **arbeidskosten** en **apparatuur-/onderaannemerkosten** op elke regel van de BOQ. |
| **Samenvoeging van de 16 CSI MasterFormat-divisies** | Nieuwe rijen invoegen breekt statische `=SUM(D2:D50)`-bereiken en laat regels stilzwijgend wegvallen uit uw offertetotaal. | Dynamische `SUMIFS`-spilarchitectuur voert onbeperkte regels automatisch samen in **16 standaard residentiële vakgebieden** en berekent **`$/sq ft` per vakgebied**—nooit meer een formule slepen of repareren. |
| **Nivellering van offertes van onderaannemers** | Offerte-PDF's van leveranciers blijven in e-maildraden liggen zonder appels-appels-vergelijking met uw basislijn. | `04_Subcontractor_Comparison` vergelijkt `Sub A`, `Sub B` en `Sub C` met uw interne divisieraming en markeert automatisch **laagste inschrijver, winnende prijs en `$`- / `%`-afwijking**. |
| **Werkelijke kosten versus budget volgen** | Bonnetjes staan in een apart boekje of een bank-app, losgekoppeld van de oorspronkelijke vakgebiedbudgetten. | `05_Budget_Cost_Control` lijnt **geraamde basislijn, goedgekeurd budget en werkelijke uitgaven** per vakgebied uit en activeert directe `⚠️ OVER BUDGET`- of `✅ OK`-signalen. |
| **Presentaties aan geldverstrekker, investeerder en klant** | Een rommelige tabel van 400 rijen aan een bankmedewerker of huiseigenaar geven vertraagt goedkeuringen en doodt vertrouwen. | `06_Dashboard` voert alles samen in één heldere executive-weergave—en **Pro** voegt een schoon, klantklaar PDF-voorstelblad toe dat uw interne kosten volledig verbergt. |

---

## Voor wie dit is gebouwd (en praktijkscenario's)

U heeft geen enterprise-bouwsoftware (zoals Procore of Buildertrend) of een boekhoudkundige achtergrond nodig om strakke cijfers te voeren en als een ervaren professional over te komen bij banken, klanten en onderaannemers:

- **Zelfbouwers voor het eerst en huiseigenaren die zelf bouwen:** Maak een **woningbouwbudget met 16 divisies** dat klaar is voor de geldverstrekker, met realistische `$/sq ft`-benchmarks en risicoreserves, voordat u grond koopt of gaat zitten met de bouwkredietmedewerker.
- **Kleine aannemers (GC's) en bouwers van maatwerkwoningen:** Standaardiseer offertes voor woningen van `1,500–3,500+ sq ft`, bescherm overheadkosten en brutomarges tijdens het piekseizoen voor offertes en verstuur geloofwaardige voorstellen in minder dan een uur.
- **Woningrenovateurs en klussersbedrijven:** Ram keuken-, badkamer-, kelder- en aanbouwprojecten waarbij hoger sloopverlies (`10%–15%`), klantupgrades (wijzigingsopdrachten) en afwerkings-toelages strikte beheersing eisen—zonder maandelijkse SaaS-abonnementen.
- **Woningflippen en vastgoedbeleggers (BRRRR / Fix-and-Flip):** Onderzoek renovatiewerkzaamheden (SOW) nauwkeurig voordat u een bod doet, en zorg dat uw maximaal toegestane bod (MAO) rekening houdt met echte belaste materiaalkosten, arbeidstarieven en opnamemijlpalen.
- **Gespecialiseerde onderaannemers en junior calculatoren (houtskelet, beton, dakbedekking, gipsplaat, MEP):** Bereken exacte bestelhoeveelheden bij de leverancier, arbeidskosten van de ploeg en apparatuurlasten consistent bij elke offerteherziening.

> **Eerlijke opmerking over de reikwijdte:** Dit werkboek is een speciaal instrument voor **raming vóór de bouw, hoeveelheidsopname (BOQ), nivellering van offertes en kostenadministratie op divisieniveau** (plus voorstellen, wijzigingsopdrachten en opnameplannen in Pro). Het is bewust lichtgewicht en vervangt **geen** software voor dubbel boekhouden (zoals QuickBooks) of complexe critical-path-Gantt-planningssuites.

---

## 5-staps plug-and-play-workflow (geen Excel-formules nodig)

Elke rekenengine, elke werkbladoverschrijdende `SUMIFS`-samenvoeging, elke belastingsvermenigvuldiger en elke budgetoverschrijdingsvlag is al voor u gebouwd. Schrijf nooit een formule en sleep geen cel naar beneden in een kolom—voer gewoon uw cijfers in in de daarvoor bestemde invoercellen:

1. **Stel de projectregels eenmalig in (`00_Parameters`):** Voer drie globale getallen in: **standaard verliespercentage** (bijv. `5%`), **risicoreserve** (bijv. `10%`) en **lokale omzetbelasting** (bijv. `8%`).
2. **Bepaal de projectgrootte (`01_Project_Setup`):** Voer uw projectnaam en **bruto vloeroppervlakte (`sq ft`)** in, zodat elk vakgebied en elke KPI-kaart automatisch **`$/sq ft`** berekent.
3. **Voer plattegrondmaten en eenheidsprijzen in (`02_BOQ_Takeoff`):** Kies een vakgebied uit de **dropdownlijst met 16 CSI-divisies**, voer uw netto `Base Qty` in en vul de **eenheidsprijzen voor materiaal, arbeid en apparatuur** in. Verlies, belasting en regeltotalen vullen zich automatisch in. *(In Pro haalt u maten direct uit `12_Takeoff_Converters` en vult u eenheidsprijzen automatisch aan vanuit `13_Master_Pricebook`.)*
4. **Vergelijk offertes en volg live uitgaven (`03` -> `05`):**
   - Bekijk de totalen per vakgebied in `03_Division_Summary`.
   - Plak tot 3 leveranciersoffertes (`Sub A / B / C`) in `04_Subcontractor_Comparison` om lokkertjes of opgeblazen prijzen te ontdekken.
   - Leg echte leveranciersbonnetjes en opnames vast in `05_Budget_Cost_Control` om de status `✅ OK` versus `⚠️ OVER BUDGET` realtime te bewaken.
5. **Bekijk uw executive-dashboard (`06_Dashboard`) — en ga in Pro richting klanten (`07`–`11`):** Bekijk uw **basisraming, risicoreserve, totaalbedrag, totale `$/Sq Ft` en Top 3 kostensturende divisies**. In de Pro Edition gaat u direct door naar `07_Pricing_Markup` en `08_Client_Proposal` om met één klik een voorzien van uw merk PDF-offerte te printen.

👉 [**Test de kern-engine live in uw browser**](https://hyvoid.github.io/residential-boq-template/) of [**download Free Core (`$0`) / Pro Contractor Edition bij Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating).

---

## Onder de motorkap: transparante werkboekarchitectuur en audittrail

Goede financiële tools zouden geen black boxes moeten zijn. Of u nu een beginner bent die gerust gesteld wil zijn dat de wiskunde niet breekt, of een ervaren calculator die de logica vóór invoering controleert—hier is precies beschreven hoe de Core-engine met 7 bladen werkt (en hoe Pro die netjes uitbreidt zonder VBA).

### Core-datastroom met 7 bladen (`Input -> Calculation -> Aggregation -> Comparison -> Decision`)

| Laag | Werkblad | Rol | Invoer / Automatisering |
| :--- | :--- | :--- | :--- |
| **Parameters** | `00_Parameters` | Globale verlies-, risico- en belastingregels en hoofdlijst van 16 CSI-divisies | Handmatige instelling |
| **Projectinstellingen** | `01_Project_Setup` | Projectidentiteit en bruto vloeroppervlakte (`sq ft`) | Handmatige invoer |
| **Hoofdgegevens** | `02_BOQ_Takeoff` | Single Source of Truth voor BOQ-hoeveelheden, eenheidsprijzen en kostenopbouw per regel | Handmatige invoer + dynamische spilformules |
| **Analyse** | `03_Division_Summary` | Automatische samenvoeging per 16 CSI-divisies (`%`-aandeel & `$/sq ft`) | 100 % formulegegenereerd |
| **Vergelijking** | `04_Subcontractor_Comparison` | Interne basislijn versus nivellering van `Sub A / B / C` | Handmatige offertes + automatische afwijking |
| **Beheersing** | `05_Budget_Cost_Control` | Geraamd versus goedgekeurd versus werkelijk en waarschuwingen | Handmatige werkelijke waarden + automatische vlaggen |
| **Beslissing** | `06_Dashboard` | Executive-KPI's, kostenstructuur en Top 3 kostensturende divisies | 100 % formulegegenereerd + grafieken |

```text
00_Parameters (Waste %, Contingency %, Sales Tax %, 16 CSI Divisions)
      |
      v
01_Project_Setup (Gross Floor Area) ----------------+
      |                                             |
      v                                             |
02_BOQ_Takeoff (Single Source of Truth)             |
      |-- Adjusted Qty & Taxed Material Cost        |
      |-- Labour Cost                               |
      |-- Equip/Sub Cost                            |
      +-- Total Item Cost                           |
      |                                             |
      v                                             v
03_Division_Summary                         05_Budget_Cost_Control
      |                                     (Approved vs. Actual Alerts)
      +----------------> 04_Subcontractor_Comparison
      |                  (Sub A / B / C Bid Leveling)
      v
06_Dashboard (Grand Total, $/Sq Ft, Top 3 Cost Drivers)
      |
      +--- [Pro Edition Extensions: 07_Pricing_Markup -> 08_Client_Proposal,
            09_Change_Order_Log (syncs back to 05), 10_Draw_Schedule_CashFlow,
            11_Scenario_VE_Simulator, 12_Takeoff_Converters & 13_Master_Pricebook]
```

### Beschermde invoer versus formulegrenzen

`02_BOQ_Takeoff` scheidt strikt handmatige invoerkolommen van kolommen met dynamische matrixformules (verankerd in rij 5), zodat routinematige gegevensinvoer geen downstream-berekeningen kan breken:
- **Handmatige invoerkolommen:** `A:H` (divisie, regeldetails, basis hoeveelheid, eenheid, optionele verliesoverschrijving), `J` (materiaaltarief), `L` (arbeidstarief), `N` (apparatuur-/onderaannemertarief).
- **Geautomatiseerde formulekolommen (Niet overschrijven):** `I` (aangepaste hoeveelheid), `K` (materiaalkosten), `M` (arbeidskosten), `O:P` (apparatuur-/onderaannemerkosten & totale regelkosten).

<details>
<summary><strong>Klik om uit te vouwen: Volledige referentie van Excel 365 dynamische-matrixformules (Core-engine)</strong></summary>

#### Globale parameters (`00_Parameters` & `01_Project_Setup`)
- `00_Parameters!C4` = Standaard verliespercentage | `C5` = Risicoreserve-percentage | `C6` = Omzetbelastingpercentage | `C7` = Valutasymbool | `E4:E19` = Hoofdlijst van divisies
- `01_Project_Setup!C6` = Bruto vloeroppervlakte (hoofdnoemer voor `$/sq ft`)

#### BOQ-regelengine (`02_BOQ_Takeoff`, verankerd in rij 5)

**Aangepaste hoeveelheid — `I5`**
```excel
=IF(F5:F1000="","",
   F5:F1000*(1+IF(ISNUMBER(H5:H1000),
                  H5:H1000,
                  '00_Parameters'!$C$4)))
```

**Materiaalkosten (belast) — `K5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*J5:J1000*(1+'00_Parameters'!$C$6))
```

**Arbeidskosten — `M5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*L5:L1000)
```

**Apparatuur-/onderaannemerkosten — `O5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*N5:N1000)
```

**Totale regelkosten — `P5`**
```excel
=IF(F5:F1000="","",
   K5:K1000+M5:M1000+O5:O1000)
```

#### Divisie-samenvoeging (`03_Division_Summary`)

**Divisielijst — `A4`**
```excel
='00_Parameters'!E4:E19
```

**Materiaal, arbeid, apparatuur/onderaannemer en totale kosten — `B4`**
```excel
=BYROW(A4#,LAMBDA(d,
    HSTACK(
        SUMIFS('02_BOQ_Takeoff'!K5:K1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!M5:M1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!O5:O1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!P5:P1000,'02_BOQ_Takeoff'!A5:A1000,d)
    )
))
```

**Kostenaandeel & kosten / sq ft — `F4`**
```excel
=HSTACK(
    INDEX(B4#,,4)/SUM(INDEX(B4#,,4)),
    INDEX(B4#,,4)/'01_Project_Setup'!$C$6
)
```

#### Offerte-nivellering & kostenbeheersing (`04_Subcontractor_Comparison` & `05_Budget_Cost_Control`)

**Interne raming (`04!B4`):** `='03_Division_Summary'!E4#`

**Laagste offerte & winnende leverancier (`04!F4`)**
```excel
=BYROW(C4:E19,LAMBDA(row,
    LET(
        minVal,MIN(row),
        vendor,XLOOKUP(minVal,row,$C$3:$E$3,"N/A"),
        HSTACK(minVal,vendor)
    )
))
```

**Afwijking versus basislijn & afwijking % (`04!H4`)**
```excel
=HSTACK(F4#-B4#, (F4#-B4#)/B4#)
```

**Budgetafwijking & budgetoverschrijdingswaarschuwing (`05!E4`)**
```excel
=HSTACK(
    D4:D19-C4:C19,
    IF(D4:D19>C4:C19,"⚠️ OVER BUDGET","✅ OK")
)
```

#### Executive-dashboard (`06_Dashboard`)
- **Totale basisraming:** `=SUM('03_Division_Summary'!E4#)`
- **Risicoreserve:** `=B4*'00_Parameters'!$C$5`
- **Totale raming:** `=B4+B5`
- **Projectkosten / sq ft:** `=B6/'01_Project_Setup'!$C$6`
- **Top 3 kostensturende divisies:**
```excel
=CHOOSEROWS(SORT('03_Division_Summary'!A4:E19,5,-1),1,2,3)
```

</details>

<details>
<summary><strong>Klik om uit te vouwen: Gegevensvalidatieregels & traceerbaarheid tussen werkbladen</strong></summary>

| Veld | Validatieregel | Waarom het belangrijk is |
| :--- | :--- | :--- |
| `00_Parameters!C4:C6` | Percentagewaarden (`Waste`, `Contingency`, `Sales Tax`) | Stuurt aangepaste hoeveelheden, materiaalbelasting en totale reserve |
| `00_Parameters!E4:E19` | Gecontroleerde hoofdlijst van divisies | Zorgt voor exacte overeenkomst bij `SUMIFS`-divisiesamenvoegingen |
| `01_Project_Setup!C6` | Positieve numerieke bruto vloeroppervlakte | Vereiste noemer voor geldige `$/sq ft`-metrieken |
| `02_BOQ_Takeoff!A:A` | Kiezen uit de hoofd-dropdownlijst van divisies | Voorkomt wees-regels die ontbreken in `03_Division_Summary` |
| `02_BOQ_Takeoff!F:F` & `G:G` | Numerieke `Base Qty` gescheiden van tekstuele `Unit` | Voorkomt invoer zoals `"1500 sq ft"` die de wiskunde breekt |
| `02_BOQ_Takeoff!H:H` | Leeg of numeriek percentage | Lege cellen erven netjes het globale verliespercentage |
| `02_BOQ_Takeoff!J, L, N` | Numerieke eenheidsprijzen (`Material`, `Labour`, `Equip/Sub`) | Nodig voor nauwkeurige kostenopbouw |
| `04!C:E` & `05!C:D` | Numerieke offertes, goedgekeurde budgetten en werkelijke uitgaven | Zorgt voor nauwkeurige detectie van laagste bod en afwijkingswaarschuwingen |
| Dynamische spilbereiken | Houd cellen onder rij 5 leeg in formulekolommen | Voorkomt `#SPILL!`-fouten |

#### Traceerbaarheid van parameters tussen werkbladen
```text
00_Parameters!C4      -> 02_BOQ_Takeoff!I5        (Default Waste Rate -> Adjusted Qty)
00_Parameters!C5      -> 06_Dashboard!B5          (Contingency Rate   -> Contingency Reserve)
00_Parameters!C6      -> 02_BOQ_Takeoff!K5        (Sales Tax Rate     -> Taxed Material Cost)
00_Parameters!E4:E19  -> 03_Division_Summary!A4   (Master Divisions   -> Division Aggregation)
01_Project_Setup!C6   -> 03_Division_Summary!G4   (Gross Area         -> Trade $/sq ft)
01_Project_Setup!C6   -> 06_Dashboard!B7          (Gross Area         -> Project $/sq ft)
```

</details>

### Bedrijfs- en compatibiliteitsopmerkingen
- **Aanbevolen omgeving:** Microsoft 365 of Excel 2021+ (Windows of Mac) met Dynamic Arrays en `Automatic`-berekening ingeschakeld. *(Opmerking: de selectievakjes van Excel 365 in Pro-module 4 vereisen Microsoft 365, met nette `TRUE/FALSE`-fallback-compatibiliteit in Excel 2021+.)*
- **Geen VBA / geen macro's:** 100 % native Excel-formules—geen beveiligingswaarschuwingen, geen hoofdpijn door geblokkeerde macro's.
- **Capaciteit:** Soepele prestaties tot **10,000 BOQ-rijen** (typische residentiële projecten gebruiken `200–1,000` rijen).
- **Snel problemen oplossen (`#SPILL!`):** Verwijder eenvoudig losse tekst of spaties die de geautomatiseerde uitvoerkolommen onder rij 5 blokkeren.

---

## Over Theseus Workshop en het uitbreiden van uw bouwbesluit-workflow

Bij **Theseus Workshop** bouwen we lichtgewicht, waardevolle Excel-besluitstools voor kleine bedrijven, bouwers en zelfstandige ondernemers die scherpe commerciële helderheid nodig hebben—zonder duizenden dollars per jaar te betalen voor opgeblazen enterprise-softwarefuncties die ze nooit zullen gebruiken.

Begin met onze **Free Core Edition (`$0`)** om de workflow bij uw volgende bouw te bewijzen, upgrade naar de **Pro Contractor Edition** wanneer u klantklare voorstellen en opnameplannen nodig heeft, en ontdek de rest van onze **plug-and-play-bouwworkflowbibliotheek** naarmate uw projecten groeien:

### 🏗️ Suite voor commerciële bouwworkflows (Volgende stappen voor groeiende projecten)

- **Voorbereiding en gedetailleerde hoeveelheidsopnames**
  - [**construction-estimating**](https://github.com/HyVoid/construction-estimating) — *Wat zal de reikwijdte van deze aanbesteding kosten onder de huidige aannames?* Standaardiseer bouwramingen voor aanbestedingen en zet afgeronde offertes om in een herbruikbare historische kostenbibliotheek.
  - [**Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit**](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit) — *Hoeveel beton, bekisting, grondwerk en wapening vereist de fundering werkelijk?* Herleid elke commerciële funderingsofferte direct naar gemeten structurele afmetingen en geautomatiseerde staafbuiglijsten (BBS).
  - [**tunnel-cost-estimator-boq-excel**](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel) — *Wat kost een tunnelproject met boor-en-schietwerk bij een gegeven graafcyclus?* Modelleer boren, schieten, ondersteuning, apparatuur en arbeid in een volledige civiele BOQ.
- **Actieve bouwplaatsuitvoering, facturering & kasstroombeheersing**
  - [**aia-construction-cost-tracker-excel**](https://github.com/HyVoid/aia-construction-cost-tracker-excel) — *Hoe sluiten ramingen en gevolgde kosten op elkaar aan tijdens de projectuitvoering?* Volg bouwbudgets versus werkelijke uitgaven met AIA-standaard facturatie- en rapportageformaten.
  - [**construction-project-management-excel**](https://github.com/HyVoid/construction-project-management-excel) — *Wat is mijn werkelijke kaspositie na wijzigingsopdrachten en voortgangsopnames?* Verenig budgetten, goedgekeurde wijzigingsopdrachten, voortgangsfacturering en kasstroom in één bouwbeheersingskader.

<details>
<summary><strong>Andere technische & industriële tools in de Theseus Workshop-collectie</strong></summary>

- [**DIN-743-Shaft-Calculations**](https://github.com/HyVoid/DIN-743-Shaft-Calculations) — Pas DIN 743-asberekeningsnormen direct toe op mechanische ontwerpcontroles.
- [**industrial-energy-tco-calculator**](https://github.com/HyVoid/industrial-energy-tco-calculator) — Vergelijk industriële energieopties op een werkelijke Total Cost of Ownership-basis (TCO) van nuttige energie over brandstof, efficiëntie en infrastructuurinvestering.

</details>

### 🔗 Vandaag nog beginnen
- 📥 [**Download de Free Core Edition (`$0`) of upgrade naar Pro Contractor Edition bij Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)
- 🏪 [**Blader door de volledige Theseus Workshop Excel-toolkit-winkel**](https://www.theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)

---

## Vragen, feedback en doorlopende updates

Dit werkboek wordt actief onderhouden als onderdeel van de **Theseus Workshop**-collectie. Als u een gat in de workflow tegenkomt, een vraag heeft over toepassing op uw project, of een verbetering wilt voorstellen voor een toekomstige update:

- **Gebruiksvragen & ramingshulp:** [Open een discussie](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Functie-ideeën & workflow-verzoeken:** [Deel een idee](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Release-notes & werkboekupdates:** [Volg productupdates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
- **Bugmeldingen:** Gebruik de issue-sjabloon [**Report a bug**](https://github.com/HyVoid/residential-boq-template/issues/new?template=bug-report.yml) in deze repository (vermeld alstublieft werkboekversie, editie, werkbladnaam, verwacht versus werkelijk resultaat en reproduceerbare stappen).

### Kennisgeving over privacy en gegevensbehandeling

Wanneer u openbare GitHub-issues of discussies opent, **upload dan geen echte cliëntadressen, architecturale plattegronden, lopende aanbestedingsdocumenten, leveranciersfacturen of vertrouwelijke prijzen van onderaannemers**. Gebruik uitsluitend synthetische of geanonimiseerde cijfers. Voor de browsergebaseerde calculator: leid het gedrag van gegevensbewaring niet alleen af uit de interface—gebruik synthetische cijfers wanneer u twijfelt.

## Licentie

De open-source Core-editiedocumentatie en de browsercalculator in deze repository zijn vrijgegeven onder de **Apache License 2.0**. Zie het bestand [`LICENSE`](LICENSE) voor de volledige licentietekst.
