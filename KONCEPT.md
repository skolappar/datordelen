# Datordelen – datorns delar och vad de gör (teknik åk 4–6)

**Mål:** barnet ska kunna känna igen datorns viktigaste delar, veta var de sitter och vad de gör,
och förstå att program förvaras på hårddisken men körs av processorn, att arbetsminnet töms vid
avstängning och att nätverkskortet kopplar datorn till nätet.

**Målgrupp:** åk 4–6 (9–12 år). Läskunniga, så texten får stå skriven – men varje fråga och varje
förklaring läses också upp med förinspelad röst (omni) så att appen fungerar i en högläsningsmiljö
och med ljudet avstängt.

**Kärnmekanik (touch först):** två tryck. Först på en del i lådan (delen lyfts och markeras), sedan
på platsen i den öppna datorn. Rätt del på rätt plats snäpps fast, kotten firar och förklaringen
skrivs och sägs. Fel plats skakar till och kostar ingenting; efter två försök pulserar rätt del och
rätt plats. Det är en form-och-funktion-sortering, inte ett quiz med tre kort: barnet bygger datorn.

**Nivåer (5 uppgifter var, 15 totalt):**
1. *Hitta delen* – frågan namnger delen (processor, arbetsminne, hårddisk, fläkt, nätaggregat),
   lådan har tre delar. Tränar igenkänning och placering.
2. *Vad gör delen?* – frågan beskriver funktionen, lådan har fyra delar. Tränar funktion → del.
3. *Datorn i nätet* – program, filer och nätverk; fem delar i lådan. Tränar systemförståelse:
   programmet ligger på hårddisken men körs av processorn, arbetsminnet tar slut när mycket är
   öppet, nätverkskortet kopplar datorn till skolans nätverk.

**5-minuterssession:** 15 uppgifter à ~15 sekunder plus förklaringar – en runda tar 4–6 minuter.

**Belöning barnet kan berätta om:** antal stjärnor av 15 (en per uppgift utan fel) och att det
själv har "byggt en dator" – kan peka ut processor, arbetsminne och hårddisk.

**Vad barnet lär:** datorns delar och deras funktioner; att datorer styrs av program och kan kopplas
samman i nätverk.

**Lgr22 (teknik åk 4–6), TK.4-6.2.3:** ”Några av datorns delar och deras funktioner, till exempel
processor och arbetsminne. Hur datorer styrs av program och kan kopplas samman i nätverk.”

**Varför det funkar på iPad:** allt ritas i kod (SVG + CSS), inga bildfiler och inga externa
resurser förutom kotten.js. Tryckytor ≥ 56 px (slots) och ≥ 72 px (delar). Hela spelet ryms utan
sidscroll i 1024×768, 768×1024, 390×844 och 1440×900. Ljudet är förinspelade mp3 – ingen
talsyntes någonstans – och en synlig ljudknapp stänger av både röst och stjärnljud.

## Testplan (mätbara krav)
- Spelbart med bara fingrar: en hel nivå ska gå att spela med `Input.dispatchTouchEvent`.
- Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` i 1024×768,
  768×1024, 390×844, 1440×900.
- Svensk text i barnets nivå, å/ä/ö, "du".
- Återkoppling + nytt försök: fel svar ger ledtråd, andra felet visar rätt del och plats, rundan
  kan alltid slutföras. Ingen game over.
- Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
- Korrekt fakta: arbetsminnet töms vid avstängning, hårddisken behåller filerna, processorn utför
  instruktionerna, grafikkortet ritar bilden, nätverkskortet kopplar datorn till nätet,
  nätaggregatet ger ström, fläkten kyler processorn. Källa anges på startskärmen.
- Kottens hörn (80×80 px uppe till vänster) tomt i start, spel och slutruta.

## Validering
Egen granskning mot ovanstående krav i stället för en andra agent (körningen är tidsatt till en
timme): konceptet bedöms hålla – mekaniken är två tryck, målet är ett verkligt kunskapskrav och
tekniken är samma statiska HTML/SVG/CSS-stack som de tidigare apparna, utan fysik eller externa
beroenden. Risk: att välja del innan man trycker på en plats (hanteras med "Välj först en del i
lådan") och att platserna inte är självförklarande (hanteras av formerna + pulsen efter två fel).
