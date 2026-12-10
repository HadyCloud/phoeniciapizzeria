import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { business } from './business.mjs';
import { languages, copy } from './copy.mjs';
import { menu } from './menu.mjs';
import { openingAt } from '../public/opening.mjs';

assert.equal(new Set(menu.map(group => group.id)).size, menu.length);
for (const section of menu) {
  for (const [name,description,first,second,id] of section.items) {
    assert.ok(name && typeof description === 'string');
    assert.ok(first === null || (Number.isFinite(first) && first >= 0));
    assert.ok(section.sizes ? Number.isFinite(second) && second >= first : second === undefined);
    if (id) await access(`public/images/${id}.webp`);
  }
}
for (const lang of Object.keys(languages)) {
  assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.fr).sort());
  assert.equal(copy[lang].categories.length,menu.length);
  assert.equal(copy[lang].categoryLong.length,menu.length);
  for (const page of ['', 'carte/', 'infos/']) {
    const file = await readFile(`dist/${lang === 'fr' ? '' : lang+'/'}${page}index.html`,'utf8');
    assert.ok(file.includes(`<html lang="${lang}" dir="${languages[lang].dir}">`));
    const schema = JSON.parse(file.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(schema.name,business.name);
    for (const [,asset] of file.matchAll(/(?:src|href)="(\/(?:fonts|images)\/[^"]+)"/g)) await access('dist'+asset);
  }
}
const paris = iso => openingAt(new Date(iso),business.hours,business.timeZone);
assert.deepEqual(paris('2026-12-10T10:30:00Z'),{day:3,open:true,time:'14:30',offset:0});
assert.deepEqual(paris('2026-12-10T13:30:00Z'),{day:3,open:false,time:'18:30',offset:0});
assert.deepEqual(paris('2026-12-10T22:55:00Z'),{day:3,open:true,time:'24:00',offset:0});
assert.deepEqual(paris('2026-12-10T23:00:00Z'),{day:4,open:false,time:'11:30',offset:0});
assert.deepEqual(paris('2026-07-12T09:30:00Z'),{day:6,open:true,time:'14:30',offset:0});
const overnight = [[],[],[],[['21:00','01:00']],[],[],[]];
assert.deepEqual(openingAt(new Date('2026-12-10T23:55:00Z'),overnight,business.timeZone),{day:4,open:true,time:'01:00',offset:0});
const next = [[],[],[],[['11:00','12:00']],[],[['09:00','12:00']],[]];
assert.deepEqual(openingAt(new Date('2026-12-10T13:00:00Z'),next,business.timeZone),{day:3,open:false,time:'09:00',offset:2});
console.log('Carte, routes, traductions, données structurées et horaires validés.');
