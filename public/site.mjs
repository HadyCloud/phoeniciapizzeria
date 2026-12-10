import { openingAt } from './opening.mjs';

const settings = JSON.parse(document.querySelector('#site-data').textContent);
const query = new URLSearchParams(location.search);
if (query.get('motion') === 'reduce') document.documentElement.dataset.reduceMotion = '';

function refreshHours() {
  const { hours, timeZone, lang, timing } = settings;
  const now = new Date();
  const {day,open,time,offset} = openingAt(now,hours,timeZone);
  const [hour,minute] = time?.split(':') ?? [];
  const clock = hour === '24' ? timing.midnight : lang === 'fr'
    ? `${Number(hour)}h${minute === '00' ? '' : minute}`
    : time;
  const nextDay = offset > 1 ? new Intl.DateTimeFormat(lang,{weekday:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,11,7+((day+offset)%7)))) : '';
  const label = open
    ? `${timing.open} · ${timing.until} ${clock}`
    : time ? `${timing.closed} · ${nextDay || (offset === 1 ? timing.tomorrow : timing.opens)} ${clock}` : timing.closed;
  document.querySelectorAll('[data-status]').forEach(pill => {
    pill.querySelector('[data-status-text]').textContent = label;
    pill.classList.toggle('is-open',open);
    pill.hidden = false;
  });
}
refreshHours();
setInterval(refreshHours,30_000);

document.querySelectorAll('dialog [data-close]').forEach(button => {
  button.addEventListener('click',() => button.closest('dialog').close());
});
const nav = document.querySelector('#mobile-menu');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click',() => {
  nav.showModal();
  toggle.setAttribute('aria-expanded','true');
});
nav.addEventListener('close',() => {
  toggle.setAttribute('aria-expanded','false');
  toggle.focus();
});
matchMedia('(max-width:740px)').addEventListener('change', event => {
  if (!event.matches && nav.open) nav.close();
});

const slider = document.querySelector('[data-slider]');
if (slider) {
  const images = [...slider.querySelectorAll('.arch-photo img')];
  let selected = 0;
  function show(step) {
    images[selected].hidden = true;
    selected = (selected + images.length + step) % images.length;
    images[selected].hidden = false;
    slider.querySelector('[data-slide-count]').textContent = `${String(selected+1).padStart(2,'0')} / ${String(images.length).padStart(2,'0')}`;
  }
  slider.querySelector('[data-prev]').addEventListener('click',() => show(-1));
  slider.querySelector('[data-next]').addEventListener('click',() => show(1));
}

const photos = [...document.querySelectorAll('[data-photo]')];
const lightbox = document.querySelector('#photo-dialog');
const lightImage = lightbox.querySelector('img');
const lightCaption = lightbox.querySelector('figcaption');
let photoIndex = 0;
function showPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  lightImage.src = photo.href;
  lightImage.alt = photo.querySelector('img').alt;
  lightCaption.textContent = `${photo.dataset.caption} · ${photoIndex+1} / ${photos.length}`;
}
photos.forEach((photo,index) => photo.addEventListener('click',event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  showPhoto(index);
  lightbox.showModal();
}));
lightbox.querySelector('[data-light-prev]').addEventListener('click',() => showPhoto(photoIndex-1));
lightbox.querySelector('[data-light-next]').addEventListener('click',() => showPhoto(photoIndex+1));
lightbox.addEventListener('keydown',event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
lightbox.addEventListener('click',event => {
  if (event.target === lightbox) lightbox.close();
});

document.querySelectorAll('[data-map]').forEach(map => {
  const button = map.querySelector('[data-map-button]');
  let frame;
  const load = manual => {
    if (frame) return;
    button.hidden = true;
    frame = document.createElement('iframe');
    frame.title = settings.map;
    frame.referrerPolicy = 'no-referrer';
    frame.addEventListener('load',() => {
      clearTimeout(timeout);
      map.querySelector('.map-placeholder').hidden = true;
      if (manual) frame.focus();
    },{once:true});
    const timeout = setTimeout(() => {
      frame.remove();
      frame = undefined;
      button.hidden = false;
      if (manual) button.focus();
    },9000);
    frame.src = map.dataset.map;
    map.append(frame);
  };
  button.addEventListener('click',() => load(true));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries,observer) => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        load(false);
      }
    },{rootMargin:'400px'}).observe(map);
  } else load(false);
});

const categoryLinks = [...document.querySelectorAll('.categories a')];
if (categoryLinks.length) {
  const sections = categoryLinks.map(link => document.getElementById(link.hash.slice(1)));
  function select(index) {
    categoryLinks.forEach((link,i) => {
      if (i === index) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function update() {
    const active = sections.findLastIndex(section => section.getBoundingClientRect().top <= 182);
    select(Math.max(active,0));
  }
  const cat = query.get('cat');
  const target = sections.find(section => section.id === cat);
  if (!location.hash && target) requestAnimationFrame(() => target.scrollIntoView({behavior:'instant'}));
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  update();
}
