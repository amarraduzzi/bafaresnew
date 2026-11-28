import { Language } from '../types';

// ============================================================
// SEO: één bron voor zoekteksten, bedrijfsgegevens en FAQ.
// Wordt gebruikt door de site zelf én door de build (seo-plugin.ts),
// die per taal een kant-en-klare HTML-pagina maakt voor Google.
// Geen afbeeldingen importeren in dit bestand (de build leest het in Node).
// ============================================================

// LET OP: vul hier het echte domein in, zonder slash op het eind.
export const SITE_URL = 'https://bafares.pages.dev';

export const BUSINESS = {
  name: 'Ba Fares 1957',
  phoneIntl: '+212537660057',
  phoneLocal: '0537 660 057',
  street: 'Avenue Al Ghazali, Imm. Frej N2',
  district: 'Diour Jamaa',
  city: 'Rabat',
  country: 'MA',
  opens: '07:00',
  closes: '23:00',
  instagram: 'https://www.instagram.com/bafares.1957',
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Ba Fares Avenue Al Ghazali Imm Frej Diour Jamaa Rabat')}`,
  founded: '1957',
};

export const LANG_PATH: Record<Language, string> = { fr: '/', ar: '/ar/', en: '/en/' };

export const langFromPath = (path: string): Language =>
  path.startsWith('/ar') ? 'ar' : path.startsWith('/en') ? 'en' : 'fr';

export interface SeoCopy {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  breakfast: { kicker: string; title: string; text: string; from: string; dh: string; includes: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
  menuTitle: string;
  addressTitle: string;
  hoursTitle: string;
  hours: string;
  address: string;
}

export const SEO: Record<Language, SeoCopy> = {
  fr: {
    htmlLang: 'fr',
    ogLocale: 'fr_MA',
    title: 'Ba Fares 1957 | Petit-déjeuner marocain & café à Rabat, Diour Jamaa',
    description:
      "Petit-déjeuner marocain à Rabat depuis 1957. Harcha, rghaif, jben, miel, jus d'orange pressé et thé, dès 7h tous les jours à Diour Jamaa. Formules dès 42 DH.",
    h1: 'Petit-déjeuner marocain à Rabat, depuis 1957',
    intro:
      "Ba Fares est une laiterie et un café traditionnel de Diour Jamaa, à Rabat. Depuis 1957, on y prend le petit-déjeuner beldi : harcha et rghaif chauds, jben, miel, olives, jus d'orange pressé et thé à la menthe. Le soir, la harira.",
    breakfast: {
      kicker: 'Dès 7h, tous les jours',
      title: 'Le petit-déjeuner Ba Fares',
      text:
        "Cinq formules, servies depuis l'ouverture. Chaque formule comprend un jus d'orange, une bouteille d'eau et, selon la formule, une boisson chaude.",
      from: 'dès',
      dh: 'DH',
      includes: 'Avec',
    },
    faqTitle: 'Questions fréquentes',
    faq: [
      {
        q: 'Où prendre un petit-déjeuner marocain à Rabat ?',
        a: "Chez Ba Fares, Avenue Al Ghazali à Diour Jamaa, Rabat. Depuis 1957, on y sert le petit-déjeuner beldi : harcha, rghaif, jben, miel, olives, jus d'orange et thé. Les formules commencent à 42 DH.",
      },
      {
        q: 'À quelle heure ouvre Ba Fares ?',
        a: 'Ba Fares ouvre tous les jours à 7h00 et ferme à 23h00. Le petit-déjeuner est servi dès l’ouverture.',
      },
      {
        q: 'Combien coûte un petit-déjeuner chez Ba Fares ?',
        a: "Les formules petit-déjeuner coûtent de 42 à 55 DH : Sbah Mbrouk, Chamali, Berbère, Fassi et la formule Ba Fares. Harcha et rghaif sont aussi servies à l'unité, dès 9 DH.",
      },
      {
        q: 'Peut-on y prendre un café ou un thé ?',
        a: "Oui. Thé marocain à la menthe, café crème, chocolat chaud, verveine, et des jus frais pressés (orange, avocat, panaché aux fruits secs).",
      },
      {
        q: "Qu'est-ce qu'on mange chez Ba Fares en dehors du petit-déjeuner ?",
        a: 'La harira chaque soir, la rfissa le mercredi, le couscous le vendredi. Et toute la journée : rayeb, yaourt Ba Fares à la fleur d’oranger, mhalabia, crêpes, pastilla et briwat.',
      },
    ],
    menuTitle: 'Le menu',
    addressTitle: 'Adresse',
    hoursTitle: 'Horaires',
    hours: 'Tous les jours, de 07h00 à 23h00',
    address: 'Avenue Al Ghazali, Imm. Frej N2, Diour Jamaa, Rabat',
  },
  ar: {
    htmlLang: 'ar',
    ogLocale: 'ar_MA',
    title: 'با فارس 1957 | فطور مغربي ومقهى في الرباط، ديور الجامع',
    description:
      'فطور مغربي بلدي في الرباط منذ 1957. حرشة، رغايف، جبن، عسل، عصير برتقال وأتاي، كل يوم من السابعة صباحاً في ديور الجامع. ابتداءً من 42 درهم.',
    h1: 'فطور مغربي في الرباط، منذ 1957',
    intro:
      'با فارس محلبة ومقهى تقليدي في ديور الجامع بالرباط. منذ 1957 نقدم الفطور البلدي: حرشة ورغايف سخونين، جبن، عسل، زيتون، عصير برتقال وأتاي بالنعناع. وفي المساء، الحريرة.',
    breakfast: {
      kicker: 'من السابعة صباحاً، كل يوم',
      title: 'فطور با فارس',
      text: 'خمس وجبات فطور، تُقدَّم منذ الافتتاح. كل وجبة فيها عصير برتقال وقنينة ماء، ومشروب ساخن حسب الوجبة.',
      from: 'من',
      dh: 'درهم',
      includes: 'فيها',
    },
    faqTitle: 'أسئلة متكررة',
    faq: [
      {
        q: 'أين أتناول فطوراً مغربياً في الرباط؟',
        a: 'في با فارس، شارع الغزالي، ديور الجامع، الرباط. منذ 1957 نقدم الفطور البلدي: حرشة، رغايف، جبن، عسل، زيتون، عصير برتقال وأتاي. الوجبات ابتداءً من 42 درهم.',
      },
      {
        q: 'متى يفتح با فارس؟',
        a: 'يفتح با فارس كل يوم من السابعة صباحاً حتى الحادية عشرة ليلاً. الفطور يُقدَّم منذ الافتتاح.',
      },
      {
        q: 'كم ثمن الفطور في با فارس؟',
        a: 'وجبات الفطور من 42 إلى 55 درهم: صباح مبروك، شمالي، بربري، فاسي ووجبة با فارس. الحرشة والرغيفة متوفرة أيضاً بالوحدة ابتداءً من 9 دراهم.',
      },
      {
        q: 'هل يمكن شرب قهوة أو أتاي؟',
        a: 'نعم. أتاي مغربي بالنعناع، قهوة بالحليب، شوكولاتة ساخنة، لويزة، وعصائر طازجة (برتقال، أفوكا، بناشي بالفواكه الجافة).',
      },
      {
        q: 'ماذا يوجد في با فارس غير الفطور؟',
        a: 'الحريرة كل مساء، الرفيسة يوم الأربعاء، الكسكس يوم الجمعة. وطول النهار: رايب، ياغورت با فارس بماء الزهر، مهلبية، كريب، بسطيلة وبريوات.',
      },
    ],
    menuTitle: 'القائمة',
    addressTitle: 'العنوان',
    hoursTitle: 'أوقات العمل',
    hours: 'كل يوم، من 07:00 صباحاً إلى 23:00 ليلاً',
    address: 'شارع الغزالي، عمارة فريج رقم 2، ديور الجامع، الرباط',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    title: 'Ba Fares 1957 | Moroccan breakfast & café in Rabat, Diour Jamaa',
    description:
      'Traditional Moroccan breakfast in Rabat since 1957. Harcha, rghaif, fresh cheese, honey, fresh orange juice and mint tea, from 7am daily in Diour Jamaa. From 42 MAD.',
    h1: 'Moroccan breakfast in Rabat, since 1957',
    intro:
      'Ba Fares is a traditional dairy café (laiterie) in Diour Jamaa, Rabat. Since 1957 locals come here for a beldi breakfast: warm harcha and rghaif, fresh cheese, honey, olives, fresh orange juice and mint tea. In the evening, harira.',
    breakfast: {
      kicker: 'From 7am, every day',
      title: 'Breakfast at Ba Fares',
      text: 'Five breakfast sets, served from opening time. Every set comes with orange juice, a bottle of water and, depending on the set, a hot drink.',
      from: 'from',
      dh: 'MAD',
      includes: 'With',
    },
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'Where can I have a traditional Moroccan breakfast in Rabat?',
        a: 'At Ba Fares, Avenue Al Ghazali in Diour Jamaa, Rabat. Since 1957 it has served beldi breakfast: harcha, rghaif, fresh cheese, honey, olives, orange juice and tea. Sets start at 42 MAD.',
      },
      {
        q: 'What time does Ba Fares open?',
        a: 'Ba Fares is open every day from 7:00am to 11:00pm. Breakfast is served from opening time.',
      },
      {
        q: 'How much is breakfast at Ba Fares?',
        a: 'Breakfast sets cost 42 to 55 MAD: Sbah Mbrouk, Chamali, Berbère, Fassi and the Ba Fares set. Harcha and rghaif are also sold individually, from 9 MAD.',
      },
      {
        q: 'Can I get coffee or tea?',
        a: 'Yes. Moroccan mint tea, café crème, hot chocolate, verbena tea, and freshly made juices (orange, avocado, mixed fruit with nuts).',
      },
      {
        q: 'What else is on the menu besides breakfast?',
        a: 'Harira every evening, rfissa on Wednesdays, couscous on Fridays. All day: rayeb, Ba Fares yoghurt with orange blossom, mhalabia, crêpes, pastilla and briwat.',
      },
    ],
    menuTitle: 'Menu',
    addressTitle: 'Address',
    hoursTitle: 'Opening hours',
    hours: 'Every day, 7:00am to 11:00pm',
    address: 'Avenue Al Ghazali, Imm. Frej N2, Diour Jamaa, Rabat',
  },
};

/** Zet titel, beschrijving en canonical in de browser als de taal wisselt. */
export const applyHead = (lang: Language) => {
  if (typeof document === 'undefined') return;
  const s = SEO[lang];
  document.title = s.title;
  const set = (sel: string, attr: string, val: string) => document.querySelector(sel)?.setAttribute(attr, val);
  set('meta[name="description"]', 'content', s.description);
  set('link[rel="canonical"]', 'href', SITE_URL + LANG_PATH[lang]);
  set('meta[property="og:title"]', 'content', s.title);
  set('meta[property="og:description"]', 'content', s.description);
  set('meta[property="og:url"]', 'content', SITE_URL + LANG_PATH[lang]);
  set('meta[property="og:locale"]', 'content', s.ogLocale);
};
