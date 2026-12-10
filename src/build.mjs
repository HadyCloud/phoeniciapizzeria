import { cp, mkdir, writeFile } from 'node:fs/promises';
import { business as b, reviews } from './business.mjs';
import { menu, signatures } from './menu.mjs';
import { copy, languages } from './copy.mjs';
import { menuDescription } from './menu-locales.mjs';

const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : '';
const pages = ['', 'carte', 'infos'];
const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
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
const status = () => '<span class="status" data-status hidden><span class="status-dot"></span><span data-status-text></span></span>';
const img = (id, alt, attrs = '') => `<img src="/images/${id}.webp" alt="${e(alt)}" ${attrs}>`;
const address = () => `<span dir="ltr">${b.street}<br>${b.cityLine}, France</span>`;
const phone = () => `<a class="phone" href="${b.tel}" dir="ltr">${b.phone}</a>`;
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
const weekday = (i, lang) => new Intl.DateTimeFormat(lang, { weekday:'long', timeZone:'UTC' }).format(new Date(Date.UTC(2026, 11, 7 + i)));
const price = (amount, lang) => new Intl.NumberFormat(lang === 'ar' ? 'ar-FR' : languages[lang].tag, { style:'currency', currency:'EUR' }).format(amount);
const time = (value, c) => {
  const [h,m] = value.split(':');
  return h === '24' ? c.midnight : c.formatTime(Number(h), m);
};
const intervals = (hours, c) => hours.map(([start,end]) => `${time(start,c)}–${time(end,c)}`).join(' · ');
const photoCopy = {
  facade: ['Devanture ardoise et enseigne au cèdre vert, rue Solférino','Slate storefront and green cedar sign on Rue Solférino','واجهة المطعم الداكنة وشعار الأرزة الخضراء في شارع سولفيرينو'],
  salle: ['Tables près de la baie vitrée de la pizzeria','Tables by the pizzeria’s front window','طاولات بجانب النافذة الأمامية للمطعم'],
  margherita:['Pizza Margherita garnie de feuilles de basilic','Margherita pizza topped with basil leaves','بيتزا مارغريتا بأوراق الريحان'],
  vegetarienne:['Pizza aux poivrons, tomates et olives','Pizza with peppers, tomatoes and olives','بيتزا بالفلفل والطماطم والزيتون'],
  calzone:['Calzone doré avec une salade en accompagnement','Golden calzone with a side salad','كالزوني ذهبي مع سلطة جانبية'],
  'fresh-pizza':['Pizza garnie de roquette et de tomates','Pizza topped with rocket and tomatoes','بيتزا بالجرجير والطماطم'],
};
const photoAlt = (id, lang) => photoCopy[id][Object.keys(languages).indexOf(lang)];
const media = ['hero', 'facade', 'salle', 'margherita', 'vegetarienne', 'calzone', 'fresh-pizza'];

function layout(lang, page, content) {
  const c = copy[lang], locale = languages[lang], index = pages.indexOf(page);
  const title = c.meta[index] || `404 · ${b.name}`;
  const desc = [c.heroLead, c.menuLead, c.infoLead][index] || c.errorLead;
  const currentPath = path(lang, page);
  const canonical = origin && index >= 0 ? origin + currentPath : '';
  const localeLinks = Object.entries(languages).map(([key,l]) =>
    `<a href="${path(key, index === -1 ? '' : page)}" class="lang-link" lang="${key}" hreflang="${key}" aria-label="${l.label}" ${key === lang ? 'aria-current="true"' : ''}>${l.short}</a>`).join('');
  const nav = pages.map((p,i) => `<a href="${path(lang,p)}" ${p === page ? 'aria-current="page"' : ''}>${c.nav[i]}</a>`).join('');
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
    hasMenuSection:menu.map((category,i)=>({'@type':'MenuSection',name:c.categoryLong[i],
      hasMenuItem:category.items.map(([name,description,first,second])=>({'@type':'MenuItem',name,description,
        ...(first == null ? {} : {offers:[{'@type':'Offer',price:first,priceCurrency:'EUR',...(second ? {name:'L'}:{})},...(second ? [{'@type':'Offer',name:'XL',price:second,priceCurrency:'EUR'}]:[])]})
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
<div class="wrap header-inner">${logo}<nav class="desktop-nav" aria-label="${c.navToggle}">${nav}</nav><div class="header-side"><div class="languages" role="group" aria-label="${c.language}">${localeLinks}</div>${button(b.tel,c.call,'header','phone')}<button class="menu-toggle" type="button" aria-label="${c.navToggle}" aria-controls="mobile-menu" aria-expanded="false">${icon('menu')}</button></div></div>
<dialog id="mobile-menu" class="mobile-menu"><div class="mobile-menu-inner"><div class="dialog-top">${logo}<button type="button" data-close aria-label="${c.close}">${icon('close')}</button></div><nav>${nav}</nav><div class="languages" role="group" aria-label="${c.language}">${localeLinks}</div><p>${address()}</p>${phone()}</div></dialog>
</header>
<main id="main">${content}</main>
<footer class="footer"><div class="wrap footer-grid"><div>${logo}<p>${address()}</p></div><nav aria-label="${c.footerNav}">${nav}</nav><div>${textLink(b.uber,c.delivery,'external')}${textLink(b.facebook,'Facebook','external')}${textLink(b.google.profile,c.google,'external')}</div></div>
<div class="wrap legal"><details><summary>${c.legal}</summary><p dir="ltr">${b.legal.name} · SIREN ${b.legal.siren} · SIRET ${b.legal.siret}<br>${b.street}, ${b.cityLine}</p></details><p>${c.privacy}</p><small>© ${new Date().getFullYear()} ${b.name}</small></div></footer>
<nav class="mobile-actions" aria-label="${c.visit}"><a href="${b.tel}">${icon('phone')}${c.call}</a><a href="${e(b.google.directions)}">${icon('pin')}${c.directions}</a><a href="${path(lang,'carte')}">${icon('book')}${c.nav[1]}</a></nav>
<dialog class="lightbox" id="photo-dialog" aria-label="${c.photoControls}"><div class="lightbox-inner"><button type="button" data-close aria-label="${c.close}">${icon('close')}</button><button type="button" data-light-prev aria-label="${c.previous}">${icon('left')}</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" data-light-next aria-label="${c.next}">${icon('chevron')}</button></div></dialog>
</body></html>`;
}

function location(lang, full = false) {
  const c = copy[lang];
  const { lat,lng } = b.coordinates;
  const bbox = [lng-.004,lat-.0019,lng+.004,lat+.0019].join(',');
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  return `<section class="section location" id="infos"><div class="wrap location-grid">
<div class="map" data-map="${e(mapUrl)}"><div class="map-placeholder">
<span class="map-pin" aria-hidden="true">${icon('pin')}</span>
<span dir="ltr">${b.street}<br><small>${b.cityLine}</small></span>
<button class="button button-outline" data-map-button type="button">${c.mapButton}${icon('arrow')}</button>
${textLink(b.google.directions,c.mapFallback,'external')}</div></div>
<div class="visit-card">${eyebrow(c.findLabel)}${headline('h2',c.findTitle)}
<dl class="visit-facts"><div><dt>${c.address}</dt><dd>${address()}</dd></div><div><dt>${c.phone}</dt><dd>${phone()}</dd></div><div><dt>${c.hours} · ${c.daily}</dt><dd>${intervals(b.hours[0],c)}</dd></div></dl>
<div class="visit-status">${status()}<a class="hours-source" href="${e(b.google.profile)}">${c.hoursSource}</a></div>
<div class="buttons">${button(b.google.directions,c.directions,'primary','pin')}${textLink(full?b.google.profile:path(lang,'infos'),full?c.google:c.nav[2],full?'external':'arrow')}</div></div>
${full ? `<div class="weekly"><table><caption>${c.hours}</caption><tbody>${b.hours.map((hours,i)=>`<tr data-day="${i}"><th scope="row">${weekday(i,languages[lang].tag)} <span class="today" hidden>${c.today}</span></th><td>${intervals(hours,c)}</td></tr>`).join('')}</tbody></table><p>${c.hoursFoot}</p></div>` : ''}
</div></section>`;
}

function home(lang) {
  const c = copy[lang];
  const heroIds = ['hero','facade','salle'];
  const rating = b.google.rating.toLocaleString(languages[lang].tag);
  return `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy">${eyebrow(c.eyebrow)}${headline('h1',[c.heroName,c.heroPunch])}<p class="hero-lead">${c.heroLead}</p>
<div class="buttons">${button(path(lang,'carte'),c.discover)}${button(b.google.directions,c.visit,'outline','pin')}</div>
<div class="hero-meta">${status()}<a class="hero-rating" href="#avis"><span aria-hidden="true">★</span> <b>${rating}</b> <span>Google</span></a></div></div>
<figure class="hero-figure" data-slider aria-label="${c.photoControls}"><div class="arch-frame"><div class="arch-photo">${heroIds.map((id,i)=>img(id,id==='hero'?c.heroAlt:photoAlt(id,lang),i===0?'fetchpriority="high" width="1300" height="1000"':'hidden loading="lazy" decoding="async"')).join('')}</div>
<div class="stamp">${star}<span>${c.stamp.join('<br>')}</span>${star}</div></div>
<figcaption><span>${c.photoCaption}</span><span class="slider-controls"><button type="button" data-prev aria-label="${c.previous}">${icon('left')}</button><span data-slide-count aria-live="polite">01 / 03</span><button type="button" data-next aria-label="${c.next}">${icon('chevron')}</button></span></figcaption>
</figure></div></section>
<div class="signatures section" id="signatures"><div class="wrap"><div class="section-heading">${eyebrow(c.menuLabel)}${headline('h2',c.signatures)}<p>${c.signaturesLead}</p></div>
<div class="signature-grid">${signatures.map(([name,description,first,,id])=>`<article class="signature">
<a class="signature-photo" href="${path(lang,'carte')}?cat=tomate#${id}" aria-label="${e(name)} · ${c.nav[1]}">${img(id,photoAlt(id,lang),'loading="lazy" width="750" height="600"')}</a>
<div class="dish-line"><h3 lang="fr">${e(name)}</h3><span>${c.from} <b>${price(first,lang)}</b></span></div></article>`).join('')}</div>
<div class="section-end">${button(path(lang,'carte'),c.fullMenu,'outline')}</div></div></div>
<section class="reviews section" id="avis"><div class="wrap"><div class="reviews-grid"><div>${eyebrow(c.reviewsLabel)}${headline('h2',c.reviewsTitle)}
<div class="rating-box"><span class="stars" aria-hidden="true">★★★★★</span><strong>${rating}<small>/5</small></strong><span>${c.reviewsCount(b.google.count)}</span></div>
<div class="review-links">${textLink(b.google.review,c.leaveReview,'external')}${textLink(b.google.reviews,c.readReviews,'external')}</div></div>
<div class="review-list">${reviews.map(r=>`<article class="review"><span class="stars" aria-label="${c.reviewStars(r.stars)}">${stars(r.stars)}</span><blockquote lang="${r.lang}" dir="ltr">« ${r.excerpt && r.author==='Hazel R.'?'… ':''}${e(r.quote)}${r.excerpt?' …':''} »</blockquote><div><cite>${e(r.author)}</cite><span>Google</span></div></article>`).join('')}</div></div></div></section>
${location(lang)}`;
}

function photoButton(id, alt, caption = alt) {
  return `<a class="photo-button" href="/images/${id}.webp" data-photo data-caption="${e(caption)}">${img(id,alt,'loading="lazy" width="760" height="620"')}</a>`;
}

function menuPage(lang) {
  const c = copy[lang];
  return `<section class="page-hero"><div class="wrap">${eyebrow(b.name)}${headline('h1',c.menuTitle)}<p>${c.menuLead}</p><div class="buttons">${button(b.menuPdf,c.pdf,'outline','external')}${textLink(b.google.review,c.leaveReview,'external')}</div></div></section>
<div class="category-bar"><nav class="wrap categories" aria-label="${c.menuNav}">${menu.map((category,i)=>`<a href="#${category.id}"><span>${romans[i]}</span>${c.categories[i]}</a>`).join('')}</nav></div>
<div class="section menu-body"><div class="wrap menu-layout"><div>${menu.map((category,i)=>`<section class="menu-category" id="${category.id}">${eyebrow(romans[i])}<h2>${c.categoryLong[i]}</h2>${category.id==='pates'?`<p>${c.pastaNote}</p>`:''}
${category.sizes?`<div class="size-key"><span>L · 30 cm</span><span>XL · 36 cm</span></div>`:''}
<ul>${category.items.map(([name,description,first,second,id])=>`<li class="menu-item" ${id?`id="${id}"`:''}><div class="menu-item-copy"><div class="menu-line"><h3 lang="fr">${e(name)}</h3><span class="leader" aria-hidden="true"></span>${first!=null?`<span class="price">${price(first,lang)}</span>`:''}${second!=null?`<span class="price">${price(second,lang)}</span>`:''}</div>${description?`<p>${e(menuDescription(description,lang))}</p>`:''}</div>${id?photoButton(id,photoAlt(id,lang),name):''}</li>`).join('')}</ul>
${category.id==='creme'?`<p class="menu-note">${c.extraNote}</p>`:''}</section>`).join('')}<p class="menu-note">${c.allergens}<br>${c.menuSource}</p></div>
<aside class="menu-side"><div class="menu-cover">${img('hero',c.heroAlt,'loading="lazy" width="680" height="650"')}</div><div class="buttons">${button(b.tel,c.callHouse,'primary','phone')}${textLink(b.uber,c.delivery,'external')}</div></aside></div></div>`;
}

function infos(lang) {
  const c = copy[lang];
  const faqLinks = [button(b.tel,c.call,'outline','phone'),textLink(path(lang,'carte'),c.nav[1]),textLink(b.uber,c.delivery,'external'),textLink(b.google.directions,c.directions,'external')];
  return `<section class="page-hero"><div class="wrap">${eyebrow(b.name)}${headline('h1',c.infoTitle)}<p>${c.infoLead}</p><div class="buttons">${button(b.google.directions,c.directions,'outline','pin')}</div></div></section>
${location(lang,true)}
<section class="section gallery-section"><div class="wrap"><div class="section-heading">${eyebrow(c.galleryLabel)}${headline('h2',c.galleryTitle)}<p>${c.storyLead}</p></div><div class="gallery">${media.slice(1).map(id=>photoButton(id,photoAlt(id,lang))).join('')}</div><div class="section-end">${textLink(b.google.photos,c.googlePhotos,'external')}</div></div></section>
<section class="section faq"><div class="wrap faq-grid">${headline('h2',c.faqTitle)}<div>${c.faq.map(([q,a],i)=>`<details><summary>${q}<span aria-hidden="true"></span></summary><p>${a}</p><div>${faqLinks[i]}</div></details>`).join('')}</div></div></section>`;
}

await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
for (const lang of Object.keys(languages)) {
  for (const [i,page] of pages.entries()) {
    const dir = 'dist' + path(lang,page);
    await mkdir(dir,{recursive:true});
    await writeFile(dir+'/index.html',layout(lang,page,[home,menuPage,infos][i](lang)));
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
