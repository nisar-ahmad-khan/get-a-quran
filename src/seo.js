export const SITE_ORIGIN = 'https://getaquran.pk';

const PAGE_SLUGS = {
  home: '',
  about: 'about',
  support: 'support',
  request: 'request',
};

const PAGE_IDS = {
  '': 'home',
  about: 'about-us',
  support: 'support-mission',
  request: 'request',
};

const PAGE_METADATA = {
  en: {
    home: {
      title: 'Free Printed Quran with Urdu Translation | Get a Quran',
      description:
        'Request a free printed Quran with Urdu translation, delivered to your doorstep. Learn about the volunteer-run Get a Quran initiative.',
    },
    about: {
      title: 'About Our Free Quran Initiative | Get a Quran',
      description:
        'Learn about Get a Quran, a volunteer-led initiative delivering printed Qurans with Urdu translation at no cost.',
    },
    support: {
      title: 'Support the Free Quran Mission | Get a Quran',
      description:
        'Help fund printing, packaging, and delivery of free Qurans through the Get a Quran mission.',
    },
    request: {
      title: 'Request a Free Quran | Get a Quran',
      description:
        'Submit a request for a free printed Quran with Urdu translation through the Get a Quran initiative.',
    },
  },
  ur: {
    home: {
      title: 'اردو ترجمے کے ساتھ مفت مطبوعہ قرآن | Get a Quran',
      description:
        'اردو ترجمے کے ساتھ مطبوعہ قرآن کا مفت نسخہ گھر پر حاصل کرنے کے لیے درخواست دیں۔',
    },
    about: {
      title: 'ہمارے مفت قرآن منصوبے کے بارے میں | Get a Quran',
      description:
        'گیٹ اے قرآن کے رضاکارانہ منصوبے کے بارے میں جانیں جو اردو ترجمے کے ساتھ مطبوعہ قرآن مفت فراہم کرتا ہے۔',
    },
    support: {
      title: 'مفت قرآن مشن میں تعاون کریں | Get a Quran',
      description:
        'قرآن کی طباعت، پیکنگ اور مفت ترسیل کے لیے گیٹ اے قرآن مشن کی مدد کریں۔',
    },
    request: {
      title: 'مفت قرآن کی درخواست دیں | Get a Quran',
      description:
        'گیٹ اے قرآن کے ذریعے اردو ترجمے کے ساتھ مطبوعہ قرآن کے مفت نسخے کی درخواست دیں۔',
    },
  },
};

export const getPagePath = (page, language = 'en') => {
  const slug =
    page === 'about-us'
      ? PAGE_SLUGS.about
      : page === 'support-mission'
        ? PAGE_SLUGS.support
        : PAGE_SLUGS[page];
  const prefix = language === 'ur' ? '/ur' : '';

  if (slug === undefined) return `${prefix}/`;
  return slug ? `${prefix}/${slug}` : `${prefix}/`;
};

export const getRouteFromPath = (pathname = '/') => {
  const segments = pathname.split('/').filter(Boolean);
  const language = segments[0] === 'ur' ? 'ur' : 'en';
  const slug = segments[language === 'ur' ? 1 : 0] ?? '';

  return {
    page: PAGE_IDS[slug] ?? 'home',
    language,
  };
};

export const getPageMetadata = (page, language = 'en') => {
  const pageKey =
    page === 'about-us'
      ? 'about'
      : page === 'support-mission'
        ? 'support'
        : page;
  const englishPath = getPagePath(page, 'en');
  const urduPath = getPagePath(page, 'ur');

  return {
    ...PAGE_METADATA[language][pageKey],
    canonical: `${SITE_ORIGIN}${getPagePath(page, language)}`,
    image: `${SITE_ORIGIN}/social-preview.webp`,
    locale: language === 'ur' ? 'ur_PK' : 'en_US',
    alternates: [
      { language: 'en', href: `${SITE_ORIGIN}${englishPath}` },
      { language: 'ur', href: `${SITE_ORIGIN}${urduPath}` },
      { language: 'x-default', href: `${SITE_ORIGIN}${englishPath}` },
    ],
  };
};
