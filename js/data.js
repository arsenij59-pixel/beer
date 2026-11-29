export const BEERS = [
  {
    id: 'pilsner-urquell', name: 'Pilsner Urquell',
    style: 'Пильзнер', type: 'Лагер',
    abv: 4.4, og: 11.8,
    country: 'Чехия', brewery: 'Plzeňský Prazdroj',
    pricePerLiter: 14.50, inStock: true, isHit: true, isNew: false,
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=1200&q=80',
    description: 'Классический чешский пильзнер, сваренный с 1842 года. Золотистый, с плотной пеной и освежающей горчинкой. Эталон стиля, который знают во всём мире.',
    tasting: ['Солодовый', 'Хмелевая горчинка', 'Свежий хлеб', 'Травянистый'],
    pairing: 'Идеален с традиционной чешской кухней: свинина, кнедлики, жареный сыр. Также подходит к рыбе и лёгким закускам.'
  },
  {
    id: 'guinness', name: 'Guinness Draught',
    style: 'Ирландский сухой стаут', type: 'Стаут',
    abv: 4.2, og: 10.5,
    country: 'Ирландия', brewery: 'St. James\'s Gate Brewery',
    pricePerLiter: 22.00, inStock: true, isHit: true, isNew: false,
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1200&q=80',
    description: 'Легендарный ирландский стаут с характерным тёмно-рубиновым цветом и кремовой пеной. Мягкий, с нотами кофе и шоколада. Подаётся на азоте — попробуйте, чтобы почувствовать разницу.',
    tasting: ['Жареный солод', 'Кофе', 'Тёмный шоколад', 'Сливочный финиш'],
    pairing: 'Устрицы, мясные пироги, шоколадные десерты. Классика — с ирландским рагу.'
  },
  {
    id: 'weihenstephaner-hefe', name: 'Weihenstephaner Hefe',
    style: 'Пшеничное (Hefeweizen)', type: 'Пшеничное',
    abv: 5.4, og: 12.5,
    country: 'Германия', brewery: 'Bayerische Staatsbrauerei',
    pricePerLiter: 18.50, inStock: true, isHit: true, isNew: false,
    image: 'https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=1200&q=80',
    description: 'Пшеничное пиво от старейшей пивоварни мира (основана в 1040 году). Мутное, янтарно-золотистое, с нотами банана, гвоздики и свежей булочки.',
    tasting: ['Банан', 'Гвоздика', 'Свежая выпечка', 'Цитрус'],
    pairing: 'Идеально с баварскими белыми колбасками, крендельками и мягкими сырами.'
  },
  {
    id: 'brooklyn-lager', name: 'Brooklyn Lager',
    style: 'Американский лагер', type: 'Лагер',
    abv: 5.2, og: 13.0,
    country: 'США', brewery: 'Brooklyn Brewery',
    pricePerLiter: 19.00, inStock: true, isHit: false, isNew: true,
    image: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=1200&q=80',
    description: 'Нью-йоркский лагер в венском стиле. Янтарный, с карамельным солодом и умеренной горечью от американских сортов хмеля. Универсальный и узнаваемый.',
    tasting: ['Карамель', 'Цитрусовый хмель', 'Поджаренный хлеб'],
    pairing: 'Бургеры, пицца, барбекю и вообще — американская классика.'
  },
  {
    id: 'stone-ipa', name: 'Stone IPA',
    style: 'West Coast IPA', type: 'IPA',
    abv: 6.9, og: 15.5,
    country: 'США', brewery: 'Stone Brewing',
    pricePerLiter: 26.00, inStock: true, isHit: false, isNew: false,
    image: 'https://images.unsplash.com/photo-1613760193235-1cd7c2e8e5a3?w=1200&q=80',
    description: 'Эталонная West Coast IPA. Хмелевой аромат с сосной, грейпфрутом и смолой. Сухая, горькая, освежающая — для тех, кто любит IPA без компромиссов.',
    tasting: ['Грейпфрут', 'Сосна', 'Смола', 'Хмелевая горечь'],
    pairing: 'Острые блюда, карри, жирное мясо и зрелые сыры. Хмель отлично балансирует жирное.'
  },
  {
    id: 'hoegaarden', name: 'Hoegaarden',
    style: 'Бельгийское пшеничное', type: 'Пшеничное',
    abv: 4.9, og: 11.7,
    country: 'Бельгия', brewery: 'Brouwerij Hoegaarden',
    pricePerLiter: 17.00, inStock: true, isHit: false, isNew: false,
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=1200&q=80',
    description: 'Бельгийское пшеничное пиво с кориандром и апельсиновой коркой. Облачно-соломенное, освежающее, с цитрусовыми нотами.',
    tasting: ['Апельсиновая корка', 'Кориандр', 'Пшеница', 'Свежесть'],
    pairing: 'Морепродукты, салаты, лёгкие закуски. Классика — с мидиями.'
  },
  {
    id: 'leffe-blonde', name: 'Leffe Blonde',
    style: 'Бельгийский блонд эль', type: 'Эль',
    abv: 6.6, og: 15.2,
    country: 'Бельгия', brewery: 'Abbaye de Leffe',
    pricePerLiter: 19.50, inStock: true, isHit: false, isNew: false,
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=1200&q=80',
    description: 'Аббатский блонд-эль с богатым солодовым телом и мягкой пряностью. Янтарно-золотистый, с фруктовыми нотами и лёгкой сладостью.',
    tasting: ['Мёд', 'Ваниль', 'Специи', 'Абрикос'],
    pairing: 'Птица, кролик, мягкие сыры и фруктовые десерты.'
  },
  {
    id: 'paulaner-salvator', name: 'Paulaner Salvator',
    style: 'Доппельбок', type: 'Эль',
    abv: 7.9, og: 18.3,
    country: 'Германия', brewery: 'Paulaner Brauerei',
    pricePerLiter: 24.00, inStock: false, isHit: false, isNew: false,
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1200&q=80',
    description: 'Историческое крепкое пиво, сваренное монахами в XVII веке. Тёмно-янтарный доппельбок с карамельными и хлебными нотами, согревающий.',
    tasting: ['Карамель', 'Хлебная корочка', 'Чернослив', 'Специи'],
    pairing: 'Жареное мясо, дичь, выдержанные сыры. Отличный дижестив.'
  },
  {
    id: 'kriek-boon', name: 'Kriek Boon',
    style: 'Фруктовый ламбик', type: 'Ламбик',
    abv: 4.0, og: 12.0,
    country: 'Бельгия', brewery: 'Brouwerij Boon',
    pricePerLiter: 28.00, inStock: true, isHit: false, isNew: true,
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=1200&q=80',
    description: 'Традиционный ламбик с вишней. Спонтанное брожение, год выдержки в дубовых бочках. Кисло-сладкий, с выраженной вишнёвой косточкой.',
    tasting: ['Вишня', 'Миндаль', 'Кислинка', 'Дуб'],
    pairing: 'Десерты, шоколад, фруктовые тарты. Хорош как самостоятельный напиток.'
  },
  {
    id: 'cidre-brut', name: 'Cidre Brut',
    style: 'Сухой сидр', type: 'Сидр',
    abv: 5.0, og: 10.0,
    country: 'Франция', brewery: 'Domaine Dupont',
    pricePerLiter: 16.50, inStock: true, isHit: false, isNew: false,
    image: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=1200&q=80',
    description: 'Нормандский сухой сидр из традиционных сортов яблок. Золотистый, с нотами свежего яблока, лёгкой терпкостью и приятной кислинкой.',
    tasting: ['Яблоко', 'Груша', 'Терпкость', 'Медовые ноты'],
    pairing: 'Свинина, сыры, морепродукты. Идеален с крепами и галетами.'
  },
  {
    id: 'lidskae', name: 'Лидское',
    style: 'Классический лагер', type: 'Лагер',
    abv: 4.0, og: 10.0,
    country: 'Беларусь', brewery: 'Лидское пиво',
    pricePerLiter: 9.50, inStock: true, isHit: false, isNew: false,
    image: 'https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=1200&q=80',
    description: 'Белорусский лагер с более чем 140-летней историей. Светло-золотистый, с мягким солодовым вкусом и деликатной хмелевой горечью.',
    tasting: ['Солод', 'Хлеб', 'Травы', 'Чистый финиш'],
    pairing: 'Универсальное пиво — к мясу, рыбе, закускам, пицце. Хорошо подходит под белорусскую кухню.'
  },
  {
    id: 'alivaria-gold', name: 'Аливария Gold',
    style: 'Светлый лагер', type: 'Лагер',
    abv: 4.8, og: 11.0,
    country: 'Беларусь', brewery: 'Пивоваренная компания «Аливария»',
    pricePerLiter: 10.00, inStock: true, isHit: false, isNew: true,
    image: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=1200&q=80',
    description: 'Классический белорусский лагер премиум-класса. Золотистый, с чистым солодовым вкусом и освежающим финишем.',
    tasting: ['Солод', 'Кукуруза', 'Хмель', 'Свежесть'],
    pairing: 'Стейк, барбекю, бургеры и классические закуски.'
  }
];

export const CATEGORIES = [
  { type: 'Лагер', icon: 'beer', count: 5 },
  { type: 'Эль', icon: 'beer', count: 3 },
  { type: 'IPA', icon: 'hops', count: 1 },
  { type: 'Стаут', icon: 'beer', count: 1 },
  { type: 'Пшеничное', icon: 'wheat', count: 2 },
  { type: 'Сидр', icon: 'apple', count: 1 }
];

export const REVIEWS = [
  { name: 'Алексей М.', tour: 'Pilsner Urquell', rating: 5,
    text: 'Pilsner — эталон. Привезли за 2 часа, холодное, в термосумке. Цена за литр в BYN совпала с той, что на сайте. Уже третий заказ.',
    avatar: 'https://i.pravatar.cc/100?img=12' },
  { name: 'Марина К.', tour: 'Hoegaarden', rating: 5,
    text: 'Hoegaarden — моё любимое. Свежее, с настоящей апельсиновой коркой. Доставка быстрая, курьер вежливый. Обязательно закажу ещё.',
    avatar: 'https://i.pravatar.cc/100?img=47' },
  { name: 'Дмитрий и Сергей', tour: 'Stone IPA', rating: 5,
    text: 'Заказывали на пятницу. Stone IPA — бомба, для настоящих фанатов хмеля. Всё по крану, свежее, не бутылочное. Рекомендую.',
    avatar: 'https://i.pravatar.cc/100?img=33' }
];

export const POSTS = [
  { tag: 'Гид', title: 'Что такое IPA и почему все от неё сходят с ума',
    excerpt: 'Разбираем стиль: от английской классики до американского West Coast. Как выбрать свою первую IPA.',
    image: 'https://images.unsplash.com/photo-1613760193235-1cd7c2e8e5a3?w=800&q=80' },
  { tag: 'Культура', title: 'Как правильно дегустировать пиво: 5 шагов',
    excerpt: 'Температура, бокал, пена, аромат и вкус. Рассказываем, как раскрыть букет.',
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80' },
  { tag: 'Сочетания', title: 'Пиво и еда: 7 идеальных пар',
    excerpt: 'От классических мидий с блонд-элем до неожиданной пары стаута с устрицами.',
    image: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=800&q=80' }
];

export const FAQ = [
  { q: 'Цены на сайте окончательные?',
    a: 'Да. Все цены указаны в белорусских рублях (BYN) за 1 литр и являются окончательными для самовывоза. Стоимость доставки — 7,00 BYN по Минску, бесплатно от 50,00 BYN.' },
  { q: 'Как быстро вы доставляете?',
    a: 'По Минску — в течение 3 часов с момента подтверждения заказа. Самовывоз с ул. Октябрьской, 16 — готово через 15 минут.' },
  { q: 'Как можно оплатить?',
    a: 'Картой онлайн, через ЕРИП, наличными или картой курьеру. Все суммы — в белорусских рублях.' },
  { q: 'Какая тара?',
    a: 'Пиво разливается в ПЭТ-бутылки от 0,5 до 2 л либо в вашу тару. Стоимость тары включена в цену.' },
  { q: 'Есть ли ограничения по возрасту?',
    a: 'Да. Продажа алкогольной продукции лицам младше 18 лет запрещена. Курьер вправе запросить паспорт.' },
  { q: 'Можно ли вернуть пиво?',
    a: 'Возврат возможен только при наличии производственного дефекта (прокисшее, повреждённая тара). В остальных случаях — согласно законодательству РБ.' }
];
