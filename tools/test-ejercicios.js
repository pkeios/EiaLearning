// Controla la biblioteca de ejercicios del curso de entrenamiento: datos completos y enlaces de las lecciones que apuntan a patrones que existen, con la cantidad correcta.
// Uso: node tools/test-ejercicios.js   (que las fotos carguen se revisa a mano: necesita internet)
const assert = require('assert');
const fs = require('fs');
const path = require('path');
global.window = {};
const dir = path.join(__dirname, '../public/entrenamiento');
require(path.join(dir, 'ejercicios-datos.js'));
require(path.join(dir, 'contenido.js'));
const E = window.EJERCICIOS;
const pagina = fs.readFileSync(path.join(dir, 'ejercicios.js'), 'utf8');
const PATRONES = Object.keys(eval('(' + pagina.match(/const PATRONES = (\{.*?\});/)[1] + ')'));
const nombres = new Set();
for (const x of E) {
  assert(x.n && !nombres.has(x.n), `nombre vacío o repetido: ${x.n}`);
  nombres.add(x.n);
  assert(PATRONES.includes(x.p), `patrón raro en ${x.n}: ${x.p}`);
  assert(/^[cepg]+$/.test(x.l), `lugar raro en ${x.n}: ${x.l}`);
  assert([1, 2, 3].includes(x.v), `nivel raro en ${x.n}: ${x.v}`);
  assert(x.m && x.q && x.k, `faltan textos en ${x.n}`);
  assert(Array.isArray(x.s) && x.s.length >= 2 && x.s.length <= 4, `pasos raros en ${x.n}`);
  assert(!x.y || (/^[\w-]{11}$/.test(x.y.id) && x.y.t), `video raro en ${x.n}`);
  assert(x.i === '' || /^[A-Za-z0-9_-]+$/.test(x.i), `foto rara en ${x.n}: ${x.i}`);
}
for (const p of PATRONES) {
  assert(E.some(x => x.p === p), `patrón sin ejercicios: ${p}`);
  assert(E.some(x => x.p === p && x.r && x.v === 1) || p === 'aislpiernas' || p === 'traccv', `patrón sin recomendado para empezar: ${p}`);
}
const html = JSON.stringify(window.TEMARIO);
const enlaces = html.match(/ejercicios\.html#[a-z]+\\">[^<(]*\(\d+\)/g) || [];
assert(enlaces.length === PATRONES.length, `se esperaban ${PATRONES.length} enlaces por patrón, hay ${enlaces.length}`);
for (const e of enlaces) {
  const p = e.match(/#([a-z]+)/)[1], n = Number(e.match(/\((\d+)\)$/)[1]);
  assert(PATRONES.includes(p), `enlace roto: ${e}`);
  assert.strictEqual(n, E.filter(x => x.p === p).length, `cantidad desactualizada en el enlace a ${p}`);
}
const total = html.match(/\((\d+) en total\)/);
assert(total && Number(total[1]) === E.length, 'el total de ejercicios en la lección está desactualizado');
console.log(`test-ejercicios OK: ${E.length} ejercicios (${E.filter(x => x.i).length} con fotos, ${E.filter(x => x.y).length} con video), ${enlaces.length} enlaces desde las lecciones`);
