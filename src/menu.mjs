const pizzas = (id, entries) => ({ id, sizes: ['L · 30 cm', 'XL · 36 cm'], items: entries });
export const menu = [
  pizzas('tomate', [
    ['Margherita', 'Sauce tomate, mozzarella, origan', 8.90, 15, 'margherita'],
    ['Végétarienne', 'Sauce tomate, mozzarella, poivrons, champignons, oignons, olives, tomates', 9.90, 16, 'vegetarienne'],
    ['Reine', 'Sauce tomate, mozzarella, jambon, champignons', 9.90, 16],
    ['Coque', 'Sauce tomate, mozzarella, jambon, oignons, champignons, œuf', 10.90, 18],
    ['Chicken', 'Sauce tomate, mozzarella, poulet épicé, poivrons, oignons, olives', 10.90, 18],
    ['Orientale', 'Sauce tomate, mozzarella, œuf, merguez, poivrons, oignons, olives', 10.90, 18],
    ['Royale', 'Sauce tomate, mozzarella, bœuf épicé, merguez, poivrons, oignons', 10.90, 18],
    ['Calzone (soufflée)', 'Sauce tomate, mozzarella, œuf, champignons, jambon', 10.90, 18, 'calzone'],
    ['3 Fromages', 'Sauce tomate, mozzarella, bleu, chèvre', 10.90, 18],
    ['Marine', 'Sauce tomate, mozzarella, poulpe, crevettes, calamars, olives, ail, persil', 10.90, 18],
    ['Neptune', 'Sauce tomate, mozzarella, thon, œuf, olives, ail, persil', 10.90, 18],
    ['Sicilienne', 'Sauce tomate, mozzarella, câpres, anchois, persil, olives', 11.90, 21],
    ['Barbecue', 'Sauce barbecue, mozzarella, blanc de poulet, merguez, oignons', 10.90, 18],
    ['Bolognaise', 'Sauce tomate, mozzarella, viande hachée, olives, champignons', 10.90, 18],
    ['Phoenicia', 'Sauce tomate, mozzarella, merguez, lardons, jambon', 10.90, 18],
    ['Catalane', 'Sauce tomate, mozzarella, chorizo, oignons, poivrons, olives', 10.90, 18],
  ]),
  pizzas('creme', [
    ['Calzone 3 Fromages', 'Crème fraîche, mozzarella, gorgonzola, chèvre', 10.90, 18],
    ['Exotique', 'Crème fraîche, mozzarella, poulet, miel, ananas', 10.90, 18],
    ['Savoyarde', 'Crème fraîche, mozzarella, lardons, pomme de terre, oignons, reblochon', 10.90, 18],
    ['Maroilles', 'Crème fraîche, mozzarella, champignons, maroilles', 10.90, 18],
    ['Saumon', 'Crème fraîche, mozzarella, ail, saumon fumé, champignons, persil', 10.90, 18],
    ['Chèvre Miel', 'Crème fraîche, mozzarella, fromage de chèvre, miel', 10.90, 18],
    ['Kebab', 'Crème fraîche, mozzarella, viande kebab, oignons, origan', 10.90, 18],
  ]),
  { id: 'libanais', items: [
    ['Jebneh', 'Pâte à pizza, fromage, ketchup', 8],
    ['Lahem Baajin', 'Viande hachée avec mélange d’épices, tomates, oignons', 8.90],
    ['Fatayer', 'Épinards, tomates, oignons, épices', 9.90],
    ['Man’ouché', 'Pâte à pizza, thym, sésame, huile d’olive', 7],
    ['Man’ouché fromage', 'Pâte à pizza, fromage, thym, sésame, huile d’olive', 8.90],
    ['Man’ouché veggie', 'Pâte à pizza, tomates, olives, concombre, thym, sésame, menthe, huile d’olive', 8.90],
  ] },
  { id: 'pates', items: [
    ['Bolognaise', 'Bœuf, oignons, sauce tomate cuisinée, parmesan', 9.90],
    ['Carbonara', 'Crème fraîche, lardons, parmesan', 9.90],
    ['Poulet', 'Crème fraîche, poulet, champignons, parmesan', 9.90],
    ['3 Fromages', 'Crème fraîche, bleu, chèvre, parmesan', 9.90],
    ['Saumon', 'Crème fraîche, saumon, champignons, parmesan', 9.90],
  ] },
  { id: 'desserts', items: [['Tiramisu fait maison', '', 4]] },
  { id: 'boissons', items: [
    ['Verre de vin', '', 4], ['Bière 25 cl', '', 3.50], ['Bouteille de vin 75 cl', '', 16],
    ['Eau 50 cl', '', 1.50], ['Soda 33 cl', '', 1.90], ['Red Bull', '', 3.50],
  ] },
  { id: 'offres', items: [
    ['Enfants', 'Une petite pizza et une boisson', 8.50],
    ['Étudiants', 'Une petite pizza et une boisson', 10.90],
    ['Offre du soir', 'Une bouteille de soft (1,5 L) offerte pour deux pizzas XL achetées. Offre valable jusqu’à 23h.', null],
  ] },
];

export const signatures = menu[0].items.filter(item => item[4]);
