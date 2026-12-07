/* verify.cjs – kontrollerar Datordelens faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];
const PUB = path.join(__dirname, 'public');

/* handskrivet facit, oberoende av data.js: nivå, uppgift -> rätt del */
const FACIT = [
  ['cpu', 'ram', 'ssd', 'flakt', 'natagg'],
  ['cpu', 'ssd', 'gpu', 'flakt', 'natagg'],
  ['nat', 'cpu', 'ram', 'ssd', 'gpu']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.del !== FACIT[ni][ui]) fel.push(`uppgift ${i + 1}: rätt del ${u.del}, facit säger ${FACIT[ni][ui]}`);
    if (!D.DELAR[u.del]) fel.push(`uppgift ${i + 1}: okänd del ${u.del}`);
    if (!u.bricka.includes(u.del)) fel.push(`uppgift ${i + 1}: rätt del finns inte i lådan`);
    if (new Set(u.bricka).size !== u.bricka.length) fel.push(`uppgift ${i + 1}: dubbel del i lådan`);
    if (u.bricka.length !== ni + 3) fel.push(`uppgift ${i + 1}: ${u.bricka.length} delar i lådan, väntat ${ni + 3}`);
    u.bricka.forEach((id) => { if (!D.DELAR[id]) fel.push(`uppgift ${i + 1}: okänd del ${id} i lådan`); });
    if (!u.bra || u.bra.length < 30) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 25) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/[.?]$/.test(u.q.trim())) fel.push(`uppgift ${i + 1}: frågan slutar inte med . eller ?`);
    if (!u.fel2.toLowerCase().includes(D.DELAR[u.del].namn.toLowerCase().replace(/n$/, ''))) {
      fel.push(`uppgift ${i + 1}: fel-förklaringen namnger inte ${D.DELAR[u.del].namn}`);
    }
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.q + ' ' + u.bra + ' ' + u.fel2).join(' ') + ' ' +
  Object.values(D.DELAR).map((d) => d.forklaring).join(' ');
if (!/töms när datorn stängs av/i.test(text)) fel.push('att arbetsminnet töms vid avstängning saknas');
if (!/behåller filerna/i.test(text)) fel.push('att hårddisken behåller filerna saknas');
if (!/utför instruktionerna/i.test(text)) fel.push('att processorn utför instruktionerna saknas');
if (!/ritar bilden på skärmen/i.test(text)) fel.push('att grafikkortet ritar bilden saknas');
if (!/kopplar datorn till nätverket/i.test(text)) fel.push('att nätverkskortet kopplar datorn till nätet saknas');
if (!/ger alla delar ström/i.test(text)) fel.push('att nätaggregatet ger ström saknas');
if (!/kyler processorn|blåser bort värmen/i.test(text)) fel.push('att fläkten kyler processorn saknas');

/* varje del ska ha en egen plats och en egen form */
const platser = Object.values(D.DELAR).map((d) => d.plats);
if (new Set(platser).size !== platser.length) fel.push('två delar delar samma plats');
if (Object.keys(D.DELAR).length !== 7) fel.push(`antal delar ${Object.keys(D.DELAR).length}, väntat 7`);

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const meninger = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  meninger.add(nv.intro); meninger.add(nv.fel1);
  nv.uppgifter.forEach((u) => { meninger.add(u.q); meninger.add(u.bra); meninger.add(u.fel2); });
});
const linesjs = fs.readFileSync(path.join(PUB, 'ljud', 'lines.js'), 'utf8');
const mapp = JSON.parse(linesjs.slice(linesjs.indexOf('{'), linesjs.lastIndexOf('}') + 1));
const saknas = [...meninger].filter((m) => !mapp[m]);
if (saknas.length) saknas.forEach((m) => fel.push('saknar mp3: ' + m.slice(0, 60)));
[...meninger].forEach((m) => {
  const f = mapp[m];
  if (!f) return;
  const p = path.join(PUB, 'ljud', f + '.mp3');
  if (!fs.existsSync(p) || fs.statSync(p).size < 400) fel.push('mp3-filen är tom eller saknas: ' + f);
});

/* ingen talsyntes någonstans i appens egen kod */
['app.js', 'data.js', 'index.html', 'styles.css'].forEach((f) => {
  const s = fs.readFileSync(path.join(PUB, f), 'utf8');
  if (/speechSynthesis|SpeechSynthesisUtterance/.test(s)) fel.push(`${f}: innehåller talsyntes`);
});
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
if (!/lang="sv"/.test(html)) fel.push('index.html saknar lang="sv"');
if (!/kotten\.js/.test(html)) fel.push('index.html saknar kotten.js');
if (!/viewport-fit=cover/.test(html)) fel.push('index.html saknar viewport-fit=cover');
if (!/skolappar:kotten/.test(html) && !/padding:8px 12px 6px 92px/.test(fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8'))) {
  fel.push('Kottens hörn är inte reserverat i HUD');
}

if (fel.length) {
  console.log(fel.length + ' fel:');
  fel.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
console.log(`0 fel – ${alla.length} uppgifter, ${meninger.size} röster`);
