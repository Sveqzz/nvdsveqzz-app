'use strict';
// La clave es pública: solo permite leer las versiones publicadas.
const URL_BASE = 'https://bvxuxhicbwpnvhoosbrj.supabase.co';
const KEY = 'sb_publishable_tP3Wo8eXGgvhE54VnXJCqQ_dO01_7Nb';
const $ = (id) => document.getElementById(id);
const rpc = async (fn) => {
  const r = await fetch(`${URL_BASE}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' });
  if (!r.ok) throw new Error(r.status);
  return r.json();
};
const el = (tag, text, ...kids) => { const e = document.createElement(tag); if (text) e.textContent = text; e.append(...kids); return e; };

// El botón que toca va primero y en color.
const first = /Android/.test(navigator.userAgent) ? $('apk') : $('win');
first.classList.add('main');
$('botones').prepend(first);

rpc('latest_release').then((m) => {
  if (!m.apk.url.startsWith(`${URL_BASE}/storage/`)) return;
  $('apk').href = m.apk.url;
  $('version').textContent = m.version;
}).catch(() => {}); // quedan los enlaces de esta misma página

rpc('release_history').then((list) => {
  $('lista').replaceChildren(...list.map((r) => {
    const date = el('time', new Date(r.date).toLocaleDateString(LANG, { day: 'numeric', month: 'long', year: 'numeric' }));
    date.dateTime = r.date;
    const row = el('article', '', el('div', '', el('h3', r.version), date), el('p', (r.notes_i18n && r.notes_i18n[LANG]) || r.notes));
    row.className = 'rel';
    return row;
  }));
}).catch(() => {});
