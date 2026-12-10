const ingredients = new Map([
  ['Sauce tomate','Tomato sauce','صلصة الطماطم'],
  ['mozzarella','mozzarella','موزاريلا'],
  ['origan','oregano','أوريغانو'],
  ['poivrons','peppers','فلفل'],
  ['champignons','mushrooms','فطر'],
  ['oignons','onions','بصل'],
  ['olives','olives','زيتون'],
  ['tomates','tomatoes','طماطم'],
  ['jambon','ham','هام'],
  ['œuf','egg','بيض'],
  ['poulet épicé','spicy chicken','دجاج متبّل حار'],
  ['merguez','merguez sausage','نقانق مرقاز'],
  ['bœuf épicé','spicy beef','لحم بقري متبّل حار'],
  ['bleu','blue cheese','جبنة زرقاء'],
  ['chèvre','goat’s cheese','جبنة ماعز'],
  ['poulpe','octopus','أخطبوط'],
  ['crevettes','prawns','روبيان'],
  ['calamars','squid','حبار'],
  ['ail','garlic','ثوم'],
  ['persil','parsley','بقدونس'],
  ['thon','tuna','تونة'],
  ['câpres','capers','كبر'],
  ['anchois','anchovies','أنشوفة'],
  ['Sauce barbecue','Barbecue sauce','صلصة باربكيو'],
  ['blanc de poulet','chicken breast','صدر دجاج'],
  ['viande hachée','minced meat','لحم مفروم'],
  ['lardons','bacon pieces','قطع لحم خنزير مقدد'],
  ['chorizo','chorizo','تشوريزو'],
  ['Crème fraîche','Crème fraîche','كريمة طازجة'],
  ['gorgonzola','gorgonzola','غورغونزولا'],
  ['poulet','chicken','دجاج'],
  ['miel','honey','عسل'],
  ['ananas','pineapple','أناناس'],
  ['pomme de terre','potato','بطاطا'],
  ['reblochon','Reblochon','جبنة روبلوشون'],
  ['maroilles','Maroilles','جبنة ماروال'],
  ['saumon fumé','smoked salmon','سلمون مدخّن'],
  ['fromage de chèvre','goat’s cheese','جبنة ماعز'],
  ['viande kebab','kebab meat','لحم كباب'],
  ['Pâte à pizza','Pizza dough','عجينة بيتزا'],
  ['fromage','cheese','جبنة'],
  ['ketchup','ketchup','كاتشب'],
  ['Viande hachée avec mélange d’épices','Minced meat with spices','لحم مفروم مع خلطة بهارات'],
  ['Épinards','Spinach','سبانخ'],
  ['épices','spices','بهارات'],
  ['thym','thyme','زعتر'],
  ['sésame','sesame','سمسم'],
  ['huile d’olive','olive oil','زيت زيتون'],
  ['concombre','cucumber','خيار'],
  ['menthe','mint','نعناع'],
  ['Bœuf','Beef','لحم بقري'],
  ['sauce tomate cuisinée','cooked tomato sauce','صلصة طماطم مطبوخة'],
  ['parmesan','Parmesan','بارميزان'],
  ['saumon','salmon','سلمون'],
].map(([fr,en,ar]) => [fr,{en,ar}]));

const notes = {
  'Une petite pizza et une boisson': {en:'One small pizza and a drink',ar:'بيتزا صغيرة ومشروب'},
  'Une bouteille de soft (1,5 L) offerte pour deux pizzas XL achetées. Offre valable jusqu’à 23h.': {
    en:'One free 1.5 L soft drink with two XL pizzas. Available until 23:00.',
    ar:'زجاجة مشروب غازي (1.5 لتر) مجاناً عند شراء بيتزا عدد 2 بحجم XL. العرض حتى الساعة 23:00.',
  },
};
export function menuDescription(source, lang) {
  if (!source || lang === 'fr') return source;
  return notes[source]?.[lang] ?? source.split(', ').map(ingredient => {
    const translation = ingredients.get(ingredient)?.[lang];
    if (!translation) throw new Error(`Missing menu translation for ${ingredient}`);
    return translation;
  }).join(lang === 'ar' ? '، ' : ', ');
}
