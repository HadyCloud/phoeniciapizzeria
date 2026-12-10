export const languages = {
  fr: { tag:'fr-FR', label:'Français', short:'FR', dir:'ltr' },
  en: { tag:'en-GB', label:'English', short:'EN', dir:'ltr' },
  ar: { tag:'ar', label:'العربية', short:'ع', dir:'rtl' },
};

export const copy = {
  fr: {
    nav:['Accueil','La Carte','Infos'], skip:'Aller au contenu', navToggle:'Ouvrir la navigation', close:'Fermer', call:'Appeler', callHouse:'Appeler la pizzeria', directions:'Itinéraire', visit:'Venir nous voir', discover:'Découvrir la carte', google:'Voir la fiche Google', leaveReview:'Laisser un avis sur Google', readReviews:'Tous les avis Google', language:'Langue',
    ticker:['Pizzeria à Lille','Pizzas faites maison','Rue Solférino'], heroName:'Phoenicia', heroPunch:'à Lille.', heroLead:'Une pâte fine, des pizzas faites maison et une adresse rue Solférino.', stamp:['Pizzas','faites maison'], photoCaption:'Phoenicia Pizzeria · Lille', heroAlt:'Pizza dorée garnie de basilic frais sur une assiette blanche', photoControls:'Photos de la pizzeria', previous:'Photo précédente', next:'Photo suivante',
    signatures:['Une part de','Solférino.'], signaturesLead:'De la Margherita au Calzone, retrouvez les pizzas de la maison.', fullMenu:'Voir toute la carte', from:'Dès', storyTitle:['Rue Solférino,','à Lille.'], 
    reviewsLabel:'Avis Google', reviewsTitle:['On vous','aime.'], reviewsCount:n=>`sur ${n} avis Google`, reviewStars:n=>`${n} étoiles sur 5`,
    findLabel:'Nous trouver', findTitle:['Rendez-vous','rue Solférino.'], address:'Adresse', hours:'Horaires', phone:'Téléphone', daily:'Tous les jours', hoursSource:'Horaires de la fiche Google', map:'Plan du quartier Solférino sur OpenStreetMap', mapButton:'Activer le plan interactif', mapFallback:'Ouvrir le plan sur Google Maps', closed:'Fermé', open:'Ouvert', until:'jusqu’à', opens:'ouvre à', tomorrow:'demain à', formatTime:(h,m)=>`${h}h${m==='00'?'':m}`, midnight:'minuit',
    menuTitle:['La','Carte.'], menuLead:'Pizzas maison, spécialités libanaises, pâtes et tiramisu.', categories:['Pizzas tomate','Pizzas crème','Spécialités libanaises','Pâtes','Desserts','Boissons','Offres'], categoryLong:['Pizzas, base tomate','Pizzas, base crème','Spécialités libanaises','Pâtes','Desserts','Boissons','Offres'], menuNav:'Catégories de la carte', menuSource:'Prix de la carte publiée par la pizzeria.', allergens:'Pour les allergènes et les compositions, demandez à l’équipe.', pastaNote:'Penne ou tagliatelles.', extraNote:'Supplément pizza, 1 € en L et 1,50 € en XL.',
    delivery:'Livraison Uber Eats', errorTitle:['Cette page','est fermée.'], errorLead:'Retrouvez-nous près du four, à l’accueil.', home:'Retour à l’accueil',
    meta:['Phoenicia Pizzeria à Lille, rue Solférino','La Carte de Phoenicia Pizzeria à Lille'],
  },
  en: {
    nav:['Home','Menu','Visit'], skip:'Skip to content', navToggle:'Open navigation', close:'Close', call:'Call', callHouse:'Call the pizzeria', directions:'Directions', visit:'Visit us', discover:'Explore the menu', google:'View on Google Maps', leaveReview:'Leave a Google review', readReviews:'All Google reviews', language:'Language',
    ticker:['Pizzeria in Lille','House-made pizzas','Rue Solférino'], heroName:'Phoenicia', heroPunch:'in Lille.', heroLead:'Thin crust, house-made pizzas and a spot on Rue Solférino.', stamp:['House-made','pizzas'], photoCaption:'Phoenicia Pizzeria · Lille', heroAlt:'Golden pizza topped with fresh basil on a white plate', photoControls:'Photos of the pizzeria', previous:'Previous photo', next:'Next photo',
    signatures:['A slice of','Solférino.'], signaturesLead:'From Margherita to Calzone, discover the pizzas on our menu.', fullMenu:'See the full menu', from:'From', storyTitle:['Rue Solférino,','in Lille.'], 
    reviewsLabel:'Google reviews', reviewsTitle:['We love','you.'], reviewsCount:n=>`from ${n} Google reviews`, reviewStars:n=>`${n} out of 5 stars`,
    findLabel:'Find us', findTitle:['See you on','Rue Solférino.'], address:'Address', hours:'Opening hours', phone:'Phone', daily:'Every day', hoursSource:'Hours listed on Google', map:'Map of the Solférino neighbourhood on OpenStreetMap', mapButton:'Load the interactive map', mapFallback:'Open in Google Maps', closed:'Closed', open:'Open', until:'until', opens:'opens at', tomorrow:'tomorrow at', formatTime:(h,m)=>`${String(h).padStart(2,'0')}:${m}`, midnight:'midnight',
    menuTitle:['Our','menu.'], menuLead:'House-made pizzas, Lebanese specialities, pasta and tiramisu.', categories:['Tomato pizzas','Cream pizzas','Lebanese dishes','Pasta','Desserts','Drinks','Offers'], categoryLong:['Tomato-base pizzas','Cream-base pizzas','Lebanese specialities','Pasta','Desserts','Drinks','Offers'], menuNav:'Menu categories', menuSource:'Prices from the menu published by the pizzeria.', allergens:'Ask the team about allergens and ingredients.', pastaNote:'Penne or tagliatelle.', extraNote:'Extra pizza toppings, €1 on L and €1.50 on XL.',
    delivery:'Uber Eats delivery', errorTitle:['This page','is closed.'], errorLead:'Head back to the home page to find the pizzeria.', home:'Back to home',
    meta:['Phoenicia Pizzeria in Lille, Rue Solférino','The menu at Phoenicia Pizzeria, Lille'],
  },
  ar: {
    nav:['الرئيسية','القائمة','معلومات الزيارة'], skip:'انتقل إلى المحتوى', navToggle:'افتح قائمة التنقل', close:'إغلاق', call:'اتصل', callHouse:'اتصل بالمطعم', directions:'الاتجاهات', visit:'تفضّل بزيارتنا', discover:'اكتشف القائمة', google:'المطعم على خرائط Google', leaveReview:'اكتب تقييماً على Google', readReviews:'كل تقييمات Google', language:'اللغة',
    ticker:['مطعم بيتزا في ليل','بيتزا محضّرة في المطعم','شارع سولفيرينو'], heroName:'فينيقيا', heroPunch:'في ليل.', heroLead:'عجينة رقيقة وبيتزا نحضّرها في مطعمنا في شارع سولفيرينو.', stamp:['بيتزا','من مطبخنا'], photoCaption:'بيتزا فينيقيا · ليل', heroAlt:'بيتزا ذهبية بالريحان الطازج على طبق أبيض', photoControls:'صور المطعم', previous:'الصورة السابقة', next:'الصورة التالية',
    signatures:['بيتزا من','شارع سولفيرينو.'], signaturesLead:'من المارغريتا إلى الكالزوني، اكتشفوا البيتزا في قائمتنا.', fullMenu:'شاهد القائمة الكاملة', from:'من', storyTitle:['شارع سولفيرينو،','في ليل.'], 
    reviewsLabel:'تقييمات Google', reviewsTitle:['نحن','نحبكم.'], reviewsCount:n=>`من أصل ${n} تقييم على Google`, reviewStars:n=>`${n} نجوم من 5`,
    findLabel:'موقعنا', findTitle:['نلتقيكم في','شارع سولفيرينو.'], address:'العنوان', hours:'أوقات العمل', phone:'الهاتف', daily:'كل يوم', hoursSource:'الأوقات المنشورة على Google', map:'خريطة حي سولفيرينو على OpenStreetMap', mapButton:'حمّل الخريطة التفاعلية', mapFallback:'افتح خرائط Google', closed:'مغلق', open:'مفتوح', until:'حتى', opens:'يفتح عند', tomorrow:'غداً عند', formatTime:(h,m)=>`${String(h).padStart(2,'0')}:${m}`, midnight:'منتصف الليل',
    menuTitle:['قائمة','الطعام.'], menuLead:'بيتزا محضّرة في المطعم وأطباق لبنانية وباستا وتيراميسو.', categories:['بيتزا بالطماطم','بيتزا بالكريمة','أطباق لبنانية','باستا','حلويات','مشروبات','عروض'], categoryLong:['بيتزا بصلصة الطماطم','بيتزا بصلصة الكريمة','أطباق لبنانية','باستا','حلويات','مشروبات','عروض'], menuNav:'أقسام القائمة', menuSource:'الأسعار من قائمة المطعم المنشورة.', allergens:'اسألوا فريق المطعم عن المكوّنات ومسبّبات الحساسية.', pastaNote:'بيني أو تالياتيلي.', extraNote:'إضافة للبيتزا بسعر 1 € للحجم L و1.50 € للحجم XL.',
    delivery:'التوصيل عبر Uber Eats', errorTitle:['هذه الصفحة','مغلقة.'], errorLead:'عودوا إلى الصفحة الرئيسية للعثور على المطعم.', home:'العودة إلى الرئيسية',
    meta:['فينيقيا بيتزا في ليل، شارع سولفيرينو','قائمة مطعم فينيقيا بيتزا في ليل'],
  },
};
