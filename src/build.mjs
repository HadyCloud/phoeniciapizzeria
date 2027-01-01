import { cp, mkdir, writeFile } from 'node:fs/promises';
import { ALLERGEN_KEYS, ALLERGENS, ALLERGENS_NOTE, ALLERGENS_TITLE } from './allergens.ts';
import { business as b, reviews } from './business.mjs';
import { menu, signatures, menuText, translation } from './carte.mjs';
import { copy, languages } from './copy.mjs';

const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : '';
const pages = ['', 'carte', 'mentions-legales'];
const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const path = (lang, page = '') => '/' + [lang === 'fr' ? '' : lang, page].filter(Boolean).join('/');
const e = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const icons = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>', external:'<path d="M6 18 18 6M8 6h10v10"/>',
  phone:'<path d="M6 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5z"/>',
  pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
  book:'<path d="M3 5h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H3zM21 5h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6z"/>',
  menu:'<path d="M3 8h18M3 16h18"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>',
};
const icon = name => `<svg class="icon icon-${name}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const star = '<span class="star" aria-hidden="true">✦</span>';
const textLink = (url, label, name = 'arrow') => `<a class="text-link" href="${e(url)}">${e(label)}${icon(name)}</a>`;
const button = (url, label, variant = 'primary', name = 'arrow') => `<a class="button button-${variant}" href="${e(url)}">${e(label)}${icon(name)}</a>`;
const headline = (tag, [first, second]) => `<${tag} class="headline">${e(first)} <em>${e(second)}</em></${tag}>`;
const eyebrow = label => `<p class="eyebrow">${star}${e(label)}</p>`;
const statusInner = '<span class="status-dot"></span><span data-status-text></span>';
const status = () => `<span class="status" data-status hidden>${statusInner}</span>`;
const image = (url, alt, attrs) => `<img src="${url}" alt="${e(alt)}" ${attrs}>`;
const img = (id, alt, attrs = '') => image(`/images/${id}.webp`,alt,attrs);
const address = () => `<span dir="ltr">${b.street}<br>${b.cityLine}, France</span>`;
const phone = () => `<a class="phone" href="${b.tel}" dir="ltr">${b.phone}</a>`;
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
const weekday = (i, lang) => new Intl.DateTimeFormat(lang, { weekday:'long', timeZone:'UTC' }).format(new Date(Date.UTC(2026, 11, 7 + i)));
const price = (cents, lang) => new Intl.NumberFormat(lang === 'ar' ? 'ar-FR' : languages[lang].tag, { style:'currency', currency:'EUR' }).format(cents / 100);
const time = (value, c) => {
  const [h,m] = value.split(':');
  return h === '24' ? c.midnight : c.formatTime(Number(h), m);
};
const intervals = (hours, c) => hours.map(([start,end]) => `${time(start,c)}–${time(end,c)}`).join(' · ');
const photoCopy = {
  'public/images/margherita.webp':['Pizza Margherita garnie de feuilles de basilic','Margherita pizza topped with basil leaves','بيتزا مارغريتا بأوراق الريحان'],
  'public/images/vegetarienne.webp':['Pizza aux poivrons, tomates et olives','Pizza with peppers, tomatoes and olives','بيتزا بالفلفل والطماطم والزيتون'],
  'public/images/calzone.webp':['Calzone doré avec une salade en accompagnement','Golden calzone with a side salad','كالزوني ذهبي مع سلطة جانبية'],
  'public/images/fresh-pizza.webp':['Pizza garnie de roquette et de tomates','Pizza topped with rocket and tomatoes','بيتزا بالجرجير والطماطم'],
};
// A photo sent from Locabey Editor has no description of its own: the name of the dish instead.
const photoAlt = ({ photo, name }, lang) => photoCopy[photo.large]?.[Object.keys(languages).indexOf(lang)] ?? menuText(name,lang);
const photoUrl = file => file.replace(/^public/,'');
// A text of the menu. Until it is translated, the French one, marked as French.
const menuHtml = (text, lang) => {
  const own = translation(text,lang);
  return own === undefined ? `<span lang="fr" dir="ltr">${e(text.fr)}</span>` : e(own);
};
const dishName = (dish, lang) => {
  const name = menuText(dish.name,lang);
  return `<h3${name === dish.name.fr ? ' lang="fr"' : ''}>${e(name)}</h3>`;
};

function layout(lang, page, content) {
  const c = copy[lang], locale = languages[lang], index = pages.indexOf(page);
  const title = c.meta[index] || `404 · ${b.name}`;
  const desc = [c.heroLead, c.menuLead, `${c.legal.title.join(' ')} · ${b.name} · ${b.street}, ${b.cityLine}`][index] || c.errorLead;
  const currentPath = path(lang, page);
  const canonical = origin && index >= 0 ? origin + currentPath : '';
  const localeLinks = Object.entries(languages).map(([key,l]) =>
    `<a href="${path(key, index === -1 ? '' : page)}" class="lang-link" lang="${key}" hreflang="${key}" aria-label="${l.label}" ${key === lang ? 'aria-current="true"' : ''}>${l.short}</a>`).join('');
  const nav = [['', path(lang)], ['carte', path(lang,'carte')]].map(([p,href],i) => `<a href="${href}" ${p === page ? 'aria-current="page"' : ''}>${c.nav[i]}</a>`).join('')
    + `<a class="status nav-status" href="${path(lang)}#infos" data-status>${statusInner}</a>`;
  const logo = `<a class="brand" href="${path(lang)}" aria-label="${b.name} · ${c.nav[0]}"><img src="/images/logo.webp" alt="" width="45" height="45"><span aria-hidden="true">PHOENICIA<small>PIZZERIA</small></span></a>`;
  const schema = {
    '@context':'https://schema.org', '@type':'Restaurant', name:b.name, servesCuisine:['Pizza','Libanaise'],
    telephone:'+33320317973', hasMenu: origin ? origin + path(lang,'carte') : b.menuPdf,
    address:{'@type':'PostalAddress', streetAddress:b.street, postalCode:'59000', addressLocality:b.city, addressCountry:'FR'},
    geo:{'@type':'GeoCoordinates', latitude:b.coordinates.lat, longitude:b.coordinates.lng},
    openingHoursSpecification:b.hours.flatMap((entries,i)=>entries.map(([opens,closes])=>({'@type':'OpeningHoursSpecification',dayOfWeek:weekday(i,'en'),opens,closes:closes==='24:00'?'00:00':closes}))),
    sameAs:[b.google.profile,b.facebook], ...(origin ? {url:origin + path(lang),image:origin+'/images/hero.webp'}:{})
  };
  if(page === 'carte') schema.hasMenu = {
    '@type':'Menu', name:c.menuTitle.join(' '),
    hasMenuSection:menu.map(category=>({'@type':'MenuSection',name:menuText(category.name,lang),
      hasMenuItem:category.items.map(({name,description,prices})=>({'@type':'MenuItem',name:name.fr,description:description?.fr ?? '',
        ...(prices.length ? {offers:prices.map(({label,amount})=>({'@type':'Offer',...(label && {name:label.fr}),price:amount / 100,priceCurrency:'EUR'}))}:{})
      }))
    }))
  };
  return `<!doctype html>
<html lang="${lang}" dir="${locale.dir}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}">
${index === -1 || !origin ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#19382d">
<link rel="icon" href="/images/icon.png"><link rel="stylesheet" href="/site.css">
<link rel="preload" href="/fonts/${lang==='ar'?'arabic':'barlow'}.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}">
${canonical ? `<link rel="canonical" href="${e(canonical)}"><meta property="og:url" content="${e(canonical)}"><meta property="og:image" content="${origin}/images/hero.webp">${Object.keys(languages).map(l => `<link rel="alternate" hreflang="${l}" href="${origin + path(l,page)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin + path('fr',page)}">` : ''}
${index === -1 ? '' : `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`}
<script id="site-data" type="application/json">${JSON.stringify({hours:b.hours,timeZone:b.timeZone,lang,timing:{closed:c.closed,open:c.open,until:c.until,opens:c.opens,tomorrow:c.tomorrow,midnight:c.midnight},map:c.map})}</script>
<script type="module" src="/site.mjs"></script>
</head>
<body>
<a class="skip" href="#main">${c.skip}</a>
<div class="ticker"><div class="wrap ticker-inner">${c.ticker.map(label=>`<span>${star}${label}</span>`).join('')}</div></div>
<header class="header">
<div class="wrap header-inner">${logo}<a class="status nav-status-inline" href="${path(lang)}#infos" data-status>${statusInner}</a><nav class="desktop-nav" aria-label="${c.navToggle}">${nav}</nav><div class="header-side"><div class="languages" role="group" aria-label="${c.language}">${localeLinks}</div>${button(b.tel,c.call,'header','phone')}<button class="menu-toggle" type="button" aria-label="${c.navToggle}" aria-controls="mobile-menu" aria-expanded="false">${icon('menu')}</button></div></div>
<dialog id="mobile-menu" class="mobile-menu"><div class="mobile-menu-inner"><div class="dialog-top">${logo}<button type="button" data-close aria-label="${c.close}">${icon('close')}</button></div><nav>${nav}</nav><div class="languages" role="group" aria-label="${c.language}">${localeLinks}</div><p>${address()}</p>${phone()}</div></dialog>
</header>
<main id="main">${content}</main>
<footer class="site-foot"><div class="wrap"><span>© ${b.name}</span><a href="${path(lang,'mentions-legales')}" ${page === 'mentions-legales' ? 'aria-current="page"' : ''}>${c.legal.link}</a></div></footer>
<nav class="mobile-actions" aria-label="${c.visit}"><a href="${b.tel}">${icon('phone')}${c.call}</a><a href="${e(b.google.directions)}">${icon('pin')}${c.directions}</a><a href="${path(lang,'carte')}">${icon('book')}${c.nav[1]}</a></nav>
<dialog class="lightbox" id="photo-dialog" aria-label="${c.photoControls}"><div class="lightbox-inner"><button type="button" data-close aria-label="${c.close}">${icon('close')}</button><button type="button" data-light-prev aria-label="${c.previous}">${icon('left')}</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" data-light-next aria-label="${c.next}">${icon('chevron')}</button></div></dialog>
</body></html>`;
}

const reviewCard = (c, r) => `<article class="review"><span class="stars" aria-label="${c.reviewStars(r.stars)}">${stars(r.stars)}</span><blockquote lang="${r.lang}" dir="ltr">« ${r.excerpt && r.author==='Hazel R.'?'… ':''}${e(r.quote)}${r.excerpt?' …':''} »</blockquote><div><cite>${e(r.author)}</cite><span>Google</span></div></article>`;
const marqueeRow = (c, items) => `<div class="marquee-row"><div class="marquee-track" style="--n:${items.length}">${[0,1].map(i => `<div class="marquee-set"${i ? ' aria-hidden="true"' : ''}>${items.map(r => reviewCard(c,r)).join('')}</div>`).join('')}</div></div>`;

function location(lang) {
  const c = copy[lang];
  const { lat,lng } = b.coordinates;
  const bbox = [lng-.004,lat-.0019,lng+.004,lat+.0019].join(',');
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  return `<section class="section location" id="infos"><div class="wrap location-grid">
<div class="map" data-map="${e(mapUrl)}"><div class="map-placeholder">
<span class="map-pin" aria-hidden="true">${icon('pin')}</span>
<span dir="ltr">${b.street}<br><small>${b.cityLine}</small></span>
<button class="button button-outline" data-map-button type="button" hidden>${c.mapButton}${icon('arrow')}</button>
${textLink(b.google.directions,c.mapFallback,'external')}</div></div>
<div class="visit-card">${headline('h2',c.findTitle)}
<dl class="visit-facts"><div><dt>${c.address}</dt><dd>${address()}</dd></div><div><dt>${c.phone}</dt><dd>${phone()}</dd></div><div><dt>${c.hours} · ${c.daily}</dt><dd>${intervals(b.hours[0],c)}</dd></div></dl>
<div class="visit-status">${status()}<a class="hours-source" href="${e(b.google.profile)}">${c.hoursSource}</a></div>
<div class="buttons">${button(b.google.directions,c.directions,'primary','pin')}${textLink(b.google.profile,c.google,'external')}</div></div>
</div></section>`;
}

function home(lang) {
  const c = copy[lang];
  const rating = b.google.rating.toLocaleString(languages[lang].tag);
  return `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy">${headline('h1',[c.heroName,c.heroPunch])}<p class="hero-lead">${c.heroTagline}</p>
<div class="buttons">${button(path(lang,'carte'),c.discover)}${button(b.google.directions,c.visit,'outline','pin')}</div>
<div class="hero-meta"><a class="hero-rating" href="#avis"><span aria-hidden="true">★</span> <b>${rating}</b> <span>Google</span></a></div></div>
<figure class="hero-figure"><div class="arch-frame"><div class="arch-photo">${img('hero',c.heroAlt,'fetchpriority="high" width="1300" height="1000"')}</div>
<div class="stamp">${star}<span>${c.stamp.join('<br>')}</span>${star}</div></div>
</figure></div></section>
<div class="signatures section" id="signatures"><div class="wrap"><div class="section-heading">${headline('h2',c.signatures)}<p>${c.signaturesLead}</p></div>
<div class="signature-grid">${signatures.map(dish=>`<article class="signature">
<a class="signature-photo" href="${path(lang,'carte')}?cat=${dish.category}#${dish.id}" aria-label="${e(menuText(dish.name,lang))} · ${c.nav[1]}">${image(photoUrl(dish.photo.large),photoAlt(dish,lang),'loading="lazy" width="750" height="600"')}</a>
<div class="dish-line">${dishName(dish,lang)}<span>${c.from} <b>${price(Math.min(...dish.prices.map(({amount})=>amount)),lang)}</b></span></div></article>`).join('')}</div>
<div class="section-end">${button(path(lang,'carte'),c.fullMenu,'outline')}</div></div></div>
<section class="reviews section" id="avis"><div class="wrap"><div class="reviews-grid"><div class="reviews-intro">${headline('h2',c.reviewsTitle)}
<div class="rating-box"><span class="stars" aria-hidden="true">★★★★★</span><strong>${rating}<small>/5</small></strong><span>${c.reviewsCount(b.google.count)}</span></div>
<div class="review-links">${button(b.google.review,c.leaveReview,'gold','external')}</div></div>
<div class="review-list">${reviews.map(r=>reviewCard(c,r)).join('')}</div>
<div class="review-marquee">${marqueeRow(c,reviews.filter((_,i)=>i%2===0))}${marqueeRow(c,reviews.filter((_,i)=>i%2===1))}</div></div></div></section>
${location(lang)}`;
}

const allergenIcon = key => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ALLERGENS[key].icon}"/></svg>`;
// The allergens of a dish, as icons: touching them shows their names.
function dishAllergens(keys, lang) {
  const names = keys.map(key => e(ALLERGENS[key][lang]));
  return `<details class="allergens"><summary aria-label="${ALLERGENS_TITLE[lang]}: ${names.join(', ')}">${
    keys.map((key,i)=>`<span title="${names[i]}">${allergenIcon(key)}<span>${names[i]}</span></span>`).join('')}</summary></details>`;
}
// At the end of the menu: what the icons mean. Nothing without any.
function allergenLegend(lang) {
  const dishes = menu.flatMap(category => category.items);
  const used = ALLERGEN_KEYS.filter(key => dishes.some(dish => dish.allergens?.includes(key)));
  return used.length ? `<section class="menu-note allergen-legend"><h2>${ALLERGENS_TITLE[lang]}</h2><ul>${
    used.map(key=>`<li>${allergenIcon(key)}${e(ALLERGENS[key][lang])}</li>`).join('')}</ul><p>${e(ALLERGENS_NOTE[lang])}</p></section>` : '';
}

function menuItem(dish, category, lang) {
  const { prices, description, allergens, addons, photo } = dish;
  // The sizes are written once, above their prices: a dish with other prices shows their labels.
  const inColumns = prices.length === category.priceLabels?.length && prices.every(({label},i)=>label?.fr === category.priceLabels[i].fr);
  return `<li class="menu-item" ${photo?`id="${dish.id}"`:''}><div class="menu-item-copy"><div class="menu-line">${dishName(dish,lang)}<span class="leader" aria-hidden="true"></span>${
    prices.map(({label,amount})=>`<span class="price">${label && !inColumns?`<small>${menuHtml(label,lang)}</small> `:''}${price(amount,lang)}</span>`).join('')}</div>${
    description?`<p>${menuHtml(description,lang)}</p>`:''}${
    allergens?.length?dishAllergens(allergens,lang):''}${
    addons?`<p>${copy[lang].extras} ${addons.map(({name,amount})=>`${menuHtml(name,lang)} <span class="extra-price" dir="ltr">+${price(amount,lang)}</span>`).join(' · ')}</p>`:''}</div>${
    photo?`<a class="photo-button" href="${photoUrl(photo.large)}" data-photo data-caption="${e(menuText(dish.name,lang))}">${image(photoUrl(photo.small),photoAlt(dish,lang),'loading="lazy" width="760" height="620"')}</a>`:''}</li>`;
}

// The note of a category is under its title, or under its dishes when the sizes are already above them.
function menuPage(lang) {
  const c = copy[lang];
  return `<section class="page-hero"><div class="wrap">${headline('h1',c.menuTitle)}<div class="buttons">${button(b.google.review,c.leaveReview,'primary','external')}</div></div></section>
<div class="category-bar"><nav class="wrap categories" aria-label="${c.menuNav}">${menu.map((category,i)=>`<a href="#${category.id}"><span>${romans[i]}</span>${menuHtml(category.site?.tab ?? category.name,lang)}</a>`).join('')}</nav></div>
<div class="section menu-body"><div class="wrap menu-layout"><div>${menu.map((category,i)=>`<section class="menu-category" id="${category.id}">${eyebrow(romans[i])}<h2>${menuHtml(category.name,lang)}</h2>${category.note && !category.priceLabels?`<p>${menuHtml(category.note,lang)}</p>`:''}
${category.priceLabels?`<div class="size-key">${category.priceLabels.map((label,k)=>`<span>${[menuHtml(label,lang),category.site?.sizes?.[k]].filter(Boolean).join(' · ')}</span>`).join('')}</div>`:''}
<ul>${category.items.map(dish=>menuItem(dish,category,lang)).join('')}</ul>
${category.note && category.priceLabels?`<p class="menu-note">${menuHtml(category.note,lang)}</p>`:''}</section>`).join('')}${allergenLegend(lang)}<p class="menu-note">${c.allergens}<br>${c.menuSource} ${c.prices}<br>${c.alcohol}</p></div>
<aside class="menu-side"><div class="menu-cover">${img('hero',c.heroAlt,'loading="lazy" width="680" height="650"')}</div><div class="buttons">${button(b.tel,c.callHouse,'primary','phone')}${textLink(b.uber,c.delivery,'external')}</div></aside></div></div>`;
}

const ltr = text => `<bdi dir="ltr">${e(text)}</bdi>`;
const legalLink = (url, text) => `<a href="${e(url)}" dir="ltr">${e(text)}</a>`;
const facts = rows => `<dl>${rows.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const texts = list => list.filter(Boolean).map(text=>`<p>${e(text)}</p>`).join('');
// Éditeur, hébergeur, données : chaque fait vient de business.mjs, un fait manquant s’affiche entre crochets.
function legalPage(lang) {
  const c = copy[lang], t = c.legal, l = b.legal, m = l.mediator;
  const capital = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(l.capital);
  const block = (id, title, content) => `<section class="legal-block" id="${id}"><h2>${title}</h2><div>${content}</div></section>`;
  return `<section class="page-hero"><div class="wrap">${headline('h1',t.title)}</div></section>
<div class="section legal"><div class="wrap">${[
    block('editeur',t.publisher,facts([
      [t.company,`${ltr(l.company)}<br>${t.companyLine.replace('{form}',l.form).replace('{capital}',capital)}`],
      [t.seat,`<span dir="ltr">${b.street}<br>${b.cityLine}</span>`],
      [t.siret,ltr(l.siret)], [t.register,ltr(l.rcs)], [t.vat,ltr(l.vat)],
      [t.director,t.directorRole.replace('{name}',l.publisher)],
      [t.phone,legalLink(b.tel,b.phone)],
      [t.email,b.email ? legalLink(`mailto:${b.email}`,b.email) : ltr('[EMAIL]')],
    ])),
    block('hebergeur',t.host,facts([
      [t.hostName,ltr(l.host.name)], [t.address,ltr(l.host.address)],
      [t.phone,legalLink(l.host.tel,l.host.phone)], [t.website,legalLink(l.host.url,l.host.url.replace('https://',''))],
    ])),
    block('propriete',t.ip,texts(t.ipTexts)),
    block('donnees',t.data,texts([t.dataIntro,...t.dataTexts])),
    block('cookies',t.cookies,texts(t.cookiesTexts)),
    block('avis-clients',t.reviews,texts([t.reviewsText])),
    block('mediation',t.mediation,texts([t.mediationText]) + facts([
      [t.mediator,m ? `${ltr(m.name)}<br>${ltr(m.address)}<br>${legalLink(m.url,m.url.replace('https://',''))}` : ltr('[MEDIATEUR]')],
    ]) + texts([t.prevail])),
  ].join('')}</div></div>`;
}

await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
for (const lang of Object.keys(languages)) {
  for (const [i,page] of pages.entries()) {
    const dir = 'dist' + path(lang,page);
    await mkdir(dir,{recursive:true});
    await writeFile(dir+'/index.html',layout(lang,page,[home,menuPage,legalPage][i](lang)));
  }
}
const fr = copy.fr;
await writeFile('dist/404.html',layout('fr','404',`<section class="section page-hero"><div class="wrap">${headline('h1',fr.errorTitle)}<p>${fr.errorLead}</p><div class="buttons">${button('/',fr.home)}</div></div></section>`));
if(origin) {
  await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(languages).flatMap(lang=>pages.map(page=>`<url><loc>${origin+path(lang,page)}</loc></url>`)).join('')}</urlset>`);
  await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
} else {
  await writeFile('dist/robots.txt','User-agent: *\nDisallow: /\n');
  await import('node:fs/promises').then(({rm})=>rm('dist/sitemap.xml',{force:true}));
}
