// The menu: content/carte.json. The restaurateur edits it in Locabey Editor (repo HadyCloud/locabey-editor, which owns
// the format): each publication there is a commit here, of this file and of public/carte-photos/ only.
// It can also be edited by hand (prices in cents): the editor starts again from what is on GitHub.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ALLERGENS } from './allergens.ts';

const carte = JSON.parse(readFileSync('content/carte.json','utf8'));

const isId = id => /^[a-z0-9-]+$/.test(id);
const isText = text => typeof text?.fr === 'string' && text.fr !== '';
const isAmount = amount => Number.isInteger(amount) && amount > 0;
const isPhoto = file => typeof file === 'string' && file.startsWith('public/') && existsSync(file);

// A file that is not valid stops the build: the site online then stays as it is.
assert.equal(carte.version,1,'carte.json: unknown version');
const seen = new Set();
for (const category of carte.categories) {
  const names = [category.name, category.note ?? category.name, category.site?.tab ?? category.name, ...(category.priceLabels ?? [])];
  assert.ok(isId(category.id) && names.every(isText),`carte.json, category ${category.id}: identifier or French name`);
  for (const dish of category.items) {
    const valid = (ok,what) => assert.ok(ok,`carte.json, dish ${dish.id} (${category.id}): ${what}`);
    valid(isId(dish.id) && !seen.has(dish.id),'identifier not valid, or used twice');
    seen.add(dish.id);
    valid(isText(dish.name),'no French name');
    valid(!dish.description || isText(dish.description),'no French description');
    valid(dish.prices.every(({label,amount}) => isAmount(amount) && (!label || isText(label))),'price not valid');
    valid((dish.addons ?? []).every(({name,amount}) => isText(name) && isAmount(amount)),'extra not valid');
    valid((dish.allergens ?? []).every(key => Object.hasOwn(ALLERGENS,key)),'allergen not known');
    valid(!dish.photo || (isPhoto(dish.photo.small) && isPhoto(dish.photo.large)),'photo not found');
    valid(!dish.featured || (dish.photo && dish.prices.length && !dish.hidden),'on the home page, so with a photo and a price, and not hidden');
  }
}

// What the pages show: no sold-out dish, and no category without dishes.
export const menu = carte.categories
  .map(category => ({ ...category, items: category.items.filter(dish => !dish.hidden) }))
  .filter(category => category.items.length);

// The dishes of the home page.
export const signatures = menu.flatMap(category =>
  category.items.filter(dish => dish.featured).map(dish => ({ ...dish, category: category.id })));

// A text of the menu in this language, or undefined while its translation is missing or out of date.
export const translation = (text, lang) => text.stale?.includes(lang) ? undefined : text[lang];
export const menuText = (text, lang) => translation(text,lang) ?? text.fr;
