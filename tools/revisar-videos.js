// Revisa todos los videos de YouTube del sitio (cursos, cursos para chicos y la biblioteca de ejercicios) y lista solo los que fallan.
// Uso: node tools/revisar-videos.js   (necesita internet; no corre en el CI). Correrlo una vez por mes: un video borrado deja la lección con el reproductor roto.
// El oEmbed de YouTube da 404 si el video no existe y 401 si el dueño no deja insertarlo.
const fs = require('fs'), path = require('path'), assert = require('assert');

// Acepta los formatos que usan los cursos: video: { id: '...' }, video: {"id":"..."} y y: { id: '...' } (biblioteca de ejercicios).
const PATRON = /\b(?:video|y)\s*:\s*\{\s*"?id"?\s*:\s*['"]([A-Za-z0-9_-]{11})['"]/g;
const extraer = texto => [...texto.matchAll(PATRON)].map(m => m[1]);

assert.deepStrictEqual(extraer(`a, video: { id: 'AUX5S0LX-jA', t: 'x' }, b, video: {"id":"ZfCHCsBqtTw","t":"y"}, n: 'z', y: { id: 'zcSGnMm5QUk', t: 'w' }`),
  ['AUX5S0LX-jA', 'ZfCHCsBqtTw', 'zcSGnMm5QUk']);

function archivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'vendor' ? [] : archivos(p);
    return e.name.endsWith('.js') ? [p] : [];
  });
}

(async () => {
  const raiz = path.join(__dirname, '..', 'public');
  const usos = new Map(); // id → archivos donde aparece
  for (const f of archivos(raiz))
    for (const id of extraer(fs.readFileSync(f, 'utf8'))) usos.set(id, [...(usos.get(id) || []), path.relative(raiz, f)]);

  const ids = [...usos.keys()];
  const malos = [];
  // De a 8 pedidos a la vez, para no saturar el oEmbed.
  for (let i = 0; i < ids.length; i += 8) {
    await Promise.all(ids.slice(i, i + 8).map(async id => {
      let estado;
      try { estado = (await fetch('https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=' + id)).status; }
      catch { estado = 'sin conexión'; }
      if (estado !== 200) malos.push({ id, estado, en: [...new Set(usos.get(id))].join(', ') });
    }));
  }
  for (const m of malos) console.log(`MAL ${m.estado} · ${m.id} · ${m.en}`);
  console.log(`${ids.length} videos distintos en ${new Set([...usos.values()].flat()).size} archivos, ${malos.length} con problemas`);
  process.exit(malos.length ? 1 : 0);
})();
