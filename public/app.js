/* app.js – Datordelen. Datorns delar och deras funktioner, teknik åk 4–6
   (Lgr22 TK.4-6.2.3). Allt ritas i kod, ingen bildfil och ingen talsyntes –
   bara förinspelade mp3 via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, vald: null };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- delarnas former, ritade i SVG ---------- */
function ikon(id) {
  const S1 = 'stroke="#33525F" stroke-width="2.4" fill="none"';
  switch (id) {
    case 'cpu':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="14" y="14" width="36" height="36" rx="3" fill="#C9D8DF" ${S1}/>
        <rect x="23" y="23" width="18" height="18" rx="2" fill="#7FA3B2"/>
        <g stroke="#33525F" stroke-width="2.6">
          <path d="M20 8v6M28 8v6M36 8v6M44 8v6M20 50v6M28 50v6M36 50v6M44 50v6"/>
          <path d="M8 20h6M8 28h6M8 36h6M8 44h6M50 20h6M50 28h6M50 36h6M50 44h6"/>
        </g></svg>`;
    case 'ram':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="4" y="24" width="56" height="16" rx="2" fill="#8FBF9A" ${S1}/>
        <g fill="#3F6B4C"><rect x="9" y="27" width="8" height="10" rx="1"/><rect x="21" y="27" width="8" height="10" rx="1"/>
        <rect x="33" y="27" width="8" height="10" rx="1"/><rect x="45" y="27" width="8" height="10" rx="1"/></g>
        <g stroke="#B98C2E" stroke-width="2"><path d="M10 40v5M16 40v5M22 40v5M28 40v5M34 40v5M40 40v5M46 40v5M52 40v5"/></g></svg>`;
    case 'ssd':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="10" y="18" width="44" height="28" rx="3" fill="#B9C6D8" ${S1}/>
        <rect x="15" y="23" width="20" height="12" rx="1.5" fill="#6F86A6"/>
        <g stroke="#33525F" stroke-width="2"><path d="M40 24v6M46 24v6M40 33v6M46 33v6"/></g>
        <path d="M10 46h44" stroke="#33525F" stroke-width="4"/></svg>`;
    case 'gpu':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="4" y="20" width="56" height="24" rx="2" fill="#C7B9D8" ${S1}/>
        <circle cx="20" cy="32" r="9" fill="#6E5F86"/><circle cx="20" cy="32" r="3" fill="#E6DFF0"/>
        <g fill="#8B7BA3"><rect x="33" y="24" width="7" height="7" rx="1"/><rect x="43" y="24" width="7" height="7" rx="1"/>
        <rect x="33" y="34" width="7" height="7" rx="1"/><rect x="43" y="34" width="7" height="7" rx="1"/></g>
        <path d="M12 44v8M24 44v8M36 44v8M48 44v8" stroke="#B98C2E" stroke-width="2.4"/></svg>`;
    case 'nat':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="12" y="20" width="40" height="22" rx="2" fill="#C9D8DF" ${S1}/>
        <rect x="18" y="26" width="13" height="10" rx="1" fill="#4E6E7C"/>
        <g stroke="#33525F" stroke-width="2"><path d="M37 26v10M42 26v10M47 26v10"/></g>
        <path d="M22 42v8M42 42v8" stroke="#B98C2E" stroke-width="2.4"/>
        <path d="M46 20v-6h8" stroke="#33525F" stroke-width="2.2" fill="none"/></svg>`;
    case 'flakt':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="#DCE6EC" ${S1}/>
        <g fill="#7FA3B2"><path d="M32 32c0-10 4-14 9-14 5 0 8 4 8 8 0 6-8 6-17 6z"/>
        <path d="M32 32c10 0 14 4 14 9 0 5-4 8-8 8-6 0-6-8-6-17z"/>
        <path d="M32 32c0 10-4 14-9 14-5 0-8-4-8-8 0-6 8-6 17-6z"/>
        <path d="M32 32c-10 0-14-4-14-9 0-5 4-8 8-8 6 0 6 8 6 17z"/></g>
        <circle cx="32" cy="32" r="4" fill="#33525F"/></svg>`;
    case 'natagg':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="8" y="18" width="48" height="30" rx="3" fill="#D6D0C4" ${S1}/>
        <circle cx="24" cy="33" r="8" fill="#9A9384"/>
        <g stroke="#6E6758" stroke-width="2"><path d="M38 24h12M38 30h12M38 36h12M38 42h12"/></g>
        <path d="M28 48v6M36 48v6" stroke="#33525F" stroke-width="3"/></svg>`;
  }
  return '';
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

const PLATS_NAMN = {
  cpu: 'fyrkantig plats med ben', ram: 'långsmal minnesplats', ssd: 'platt fyrkantig plats',
  gpu: 'lång kortplats', nat: 'kortplats vid kanten', flakt: 'rund fläktplats', natagg: 'stor plats längst ned'
};

function byggPlatser() {
  const box = $('#platser');
  box.innerHTML = '';
  Object.keys(D.DELAR).forEach(function (id) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'plats';
    b.dataset.slot = id;
    b.setAttribute('aria-label', 'Tom plats, ' + PLATS_NAMN[id]);
    b.innerHTML = ikon(id) + '<span class="namn"></span>';
    b.addEventListener('click', function () { tryckPlats(id, b); });
    box.appendChild(b);
  });
}

function byggBricka() {
  const box = $('#bricka');
  box.innerHTML = '';
  uppgift().bricka.forEach(function (id) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'del';
    b.dataset.del = id;
    b.innerHTML = ikon(id) + '<span>' + D.DELAR[id].kort + '</span>';
    b.addEventListener('click', function () { valjDel(id, b); });
    box.appendChild(b);
  });
}

function valjDel(id, b) {
  if (S.klar) return;
  S.vald = id;
  Array.prototype.forEach.call(document.querySelectorAll('.del'), function (x) { x.classList.remove('vald'); });
  b.classList.add('vald');
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.vald = null;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  byggPlatser();
  byggBricka();
  visaPrickar();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryckPlats(id, b) {
  if (S.klar) return;
  if (!S.vald) {
    $('#svarText').textContent = D.FRASER.valjDel;
    $('#svarText').className = '';
    tala(D.FRASER.valjDel);
    return;
  }
  const u = uppgift();
  if (S.vald === id && S.vald === u.del) return lyckas(id, b);
  felSvar(b);
}

function felSvar(plats) {
  const u = uppgift();
  S.fel += 1;
  plats.classList.add('felval');
  setTimeout(function () { plats.classList.remove('felval'); }, 500);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = false;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  const rattDel = document.querySelector('.del[data-del="' + u.del + '"]');
  if (rattDel) rattDel.classList.add('pulse');
  const rattPlats = document.querySelector('.plats[data-slot="' + D.DELAR[u.del].plats + '"]');
  if (rattPlats) rattPlats.classList.add('pulse');
}

function lyckas(id, b) {
  const u = uppgift();
  S.klar = true;
  b.classList.add('full');
  b.classList.remove('pulse');
  b.querySelector('.namn').textContent = D.DELAR[id].kort;
  Array.prototype.forEach.call(document.querySelectorAll('.del'), function (x) {
    x.classList.remove('pulse', 'vald');
    if (x.dataset.del === id) x.classList.add('anvand');
    x.disabled = true;
  });
  if (S.fel === 0) {
    S.stjarnor[S.niva] += 1;
    $('#stjarnText').textContent = S.stjarnor[S.niva];
  }
  $('#svarText').textContent = u.bra;
  $('#svarText').className = 'ratt';
  const kk = $('#kotte');
  kk.innerHTML = kotten('firar'); kk.className = 'hopp';
  tala(u.bra);
  skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
  visaPrickar();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', function () {
    if (!S.klar || $('#nastarad').hidden) return;
    $('#nastarad').hidden = true;
    stegaVidare();
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.__game = { S: S, startaNiva: startaNiva, tryckPlats: tryckPlats, valjDel: valjDel, niva: niva, uppgift: uppgift };
}

document.addEventListener('DOMContentLoaded', init);
})();
