/* data.js – Datordelen. Datorns delar och deras funktioner, teknik åk 4–6
   (Lgr22 TK.4-6.2.3). Alla frågor, delar och förklaringar är appens enda
   sanning; verify.cjs kontrollerar dem mot ett handskrivet facit. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  /* Delarna. plats = den plats i datorn som delen hör till. */
  var DELAR = {
    cpu:     { namn: 'Processorn',    plats: 'cpu',     kort: 'Processor',
               forklaring: 'Processorn räknar och utför instruktionerna i programmet. Den kallas ofta datorns hjärna.' },
    ram:     { namn: 'Arbetsminnet',  plats: 'ram',     kort: 'Arbetsminne',
               forklaring: 'Arbetsminnet håller det du jobbar med just nu. Det töms när datorn stängs av.' },
    ssd:     { namn: 'Hårddisken',    plats: 'ssd',     kort: 'Hårddisk',
               forklaring: 'Hårddisken förvarar filer och program. Den behåller allt även när strömmen är av.' },
    gpu:     { namn: 'Grafikkortet',  plats: 'gpu',     kort: 'Grafikkort',
               forklaring: 'Grafikkortet ritar bilden på skärmen, till exempel film, spel och foton.' },
    nat:     { namn: 'Nätverkskortet', plats: 'nat',    kort: 'Nätverkskort',
               forklaring: 'Nätverkskortet kopplar datorn till nätverket, så att den kan prata med andra datorer.' },
    flakt:   { namn: 'Fläkten',       plats: 'flakt',   kort: 'Fläkt',
               forklaring: 'Fläkten blåser bort värmen så att processorn inte blir för varm.' },
    natagg:  { namn: 'Nätaggregatet', plats: 'natagg',  kort: 'Nätaggregat',
               forklaring: 'Nätaggregatet tar ström från vägguttaget och ger alla delar den ström de behöver.' }
  };

  var nivaer = [
    {
      namn: 'Hitta delen',
      intro: 'Nivå 1. Hitta delen. Läs eller lyssna på vilken del du ska sätta dit, och tryck på den i lådan.',
      fel1: 'Inte riktigt. Titta på formen på platsen och jämför med delarna i lådan.',
      uppgifter: [
        { q: 'Sätt processorn på sin plats.', del: 'cpu', bricka: ['cpu', 'ram', 'ssd'],
          bra: 'Rätt! Processorn sitter på moderkortet och utför programmets instruktioner.',
          fel2: 'Processorn är den fyrkantiga delen med många små ben. Den hör hemma i processorsockeln.' },
        { q: 'Sätt arbetsminnet på sin plats.', del: 'ram', bricka: ['ram', 'ssd', 'flakt'],
          bra: 'Rätt! Arbetsminnet sitter i de långa smala minnesplatserna intill processorn.',
          fel2: 'Arbetsminnet är den långa smala kretsen. Den hör hemma i en minnesplats.' },
        { q: 'Sätt hårddisken på sin plats.', del: 'ssd', bricka: ['ssd', 'nat', 'ram'],
          bra: 'Rätt! Hårddisken sitter i diskplatsen och behåller filerna när datorn är avstängd.',
          fel2: 'Hårddisken är den platta fyrkantiga enheten. Den hör hemma i diskplatsen.' },
        { q: 'Sätt fläkten på sin plats.', del: 'flakt', bricka: ['flakt', 'gpu', 'natagg'],
          bra: 'Rätt! Fläkten sitter ovanför processorn och blåser bort värmen.',
          fel2: 'Fläkten är rund med blad. Den hör hemma på fläktfästet ovanför processorn.' },
        { q: 'Sätt nätaggregatet på sin plats.', del: 'natagg', bricka: ['natagg', 'gpu', 'nat'],
          bra: 'Rätt! Nätaggregatet sitter i lådans nedre del och ger alla delar ström.',
          fel2: 'Nätaggregatet är den stora lådan med fläktgaller. Det hör hemma i strömplatsen.' }
      ]
    },
    {
      namn: 'Vad gör delen?',
      intro: 'Nivå 2. Vad gör delen? Nu får du höra vad delen gör. Välj rätt del och sätt den på sin plats.',
      fel1: 'Inte riktigt. Läs en gång till vad delen ska göra, och titta på delarna i lådan.',
      uppgifter: [
        { q: 'Vilken del räknar och utför programmets instruktioner?', del: 'cpu', bricka: ['cpu', 'ram', 'ssd', 'flakt'],
          bra: 'Rätt! Processorn räknar och utför instruktionerna. Allt ett program gör går genom processorn.',
          fel2: 'Det är processorn. Den räknar och utför instruktionerna, som datorns hjärna.' },
        { q: 'Vilken del behåller filerna när datorn är avstängd?', del: 'ssd', bricka: ['ssd', 'ram', 'gpu', 'nat'],
          bra: 'Rätt! Hårddisken behåller filerna. Arbetsminnet töms när strömmen försvinner.',
          fel2: 'Det är hårddisken. Den behåller filerna även när datorn är avstängd.' },
        { q: 'Vilken del ritar bilden på skärmen?', del: 'gpu', bricka: ['gpu', 'cpu', 'natagg', 'ram'],
          bra: 'Rätt! Grafikkortet gör om siffrorna till bilder som skärmen visar.',
          fel2: 'Det är grafikkortet. Det ritar bilden på skärmen, både film och spel.' },
        { q: 'Vilken del kyler processorn?', del: 'flakt', bricka: ['flakt', 'natagg', 'ssd', 'nat'],
          bra: 'Rätt! Fläkten blåser bort värmen. Utan den skulle processorn bli för varm.',
          fel2: 'Det är fläkten. Den sitter ovanför processorn och blåser bort värmen.' },
        { q: 'Vilken del ger alla andra delar ström?', del: 'natagg', bricka: ['natagg', 'gpu', 'cpu', 'ssd'],
          bra: 'Rätt! Nätaggregatet omvandlar strömmen från vägguttaget och ger den till alla delar.',
          fel2: 'Det är nätaggregatet. Det tar ström från vägguttaget och delar ut den i datorn.' }
      ]
    },
    {
      namn: 'Datorn i nätet',
      intro: 'Nivå 3. Datorn i nätet. Nu handlar det om program, filer och om hur datorn kopplas ihop med andra.',
      fel1: 'Inte riktigt. Tänk på vad delen ska klara av i just den här situationen.',
      uppgifter: [
        { q: 'Datorn ska kopplas till skolans nätverk. Vilken del behövs?', del: 'nat', bricka: ['nat', 'gpu', 'flakt', 'ssd', 'cpu'],
          bra: 'Rätt! Nätverkskortet kopplar datorn till nätverket. Ofta sitter det redan på moderkortet.',
          fel2: 'Det är nätverkskortet. Det skickar och tar emot data över nätverket.' },
        { q: 'Ett program är en lista med instruktioner. Vilken del utför dem?', del: 'cpu', bricka: ['cpu', 'ssd', 'nat', 'gpu', 'ram'],
          bra: 'Rätt! Programmet ligger på hårddisken, men det är processorn som utför instruktionerna.',
          fel2: 'Processorn utför instruktionerna. Hårddisken förvarar programmet, men processorn kör det.' },
        { q: 'Du har tio program öppna och datorn känns trög. Vilket minne tar slut?', del: 'ram', bricka: ['ram', 'ssd', 'natagg', 'nat', 'flakt'],
          bra: 'Rätt! Arbetsminnet fylls av allt som är öppet samtidigt. Stäng program så räcker det igen.',
          fel2: 'Arbetsminnet tar slut. Det håller allt som är öppet just nu, och det är därför datorn blir trög.' },
        { q: 'Du har sparat en skoluppgift och stänger av datorn. Var finns uppgiften kvar?', del: 'ssd', bricka: ['ssd', 'ram', 'cpu', 'gpu', 'natagg'],
          bra: 'Rätt! Uppgiften ligger på hårddisken. Arbetsminnet hade tappat den när strömmen försvann.',
          fel2: 'På hårddisken. Den behåller filer och program när datorn är avstängd.' },
        { q: 'Du tittar på film. Vilken del gör om siffrorna till bilder?', del: 'gpu', bricka: ['gpu', 'cpu', 'ram', 'nat', 'flakt'],
          bra: 'Rätt! Grafikkortet bygger upp varje bildruta, många gånger i sekunden.',
          fel2: 'Grafikkortet. Det ritar bilderna som skärmen visar, även i film och spel.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Datordelen. Titta in i datorn, välj rätt del och sätt den på sin plats. Tryck på Spela.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu vet du vad datorns delar heter och vad de gör.',
    valjDel: 'Välj först en del i lådan.',
    felPlats: 'Delen passar inte där. Titta på formen på platsen.',
    rattDelFelPlats: 'Delen passar inte där.'
  };

  var ANTAL = nivaer.reduce(function (a, n) { return a + n.uppgifter.length; }, 0);
  G.LF = { DELAR: DELAR, nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL };
  if (typeof module !== 'undefined') module.exports = G.LF;
})();
