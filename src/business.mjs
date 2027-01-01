const placeId = 'ChIJ5xDBNNvVwkcRdOoZecIW6WQ';
const address = '203 Rue Solférino';
const cityLine = '59000 Lille';
const coordinates = { lat: 50.6283009, lng: 3.060618 };
const mapsQuery = encodeURIComponent(`Phoenicia Pizzeria, ${address}, ${cityLine}`);

export const business = {
  name: 'Phoenicia Pizzeria',
  street: address,
  cityLine,
  city: 'Lille',
  coordinates,
  phone: '03 20 31 79 73',
  tel: 'tel:+33320317973',
  timeZone: 'Europe/Paris',
  hoursConfirmed: false,
  hours: Array.from({ length: 7 }, () => [['11:30', '14:30'], ['18:30', '24:00']]),
  google: {
    placeId,
    rating: 4.9,
    count: 300,
    checked: '2026-12-10',
    profile: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}&query_place_id=${placeId}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}&destination_place_id=${placeId}`,
    review: `https://search.google.com/local/writereview?placeid=${placeId}`,
    reviews: `https://search.google.com/local/reviews?placeid=${placeId}`,
    photos: 'https://www.google.com/maps?cid=7271368097877584500',
    source: 'https://maps.google.com/maps?q=Phoenicia%20Pizzeria&t=m&z=14&output=embed&iwloc=near',
  },
  official: 'https://phoenicialille.com/carte-pizzeria/',
  menuPdf: 'https://www.phoenicialille.com/wp-content/uploads/2025/09/Menu-Pizzas-Phoenicia-3.pdf',
  uber: 'https://www.ubereats.com/fr/store/phoenicia-pizzeria/M_tD9-11UI6uIx7EZH4qXA',
  facebook: 'https://www.facebook.com/Phoeniciapizzeria.lille',
  // Page /mentions-legales. Sources : Annuaire des entreprises, BODACC et VIES, 01/01/2027, à vérifier sur un Kbis récent.
  // Un champ à null s’affiche entre crochets sur la page.
  email: null,
  legal: {
    company: 'PHOENICIA',
    form: 'SAS',
    capital: 1000,
    siret: '911 504 603 00018',
    rcs: 'RCS Lille Métropole 911 504 603',
    vat: 'FR13 911504603',
    publisher: 'Nicolas Greige',
    // Médiateur de la consommation auquel le restaurant adhère : { name, address, url }.
    mediator: null,
    host: {
      name: 'Cloudflare, Inc.',
      address: '101 Townsend St., San Francisco, CA 94107, USA',
      tel: 'tel:+16503198930',
      phone: '+1 650 319 8930',
      url: 'https://www.cloudflare.com',
    },
  },
};

export const reviews = [
  { author: 'Manuel T.', stars: 5, quote: 'Personnel très sympa, les pizzas sont très bonnes avec une pâte très fine.', lang: 'fr' },
  { author: 'Jérôme K.', stars: 5, quote: 'Une équipe souriante et des pizzas délicieuses !', lang: 'fr' },
  { author: 'Hazel R.', stars: 5, quote: 'nous sommes très ravis du service plus que aimable, et les pizzas sont vraiment délicieuse', lang: 'fr', excerpt: true },
  { author: 'Maryse L.', stars: 5, quote: 'Une très bonne surprise ! Pizza d’avant concert. Service rapide et agréable. Très bonnes pizzas.', lang: 'fr', excerpt: true },
  { author: 'Béatrice T.', stars: 4, quote: 'Pizzas excellentes. Pâte fine et maison et service très rapide', lang: 'fr' },
  { author: 'M', stars: 5, quote: 'Nice simple but delicious pizza. Great prices', lang: 'en' },
  { author: 'AW M', stars: 5, quote: 'Excellent pizzas for a reasonable price. Owners are very nice and friendly.', lang: 'en', excerpt: true },
].map(review => ({ ...review, source: business.official }));
