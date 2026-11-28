// Biblioteca de ejercicios: filtra window.EJERCICIOS por patrón, lugar, nivel y texto. El patrón va en el hash: #sentadilla
const PATRONES = { sentadilla: ['🦵', 'Sentadilla'], bisagra: ['🍑', 'Bisagra de cadera'], unapierna: ['🚶', 'Una pierna'], aislpiernas: ['🦶', 'Piernas: aislamiento y pantorrillas'], empujeh: ['🤲', 'Empuje horizontal'], empujev: ['🙌', 'Empuje vertical'], tracch: ['🚣', 'Tracción horizontal'], traccv: ['🧗', 'Tracción vertical'], brazos: ['💪', 'Brazos y hombros'], tronco: ['🧱', 'Tronco'], estiramiento: ['🧘', 'Estiramientos y movilidad'], cardio: ['🚴', 'Cardio'] };
const LUGARES = { c: '🏠 casa sin equipo', e: '🏋️ casa con elementos', p: '🌳 plaza', g: '🏢 gimnasio' };
const NIVELES = ['', 'para empezar', 'intermedio', 'avanzado'];
// Versión fija del repositorio para que las fotos no cambien solas.
const FOTOS = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

$('patron').innerHTML = '<option value="">Todos</option>' + Object.entries(PATRONES).map(([k, [e, t]]) => `<option value="${k}">${e} ${t}</option>`).join('');

function leerHash() {
  const p = decodeURIComponent(location.hash.slice(1));
  $('patron').value = PATRONES[p] ? p : '';
}

function ejercicio(x) {
  const fotos = x.i
    ? `<div class="fotos">${[0, 1].map(n => `<figure><img src="${FOTOS}${esc(x.i)}/${n}.jpg" alt="${esc(x.n)}: posición ${n ? 'final' : 'inicial'}" loading="lazy" width="300" height="200"><figcaption>${n ? 'Final' : 'Inicio'}</figcaption></figure>`).join('')}</div>`
    : '<p><small>Sin foto: guiate por los pasos.</small></p>';
  // El video se inserta recién al tocar el botón, para no cargar cientos de reproductores.
  const video = x.y ? `<p><button type="button" class="imprimir ver-video" data-id="${esc(x.y.id)}" data-t="${esc(x.y.t)}">🎬 Ver video: ${esc(x.y.t)}</button></p>` : '';
  return `<details class="ejercicio"><summary><strong>${esc(x.n)}</strong>${x.r ? ' ⭐' : ''}${x.y ? ' 🎬' : ''} · <small>nivel ${x.v} (${NIVELES[x.v]})</small></summary>
    ${fotos}${video}
    <p><strong>Músculos:</strong> ${esc(x.m)}. <strong>Equipo:</strong> ${esc(x.q)}. <strong>Dónde:</strong> ${[...x.l].map(c => LUGARES[c]).join(', ')}.</p>
    <ol>${x.s.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <p>⚠️ <em>${esc(x.k)}</em></p>
  </details>`;
}

function mostrar() {
  const p = $('patron').value, l = $('lugar').value, v = $('nivel').value, q = $('buscar').value.trim().toLowerCase(), solo = $('solo').checked, cv = $('convideo').checked;
  history.replaceState(null, '', p ? `#${p}` : location.pathname);
  const lista = window.EJERCICIOS.filter(x => (!p || x.p === p) && (!l || x.l.includes(l)) && (!v || x.v === Number(v)) && (!solo || x.r) && (!cv || x.y)
    && (!q || (x.n + ' ' + x.m + ' ' + x.q).toLowerCase().includes(q)));
  $('cuenta').textContent = `${lista.length} ejercicios`;
  $('lista').innerHTML = Object.keys(PATRONES).map(k => {
    const g = lista.filter(x => x.p === k);
    return g.length ? `<h2>${PATRONES[k][0]} ${PATRONES[k][1]} (${g.length})</h2>${g.map(ejercicio).join('')}` : '';
  }).join('') || '<p>No hay ejercicios con esos filtros.</p>';
}

for (const id of ['patron', 'lugar', 'nivel', 'solo', 'convideo']) $(id).addEventListener('change', mostrar);
$('buscar').addEventListener('input', mostrar);
$('imprimir').addEventListener('click', () => print());
$('lista').addEventListener('click', e => {
  const b = e.target.closest('.ver-video');
  if (!b) return;
  const id = encodeURIComponent(b.dataset.id);
  b.parentElement.outerHTML = `<figure class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="${esc(b.dataset.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <figcaption>🎬 ${esc(b.dataset.t)} · <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">ver en YouTube</a></figcaption></figure>`;
});
// Al imprimir se abren todas las fichas para que salgan los pasos completos.
addEventListener('beforeprint', () => document.querySelectorAll('details.ejercicio').forEach(d => { d.open = true; }));
addEventListener('hashchange', () => { leerHash(); mostrar(); });
leerHash();
mostrar();
