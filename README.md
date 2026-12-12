# Datordelen – datorns delar och vad de gör

Datordelen – datorns delar och vad de gör is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://datordelen.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/datordelen

> Teknik åk 4–6: bygg datorn genom att sätta processorn, arbetsminnet, hårddisken, grafikkortet, nätverkskortet, fläkten och nätaggregatet på rätt plats. Tre nivåer, 15 uppgifter, förinspelad röst och förklaring efter varje svar.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Teknik åk 4–6: bygg datorn genom att sätta processorn, arbetsminnet, hårddisken, grafikkortet, nätverkskortet, fläkten och nätaggregatet på rätt plats. Tre nivåer, 15 uppgifter, förinspelad röst och förklaring efter varje svar.

![Datordelen – datorns delar och vad de gör](public/kort.png)

**Spela:** https://datordelen.skolappar.org · **På Skolappar:** [skolappar.org/app/datordelen](https://www.skolappar.org/app/datordelen) · öppen källkod (MIT)

## Om appen

Datordelen tränar kunskapskravet att känna igen några av datorns delar och deras funktioner och att förstå hur datorer styrs av program och kan kopplas samman i nätverk (TK.4-6.2.3).

Barnet bygger en öppen dator: först trycker man på en del i lådan, sedan på platsen i datorn. Rätt del snäpps fast, kotten firar och en kort förklaring skrivs och läses upp med förinspelad röst (röst: omni). Fel plats kostar ingenting – efter två försök pulserar rätt del och rätt plats.

Nivå 1, Hitta delen: frågan namnger delen och lådan har tre delar. Processorn sitter på moderkortet, arbetsminnet i sina platser, hårddisken i facket, fläkten ovanpå processorn, nätaggregatet i hörnet.

Nivå 2, Vad gör delen? Frågan beskriver funktionen: processorn räknar och utför programmets instruktioner, arbetsminnet håller det som används just nu och töms när datorn stängs av, hårddisken behåller filer och program när strömmen går, grafikkortet ritar bilden på skärmen, nätaggregatet omvandlar ström från vägguttaget.

Nivå 3, Datorn i nätet: var ligger programmet (på hårddisken, men det körs av processorn), vad händer när mycket är öppet samtidigt (arbetsminnet tar slut och datorn blir långsam), vad kopplar datorn till skolans nätverk (nätverkskortet) och varför blir det varmt (processorn utvecklar värme, fläkten kyler).

Allt ritas i kod, inga bilder eller externa resurser, inga konton, ingen reklam och inga uppgifter om barn. Fungerar med ljudet avstängt – frågor och förklaringar står också skrivna.

## Läroplanen

Datordelen följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 4–6 – Tekniska lösningar:** Några av datorns delar och deras funktioner, till exempel processor och arbetsminne. Hur datorer styrs av program och kan kopplas samman i nätverk. (TK.4-6.2.3)

## Om Skolappar

Datordelen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Datordelen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
