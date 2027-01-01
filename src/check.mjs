import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { business } from './business.mjs';
import { languages, copy } from './copy.mjs';
import { ALLERGENS } from './allergens.ts';
import { menu } from './carte.mjs';
import { openingAt } from '../public/opening.mjs';

const allergens = new Set(menu.flatMap(category => category.items.flatMap(dish => dish.allergens ?? [])));
for (const lang of Object.keys(languages)) {
  assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.fr).sort());
  assert.deepEqual(Object.keys(copy[lang].legal), Object.keys(copy.fr.legal));
  for (const page of ['', 'carte/', 'mentions-legales/']) {
    const file = await readFile(`dist/${lang === 'fr' ? '' : lang+'/'}${page}index.html`,'utf8');
    assert.ok(file.includes(`<html lang="${lang}" dir="${languages[lang].dir}">`));
    const schema = JSON.parse(file.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(schema.name,business.name);
    if (page === 'carte/') for (const key of allergens) assert.ok(file.includes(`</svg>${ALLERGENS[key][lang]}</li>`),`no name for the icon ${key}`);
    const legalUrl = `${lang === 'fr' ? '' : '/'+lang}/mentions-legales`;
    assert.ok(file.includes(`<a href="${legalUrl}"`),`no link to the legal notice on ${lang}/${page}`);
    if (page === 'mentions-legales/') {
      const { company, siret, rcs, vat, publisher, host } = business.legal;
      for (const fact of [company, siret, rcs, vat, publisher, business.phone, host.name, host.phone]) assert.ok(file.includes(fact),`${fact} is missing from the legal notice`);
      assert.ok(!file.includes('undefined'));
    }
    for (const [,asset] of file.matchAll(/(?:src|href)="(\/(?:fonts|images|carte-photos)\/[^"]+)"/g)) await access('dist'+asset);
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
