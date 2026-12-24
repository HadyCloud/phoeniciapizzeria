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
  legal: { name: 'PHOENICIA SAS', siren: '911 504 603', siret: '911 504 603 00018' },
};
