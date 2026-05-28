import { MenuItem } from './types';

export const CHAI_MOOD_MENU: MenuItem[] = [
  // Çay & Şirniyyat
  {
    id: 't1',
    name: 'Əla Pürrəngi Çay Dəstgahı',
    category: 'tea_sweets',
    price: 15.00,
    description: 'Böyük mis çaydan, kəklikotu və yaxud qərənfil ilə, təbii kənd qoz mürəbbəsi, ağ gilas mürəbbəsi, şokolad, limon, nanə və ləpə qarışığı ilə birlikdə əsl Bakı dəstgahi üslubunda.',
    isPopular: true,
    tags: ['Dəstgah', 'Kənd mürəbbəsi', 'Mis çaydan']
  },
  {
    id: 't2',
    name: 'Kəklikotulu Armudu Çay',
    category: 'tea_sweets',
    price: 3.00,
    description: 'Armudu stəkanda süzülən ətirli kəklikotulu çay, yanında təbii qum şəkəri və limon ilə.',
    tags: ['Klasik', 'Kəklikotu']
  },
  {
    id: 't3',
    name: 'Bakı Paxlavası (Retro resept)',
    category: 'tea_sweets',
    price: 4.50,
    description: 'Səfəranlı-ballı xəmir, bol qoz içliyi və üzərində fındıq ləpəsi olan, köhnə Bakı şirniyyatçılarının gizli resepti ilə hazırlanmış milli paxlava.',
    tags: ['Milli', 'Şirniyyat', 'Səfəran']
  },
  {
    id: 't4',
    name: 'Səbət Şəkərbura',
    category: 'tea_sweets',
    price: 4.00,
    description: 'Həndəsi maggah naxışları ilə bəzədilmiş, hil və badam içlikli əsl milli şirniyyat.',
    tags: ['Badam', 'Milli']
  },
  {
    id: 't5',
    name: 'Xüsusi Feyxoa Mürəbbəsi',
    category: 'tea_sweets',
    price: 5.00,
    description: 'Lənkəran feyxoasından ev üslubunda hazırlanmış, turşməzə və ətirli vitamin zəngini mürəbbə.',
    tags: ['Ev üslubu', 'Lənkəran']
  },

  // Günorta Setləri
  {
    id: 's1',
    name: 'Günorta Seti',
    category: 'afternoon_sets',
    price: 22.00,
    description: 'Baku Instagramın ən məşhur seti: İsti kəklikotulu çay dəmləməsi, Alpen Gold şokolad plitəsi və çaşkada ətirli Qəlyan.',
    isPopular: true,
    tags: ['Tövsiyə', 'Alpen Gold', 'Qəlyan']
  },
  {
    id: 's2',
    name: 'Nərd & Çaygah Seti',
    category: 'afternoon_sets',
    price: 18.00,
    description: 'İki nəfərlik böyük pürrəngi çay, qovrulmuş duzlu badam, limon və xüsusi oyma nərdtaxta kirayəsi ilə birlikdə.',
    tags: ['Oyun', 'Çay', 'Nərd']
  },
  {
    id: 's3',
    name: 'Məhəllə Qutab Seti',
    category: 'afternoon_sets',
    price: 25.00,
    description: '4 ədəd ət və 4 ədəd göy qutabı, 2 tək süzmə armudu kəklikotulu çay və turşməzə nar dənələri ilə sumaq.',
    tags: ['Qutab', 'İki nəfərlik']
  },

  // Təamlar
  {
    id: 'm1',
    name: 'Pizza Marqarita',
    category: 'meals',
    price: 13.00,
    description: 'İtalyan klasikası və bizim xüsusi ev tomat sousu, bol Mozzarella pendiri, təzə reyhan və sızma zeytun yağı ilə daş sobadan isti-isti.',
    tags: ['Soba', 'Pendirli']
  },
  {
    id: 'm2',
    name: 'Toyuqlu Sezar Salatçı',
    category: 'meals',
    price: 14.50,
    description: 'Təzə kahı yarpaqları, qrildə bişmiş toyuq filesi, parmezan pendiri, xırtıldayan suxarilər və bizim ev üslublu xüsusi Sezar sousumuz.',
    isPopular: true,
    tags: ['Təzə', 'Salat', 'Toyuqlu']
  },
  {
    id: 'm3',
    name: 'Bakı Ət Qutabı (Abşeron üslubunda)',
    category: 'meals',
    price: 2.50,
    description: 'Nazik xəmirdə ədviyyatlı dana və quzu qiyməsi, sacda bişirilir, üzərinə ətirli sumaq səpilir (qiymət 1 ədəd üçün nəzərdə tutulub).',
    tags: ['Sac', 'Dana əti']
  },
  {
    id: 'm4',
    name: 'Göy Qutabı dağ göyərtiləri ilə',
    category: 'meals',
    price: 2.00,
    description: 'Gicitkən, şomu, cincilim və digər şahdağ dağ göyərtiləri ilə sacda bişirilən yüngül dad, yanında qaymaqlı süzmə ağ sarımsaq sousu ilə.',
    tags: ['Sac', 'Vegetarian']
  },
  {
    id: 'm5',
    name: 'İçərişəhər Sacüstü Quzu',
    category: 'meals',
    price: 28.00,
    description: 'Köz üzərində böyük sacda bişən körpə quzu tikələri, badımcan, bibər, kartof, pomidor, soğan və kənd kərə yağı ilə dadlı kompozisiya.',
    tags: ['Sacüstü', 'Quzu', 'Ziyafət']
  },

  // Qəlyan (Hookah/Shisha)
  {
    id: 'q1',
    name: 'Çaşkada Klassik Qəlyan',
    category: 'hookah',
    price: 12.00,
    description: 'Açıq killi çaşkada, Al Fakher və ya Adalya markalarının premium tütün növləri ilə hazırlanan əsl dumanlı qəlyan.',
    tags: ['Dumanlı', 'Klassik']
  },
  {
    id: 'q2',
    name: 'Premium Greyfrut / Portaxal başda Qəlyan',
    category: 'hookah',
    price: 20.00,
    description: 'Təsiri və dumanı daha uzun çəkən, təzə sıxılmış qreypfrut və ya portağal meyvəsinin özündə hazırlanan soyuq dumanlı qəlyan.',
    isPopular: true,
    tags: ['Meyvəli', 'Xüsusi', 'Soyuq duman']
  },
  {
    id: 'q3',
    name: 'Milki-Vaist Qəlyan',
    category: 'hookah',
    price: 24.00,
    description: 'Kolbasında soyuq buzlu süd bəslənən, vanil, nanə və qovun aromalı yumşaq çəkili sevimli qəlyan növü.',
    tags: ['Yumşaq', 'Südlü']
  },

  // Oyunlar (Board games & Entertainment)
  {
    id: 'g1',
    name: 'Xüsusi Oyma Nərdtaxta',
    category: 'games',
    price: 0.00, // Pulsuz / daxildir qonaqlar üçün
    description: 'Palıd və qoz ağacından böyük ustaların əli ilə oyulmuş milli nərdtaxtalar. Zərləri və hərfləri ilə birlikdə stolunuzda oynaya bilərsiniz.',
    tags: ['Şeş-Qoşa', 'Ağac oyma', 'Pulsuz']
  },
  {
    id: 'g2',
    name: 'Qədimi Çayxana Dominosu',
    category: 'games',
    price: 0.00,
    description: 'Ağır, retro sümüklü domino daşları. Həm səs gətirən, həm də çayxanaya əsl Baku ab-havası qatan köhnə dost.',
    tags: ['Çayxana', 'Domino', 'Pulsuz']
  },
  {
    id: 'g3',
    name: 'PlayStation 5 Otağı',
    category: 'games',
    price: 8.00, // saatı
    description: 'Özəl kabinetlərimizdə böyük 4K ekran və ən son EA Sports FC (FIFA), Mortal Kombat oyunları ilə dostlarınızla əylənmək fürsəti (saatlıq ödənişdir).',
    tags: ['Premium', 'Konsol', 'FIFA']
  }
];

export const HALLS = [
  {
    id: 'vintage_room',
    name: 'Köhnə Bakı Otağı (Vintage Room)',
    capacity: '15-20 nəfərlik',
    description: 'Divarlarda retro Bakı mənzərələri, milli xalçalar, qədimi radiolar və tar, kamança ilə bəzədilmiş nostalgiyanın zirvəsi.',
    bg: 'from-amber-950/40 to-red-950/60'
  },
  {
    id: 'open_terrace',
    name: 'Açıq Hava Terası (Liman Mehri)',
    capacity: '30 nəfərlik',
    description: 'İsti yay gecələrində dəniz mehi dalğasını xatırladan sərin hava axını, güllü-çiçəkli dizayn və klassik fənərlər.',
    bg: 'from-blue-950/40 to-slate-900/60'
  },
  {
    id: 'vip_shamakhi',
    name: 'VIP Şamaxı Guşəsi',
    capacity: '6-8 nəfərlik',
    description: 'Tamamilə izolyasiya olunmuş, dostlarla baş-başa qalmaq üçün nəzərdə tutulmuş milli toxunuşlu taxt otağı.',
    bg: 'from-rose-950/50 to-amber-950/55'
  },
  {
    id: 'oriental_salon',
    name: 'Şərq Ziyafət Salonu',
    capacity: '40-50 nəfərlik',
    description: 'Milli ad günləri, dost yığıncaqları və böyük çay dəsgahları üçün nəzərdə tutulmuş zəngin və möhtəşəm salon.',
    bg: 'from-red-950/50 to-stone-900/60'
  }
];

export const BRANDS = {
  name: 'ChaiMood Baku',
  tagline: 'Müasir Çayxanadan Köhnə Bakıya Körpü',
  address: 'Səbail rayonu, İçərişəhər küçəsi 14 (Həmçinin: Binə qəs., Əli İsadadə küç.)',
  phone: '+994 50 123 45 67',
  instagram: '@chaimood.baku',
  hours: 'Hər gün: 11:00 - 02:00 (Gecəyə qədər pürrəngi)'
};
