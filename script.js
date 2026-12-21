/**
 * UySavdo — Online Shop
 * Products, cart, checkout, and request form.
 */

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Aqlli soat',
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 450000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    alt: 'Oq fonda zamonaviy aqlli soat',
    description: "Sog'ligingiz va faolligingizni kuzatish uchun qulay aqlli soat.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p2',
    name: 'Simsiz quloqchin',
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 320000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    alt: 'Sariq fonda simsiz quloqchin',
    description: "Toza ovoz va qulay dizayn — musiqa va qo'ng'iroqlar uchun.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p3',
    name: 'Portativ kolonka',
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 280000,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    alt: 'Portativ Bluetooth kolonka',
    description: "Kuchli ovoz, ixcham o'lcham. Sayohat va uy uchun mos.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p4',
    name: 'Simsiz sichqoncha',
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    alt: 'Kompyuter uchun simsiz sichqoncha',
    description: "Ish va o'qish uchun qulay, jim va aniq ishlaydigan sichqoncha.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p5',
    name: 'Shahar ryukzaki',
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 260000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    alt: 'Yashil shahar ryukzaki',
    description: "Kundalik foydalanish uchun sig'imli va mustahkam ryukzak.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p6',
    name: "Quyosh ko'zoynagi",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 180000,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    alt: "Qora quyosh ko'zoynagi",
    description: "Uslubingizni to'ldiradigan zamonaviy va yengil ko'zoynak.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p7',
    name: 'Atir flakoni',
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 350000,
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80',
    alt: 'Chiroyli atir flakoni',
    description: "Yoqimli ifor va nafis ko'rinish — o'zingiz yoki sovg'a uchun.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p8',
    name: 'Termo suv idishi',
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    alt: 'Metall termo suv idishi',
    description: "Ichimlikni uzoq vaqt issiq yoki sovuq saqlaydigan qulay idish.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p9',
    name: 'Stol lampasi',
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 210000,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    alt: 'Zamonaviy stol lampasi',
    description: "Ish stoli va yotoqxona uchun yumshoq, ko'zni charchatmaydigan yorug'lik.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p10',
    name: 'Aromali sham',
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 85000,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    alt: "Xushbo'y aromali sham",
    description: "Uyingizga tinchlik va yoqimli hid bag'ishlaydigan tabiiy sham.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p11',
    name: 'Dekor guldon',
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 95000,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    alt: "Oq dekorativ guldon va o'simlik",
    description: "Interyeringizga tiriklik qo'shadigan minimalist guldon.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p12',
    name: 'Dekor yostiq',
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 130000,
    image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=800&q=80',
    alt: 'Yumshoq dekorativ yostiqli interyer',
    description: "Divan va yotoqxonaga qulaylik hamda chiroy beradigan yumshoq yostiq.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p13',
    name: "Klassik qo'l soati",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 520000,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    alt: "Klassik qo'l soati",
    description: "Nafis dizayn va ishonchli mexanizm — har bir obrazga mos aksessuar.",
    badge: 'Premium',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p14',
    name: "Teri hamyon",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 175000,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    alt: "Jigarrang teri hamyon",
    description: "Sifatli teridan tikilgan, ixcham va bardoshli hamyon.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p15',
    name: "Charm sumka",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 390000,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    alt: "Ayollar charm sumkasi",
    description: "Kundalik va tantanali ko'rinish uchun oqlangan, nafis sumka.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p16',
    name: "Fotoapparat",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 1850000,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    alt: "Professional fotoapparat",
    description: "Muhim lahzalarni yuqori sifatda muhrlash uchun ishonchli kamera.",
    badge: 'Premium',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p17',
    name: "Aqlli karnay",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 390000,
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80',
    alt: "Uy uchun aqlli karnay",
    description: "Musiqa, ovozli yordamchi va uy qulayligi — barchasi bittasida.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p18',
    name: "Mexanik klaviatura",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 420000,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    alt: "Mexanik klaviatura",
    description: "Yozish va o'yin uchun yoqimli bosilishli, bardoshli klaviatura.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p19',
    name: "Keramika to'plami",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 240000,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80',
    alt: "Keramika idishlar to'plami",
    description: "Dasturxon va oshxonangizga nafislik qo'shadigan keramika to'plami.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p20',
    name: "Devor soati",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 165000,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    alt: "Klassik devor soati",
    description: "Uyingiz interyerini bezaydigan, an'anaviy uslubdagi devor soati.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p21',
    name: "Oshxona to'plami",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 310000,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
    alt: "Oshxona anjomlari to'plami",
    description: "Har kuni kerak bo'ladigan sifatli oshxona anjomlari to'plami.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p22',
    name: "Paxta sochiqlar",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 110000,
    image: 'https://images.unsplash.com/photo-1600369672770-985fd30004eb?auto=format&fit=crop&w=800&q=80',
    alt: "Yumshoq paxta sochiqlar",
    description: "Yumshoq, suvni yaxshi shimadigan tabiiy paxta sochiqlar to'plami.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p23',
    name: "Noutbuk sumkasi",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 230000,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    alt: "Teri noutbuk sumkasi",
    description: "Noutbuk va hujjatlaringizni xavfsiz tashish uchun mustahkam sumka.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p24',
    name: "Planshet stendi",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
    alt: "Planshet va telefon uchun stend",
    description: "Ish stolingizni tartibli saqlash uchun qulay va mustahkam stend.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p25',
    name: "Vintage chashka",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 75000,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    alt: "Vintage uslubidagi chashka",
    description: "Antique uslubdagi chiroyli chashka — ertalabki choy uchun eng yaxshi tanlov.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p26',
    name: "Mis choynak",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 290000,
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=800&q=80',
    alt: "Mis choynak",
    description: "An'anaviy uslubdagi mis choynak — choy madaniyatiga hurmat.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p27',
    name: "Yog'och quti",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 140000,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    alt: "Yog'och saqlash qutisi",
    description: "Mayda-chuydalaringizni tartibli saqlash uchun tabiiy yog'och quti.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p28',
    name: "Baxmal yostiqcha",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 105000,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    alt: "Baxmal yostiqcha",
    description: "Divan yoki kresloga nafislik qo'shadigan yumshoq baxmal yostiqcha.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p29',
    name: "Antik ramka",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 125000,
    image: 'https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=800&q=80',
    alt: "Antik uslubdagi rasm ramkasi",
    description: "Sevimli suratlaringizni namoyish etish uchun nafis, eski uslubdagi ramka.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p30',
    name: "Kerosin lampasi",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 230000,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    alt: "Retro lampa",
    description: "Uyingizga iliq, retro muhit bag'ishlaydigan dekorativ lampa.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p31',
    name: "Teri xamyon",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 195000,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    alt: "Teri hamyon",
    description: "Qo'lda tikilgan teri hamyon — har kuni yoningizda.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p32',
    name: "Ipak ro'mol",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 165000,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80',
    alt: "Ipak ro'mol",
    description: "Nafis va yengil ipak ro'mol — har qanday ko'rinishga chiroy qo'shadi.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p33',
    name: "Yog'och ko'zoynak",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 210000,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    alt: "Yog'och ko'zoynak",
    description: "Tabiiy yog'ochdan yasalgan noyob ko'zoynak — uslub va farqlilik.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p34',
    name: "Vintage kamera",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 780000,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    alt: "Vintage fotoapparat",
    description: "Retro dizayn va zamonaviy imkoniyatlar — suratga olishni sevuvchilar uchun.",
    badge: 'Premium',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p35',
    name: "Retro radio",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 340000,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    alt: "Retro radio",
    description: "Klassik dizayndagi radio — uyingizga nostalgiya olib keladi.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p36',
    name: "Nafis stol soati",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 260000,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    alt: "Stol soati",
    description: "Ish stolingiz uchun noyob dizayndagi soat — vaqtni nafis kuzating.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p37',
    name: "Choy to'plami",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 195000,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    alt: "Choy to'plami",
    description: "Ertalabki choy uchun nafis choy to'plami — oila bilan bahramand bo'ling.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p38',
    name: "Qahva mashinasi",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 890000,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    alt: "Qahva mashinasi",
    description: "Ertalab yangi demoq qahva uchun qulay va ishonchli qahva mashinasi.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p39',
    name: "Nonushta to'plami",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 225000,
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    alt: "Nonushta idishlari",
    description: "Ertalabki nonushtani chiroyli dasturxonga tortish uchun idishlar to'plami.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p40',
    name: "Sut qaynatgich",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 185000,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
    alt: "Sut qaynatgich",
    description: "Ertalab tezda sutni isitish uchun qulay oshxona yordamchisi.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p41',
    name: "Kechki yorug' lampasi",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 285000,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    alt: "Kechki lampa",
    description: "Oqshom uyga iliq va tinch muhit bag'ishlaydigan yumshoq yorug'lik.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p42',
    name: "Uyqo yostiq",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 175000,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    alt: "Uyqo yostiq",
    description: "Kechqurun yaxshi uxlash uchun yumshoq va qulay ortopedik yostiq.",
    badge: 'Top',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p43',
    name: "Kechki ko'rpa",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 420000,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
    alt: "Kechki ko'rpa",
    description: "Sovuq oqshomlarda issiq va yumshoq uyqu uchun sifatli ko'rpa.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p44',
    name: "Tinchlantiruvchi sham",
    category: 'home',
    categoryLabel: "Ro'zg'or",
    price: 95000,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    alt: "Tinchlantiruvchi sham",
    description: "Kechqurun dam olish uchun yoqimli hidli aromaterapiya shami.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p45',
    name: "Ertalabki soat",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 265000,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    alt: "Ertalabki soat",
    description: "Har kuni ertalab uyg'onish uchun zamonaviy va ishonchli soat.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p46',
    name: "Kechki planshet",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 1250000,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
    alt: "Planshet",
    description: "Oqshomda film tomosha qilish va kitob o'qish uchun qulay planshet.",
    badge: 'Premium',
    badgeClass: 'badge-hot'
  },
  {
    id: 'p47',
    name: "Ish stoli lampasi",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 245000,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    alt: "Ish stoli lampasi",
    description: "Ertalabki ish uchun ko'zga yumshoq yorug'lik beruvchi modern lampa.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p48',
    name: "Yotish rezhimi kolonkasi",
    category: 'gadgets',
    categoryLabel: 'Gadjetlar',
    price: 295000,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    alt: "Kolonka",
    description: "Kechqurun yumshoq musiqa va tinchlantiruvchi tovushlar uchun.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p49',
    name: "Ertalabki ryukzak",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 275000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    alt: "Ryukzak",
    description: "Ishga va o'qishga ertalab chiqish uchun sig'imli ryukzak.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p50',
    name: "Kechki sumka",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 410000,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    alt: "Kechki sumka",
    description: "Oqshom uchrashuvlariga mos nafis va chiroyli sumka.",
    badge: 'Yangi',
    badgeClass: 'badge-new'
  },
  {
    id: 'p51',
    name: "Ertalabki ko'zoynak",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 190000,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    alt: "Ko'zoynak",
    description: "Quyoshli ertalab sayr qilish uchun zamonaviy ko'zoynak.",
    badge: '',
    badgeClass: ''
  },
  {
    id: 'p52',
    name: "Kechki atir",
    category: 'accessories',
    categoryLabel: 'Aksessuarlar',
    price: 480000,
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80',
    alt: "Atir",
    description: "Kechki ohangga mos, chuqur va jozibali ifor.",
    badge: 'Premium',
    badgeClass: 'badge-hot'
  }
];

/* ---------- State ---------- */
let cart = loadCart(); // { [productId]: qty }
let activeFilter = 'all';
let searchQuery = '';
let timeMode = 'morning';
let timeFilterActive = false;
let detailQty = 1;
let currentDetailProduct = null;

/* Chegirmalar: mahsulot ID -> foiz */
const DISCOUNTS = {
  p1: 15, p2: 20, p3: 10, p4: 10, p5: 20, p6: 15, p7: 10, p8: 15,
  p9: 20, p10: 15, p11: 10, p12: 20, p13: 15, p14: 10,
  p15: 20, p16: 10, p17: 15, p18: 20, p19: 10, p20: 15,
  p21: 20, p22: 10, p23: 15, p24: 20, p25: 10, p26: 15,
  p27: 20, p28: 10, p29: 15, p30: 20, p31: 10, p32: 15,
  p33: 20, p34: 10, p35: 15, p36: 20, p37: 10, p38: 15,
  p39: 20, p40: 10, p41: 15, p42: 20, p43: 10, p44: 15,
  p45: 20, p46: 10, p47: 15, p48: 20, p49: 10, p50: 15,
  p51: 20, p52: 10
};

function getDiscount(p) {
  return DISCOUNTS[p.id] || 10; // barcha mahsulotlarga chegirma
}

function hasDiscount(p) {
  return getDiscount(p) > 0;
}

function getOriginalPrice(p) {
  return Number(p.price) || 0;
}

function getSalePrice(p) {
  const d = getDiscount(p);
  const original = getOriginalPrice(p);
  if (!d) return original;
  return Math.round(original * (1 - d / 100) / 1000) * 1000;
}

function getSaving(p) {
  return getOriginalPrice(p) - getSalePrice(p);
}

/* Morning/evening product tags based on name and description */
const MORNING_WORDS = ['ertalab', 'choy', 'qahva', 'nonushta', 'sut', 'uygonish', 'ish', 'sayr', 'quyosh'];
const EVENING_WORDS = ['kechqurun', 'oqshom', 'uyqo', 'uyqu', 'ko\'rpa', 'tinch', 'dam', 'yumshoq', 'film', 'kitob', 'yotish'];

function getTimeTag(p) {
  const text = (p.name + ' ' + p.description).toLowerCase();
  if (EVENING_WORDS.some(w => text.includes(w))) return 'evening';
  if (MORNING_WORDS.some(w => text.includes(w))) return 'morning';
  return 'all';
}

/* ---------- Utilities ---------- */
function formatPrice(num) {
  return Number(num).toLocaleString('uz-UZ');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function $(id) {
  return document.getElementById(id);
}

function getProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

function cartCount() {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = getProduct(id);
    return sum + (p ? getSalePrice(p) * qty : 0);
  }, 0);
}

function loadCart() {
  try {
    const raw = localStorage.getItem('uysavdo_cart');
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    // keep only valid product ids with positive integer qty
    const clean = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (getProduct(id) && Number.isFinite(qty) && qty > 0) {
        clean[id] = Math.floor(qty);
      }
    }
    return clean;
  } catch (e) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem('uysavdo_cart', JSON.stringify(cart));
  } catch (e) {
    // ignore storage errors
  }
}

function showToast(message, type) {
  const wrap = $('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' toast-error' : '');
  el.textContent = message;
  wrap.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2800);
}

/* ---------- Rendering: Products ---------- */
function getFilteredProducts() {
  const q = searchQuery.trim().toLowerCase();
  return PRODUCTS.filter(p => {
    const matchesFilter = activeFilter === 'all'
      || (activeFilter === 'sale' && hasDiscount(p))
      || p.category === activeFilter;
    const haystack = (p.name + ' ' + p.description + ' ' + p.categoryLabel).toLowerCase();
    const matchesQuery = !q || haystack.indexOf(q) !== -1;
    const tag = getTimeTag(p);
    const matchesTime = !timeFilterActive || tag === timeMode || tag === 'all';
    return matchesFilter && matchesQuery && matchesTime;
  });
}

function renderProducts() {
  const grid = $('productGrid');
  const empty = $('emptyState');
  const countEl = $('productCount');
  const items = getFilteredProducts();

  countEl.textContent = String(items.length);

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = items.map((p, cardIndex) => {
    const inCartQty = cart[p.id] || 0;
    const btnLabel = inCartQty > 0 ? `Savatda (${inCartQty})` : "Savatga";
    const btnClass = inCartQty > 0 ? 'btn-add added' : 'btn-add';
    const discount = getDiscount(p);
    const salePrice = getSalePrice(p);
    const originalPrice = getOriginalPrice(p);
    const badgeHtml = discount
      ? `<span class="product-badge badge-sale">-${discount}%</span>`
      : (p.badge
        ? `<span class="product-badge ${escapeHtml(p.badgeClass)}">${escapeHtml(p.badge)}</span>`
        : '');
    const priceHtml = discount
      ? `<span class="price-old">${formatPrice(originalPrice)} so'm</span><span class="product-price">${formatPrice(salePrice)} <span>so'm</span></span>`
      : `<span class="product-price">${formatPrice(salePrice)} <span>so'm</span></span>`;
    return `
      <article class="product-card" data-category="${escapeHtml(p.category)}" data-id="${escapeHtml(p.id)}" tabindex="0" role="button" style="--card-index:${Math.min(cardIndex, 12)}" aria-label="${escapeHtml(p.name)} tafsilotlarini ko'rish">
        <div class="product-media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy">
          ${badgeHtml}
          <span class="product-view-hint" aria-hidden="true">Ko'rish ↗</span>
        </div>
        <div class="product-body">
          <p class="product-category">${escapeHtml(p.categoryLabel)}</p>
          <h3 class="product-name">${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.description)}</p>
          <div class="product-bottom">
            <div class="price-wrap">${priceHtml}</div>
            <button class="${btnClass}" data-add="${escapeHtml(p.id)}" aria-label="${escapeHtml(p.name)}ni savatga qo'shish">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7V6a4 4 0 018 0v1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M3.5 7h17l-1 14H4.5l-1-14z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              <span class="btn-add-label">${btnLabel}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ---------- Rendering: Cart ---------- */
function renderCart() {
  const itemsWrap = $('cartItems');
  const emptyEl = $('cartEmpty');
  const footer = $('cartFooter');
  const totalEl = $('cartTotal');
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    itemsWrap.innerHTML = '';
    emptyEl.classList.add('show');
    footer.classList.add('hidden');
    totalEl.textContent = "0 so'm";
    const savingEl = $('cartSaving');
    if (savingEl) savingEl.hidden = true;
    return;
  }

  emptyEl.classList.remove('show');
  footer.classList.remove('hidden');

  itemsWrap.innerHTML = entries.map(([id, qty]) => {
    const p = getProduct(id);
    if (!p) return '';
    const salePrice = getSalePrice(p);
    const originalPrice = getOriginalPrice(p);
    const discount = getDiscount(p);
    const lineTotal = salePrice * qty;
    const saving = getSaving(p) * qty;
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy">
        <div class="cart-item-info">
          <p class="cart-item-name">${escapeHtml(p.name)}</p>
          <p class="cart-item-price">
            <span class="cart-old-price">${formatPrice(originalPrice)} so'm</span>
            <span class="cart-new-price">${formatPrice(salePrice)} so'm</span>
            <span class="cart-discount-chip">-${discount}%</span>
          </p>
          <p class="cart-saving">Tejash: ${formatPrice(saving)} so'm</p>
          <div class="cart-qty" aria-label="Miqdor">
            <button class="cart-qty-btn" data-qty-dec="${escapeHtml(id)}" aria-label="Kamaytirish">−</button>
            <span class="cart-qty-num">${qty}</span>
            <button class="cart-qty-btn" data-qty-inc="${escapeHtml(id)}" aria-label="Ko'paytirish">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <p class="cart-item-line-total">${formatPrice(lineTotal)} so'm</p>
          <button class="cart-remove" data-remove="${escapeHtml(id)}" aria-label="${escapeHtml(p.name)}ni olib tashlash">O'chirish</button>
        </div>
      </div>
    `;
  }).join('');

  totalEl.textContent = formatPrice(cartTotal()) + " so'm";
  const savingEl = $('cartSaving');
  if (savingEl) {
    const totalSaving = entries.reduce((sum, [id, qty]) => {
      const p = getProduct(id);
      return sum + (p ? getSaving(p) * qty : 0);
    }, 0);
    if (totalSaving > 0) {
      savingEl.hidden = false;
      savingEl.textContent = `Chegirmalar hisobiga ${formatPrice(totalSaving)} so'm tejadingiz`;
    } else {
      savingEl.hidden = true;
    }
  }
}

function updateCartBadge() {
  const badge = $('cartBadge');
  const count = cartCount();
  badge.textContent = String(count);
  badge.classList.toggle('has-items', count > 0);
  // pop animation
  badge.classList.remove('pop');
  // force reflow to restart animation
  void badge.offsetWidth;
  if (count > 0) badge.classList.add('pop');
}

function syncCartUI() {
  saveCart();
  updateCartBadge();
  renderCart();
  renderProducts(); // refresh button states
}

/* ---------- Cart Actions ---------- */
function addToCart(id, qty) {
  const p = getProduct(id);
  if (!p) return;
  const amount = Math.max(1, Math.min(99, Number(qty) || 1));
  cart[id] = Math.min(99, (cart[id] || 0) + amount);
  syncCartUI();
  showToast(`"${p.name}" savatga qo'shildi`);
}

function removeFromCart(id) {
  if (!cart[id]) return;
  delete cart[id];
  syncCartUI();
}

function setQty(id, qty) {
  if (!getProduct(id)) return;
  if (qty <= 0) {
    delete cart[id];
  } else {
    cart[id] = Math.min(99, Math.floor(qty));
  }
  syncCartUI();
}

function clearCart() {
  cart = {};
  syncCartUI();
}

/* ---------- Cart Drawer ---------- */
function openCart() {
  const overlay = $('cartOverlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  $('cartTrigger').setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
  // focus close button for accessibility
  requestAnimationFrame(() => $('cartClose').focus({ preventScroll: true }));
}

function closeCart() {
  const overlay = $('cartOverlay');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  $('cartTrigger').setAttribute('aria-expanded', 'false');
  // only remove no-scroll if checkout modal isn't open
  if (!$('checkoutOverlay').classList.contains('open')) {
    document.body.classList.remove('no-scroll');
  }
}

/* ---------- Checkout ---------- */
function renderOrderSummary() {
  const wrap = $('orderSummary');
  const entries = Object.entries(cart);
  const itemsHtml = entries.map(([id, qty]) => {
    const p = getProduct(id);
    if (!p) return '';
    return `
      <div class="order-summary-item">
        <span>${escapeHtml(p.name)} × ${qty}</span>
        <strong>${formatPrice(getSalePrice(p) * qty)} so'm <span class="summary-save">(-${getDiscount(p)}%)</span></strong>
      </div>
    `;
  }).join('');

  wrap.innerHTML = `
    <p class="order-summary-title">Buyurtma tarkibi</p>
    <div class="order-summary-list">
      ${itemsHtml}
    </div>
    <div class="order-summary-total">
      <span>Jami</span>
      <span>${formatPrice(cartTotal())} so'm</span>
    </div>
    <p class="order-summary-saving">Chegirma hisobiga tejash: ${formatPrice(Object.entries(cart).reduce((sum, [id, qty]) => { const pr = getProduct(id); return sum + (pr ? getSaving(pr) * qty : 0); }, 0))} so'm</p>
  `;
}

function openCheckout() {
  if (cartCount() === 0) {
    showToast("Savat bo'sh. Avval mahsulot qo'shing.", 'error');
    return;
  }
  closeCart();
  renderOrderSummary();
  // reset form state
  $('checkoutForm').reset();
  $('checkoutError').textContent = '';
  $('checkoutError').classList.remove('show');
  $('checkoutForm').hidden = false;
  $('orderSummary').hidden = false;
  $('orderSuccess').hidden = true;
  clearFieldErrors($('checkoutForm'));

  const overlay = $('checkoutOverlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => $('orderName').focus({ preventScroll: true }));
}

function closeCheckout() {
  const overlay = $('checkoutOverlay');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function generateOrderId() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `US-${y}${m}${day}-${rand}`;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = $('orderName').value.trim();
  const phone = $('orderPhone').value.trim();
  const address = $('orderAddress').value.trim();
  const note = $('orderNote').value.trim();
  const errorEl = $('checkoutError');

  clearFieldErrors($('checkoutForm'));
  errorEl.textContent = '';
  errorEl.classList.remove('show');

  const errors = [];
  if (name.length < 2) {
    errors.push("Ismingizni kiriting.");
    markFieldError($('orderName'));
  }
  if (!isValidPhone(phone)) {
    errors.push("Telefon raqamni to'g'ri kiriting.");
    markFieldError($('orderPhone'));
  }
  if (address.length < 5) {
    errors.push("Manzilni to'liq kiriting.");
    markFieldError($('orderAddress'));
  }

  if (errors.length > 0) {
    errorEl.textContent = errors.join(' ');
    errorEl.classList.add('show');
    return;
  }

  // Build order (in a real app this would be sent to a server)
  const order = {
    id: generateOrderId(),
    name,
    phone,
    address,
    note,
    items: Object.entries(cart).map(([id, qty]) => {
      const p = getProduct(id);
      return {
        id,
        name: p ? p.name : id,
        qty,
        price: p ? getSalePrice(p) : 0,
        originalPrice: p ? getOriginalPrice(p) : 0,
        discount: p ? getDiscount(p) : 0
      };
    }),
    total: cartTotal(),
    createdAt: new Date().toISOString()
  };

  // Save last order locally (demo persistence)
  try {
    localStorage.setItem('uysavdo_last_order', JSON.stringify(order));
  } catch (err) { /* ignore */ }

  // Show success
  $('orderId').textContent = order.id;
  $('checkoutForm').hidden = true;
  $('orderSummary').hidden = true;
  $('orderSuccess').hidden = false;
  $('orderSuccess').scrollIntoView({ block: 'nearest' });

  // Clear cart
  cart = {};
  saveCart();
  updateCartBadge();
  renderCart();
  renderProducts();
}

/* ---------- Request Form ---------- */
function isValidPhone(value) {
  // Accepts formats like +998901234567, 998901234567, 901234567, +998 90 123 45 67 etc.
  const digits = value.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

function markFieldError(input) {
  const field = input.closest('.field');
  if (field) field.classList.add('has-error');
}

function clearFieldErrors(scope) {
  scope.querySelectorAll('.field.has-error').forEach(el => el.classList.remove('has-error'));
}

function handleRequestSubmit(e) {
  e.preventDefault();
  const nameInput = $('reqName');
  const phoneInput = $('reqPhone');
  const productInput = $('reqProduct');
  const messageInput = $('reqMessage');
  const errorEl = $('formError');

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const product = productInput.value.trim();
  const message = messageInput.value.trim();

  clearFieldErrors($('requestForm'));
  errorEl.textContent = '';
  errorEl.classList.remove('show');

  const errors = [];
  if (name.length < 2) {
    errors.push("Ismingizni kiriting.");
    markFieldError(nameInput);
  }
  if (!isValidPhone(phone)) {
    errors.push("Telefon raqamni to'g'ri kiriting.");
    markFieldError(phoneInput);
  }
  if (message.length < 5) {
    errors.push("Xabaringizni yozing (kamida 5 ta belgi).");
    markFieldError(messageInput);
  }

  if (errors.length > 0) {
    errorEl.textContent = errors.join(' ');
    errorEl.classList.add('show');
    return;
  }

  const request = {
    id: 'RQ-' + Date.now().toString().slice(-8),
    name,
    phone,
    product,
    message,
    createdAt: new Date().toISOString()
  };

  try {
    localStorage.setItem('uysavdo_last_request', JSON.stringify(request));
  } catch (err) { /* ignore */ }

  // Show success
  $('successName').textContent = name;
  const summary = $('successSummary');
  const lines = [];
  lines.push(`<p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>`);
  if (product) lines.push(`<p><strong>Mahsulot:</strong> ${escapeHtml(product)}</p>`);
  lines.push(`<p><strong>Xabar:</strong> ${escapeHtml(message)}</p>`);
  summary.innerHTML = lines.join('');

  $('requestForm').hidden = true;
  $('requestForm').reset();
  $('formSuccess').hidden = false;
  $('formSuccess').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function resetRequestForm() {
  $('requestForm').reset();
  clearFieldErrors($('requestForm'));
  $('formError').textContent = '';
  $('formError').classList.remove('show');
  $('formSuccess').hidden = true;
  $('requestForm').hidden = false;
}

/* ---------- Filters & Search ---------- */
function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    const isActive = btn.getAttribute('data-filter') === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
  });
  renderProducts();
}

/* ---------- Time mode (Ertalab / Kechqurun) ---------- */
const SUN_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const MOON_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const TIME_CONTENT = {
  morning: {
    greeting: 'Xayrli tong!',
    greetingText: 'Ertalab uchun eng yaxshi tanlovlar — yangi kun boshlanishiga tayyorlaning.',
    promoTitle: 'Ertalabki maxsus tanlov',
    promoText: 'Choy, qahva, nonushta va ishga tayyorlanish uchun kerakli mahsulotlar.',
    promoBtn: 'Ertalabki mahsulotlar',
    toast: 'Ertalab rezhimi yoqildi ☀'
  },
  evening: {
    greeting: 'Xayrli oqshom!',
    greetingText: 'Kechqurun uchun tinchlantiruvchi va qulay mahsulotlar — dam olish vaqti.',
    promoTitle: 'Kechqurungi maxsus tanlov',
    promoText: 'Yumshoq yorug\'lik, uyqo, kitob va tinch oqshom uchun tanlangan mahsulotlar.',
    promoBtn: 'Kechqurungi mahsulotlar',
    toast: 'Kechqurun rezhimi yoqildi ☾'
  }
};

function setTimeMode(mode, showToastMsg) {
  timeMode = mode === 'evening' ? 'evening' : 'morning';
  const evening = timeMode === 'evening';
  const content = TIME_CONTENT[timeMode];

  document.body.classList.toggle('evening', evening);

  const morningBtn = $('morningBtn');
  const eveningBtn = $('eveningBtn');
  if (morningBtn && eveningBtn) {
    morningBtn.classList.toggle('active', !evening);
    eveningBtn.classList.toggle('active', evening);
    morningBtn.setAttribute('aria-pressed', evening ? 'false' : 'true');
    eveningBtn.setAttribute('aria-pressed', evening ? 'true' : 'false');
  }

  const gi = $('timeGreetingIcon');
  const pi = $('timePromoIcon');
  if (gi) gi.innerHTML = evening ? MOON_SVG : SUN_SVG;
  if (pi) pi.innerHTML = evening ? MOON_SVG.replace('width="20" height="20"', 'width="24" height="24"') : SUN_SVG.replace('width="20" height="20"', 'width="24" height="24"');

  const gt = $('timeGreetingTitle');
  const gx = $('timeGreetingText');
  if (gt) gt.textContent = content.greeting;
  if (gx) gx.textContent = content.greetingText;

  const pt = $('timePromoTitle');
  const px = $('timePromoText');
  const pb = $('timePromoBtn');
  if (pt) pt.textContent = content.promoTitle;
  if (px) px.textContent = content.promoText;
  if (pb) {
    pb.setAttribute('data-time-filter', timeMode);
    const span = pb.querySelector('span');
    if (span) span.textContent = content.promoBtn;
  }

  try {
    localStorage.setItem('uysavdo_time_mode', timeMode);
  } catch (e) { /* ignore */ }

  if (showToastMsg) showToast(content.toast);
  renderProducts();
}

function setTimeFilter(active) {
  timeFilterActive = active;
  document.querySelectorAll('.time-filter').forEach(btn => {
    const isActive = active && btn.getAttribute('data-time-filter') === timeMode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  renderProducts();
}

function handleSearchInput(e) {
  searchQuery = e.target.value || '';
  renderProducts();
}

/* ---------- Events ---------- */
function bindEvents() {
  // Product grid (delegation)
  $('productGrid').addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-add'));
      return;
    }
    const card = e.target.closest('.product-card[data-id]');
    if (card) {
      openProductModal(card.getAttribute('data-id'));
      return;
    }
  });

  $('productGrid').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.product-card[data-id]');
    if (card && !e.target.closest('[data-add]')) {
      e.preventDefault();
      openProductModal(card.getAttribute('data-id'));
    }
  });

  // Filters
  document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.getAttribute('data-filter'));
    });
  });

  // Sale banner
  const saleBannerBtn = $('saleBannerBtn');
  if (saleBannerBtn) {
    saleBannerBtn.addEventListener('click', () => {
      setFilter('sale');
      setTimeFilter(false);
      const target = document.getElementById('products');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Product modal
  const productModalClose = $('productModalClose');
  if (productModalClose) productModalClose.addEventListener('click', closeProductModal);
  const productOverlay = $('productOverlay');
  if (productOverlay) {
    productOverlay.addEventListener('click', (e) => {
      if (e.target === productOverlay) closeProductModal();
    });
  }
  const productModalContent = $('productModalContent');
  if (productModalContent) {
    productModalContent.addEventListener('click', (e) => {
      const dec = e.target.closest('[data-detail-dec]');
      if (dec) { setDetailQty(detailQty - 1); return; }
      const inc = e.target.closest('[data-detail-inc]');
      if (inc) { setDetailQty(detailQty + 1); return; }
      const add = e.target.closest('[data-detail-add]');
      if (add && currentDetailProduct) {
        addToCart(currentDetailProduct.id, detailQty);
        closeProductModal();
      }
    });
  }

  // Time mode buttons
  const morningBtn = $('morningBtn');
  const eveningBtn = $('eveningBtn');
  if (morningBtn) {
    morningBtn.addEventListener('click', () => {
      setTimeMode('morning', true);
      setTimeFilter(true);
    });
  }
  if (eveningBtn) {
    eveningBtn.addEventListener('click', () => {
      setTimeMode('evening', true);
      setTimeFilter(true);
    });
  }

  const promoBtn = $('timePromoBtn');
  if (promoBtn) {
    promoBtn.addEventListener('click', () => {
      const mode = promoBtn.getAttribute('data-time-filter') || timeMode;
      setTimeMode(mode, false);
      setTimeFilter(true);
      const target = document.getElementById('products');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Footer category links
  document.querySelectorAll('[data-filter-link]').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter-link');
      setFilter(filter);
      const target = document.getElementById('products');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Search
  $('searchInput').addEventListener('input', handleSearchInput);

  // Keyboard shortcut "/" to focus search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement.isContentEditable) {
        return;
      }
      e.preventDefault();
      $('searchInput').focus();
    }
    if (e.key === 'Escape') {
      if ($('productOverlay') && $('productOverlay').classList.contains('open')) {
        closeProductModal();
        return;
      }
      if ($('checkoutOverlay').classList.contains('open')) {
        closeCheckout();
        return;
      }
      if ($('cartOverlay').classList.contains('open')) {
        closeCart();
        $('cartTrigger').focus();
        return;
      }
    }
  });

  // Cart drawer
  $('cartTrigger').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('cartStartShopping').addEventListener('click', () => {
    closeCart();
    const target = document.getElementById('products');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('cartOverlay').addEventListener('click', (e) => {
    // Close when clicking the backdrop (outside the drawer)
    if (e.target === $('cartOverlay')) closeCart();
  });

  // Cart item actions (delegation)
  $('cartItems').addEventListener('click', (e) => {
    const inc = e.target.closest('[data-qty-inc]');
    if (inc) {
      const id = inc.getAttribute('data-qty-inc');
      setQty(id, (cart[id] || 0) + 1);
      return;
    }
    const dec = e.target.closest('[data-qty-dec]');
    if (dec) {
      const id = dec.getAttribute('data-qty-dec');
      setQty(id, (cart[id] || 0) - 1);
      return;
    }
    const rem = e.target.closest('[data-remove]');
    if (rem) {
      removeFromCart(rem.getAttribute('data-remove'));
      return;
    }
  });

  $('clearCartBtn').addEventListener('click', () => {
    if (cartCount() === 0) return;
    clearCart();
    showToast("Savat tozalandi");
  });

  $('checkoutBtn').addEventListener('click', openCheckout);

  // Checkout modal
  $('checkoutClose').addEventListener('click', closeCheckout);
  $('checkoutOverlay').addEventListener('click', (e) => {
    if (e.target === $('checkoutOverlay')) closeCheckout();
  });
  $('checkoutForm').addEventListener('submit', handleCheckoutSubmit);
  $('orderDoneBtn').addEventListener('click', closeCheckout);

  // Request form
  $('requestForm').addEventListener('submit', handleRequestSubmit);
  $('newRequestBtn').addEventListener('click', resetRequestForm);
}

/* ---------- Product detail modal ---------- */
function setDetailQty(qty) {
  detailQty = Math.max(1, Math.min(99, qty));
  const num = document.querySelector('[data-detail-qty]');
  if (num) num.textContent = String(detailQty);
}

function openProductModal(id) {
  const p = getProduct(id);
  if (!p) return;
  currentDetailProduct = p;
  detailQty = 1;

  const discount = getDiscount(p);
  const salePrice = getSalePrice(p);
  const originalPrice = getOriginalPrice(p);
  const saving = getSaving(p);
  const inCart = cart[p.id] || 0;
  const content = $('productModalContent');

  content.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-media">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}">
        ${discount ? `<span class="product-detail-discount">-${discount}%</span>` : ''}
      </div>
      <div class="product-detail-info">
        <p class="product-category">${escapeHtml(p.categoryLabel)}</p>
        <h2 class="product-detail-title">${escapeHtml(p.name)}</h2>
        <p class="product-detail-desc">${escapeHtml(p.description)}</p>
        <div class="product-detail-price">
          ${discount ? `<span class="price-old">${formatPrice(originalPrice)} so'm</span>` : ''}
          <span class="product-price">${formatPrice(salePrice)} <span>so'm</span></span>
        </div>
        ${discount ? `<p class="product-detail-saving">Chegirma hisobiga ${formatPrice(saving)} so'm tejash</p>` : ''}
        <div class="product-detail-actions">
          <div class="cart-qty detail-qty" aria-label="Miqdor">
            <button class="cart-qty-btn" data-detail-dec aria-label="Kamaytirish">−</button>
            <span class="cart-qty-num" data-detail-qty>1</span>
            <button class="cart-qty-btn" data-detail-inc aria-label="Ko'paytirish">+</button>
          </div>
          <button class="btn btn-primary" data-detail-add>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7V6a4 4 0 018 0v1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M3.5 7h17l-1 14H4.5l-1-14z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
            <span>Savatga qo'shish</span>
          </button>
        </div>
        ${inCart ? `<p class="product-detail-incart">Savatda: ${inCart} ta</p>` : ''}
        <div class="product-detail-perks">
          <span>✓ Sifat kafolati</span>
          <span>✓ Tez yetkazib berish</span>
          <span>✓ Qulay aloqa</span>
        </div>
      </div>
    </div>
  `;

  const overlay = $('productOverlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => $('productModalClose').focus({ preventScroll: true }));
}

function closeProductModal() {
  const overlay = $('productOverlay');
  if (!overlay || !overlay.classList.contains('open')) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  currentDetailProduct = null;
  detailQty = 1;
  if (!$('cartOverlay').classList.contains('open') && !$('checkoutOverlay').classList.contains('open')) {
    document.body.classList.remove('no-scroll');
  }
}

/* ---------- Init ---------- */
function init() {
  // Sanity check required elements
  const required = [
    'productGrid', 'cartItems', 'cartBadge', 'cartTrigger', 'cartOverlay',
    'cartClose', 'cartTotal', 'cartEmpty', 'cartFooter', 'searchInput',
    'requestForm', 'checkoutForm', 'checkoutOverlay'
  ];
  const missing = required.filter(id => !$(id));
  if (missing.length > 0) {
    console.error('UySavdo: missing elements:', missing);
    return;
  }

  // Restore saved mode or auto-detect from current hour (5:00–17:00 = morning)
  let savedMode = null;
  try {
    savedMode = localStorage.getItem('uysavdo_time_mode');
  } catch (e) { /* ignore */ }
  if (savedMode !== 'morning' && savedMode !== 'evening') {
    const hour = new Date().getHours();
    savedMode = (hour >= 5 && hour < 17) ? 'morning' : 'evening';
  }
  setTimeMode(savedMode, false);

  bindEvents();
  renderProducts();
  renderCart();
  updateCartBadge();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ===========================================
   Do'konni tanitish — ulashish, animatsiya
   =========================================== */
function setupSharing() {
  document.querySelectorAll('[data-share]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const type = btn.getAttribute('data-share');
      const url = window.location.href.split('#')[0];
      const text = "UySavdo — ro'zg'or, aksessuarlar va gadjetlar! Chegirmalar va tez yetkazib berish.";
      try {
        if (type === 'telegram') {
          window.open('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text), '_blank', 'noopener');
        } else if (type === 'whatsapp') {
          window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
        } else {
          if (navigator.share) {
            await navigator.share({ title: 'UySavdo', text: text, url: url });
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
            showToast('Havola nusxalandi — do‘stlaringizga yuboring!');
          } else {
            const tmp = document.createElement('textarea');
            tmp.value = url;
            document.body.appendChild(tmp);
            tmp.select();
            document.execCommand('copy');
            document.body.removeChild(tmp);
            showToast('Havola nusxalandi!');
          }
        }
      } catch (e) {
        if (e && e.name !== 'AbortError') showToast('Ulashib bo‘lmadi, havolani qo‘lda nusxalang.', 'error');
      }
    });
  });
}

function setupRevealAndCounters() {
  const revealEls = Array.from(document.querySelectorAll('.reveal, .stat-card, .share-btn, .perk, .spread-copy'));
  revealEls.forEach(el => {
    el.classList.add('reveal');
    const siblings = Array.from(el.parentElement ? el.parentElement.children : []).filter(c => c.classList.contains('reveal'));
    const i = siblings.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
  });

  const counters = Array.from(document.querySelectorAll('[data-count]'));
  function runCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = Number(el.getAttribute('data-count')) || 0;
    const suffix = el.textContent.replace(/[0-9]/g, '');
    const duration = 1300;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        if (entry.target.hasAttribute('data-count')) runCounter(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.concat(counters).forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
    counters.forEach(runCounter);
  }
}

/* ===========================================
   Yordamchi robot
   =========================================== */
const CHAT_ANSWERS = [
  {
    test: /nimalarni bilasan|nima bilasan|hammasi|menyu|menu|nima qila olasan|qobiliyat|imkoniyat/i,
    text: "Men quyidagilar haqida to'liq ma'lumot beraman:\n• Mahsulotlar: 52 ta, 3 kategoriya\n• Narxlar: 85 000 so'mdan 1 850 000 so'mgacha\n• Chegirmalar: hammasiga 10–20%\n• Eng arzon, eng qimmat, eng mashhur va yangi mahsulotlar\n• Ro'zg'or / Aksessuarlar / Gadjetlar tarkibi\n• Yetkazib berish, to'lov va buyurtma bosqichlari\n• Savat, qidiruv, mahsulot tafsiloti\n• Ertalab/kechqurun rezhimi, sifat kafolati\n• Telefon, manzil, ish vaqti, so'rov yuborish\n• Do'konni ulashish\n\nBiror mavzuni yozing yoki pastdagi tugmalardan tanlang."
  },
  {
    test: /eng arzon|eng qimmat|narxlar qancha|narx diapazon|qancha turadi|eng past|eng yuqori/i,
    text: "Narxlar: eng arzoni 85 000 so'm (Aromali sham), eng qimmati 1 850 000 so'm (Fotoapparat). Chegirmadan keyin esa 76 500 so'mdan 1 665 000 so'mgacha bo'ladi. Barcha narxlar so'mda ko'rsatilgan."
  },
  {
    test: /eng ko'p|eng mashhur|top mahsulot|tez sotil|mashhur mahsulot|xit/i,
    text: "Eng so'ralgan mahsulotlar: Aqlli soat, Simsiz quloqchin, Shahar ryukzaki, Termo suv idishi, Qahva mashinasi va Klassik qo'l soati. Ularning kartasida 'Top' yoki 'Premium' belgisi bor."
  },
  {
    test: /yangi mahsulot|yangilik|new|enging|eng yangi/i,
    text: "Yangi kelgan mahsulotlar: Vintage chashka, Mis choynak, Ipak ro'mol, Retro radio, Kechki atir va planshet stendi. Ularning kartasida 'Yangi' belgisi bor — filtr bilan ham topishingiz mumkin."
  },
  {
    test: /ro'zg'|rozg|uy buyum|oshxona|choynak|chashka|lampa|ko'rpa|yostiq|sham/i,
    text: "Ro'zg'or bo'limida ~20 ta mahsulot bor: stol lampasi, aromali sham, dekor guldon, keramika to'plami, devor soati, oshxona to'plami, paxta sochiqlar, vintage chashka, mis choynak, yog'och quti, choy to'plami, qahva mashinasi, nonushta to'plami, sut qaynatgich, kechki yorug' lampasi, uyqo yostiq, kechki ko'rpa va boshqalar. Hammasida chegirma bor.",
    action: 'filter-home', actionLabel: "Ro'zg'orni ko'rish"
  },
  {
    test: /aksessuar|sumka|hamyon|soat|ko'zoynak|ro'mol|atir|ryukzak/i,
    text: "Aksessuarlar bo'limi: shahar ryukzaki, quyosh ko'zoynagi, atir flakoni, termo idish, klassik qo'l soati, teri hamyon, charm sumka, ipak ro'mol, yog'och ko'zoynak, noutbuk sumkasi, ertalabki ryukzak, kechki sumka va kechki atir. Narxlar 120 000 so'mdan boshlanadi.",
    action: 'filter-accessories', actionLabel: 'Aksessuarlarni ko\'rish'
  },
  {
    test: /gajet|gadget|texnika|quloqchin|kolonka|kamera|foto|klaviatura|planshet|noutbuk|texnolog/i,
    text: "Gadjetlar bo'limi: aqlli soat, simsiz quloqchin, portativ kolonka, simsiz sichqoncha, fotoapparat (eng qimmat mahsulot), aqlli karnay, mexanik klaviatura, vintage kamera, retro radio, planshet, ish stoli lampasi va yotish rezhimi kolonkasi.",
    action: 'filter-gadgets', actionLabel: 'Gadjetlarni ko\'rish'
  },
  {
    test: /chegirma|arzon|foiz|%|savdo|tejash|hisoblash/i,
    text: "Barcha 52 mahsulotga 10% dan 20% gacha chegirma qo'yilgan. Eski narx usti chizilgan holda, yangi narx yonida ko'rsatiladi.\nMisol: 450 000 so'mli aqlli soatga 15% chegirma = 382 500 so'm, tejash 67 500 so'm.\nSavatda umumiy tejash summasi ham alohida yoziladi. 'Chegirmalar' filtri bilan faqat chegirmali mahsulotlarni ko'rishingiz mumkin.",
    action: 'sale', actionLabel: "Chegirmalarni ko'rish"
  },
  {
    test: /yetkaz|kuryer|qachon|jo'nat|olish|manzil|go'zal|namangan|tezkor|kun ichida/i,
    text: "Yetkazib berish butun O'zbekiston bo'ylab 1–3 kun. Do'kon: Namangan shahri, Go'zal. Namangan ichida tezroq yetkazib beramiz. Yetkazib berish narxi buyurtma hajmi va manzilga qarab tasdiqlash vaqtida aniqlanadi — oldindan yashirin to'lov yo'q."
  },
  {
    test: /buyurtma raqami|buyurtma ber|buyurtma qil|tasdiqlash|qanday buyurtma/i,
    text: "Buyurtma 4 bosqichda:\n1) Mahsulotni tanlab 'Savatga' bosing\n2) Savatni ochib 'Buyurtma berish'ni bosing\n3) Ism va telefon raqamingizni kiriting\n4) 'Buyurtmani tasdiqlash' tugmasini bosing\n\nSizga buyurtma raqami beriladi, operatorimiz 09:00–21:00 orasida qo'ng'iroq qilib tasdiqlaydi.",
    action: 'cart', actionLabel: 'Savatni ochish'
  },
  {
    test: /savat|qanday ishlaydi|miqdor|ko'paytir|o'chirish|tozalash|korzina/i,
    text: "Savat: yuqoridagi 'Savat' tugmasi bilan ochiladi. Ichida mahsulot rasmi, eski va yangi narxi, -% chegirmasi hamda tejash summasi ko'rinadi. '+' va '−' bilan miqdorni o'zgartirasiz, 'Ochirish' bilan mahsulotni chiqarasiz. Savat brauzerda saqlanadi — sahifani yopib qayta ochsangiz ham turadi.",
    action: 'cart', actionLabel: 'Savatni ochish'
  },
  {
    test: /to'lov|naqd|karta|plastik|pul|hisob|transfer|qanday to'lay/i,
    text: "To'lov: naqd (yetkazib berishda) yoki karta orqali amalga oshiriladi. Oldindan to'lov talab qilinmaydi — mahsulotni qabul qilganingizda to'laysiz. Aniq ma'lumotni operator qo'ng'irog'ida aytadi."
  },
  {
    test: /qidiruv|izlash|topish|qanday izlay|shortcut|tugma|\//i,
    text: "Yuqoridagi qidiruv satriga mahsulot nomini yozing — masalan 'soat', 'choy' yoki 'lampa'. Natijalar darhol chiqadi. Klaviatutda '/' tugmasini bossangiz, qidiruv satriga o'tasiz. Kategoriya va Ertalab/Kechqurun filtrlari bilan birgalikda ham ishlaydi."
  },
  {
    test: /rezhim|ertalab|kechqurun|qorong'u|yorug'|tungi|avtomatik|soat 5/i,
    text: "Sayt vaqtga qarab o'zgaradi: 05:00–17:00 yorug' (ertalab), qolgan vaqt qorong'u (kechqurun) rezhim. Tepadagi ☀ Ertalab / ☾ Kechqurun tugmalari bilan o'zingiz ham almashtirasiz — tanlovingiz esda qoladi. Qorong'u rezhimda fon, kartalar, savat va forma ham tungi rangga o'tadi."
  },
  {
    test: /kafolat|sifat|ishonch|tekshir|original|buzuq|almashtir/i,
    text: "Biz faqat tekshirilgan mahsulotlarni sotamiz. Har bir mahsulot sifat kafolati bilan keladi. Agar biror muammo tug'ilsa, +998 93 870 55 51 ga qo'ng'iroq qiling yoki so'rov yuboring — tez orada yechim topamiz."
  },
  {
    test: /ulashish|do'st|tanitish|reklama|havola|nusxa|telegram|whatsapp/i,
    text: "Do'konni tanitish uchun 'UySavdoni do'stlaringizga ulashing' bo'limidagi Telegram, WhatsApp yoki 'Havolani nusxalash' tugmalaridan foydalaning. Havola bir bosish bilan tayyor bo'ladi — do'stlaringizga yuboring!",
    action: 'spread', actionLabel: 'Ulashish bo\'limiga o\'tish'
  },
  {
    test: /so'rov|savol yuborish|maslahat|xabar|yozib qoldir|mijoz/i,
    text: "Aloqa bo'limidagi formani to'ldiring: ismingiz, telefon raqamingiz, mahsulot nomi (ixtiyoriy) va xabaringiz. 'So'rov yuborish'ni bosing — tasdiq chiqadi va operatorimiz siz bilan bog'lanadi.",
    action: 'contact', actionLabel: 'So\'rov yuborish'
  },
  {
    test: /telefon|raqam|aloqa|bog'lan|manzil|pochta|email|ish vaqti|qachon ishlaysiz/i,
    text: "Telefon: +998 93 870 55 51\nManzil: Namangan shahri, Go'zal\nIsh vaqti: har kuni 09:00–21:00\nE-mail: info@uysavdo.uz\n\nQo'ng'iroq qilish yoki so'rov yuborish — xohlaganingizcha.",
    action: 'contact', actionLabel: 'Aloqa bo\'limiga o\'tish'
  },
  {
    test: /tafsil|ichiga kir|rasmi|batafsil|ko'rish|mahsulot haqida/i,
    text: "Mahsulot kartasining istalgan joyiga bosing — katta oyna ochiladi: katalog rasmi, kategoriyasi, to'liq tavsifi, eski va yangi narxi, tejash summasi, miqdor tanlash va 'Savatga qo'shish' tugmasi. Shuningdek kartada 'Ko'rish ↗' yozuvchi chiqadi."
  },
  {
    test: /salom|assalom|hi|hello|yaxshimisiz|rahmat|tanks|kou raxmet/i,
    text: "Assalomu alaykum! 😊 Xarid qilishda yordam berishdan xursandman. Narxlar, chegirmalar, yetkazib berish yoki buyurtma haqida yana nima so'rasangiz bo'ladi!"
  },
  {
    test: /sen kimsan|kimsen|robot|yordamchi|nima qilasan|kim bo'lasan/i,
    text: "Men UySavdo yordamchisiman. Mahsulotlar, narxlar, chegirmalar, kategoriyalar, yetkazib berish, to'lov, buyurtma, savat va aloqa haqida to'liq javob beraman. 'Nimalarni bilasan?' deb yozsangiz, barcha mavzular ro'yxatini chiqarib beraman."
  }
];

function chatEscape(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function chatNow() {
  return new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
}

function appendChatMessage(text, who, action, actionLabel, animate) {
  const wrap = document.getElementById('chatMessages');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'chat-msg chat-msg-' + who;

  const p = document.createElement('p');
  el.appendChild(p);

  function finish() {
    if (action && actionLabel) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-chip';
      btn.setAttribute('data-chat-action', action);
      btn.style.marginTop = '9px';
      btn.textContent = actionLabel + ' →';
      el.appendChild(btn);
    }
    const time = document.createElement('span');
    time.className = 'chat-time';
    time.textContent = (who === 'bot' ? 'yordamchi · ' : 'siz · ') + chatNow();
    el.appendChild(time);
    wrap.scrollTop = wrap.scrollHeight;
  }

  wrap.appendChild(el);

  if (animate && who === 'bot') {
    let i = 0;
    const step = Math.max(1, Math.round(text.length / 60));
    const timer = setInterval(() => {
      i = Math.min(text.length, i + step);
      p.textContent = text.slice(0, i);
      wrap.scrollTop = wrap.scrollHeight;
      if (i >= text.length) { clearInterval(timer); finish(); }
    }, 26);
  } else {
    p.textContent = text;
    finish();
  }
}

function getChatReply(text) {
  const q = text.toLowerCase().trim();
  const found = CHAT_ANSWERS.find(a => a.test.test(q));
  if (found) return found;
  return {
    text: "Bu savolga hozircha javobim yo'q 😕. Quyidagi tez savollardan birini tanlang yoki +998 93 870 55 51 ga qo'ng'iroq qiling — operatorimiz yordam beradi.",
    action: 'contact', actionLabel: 'Operatorga bog\'lanish'
  };
}

function setupChatbot() {
  const fab = document.getElementById('chatFab');
  const panel = document.getElementById('chatPanel');
  const closeBtn = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const quick = document.getElementById('chatQuick');
  const hint = document.getElementById('chatHint');
  if (!fab || !panel || !form || !input) return;

  /* Foydalanuvchi yozishni boshlasa, avtomatik salomlashish aralashmaydi */
  let userInteracted = false;
  ['focusin', 'keydown', 'click'].forEach(evt => {
    panel.addEventListener(evt, () => { userInteracted = true; }, true);
  });

  function openChat(focusInput) {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    fab.setAttribute('aria-expanded', 'true');
    if (hint) hint.classList.add('hidden');
    const pulse = fab.querySelector('.chat-fab-pulse');
    if (pulse) pulse.style.display = 'none';
    if (focusInput) setTimeout(() => input.focus({ preventScroll: true }), 280);
  }

  function closeChat() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    fab.setAttribute('aria-expanded', 'false');
  }

  fab.addEventListener('click', () => {
    if (panel.classList.contains('open')) closeChat(); else openChat(true);
  });
  if (closeBtn) closeBtn.addEventListener('click', closeChat);

  function sendMessage(text) {
    const value = String(text || '').trim();
    if (!value) return;
    appendChatMessage(value, 'user');
    input.value = '';

    const wrap = document.getElementById('chatMessages');
    const typing = document.createElement('div');
    typing.className = 'chat-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    if (wrap) {
      wrap.appendChild(typing);
      wrap.scrollTop = wrap.scrollHeight;
    }

    setTimeout(() => {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      const reply = getChatReply(value);
      appendChatMessage(reply.text, 'bot', reply.action, reply.actionLabel, true);
    }, 550 + Math.random() * 450);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  if (quick) {
    quick.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chat-q]');
      if (chip) sendMessage(chip.getAttribute('data-chat-q'));
    });
  }

  const messages = document.getElementById('chatMessages');
  if (messages) {
    messages.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-chat-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-chat-action');
      if (action.indexOf('filter-') === 0) {
        const category = action.replace('filter-', '');
        if (typeof setFilter === 'function') setFilter(category);
        if (typeof setTimeFilter === 'function') setTimeFilter(false);
        closeChat();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (action === 'sale') {
        if (typeof setFilter === 'function') setFilter('sale');
        if (typeof setTimeFilter === 'function') setTimeFilter(false);
        closeChat();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'products') {
        closeChat();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'cart') {
        closeChat();
        if (typeof openCart === 'function') openCart();
      } else if (action === 'contact') {
        closeChat();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'spread') {
        closeChat();
        const spread = document.getElementById('spread');
        if (spread) spread.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) closeChat();
  });

  /* Robot o'zi birinchi bo'lib gapiradi (har bir oynada bir marta) */
  let greeted = false;
  try { greeted = sessionStorage.getItem('uysavdo_chat_greeted') === '1'; } catch (e) { /* ignore */ }
  if (!greeted) {
    setTimeout(() => {
      if (userInteracted || panel.classList.contains('open')) return;
      const messages = document.getElementById('chatMessages');
      if (messages) messages.innerHTML = '';
      openChat(false);
      const welcome = 'Assalomu alaykum! Men UySavdo yordamchisiman. Qanday yordam kerak hozir? 😊';
      appendChatMessage(welcome, 'bot', null, null, true);
      try { sessionStorage.setItem('uysavdo_chat_greeted', '1'); } catch (e) { /* ignore */ }
    }, 2200);
  }
}

/* Run extras after main init has set up the page */
function startExtras() {
  /* Har bir qism mustaqil ishlaydi — bittasi xato bersa, qolgani ishda qoladi */
  const parts = [setupChatbot, setupSharing, setupRevealAndCounters];
  parts.forEach(fn => {
    try { fn(); } catch (err) { console.error('UySavdo extra:', err); }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startExtras);
} else {
  startExtras();
}
