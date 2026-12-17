// Uso: node revelar.mjs 1      -> descubre el paso 1 (1, 2 o 3)
//      node revelar.mjs 0      -> vuelve a velar todo
// Copia el paso desde privado/platos.json (no se sube a GitHub) a pasos.json (público).
import { readFileSync, writeFileSync } from 'node:fs';

const arg = process.argv[2];
const n = Number(arg);
if (!/^[0-3]$/.test(arg ?? '')) {
  console.error('Indicá 1, 2 o 3 para descubrir un paso, o 0 para velar todo.');
  process.exit(1);
}
const platos = JSON.parse(readFileSync(new URL('./privado/platos.json', import.meta.url), 'utf8'));
const file = new URL('./pasos.json', import.meta.url);
const estado = n === 0 ? { pasos: [null, null, null] } : JSON.parse(readFileSync(file, 'utf8'));
if (n > 0) estado.pasos[n - 1] = platos[n - 1];
writeFileSync(file, JSON.stringify(estado, null, 2) + '\n');
console.log(n === 0 ? 'Todo velado.' : `Paso ${n} descubierto.`);
