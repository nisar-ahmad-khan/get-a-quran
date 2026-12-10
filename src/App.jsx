import { useEffect, useRef, useState } from 'react';
import './App.css';
import { getPageMetadata, getPagePath, getRouteFromPath } from './seo.js';

// Vite serves files in /public directly at the root URL
const Logo = '/logo.webp';
const DonateMissionImg = '/donate-mission.webp';

const REQUEST_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScban7I3oEvk6w3csWtOsxwvoE8JpQIeZ5YQjVZLMJSnlwxZQ/viewform';

const DONOR_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSc4hPyiHbh7UCoilIfLcCs6n5A-d45UPUTLHJPoON8YUwdBJw/viewform';

const getInitialRoute = () => {
  if (typeof window === 'undefined') return { page: 'home', language: 'en' };
  return getRouteFromPath(window.location.pathname);
};

const UI_COPY = {
  en: {
    brandName: 'Get a Quran',
    brandTagline: 'Free Hardcopy Initiative',
    navHome: 'Home',
    navAbout: 'About Us',
    navDonate: 'Support Mission',
    navCta: 'Request a Quran',
    heroBadge: '100% Free Printed Mushaf • Delivered to Your Doorstep',
    heroTitleBefore: 'Receive a Printed Hardcopy of ',
    heroTitleHighlight: 'Quran Pak',
    heroTitleAfter: ' with Urdu Translation',
    heroSubtitle:
      'Whether you are beginning your study of the Holy Quran or need a clear translated copy for your home, simply click below and complete the request form. We carefully package and dispatch your physical copy at zero cost.',
    heroPrimaryCta: 'Request a Quran Now',
    heroSecondaryCta: 'Open Google Form directly',
    trustStats: [
      { value: 'Free', label: 'Book & Shipping Cost' },
      { value: 'Standard Size', label: 'One Available Size' },
      { value: 'Urdu', label: 'Translation' },
      { value: 'Free Delivery', label: 'No Shipping Cost' },
    ],
    homeOfferBadge: 'A Mushaf for your home',
    homeOfferHeading: 'A clear copy, delivered with care',
    homeOfferLead:
      'Get a standard-size printed Quran with Urdu translation, prepared with care and sent to you free of charge.',
    homeOfferPoints: [
      'Clear Arabic text with Urdu translation',
      'One standard-size edition',
      'No cost for the Quran or its delivery',
    ],
    homeProcessHeading: 'Getting your Quran is simple',
    homeProcessLead: 'A few steps are all it takes to request your free copy.',
    homeSteps: [
      {
        title: 'Send your request',
        description: 'Share your details using the Quran request form.',
      },
      {
        title: 'We prepare your copy',
        description: 'Our volunteer team arranges your Quran with care.',
      },
      {
        title: 'Receive it at home',
        description: 'Your printed copy is delivered to you free of charge.',
      },
    ],
    homeCtaHeading: 'Begin your Quran journey',
    homeCtaLead: 'Request a printed copy in just a few minutes.',
    homeAboutLink: 'Learn about our mission',
    bookTopLabel: 'The Noble Quran',
    bookTranslationLabel: 'Arabic + Urdu Translation',
    editionTitle: 'Standard-Size Quran',
    editionSize: 'Urdu translation',
    editionDescription:
      'A printed Quran with Urdu translation, available in standard size.',
    insideSampleHeader: 'Inside Page Sample • Tarjuma: Fateh Muhammad Jalandhari',
    formBadge: 'Request Form',
    formHeading: 'Enter Your Details to Receive a Quran',
    shareBtn: 'Share Form',
    copiedBtn: 'Link Copied!',
    newTabBtn: 'New Tab',
    loadingTitle: 'Loading Request Form...',
    loadingFallbackPrefix: 'Taking too long?',
    loadingFallbackLink: 'Open the form directly',
    formPrivacyNote:
      'Your information is submitted directly via our official form and used strictly for courier dispatch.',
    donateBadge: 'Sadaqah Jariyah • Support the Mission',
    donateHeading: 'Gift a Quran, Earn Perpetual Reward',
    donateLead:
      'Every hardcopy we dispatch is made possible through collective generosity. By contributing toward printing, protective packaging, or courier delivery, you help place the words of Allah into the hands of someone eager to read and understand.',
    donateHadith:
      '“When a person passes away, their deeds come to an end except for three: ongoing charity (Sadaqah Jariyah), beneficial knowledge, or a righteous child who prays for them.”',
    donateHadithRef: '— Sahih Muslim',
    donateHighlights: [
      '100% of contributions go directly toward Mushaf printing & courier dispatch',
      'Sponsor copies on behalf of yourself or loved ones as Sadaqah Jariyah',
      'Help reach students, families, and seekers in remote areas at zero cost to them',
    ],
    donatePrimaryCta: 'Complete Donor Form',
    donateSecondaryCta: 'Share This Mission',
    donateSharedMsg: 'Mission Link Copied!',
    donorFormBadge: 'Donor Form',
    donorFormHeading: 'Sponsor a Mushaf (Sadaqah Jariyah)',
    donorLoadingTitle: 'Loading Donor Form...',
    donorFormPrivacyNote:
      'Your contribution details are submitted directly via our official form so our volunteer team can confirm receipt and dispatch copies.',
    aboutBadge: 'About Us',
    aboutHeading: 'Connecting People with Divine Knowledge',
    aboutLead:
      'Get a Quran is an initiative taken by a team of volunteers. Our mission is to connect people with divine knowledge by placing clear, translated hardcopies of the Holy Quran directly into the hands of every seeker.',
    aboutPillars: [
      {
        title: 'Volunteer-Driven Team',
        description:
          'Organized and run by dedicated volunteers working together to serve seekers of truth with sincerity and care.',
      },
      {
        title: 'Divine Knowledge',
        description:
          'Helping individuals read, reflect upon, and understand the timeless guidance of the Holy Quran in a language they comprehend.',
      },
      {
        title: 'Accessible to All',
        description:
          'Removing financial and logistical barriers by packaging and delivering every Mushaf completely free of charge.',
      },
    ],
    aboutSupport: 'For assistance, call',
    footerSupport: 'Need assistance?',
    chatOnWhatsApp: 'Chat on WhatsApp',
    quickLinks: 'Quick Links',
    footerDesc:
      'Dedicated to delivering translated hardcopies of the Holy Quran to every seeker.',
    footerNote:
      'Every Mushaf is sanitized, wrapped with reverence, and shipped free of charge.',
  },
  ur: {
    brandName: 'قرآن حاصل کریں',
    brandTagline: 'مفت نسخہ قرآن مہم',
    navHome: 'صفحۂ اول',
    navAbout: 'ہمارے بارے میں',
    navDonate: 'تعاون کریں',
    navCta: 'قرآن منگوائیں',
    heroBadge: 'مکمل مفت مطبوعہ قرآن پاک • آپ کی دہلیز تک ترسیل',
    heroTitleBefore: 'اردو ترجمہ کے ساتھ ',
    heroTitleHighlight: 'قرآن پاک',
    heroTitleAfter: ' کا مطبوعہ نسخہ مفت حاصل کریں',
    heroSubtitle:
      'چاہے آپ قرآن مجید کا مطالعہ شروع کر رہے ہوں یا اپنے گھر کے لیے واضح ترجمے والا نسخہ چاہتے ہوں، نیچے کلک کریں اور درخواست فارم پُر کریں۔ ہم بغیر کسی معاوضے کے نہایت احترام کے ساتھ آپ کا نسخہ روانہ کریں گے۔',
    heroPrimaryCta: 'ابھی قرآن کی درخواست کریں',
    heroSecondaryCta: 'براہِ راست گوگل فارم کھولیں',
    trustStats: [
      { value: 'بالکل مفت', label: 'کتاب اور ترسیل کے اخراجات' },
      { value: 'معیاری سائز', label: 'صرف ایک دستیاب سائز' },
      { value: 'اردو', label: 'ترجمہ' },
      { value: 'مفت ترسیل', label: 'کوئی ترسیلی خرچ نہیں' },
    ],
    homeOfferBadge: 'آپ کے گھر کے لیے قرآن پاک',
    homeOfferHeading: 'واضح نسخہ، احترام کے ساتھ آپ تک',
    homeOfferLead:
      'اردو ترجمے کے ساتھ معیاری سائز کا مطبوعہ قرآن پاک حاصل کریں۔ ہر نسخہ توجہ سے تیار کر کے آپ کو بالکل مفت بھیجا جاتا ہے۔',
    homeOfferPoints: [
      'واضح عربی متن کے ساتھ اردو ترجمہ',
      'صرف ایک معیاری سائز میں دستیاب',
      'قرآن پاک اور ترسیل بالکل مفت',
    ],
    homeProcessHeading: 'قرآن حاصل کرنے کا آسان طریقہ',
    homeProcessLead: 'مفت نسخہ حاصل کرنے کے لیے صرف چند آسان مراحل ہیں۔',
    homeSteps: [
      {
        title: 'درخواست بھیجیں',
        description: 'قرآن کی درخواست کے فارم میں اپنی تفصیلات درج کریں۔',
      },
      {
        title: 'ہم نسخہ تیار کرتے ہیں',
        description: 'ہماری رضاکار ٹیم آپ کا نسخہ توجہ اور احترام سے تیار کرتی ہے۔',
      },
      {
        title: 'گھر پر وصول کریں',
        description: 'مطبوعہ نسخہ آپ تک بالکل مفت پہنچایا جاتا ہے۔',
      },
    ],
    homeCtaHeading: 'قرآن کے مطالعے کا آغاز کریں',
    homeCtaLead: 'چند منٹ میں اپنے مطبوعہ نسخے کی درخواست دیں۔',
    homeAboutLink: 'ہمارے مشن کے بارے میں جانیں',
    bookTopLabel: 'القرآن الحکیم',
    bookTranslationLabel: 'عربی + اردو ترجمہ',
    editionTitle: 'معیاری سائز کا قرآن پاک',
    editionSize: 'اردو ترجمہ',
    editionDescription:
      'اردو ترجمے کے ساتھ مطبوعہ قرآن پاک، صرف معیاری سائز میں دستیاب ہے۔',
    insideSampleHeader: 'اندرونی صفحے کا نمونہ • ترجمہ: فتح محمد جالندھری',
    formBadge: 'درخواست فارم',
    formHeading: 'قرآن پاک حاصل کرنے کے لیے اپنی تفصیلات درج کریں',
    shareBtn: 'فارم شیئر کریں',
    copiedBtn: 'لنک کاپی ہو گیا!',
    newTabBtn: 'نیا ٹیب',
    loadingTitle: 'درخواست فارم لوڈ ہو رہا ہے...',
    loadingFallbackPrefix: 'زیادہ وقت لگ رہا ہے؟',
    loadingFallbackLink: 'فارم براہِ راست کھولیں',
    formPrivacyNote:
      'آپ کی معلومات براہِ راست ہمارے آفیشل فارم کے ذریعے جمع ہوتی ہیں اور صرف کوریئر ترسیل کے لیے استعمال کی جاتی ہیں۔',
    donateBadge: 'صدقہ جاریہ • اس مشن کا حصہ بنیں',
    donateHeading: 'قرآن پاک کا ہدیہ دیں اور دائمی اجر پائیں',
    donateLead:
      'ہماری جانب سے بھیجا جانے والا ہر مطبوعہ نسخہ اہلِ خیر کے تعاون سے ممکن ہوتا ہے۔ طباعت، محفوظ پیکنگ اور کوریئر ترسیل میں حصہ ڈال کر آپ کلامِ الٰہی کو پڑھنے اور سمجھنے کے متلاشی افراد تک پہنچانے کا ذریعہ بن سکتے ہیں۔',
    donateHadith:
      '”جب انسان فوت ہو جاتا ہے تو اس کے اعمال کا سلسلہ منقطع ہو جاتا ہے سوائے تین چیزوں کے: صدقہ جاریہ، یا ایسا علم جس سے فائدہ اٹھایا جائے، یا نیک اولاد جو اس کے لیے دعا کرے۔“',
    donateHadithRef: '— صحیح مسلم',
    donateHighlights: [
      'آپ کا پورا تعاون براہِ راست قرآن پاک کی طباعت اور ترسیل پر خرچ ہوتا ہے',
      'اپنے یا اپنے مرحومین کے ایصالِ ثواب کے لیے صدقہ جاریہ کے طور پر نسخے ہدیہ کریں',
      'دور دراز علاقوں کے طلبہ اور خاندانوں تک مفت قرآن پہنچانے میں مدد کریں',
    ],
    donatePrimaryCta: 'عطیہ فارم پُر کریں',
    donateSecondaryCta: 'مشن شیئر کریں',
    donateSharedMsg: 'مشن کا لنک کاپی ہو گیا!',
    donorFormBadge: 'عطیات فارم',
    donorFormHeading: 'قرآن پاک کا نسخہ ہدیہ کریں (صدقہ جاریہ)',
    donorLoadingTitle: 'عطیات فارم لوڈ ہو رہا ہے...',
    donorFormPrivacyNote:
      'آپ کی تفصیلات براہِ راست ہمارے آفیشل فارم کے ذریعے جمع ہوتی ہیں تاکہ ہماری رضاکار ٹیم تصدیق کر کے آپ کی جانب سے نسخے روانہ کر سکے۔',
    aboutBadge: 'ہمارے بارے میں',
    aboutHeading: 'لوگوں کو کتاب اللہ سے جوڑنے کا مشن',
    aboutLead:
      'گیٹ اے قرآن (Get a Quran) رضاکاروں کی ایک ٹیم کی جانب سے شروع کیا گیا ایک اقدام ہے۔ ہمارا مشن لوگوں کو کتاب اللہ سے جوڑنا ہے تاکہ ہدایت اور فہم کے متلاشی ہر فرد تک ترجمہ شدہ قرآن پاک کے مطبوعہ نسخے پہنچ سکیں۔',
      aboutPillars: [
      {
        title: 'رضاکاروں کی ٹیم',
        description:
          'یہ کاوش مخلص رضاکاروں کی ایک ٹیم کے ذریعے چلائی جا رہی ہے جو خالصتاً خدمتِ دین اور خلقِ خدا کی رہنمائی کے جذبے سے سرشار ہیں۔',
      },
      {
        title: 'کتاب اللہ تک رسائی',
        description:
          'ہر انسان کو اپنی سمجھ میں آنے والی زبان میں قرآن مجید کی ابدی ہدایت پڑھنے، سمجھنے اور اس پر غور و فکر کرنے کا موقع فراہم کرنا۔',
      },
      {
        title: 'ہر فرد کے لیے مفت',
        description:
          'مالی اور ترسیلی رکاوٹوں کو ختم کرتے ہوئے ہر مصحف کو نہایت ادب کے ساتھ پیک کر کے بالکل مفت آپ تک پہنچایا جاتا ہے۔',
      },
    ],
    aboutSupport: 'مدد کے لیے کال کریں',
    footerSupport: 'مدد کی ضرورت ہو تو',
    chatOnWhatsApp: 'واٹس ایپ پر چیٹ کریں',
    quickLinks: 'فوری لنکس',
    footerDesc:
      'ہر طالبِ علم اور متلاشیِ حق تک ترجمہ شدہ قرآن پاک کے مطبوعہ نسخے پہنچانے کے لیے وقف۔',
    footerNote:
      'ہر مصحف کو نہایت ادب و احترام سے پیک کر کے بالکل مفت ارسال کیا جاتا ہے۔',
  },
};

export const GetAQuran = ({ initialPage, initialLang } = {}) => {
  const donorFormCardRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(
    () => initialPage ?? getInitialRoute().page,
  );
  const [uiLang, setUiLang] = useState(
    () => initialLang ?? getInitialRoute().language,
  );
  const [formLang, setFormLang] = useState(
    () => initialLang ?? getInitialRoute().language,
  );

  const [isFormLoading, setIsFormLoading] = useState(true);
  const [isDonorFormLoading, setIsDonorFormLoading] = useState(true);
  const [highlightForm, setHighlightForm] = useState(false);
  const [highlightDonorForm, setHighlightDonorForm] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedDonorLink, setCopiedDonorLink] = useState(false);
  const [copiedMissionLink, setCopiedMissionLink] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const metadata = getPageMetadata(currentPage, uiLang);
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiLang === 'ur' ? 'rtl' : 'ltr';
    document.title = metadata.title;

    const setMetaContent = (selector, content) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute('content', content);
    };

    setMetaContent('meta[name="description"]', metadata.description);
    setMetaContent('meta[property="og:title"]', metadata.title);
    setMetaContent('meta[property="og:description"]', metadata.description);
    setMetaContent('meta[property="og:url"]', metadata.canonical);
    setMetaContent('meta[property="og:locale"]', metadata.locale);
    setMetaContent('meta[property="og:image"]', metadata.image);
    setMetaContent('meta[name="twitter:title"]', metadata.title);
    setMetaContent('meta[name="twitter:description"]', metadata.description);
    setMetaContent('meta[name="twitter:image"]', metadata.image);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', metadata.canonical);

    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((element) => element.remove());
    metadata.alternates.forEach(({ language, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = language;
      link.href = href;
      document.head.append(link);
    });
  }, [currentPage, uiLang]);

  useEffect(() => {
    if (currentPage !== 'request' || !isFormLoading) return undefined;
    const timeoutId = window.setTimeout(() => setIsFormLoading(false), 10000);
    return () => window.clearTimeout(timeoutId);
  }, [currentPage, formLang, isFormLoading]);

  useEffect(() => {
    if (currentPage !== 'support-mission' || !isDonorFormLoading) return undefined;
    const timeoutId = window.setTimeout(() => setIsDonorFormLoading(false), 10000);
    return () => window.clearTimeout(timeoutId);
  }, [currentPage, formLang, isDonorFormLoading]);

  useEffect(() => {
    const syncPageWithPath = () => {
      const route = getRouteFromPath(window.location.pathname);
      setCurrentPage(route.page);
      setUiLang(route.language);
      setFormLang(route.language);
    };
    window.addEventListener('popstate', syncPageWithPath);
    return () => {
      window.removeEventListener('popstate', syncPageWithPath);
    };
  }, []);

  const isUrdu = uiLang === 'ur';
  const t = UI_COPY[uiLang];
  const requestFormViewUrl = `${REQUEST_FORM_VIEW_URL}?hl=${formLang}`;
  const requestFormEmbedUrl = `${REQUEST_FORM_VIEW_URL}?embedded=true&hl=${formLang}`;
  const donorFormViewUrl = `${DONOR_FORM_VIEW_URL}?hl=${formLang}`;
  const donorFormEmbedUrl = `${DONOR_FORM_VIEW_URL}?embedded=true&hl=${formLang}`;

  const changeLanguage = (language) => {
    if (language === uiLang) return;
    setUiLang(language);
    setFormLang(language);
    if (currentPage === 'request') setIsFormLoading(true);
    if (currentPage === 'support-mission') setIsDonorFormLoading(true);
    window.history.pushState(null, '', getPagePath(currentPage, language));
  };

  const navigateToPage = (page) => {
    setMobileMenuOpen(false);
    setCurrentPage(page);
    const nextPath = getPagePath(page, uiLang);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToRequestForm = () => {
    navigateToPage('request');
    setHighlightForm(true);
    setTimeout(() => setHighlightForm(false), 1600);
  };

  const scrollToDonorForm = () => {
    setMobileMenuOpen(false);
    donorFormCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlightDonorForm(true);
    setTimeout(() => setHighlightDonorForm(false), 1600);
  };

  const handleCopyFormLink = async () => {
    try {
      await navigator.clipboard.writeText(requestFormViewUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      window.open(requestFormViewUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyDonorFormLink = async () => {
    try {
      await navigator.clipboard.writeText(donorFormViewUrl);
      setCopiedDonorLink(true);
      setTimeout(() => setCopiedDonorLink(false), 2200);
    } catch {
      window.open(donorFormViewUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleShareMission = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : DONOR_FORM_VIEW_URL;
    try {
      if (navigator.share) {
        await navigator.share({
          title: t.brandName,
          text: t.donateHeading,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopiedMissionLink(true);
      setTimeout(() => setCopiedMissionLink(false), 2200);
    } catch {
      // User dismissed share sheet or clipboard unavailable
    }
  };

  return (
    <div
      dir={isUrdu ? 'rtl' : 'ltr'}
      className={`min-h-screen overflow-x-hidden bg-[#071f15] text-[#FAF7F0] selection:bg-[#b08b4f] selection:text-white ${
        isUrdu
          ? "font-['Noto_Nastaliq_Urdu','Amiri',serif]"
          : "font-['Plus_Jakarta_Sans',sans-serif]"
      }`}
    >
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#d4af6a]/25 bg-[#071f15]/95 backdrop-blur-md">
        <div dir="ltr" className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
          {/* Brand Logo + Title */}
          <a
            href={getPagePath('home', uiLang)}
            onClick={(event) => {
              event.preventDefault();
              navigateToPage('home');
            }}
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <div className="flex h-12 w-36 shrink-0 items-center justify-start bg-transparent sm:h-14 sm:w-40">
              <img
                src={Logo}
                alt={t.brandName}
                className="h-full w-full object-contain object-left"
              />
            </div>
            <span className="sr-only">{t.brandName}</span>
          </a>

          {/* Navigation Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <a
              href={getPagePath('support-mission', uiLang)}
              onClick={(event) => {
                event.preventDefault();
                navigateToPage('support-mission');
              }}
              className={`hidden items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-semibold text-[#d8e2d5] shadow-sm transition-colors hover:border-[#d4af6a]/50 hover:bg-white/10 hover:text-amber-200 md:inline-flex ${
                isUrdu ? 'text-sm leading-normal' : 'text-sm'
              }`}
            >
              {t.navDonate}
            </a>

            <a
              href={getPagePath('about-us', uiLang)}
              onClick={(event) => {
                event.preventDefault();
                navigateToPage('about-us');
              }}
              className={`hidden items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-semibold text-[#d8e2d5] shadow-sm transition-colors hover:border-[#d4af6a]/50 hover:bg-white/10 hover:text-amber-200 md:inline-flex ${
                isUrdu ? 'text-sm leading-normal' : 'text-sm'
              }`}
            >
              {t.navAbout}
            </a>

            {/* Language Switcher Pill */}
            <div
              role="group"
              aria-label="Language selector"
              dir="ltr"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 p-0.5 sm:p-1"
            >
              <button
                type="button"
                onClick={() => changeLanguage('en')}
                aria-pressed={uiLang === 'en'}
                className={`rounded-lg px-2.5 py-1 font-['Plus_Jakarta_Sans',sans-serif] text-[11px] font-semibold transition-all sm:px-3 sm:text-xs ${
                  uiLang === 'en'
                    ? 'bg-[#b08b4f] text-white shadow-sm'
                    : 'text-[#d8e2d5] hover:text-[#FAF7F0]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => changeLanguage('ur')}
                aria-pressed={uiLang === 'ur'}
                className={`rounded-lg px-2.5 py-1 font-['Amiri',serif] text-xs font-bold leading-none transition-all sm:px-3 sm:text-sm ${
                  uiLang === 'ur'
                    ? 'bg-[#b08b4f] text-white shadow-sm'
                    : 'text-[#d8e2d5] hover:text-[#FAF7F0]'
                }`}
              >
                اردو
              </button>
            </div>

            {/* Desktop / Tablet Primary CTA */}
            {/* <button
              type="button"
              onClick={scrollToRequestForm}
              className={`hidden items-center gap-2 rounded-full bg-[#134E3A] px-4 py-2.5 font-semibold text-[#FAF7F0] shadow-sm transition-all hover:bg-[#9b7a44] hover:shadow focus:outline-none focus:ring-2 focus:ring-[#B68635] focus:ring-offset-2 focus:ring-offset-[#FAF7F0] sm:inline-flex sm:px-5 ${
                isUrdu ? 'text-sm leading-normal' : 'text-sm'
              }`}
            >
              <span>{t.navCta}</span>
              <svg
                className="h-4 w-4 shrink-0 text-[#E6C786]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button> */}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FAF7F0] transition-colors hover:bg-white/10 sm:hidden"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#0a2a1c] px-4 py-4 shadow-md sm:hidden">
            <div className="flex flex-col gap-2.5">
              <a
                href={getPagePath('support-mission', uiLang)}
                onClick={(event) => {
                  event.preventDefault();
                  navigateToPage('support-mission');
                }}
                className={`rounded-xl px-3 py-2 font-semibold text-[#FAF7F0] transition-colors hover:bg-white/5 ${
                  isUrdu ? 'text-sm leading-loose' : 'text-sm'
                }`}
              >
                {t.navDonate}
              </a>
              <a
                href={getPagePath('about-us', uiLang)}
                onClick={(event) => {
                  event.preventDefault();
                  navigateToPage('about-us');
                }}
                className={`rounded-xl px-3 py-2 font-semibold text-[#FAF7F0] transition-colors hover:bg-white/5 ${
                  isUrdu ? 'text-sm leading-loose' : 'text-sm'
                }`}
              >
                {t.navAbout}
              </a>
              <a
                href={getPagePath('home', uiLang)}
                onClick={(event) => {
                  event.preventDefault();
                  navigateToPage('home');
                }}
                className={`rounded-xl px-3 py-2 font-semibold text-[#FAF7F0] transition-colors hover:bg-white/5 ${
                  isUrdu ? 'text-sm leading-loose' : 'text-sm'
                }`}
              >
                {t.navHome}
              </a>
              {/* <button
                type="button"
                onClick={scrollToRequestForm}
                className={`mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#134E3A] px-5 py-3 font-semibold text-[#FAF7F0] shadow-sm ${
                  isUrdu ? 'text-sm leading-normal' : 'text-sm'
                }`}
              >
                <span>{t.navCta}</span>
                <svg
                  className="h-4 w-4 shrink-0 text-[#E6C786]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button> */}
            </div>
          </div>
        )}
      </header>

      {currentPage === 'home' && (
        <main>
      {/* Hero Section */}
      <section
        id="top"
        className="hero-sandstorm relative overflow-hidden border-b border-white/10 bg-[#071f15] py-14 text-[#FAF7F0] sm:py-20 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="gq-hero-glow absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-[#b08b4f]/25 blur-3xl" />
          <span className="gq-hero-twinkle absolute left-[10%] top-[20%] h-1.5 w-1.5 rounded-full bg-amber-200" style={{ animationDelay: '0s' }} />
          <span className="gq-hero-twinkle absolute left-[22%] top-[64%] h-1 w-1 rounded-full bg-amber-100" style={{ animationDelay: '0.7s' }} />
          <span className="gq-hero-twinkle absolute right-[14%] top-[16%] h-1.5 w-1.5 rounded-full bg-amber-200" style={{ animationDelay: '1.2s' }} />
          <span className="gq-hero-twinkle absolute right-[26%] top-[68%] h-1 w-1 rounded-full bg-amber-100" style={{ animationDelay: '1.8s' }} />
          <span className="gq-hero-twinkle absolute left-[46%] top-[10%] h-1 w-1 rounded-full bg-amber-100" style={{ animationDelay: '2.3s' }} />
          <svg className="gq-hero-float absolute -right-4 top-6 h-36 w-36 text-[#d4af6a]/25 sm:right-8 sm:h-52 sm:w-52" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
          <svg className="gq-hero-float absolute -left-6 bottom-4 h-24 w-24 text-[#d4af6a]/15 sm:h-32 sm:w-32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ animationDelay: '1.5s' }}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1
            className={`gq-hero-fade-up gq-delay-3 font-bold text-[#FAF7F0] ${
              isUrdu
                ? 'text-2xl leading-[2.15] sm:text-4xl sm:leading-[2.1] lg:text-5xl lg:leading-[2.1]'
                : "font-['Lora',serif] text-[28px] leading-[1.25] tracking-tight sm:text-4xl lg:text-[52px]"
            }`}
          >
            {t.heroTitleBefore}
            <span className="gq-hero-shimmer">{t.heroTitleHighlight}</span>
            {t.heroTitleAfter}
          </h1>

          <p
            className={`gq-hero-fade-up gq-delay-4 mx-auto mt-4 max-w-2xl text-[#d8e2d5] sm:mt-6 ${
              isUrdu
                ? 'text-sm leading-[2.2] sm:text-lg sm:leading-[2.2]'
                : 'text-sm leading-relaxed sm:text-lg'
            }`}
          >
            {t.heroSubtitle}
          </p>

          <div className="gq-hero-fade-up gq-delay-5 mt-7 flex flex-col items-center justify-center gap-3.5 sm:mt-9 sm:flex-row sm:gap-4">
            <a
              href={getPagePath('request', uiLang)}
              onClick={(event) => {
                event.preventDefault();
                scrollToRequestForm();
              }}
              className={`min-h-[48px] w-full rounded-xl bg-[#b08b4f] px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-900/30 transition-all hover:-translate-y-0.5 hover:bg-[#9b7a44] hover:shadow-xl sm:w-auto sm:px-8 sm:py-4 ${
                isUrdu ? 'text-base leading-relaxed' : 'text-sm sm:text-base'
              }`}
            >
              {t.heroPrimaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* <section className="border-b border-white/10 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
          <div>
            <p
              className={`mb-3 font-semibold text-amber-200 ${
                isUrdu ? 'text-sm leading-loose' : 'text-xs uppercase tracking-widest'
              }`}
            >
              {t.homeOfferBadge}
            </p>
            <h2
              className={`font-bold text-[#FAF7F0] ${
                isUrdu
                  ? 'text-2xl leading-[2.1] sm:text-3xl'
                  : "font-['Lora',serif] text-2xl tracking-tight sm:text-3xl"
              }`}
            >
              {t.homeOfferHeading}
            </h2>
            <p
              className={`mt-4 text-[#d8e2d5] ${
                isUrdu ? 'text-sm leading-[2.2] sm:text-base' : 'text-sm leading-relaxed sm:text-base'
              }`}
            >
              {t.homeOfferLead}
            </p>
            <ul className="mt-5 space-y-3">
              {t.homeOfferPoints.map((point) => (
                <li
                  key={point}
                  className={`flex items-start gap-3 text-[#d8e2d5] ${
                    isUrdu ? 'text-sm leading-[2.1]' : 'text-sm'
                  }`}
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#b08b4f] text-white">
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={scrollToRequestForm}
              className={`mt-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#134E3A] px-6 py-3 font-semibold text-[#FAF7F0] shadow-sm transition-colors hover:bg-[#9b7a44] ${
                isUrdu ? 'text-sm leading-loose' : 'text-sm'
              }`}
            >
              {t.heroPrimaryCta}
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="relative w-40 shrink-0 rounded-r-2xl rounded-l-md border-2 border-[#B68635] bg-gradient-to-br from-[#165943] via-[#134E3A] to-[#0B3124] p-3.5 text-center text-[#FAF7F0] shadow-xl sm:w-44">
                <div className="absolute inset-y-0 left-0 w-2.5 border-r border-[#B68635]/50 bg-[#0A291E]" />
                <div className="rounded-lg border border-[#B68635]/70 p-3">
                  <p
                    className={`text-[#E6C786] ${
                      isUrdu ? 'text-xs leading-relaxed' : 'text-[9px] uppercase tracking-[0.2em]'
                    }`}
                  >
                    {t.bookTopLabel}
                  </p>
                  <p
                    dir="rtl"
                    className="my-3 font-['Amiri',serif] text-2xl font-bold text-[#F3D999]"
                  >
                    القرآن الکریم
                  </p>
                  <div className="mx-auto my-2 h-px w-10 bg-[#B68635]" />
                  <p
                    className={`mt-2 font-medium text-[#E7E5E4] ${
                      isUrdu ? 'text-xs leading-loose' : 'text-[11px]'
                    }`}
                  >
                    {t.bookTranslationLabel}
                  </p>
                </div>
              </div>
              <div className="text-center sm:text-start">
                <h3
                  className={`font-bold text-[#FAF7F0] ${
                    isUrdu ? 'text-base leading-loose' : "font-['Lora',serif] text-lg"
                  }`}
                >
                  {t.editionTitle}
                </h3>
                <p
                  className={`mt-2 font-semibold text-[#FAF7F0] ${
                    isUrdu ? 'text-xs leading-loose' : 'text-xs'
                  }`}
                >
                  {t.editionSize}
                </p>
                <p
                  className={`mt-3 text-[#d8e2d5] ${
                    isUrdu ? 'text-sm leading-[2.1]' : 'text-sm leading-relaxed'
                  }`}
                >
                  {t.editionDescription}
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0e3d2a] p-4 text-center">
              <p
                className={`mb-1 font-semibold text-amber-200 ${
                  isUrdu ? 'text-xs leading-loose' : 'text-[10px] uppercase tracking-wider'
                }`}
              >
                {t.insideSampleHeader}
              </p>
              <p dir="rtl" className="font-['Amiri',serif] text-xl leading-loose text-[#FAF7F0]">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾
              </p>
              <p dir="rtl" className="font-['Amiri',serif] text-sm leading-loose text-[#d8e2d5]">
                شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے
              </p>
            </div>
          </div>
        </div>
      </section> */}

      <section className="bg-[#071f15] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className={`font-bold text-[#FAF7F0] ${
                isUrdu
                  ? 'text-2xl leading-[2.1] sm:text-3xl'
                  : "font-['Lora',serif] text-2xl tracking-tight sm:text-3xl"
              }`}
            >
              {t.homeProcessHeading}
            </h2>
            <p
              className={`mt-3 text-[#d8e2d5] ${
                isUrdu ? 'text-sm leading-[2.1]' : 'text-sm leading-relaxed sm:text-base'
              }`}
            >
              {t.homeProcessLead}
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3 md:gap-6">
            {t.homeSteps.map((step, index) => (
              <article
                key={step.title}
                className="gold-card overflow-hidden rounded-2xl border border-white/10 bg-[#0e3d2a] p-5 shadow-sm sm:p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b08b4f] font-['Lora',serif] text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3
                  className={`mt-4 font-bold text-[#FAF7F0] ${
                    isUrdu ? 'text-base leading-loose' : "font-['Lora',serif] text-lg"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-[#d8e2d5] ${
                    isUrdu ? 'text-sm leading-[2.1]' : 'text-sm leading-relaxed'
                  }`}
                >
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

        </main>
      )}

      {/* Main Request Section: Mushaf Card + Embedded Quran Request Form */}
      {currentPage === 'request' && (
        <main
        id="request-form"
        className="mx-auto max-w-6xl scroll-mt-16 px-4 py-10 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex justify-center items-center gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Mushaf Visual & Inside Script Sample */}
        

          {/* Right Column: Integrated Request Google Form Card */}
          <div className="lg:col-span-7">
            <div
              className={`gold-card overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-500 ${
                highlightForm
                  ? 'border-[#b08b4f] ring-4 ring-[#b08b4f]/20'
                  : 'border-white/10'
              }`}
            >
              {/* Emerald & Gold Header Bar */}
              <div className="border-b border-white/10 bg-[#0c3524] px-4 py-4 text-[#FAF7F0] sm:px-8 sm:py-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span
                      className={`font-bold text-[#E6C786] ${
                        isUrdu ? 'text-xs leading-loose' : 'text-[11px] uppercase tracking-widest'
                      }`}
                    >
                      {t.formBadge}
                    </span>
                    <h1
                      className={`mt-0.5 font-bold ${
                        isUrdu
                          ? 'text-base leading-loose sm:text-xl'
                          : "font-['Lora',serif] text-lg sm:text-2xl"
                      }`}
                    >
                      {t.formHeading}
                    </h1>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyFormLink}
                      className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E6C786]/40 bg-[#0E3B2C] px-3.5 py-1.5 font-semibold text-[#FAF7F0] transition-colors hover:border-[#E6C786] hover:bg-[#0A291E] sm:min-h-0 sm:flex-initial ${
                        isUrdu ? 'text-xs leading-relaxed' : 'text-xs'
                      }`}
                    >
                      <span>{copiedLink ? t.copiedBtn : t.shareBtn}</span>
                    </button>

                    <a
                      href={requestFormViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#b08b4f] px-3.5 py-1.5 font-bold text-white transition-colors hover:bg-[#9b7a44] sm:min-h-0 sm:flex-initial ${
                        isUrdu ? 'text-xs leading-relaxed' : 'text-xs'
                      }`}
                    >
                      <span>{t.newTabBtn}</span>
                      <svg
                        className="h-3.5 w-3.5 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 3h7m0 0v7m0-7L10 14M5 7v11a1 1 0 001 1h11"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Google Form Container */}
              <div className="relative bg-white">
                {isFormLoading && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#071f15]/95 p-6 text-center sm:p-8">
                    <div className="h-9 w-9 animate-spin rounded-full border-4 border-white/15 border-t-amber-200" />
                    <p
                      className={`mt-4 font-semibold text-[#FAF7F0] ${
                        isUrdu ? 'text-base leading-loose' : "font-['Lora',serif] text-base"
                      }`}
                    >
                      {t.loadingTitle}
                    </p>
                    <p
                      className={`mt-1 text-[#d8e2d5] ${
                        isUrdu ? 'text-xs leading-loose' : 'text-xs'
                      }`}
                    >
                      {t.loadingFallbackPrefix}{' '}
                      <a
                        href={requestFormViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-amber-200 underline"
                      >
                        {t.loadingFallbackLink}
                      </a>
                    </p>
                  </div>
                )}

                <iframe
                  key={formLang}
                  src={requestFormEmbedUrl}
                  title="Get a Quran Request Form"
                  onLoad={() => setIsFormLoading(false)}
                  className="h-[980px] w-full border-0 sm:h-[880px] lg:h-[840px]"
                  loading="lazy"
                >
                  Loading…
                </iframe>
              </div>

              {/* Footer Note inside Form Card */}
              <div
                className={`border-t border-white/10 bg-[#0a2a1c] px-4 py-3.5 text-center text-[#a8bfae] sm:px-6 sm:py-4 ${
                  isUrdu ? 'text-xs leading-loose' : 'text-xs'
                }`}
              >
                {t.formPrivacyNote}
              </div>
            </div>
          </div>
        </div>
        </main>
      )}

      {/* Support the Mission / Sadaqah Jariyah + Integrated Donor Form */}
      {currentPage === 'support-mission' && (
        <main>
        <section
        id="support-mission"
        className="scroll-mt-16 border-t border-[#d4af6a]/20 bg-[#0a2a1c] py-12 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Column: Illustration + Sadaqah Jariyah Message */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="gold-card overflow-hidden rounded-3xl border border-white/10 bg-[#0e3d2a] shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#134E3A]">
                  <img
                    src={DonateMissionImg}
                    alt={t.donateHeading}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="p-5 sm:p-7">
                  <div
                    className={`mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/40 bg-white/5 px-3.5 py-1.5 font-semibold text-amber-200 ${
                      isUrdu
                        ? 'text-xs leading-loose sm:text-sm'
                        : 'text-[11px] uppercase tracking-widest'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-amber-200" />
                    <span>{t.donateBadge}</span>
                  </div>

                  <h1
                    className={`font-bold text-[#FAF7F0] ${
                      isUrdu
                        ? 'text-xl leading-[2.1] sm:text-2xl sm:leading-[2.1]'
                        : "font-['Lora',serif] text-2xl tracking-tight sm:text-3xl"
                    }`}
                  >
                    {t.donateHeading}
                  </h1>

                  <p
                    className={`mt-3 text-[#d8e2d5] ${
                      isUrdu
                        ? 'text-sm leading-[2.2]'
                        : 'text-xs leading-relaxed sm:text-sm'
                    }`}
                  >
                    {t.donateLead}
                  </p>

                  {/* Hadith Quote Box */}
                  <blockquote className="mt-4 rounded-2xl border-s-4 border-[#b08b4f]/60 bg-white/5 p-3.5 sm:p-4">
                    <p
                      className={`italic text-[#FAF7F0] ${
                        isUrdu ? 'text-xs leading-[2.1] sm:text-sm' : 'text-xs leading-relaxed'
                      }`}
                    >
                      {t.donateHadith}
                    </p>
                    <footer
                      className={`mt-1.5 font-semibold text-amber-200 ${
                        isUrdu ? 'text-xs leading-loose' : 'text-[11px]'
                      }`}
                    >
                      {t.donateHadithRef}
                    </footer>
                  </blockquote>

                  {/* Impact Bullets */}
                  <ul className="mt-4 space-y-2.5">
                    {t.donateHighlights.map((item, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2.5 text-[#d8e2d5] ${
                          isUrdu ? 'text-xs leading-[2.1] sm:text-sm' : 'text-xs sm:text-sm'
                        }`}
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#b08b4f] text-white">
                          <svg
                            className="h-2.5 w-2.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Mobile / Quick Action Buttons */}
                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={scrollToDonorForm}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#b08b4f] px-5 py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-[#9b7a44] lg:hidden ${
                        isUrdu ? 'text-xs leading-relaxed' : 'text-xs sm:text-sm'
                      }`}
                    >
                      <span>{t.donatePrimaryCta}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleShareMission}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 font-semibold text-[#FAF7F0] transition-colors hover:bg-white/10 ${
                        isUrdu ? 'text-xs leading-relaxed' : 'text-xs sm:text-sm'
                      }`}
                    >
                      <span>{copiedMissionLink ? t.donateSharedMsg : t.donateSecondaryCta}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Integrated Donor Google Form Card */}
            <div ref={donorFormCardRef} className="scroll-mt-20 lg:col-span-7">
              <div
                className={`gold-card overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-500 ${
                  highlightDonorForm
                    ? 'border-[#b08b4f] ring-4 ring-[#b08b4f]/20'
                    : 'border-white/10'
                }`}
              >
                {/* Emerald & Gold Header Bar */}
                <div className="border-b border-white/10 bg-[#0c3524] px-4 py-4 text-[#FAF7F0] sm:px-8 sm:py-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span
                        className={`font-bold text-[#E6C786] ${
                          isUrdu ? 'text-xs leading-loose' : 'text-[11px] uppercase tracking-widest'
                        }`}
                      >
                        {t.donorFormBadge}
                      </span>
                      <h3
                        className={`mt-0.5 font-bold ${
                          isUrdu
                            ? 'text-base leading-loose sm:text-xl'
                            : "font-['Lora',serif] text-lg sm:text-2xl"
                        }`}
                      >
                        {t.donorFormHeading}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyDonorFormLink}
                        className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E6C786]/40 bg-[#0E3B2C] px-3.5 py-1.5 font-semibold text-[#FAF7F0] transition-colors hover:border-[#E6C786] hover:bg-[#0A291E] sm:min-h-0 sm:flex-initial ${
                          isUrdu ? 'text-xs leading-relaxed' : 'text-xs'
                        }`}
                      >
                        <span>{copiedDonorLink ? t.copiedBtn : t.shareBtn}</span>
                      </button>

                      <a
                        href={donorFormViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#b08b4f] px-3.5 py-1.5 font-bold text-white transition-colors hover:bg-[#9b7a44] sm:min-h-0 sm:flex-initial ${
                          isUrdu ? 'text-xs leading-relaxed' : 'text-xs'
                        }`}
                      >
                        <span>{t.newTabBtn}</span>
                        <svg
                          className="h-3.5 w-3.5 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M14 3h7m0 0v7m0-7L10 14M5 7v11a1 1 0 001 1h11"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Embedded Donor Google Form Container */}
                <div className="relative bg-white">
                  {isDonorFormLoading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#071f15]/95 p-6 text-center sm:p-8">
                      <div className="h-9 w-9 animate-spin rounded-full border-4 border-white/15 border-t-amber-200" />
                      <p
                        className={`mt-4 font-semibold text-[#FAF7F0] ${
                          isUrdu ? 'text-base leading-loose' : "font-['Lora',serif] text-base"
                        }`}
                      >
                        {t.donorLoadingTitle}
                      </p>
                      <p
                        className={`mt-1 text-[#d8e2d5] ${
                          isUrdu ? 'text-xs leading-loose' : 'text-xs'
                        }`}
                      >
                        {t.loadingFallbackPrefix}{' '}
                        <a
                          href={donorFormViewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-amber-200 underline"
                        >
                          {t.loadingFallbackLink}
                        </a>
                      </p>
                    </div>
                  )}

                  <iframe
                    key={formLang}
                    src={donorFormEmbedUrl}
                    title="Get a Quran Donor Form"
                    onLoad={() => setIsDonorFormLoading(false)}
                    className="h-[1160px] w-full border-0 sm:h-[1110px] lg:h-[1090px]"
                    loading="lazy"
                  >
                    Loading…
                  </iframe>
                </div>

                {/* Footer Note inside Donor Form Card */}
                <div
                  className={`border-t border-white/10 bg-[#0a2a1c] px-4 py-3.5 text-center text-[#a8bfae] sm:px-6 sm:py-4 ${
                    isUrdu ? 'text-xs leading-loose' : 'text-xs'
                  }`}
                >
                  {t.donorFormPrivacyNote}
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>
        </main>
      )}

      {/* About Us Section */}
      {currentPage === 'about-us' && (
        <main>
        <section
        id="about-us"
        className="scroll-mt-16 border-t border-[#d4af6a]/20 bg-gradient-to-b from-[#071f15] to-[#0a2a1c] py-12 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Full Brand Crest Medallion */}
            <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border-2 border-[#d4af6a]/50 bg-white/5 p-1.5 shadow-md sm:h-28 sm:w-28">
              <img
                src={Logo}
                alt={t.brandName}
                className="h-full w-full rounded-2xl object-contain"
              />
            </div>

            <div
              className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/40 bg-white/5 px-4 py-1.5 font-semibold text-amber-200 ${
                isUrdu ? 'text-sm leading-loose' : 'text-xs uppercase tracking-widest'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#B68635]" />
              <span>{t.aboutBadge}</span>
            </div>

            <h1
              className={`font-bold text-[#FAF7F0] ${
                isUrdu
                  ? 'text-2xl leading-[2.1] sm:text-3xl sm:leading-[2.1]'
                  : "font-['Lora',serif] text-2xl tracking-tight sm:text-4xl"
              }`}
            >
              {t.aboutHeading}
            </h1>

            <p
              className={`mt-4 text-[#d8e2d5] sm:mt-5 ${
                isUrdu
                  ? 'text-sm leading-[2.2] sm:text-lg sm:leading-[2.2]'
                  : 'text-sm leading-relaxed sm:text-lg'
              }`}
            >
              {t.aboutLead}
            </p>

            <p
              className={`mt-5 text-[#d8e2d5] ${
                isUrdu ? 'text-sm leading-loose' : 'text-sm'
              }`}
            >
              {t.aboutSupport}:{' '}
              <a
                href="tel:+923092919377"
                className="font-bold text-amber-200 underline decoration-[#d4af6a]/60 underline-offset-4 transition-colors hover:text-[#f3d9a4]"
                dir="ltr"
              >
                03092919377
              </a>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
            {t.aboutPillars.map((pillar, index) => (
              <div
                key={index}
                className="gold-card overflow-hidden rounded-2xl border border-white/10 bg-[#0e3d2a] p-5 shadow-sm transition-colors hover:border-[#d4af6a]/50 sm:p-6"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#b08b4f] text-white sm:mb-4">
                  {index === 0 && (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                      />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                      />
                    </svg>
                  )}
                </div>

                <h3
                  className={`font-bold text-[#FAF7F0] ${
                    isUrdu ? 'text-base leading-loose' : "font-['Lora',serif] text-base sm:text-lg"
                  }`}
                >
                  {pillar.title}
                </h3>
                <p
                  className={`mt-2 text-[#d8e2d5] ${
                    isUrdu ? 'text-sm leading-[2.1]' : 'text-xs leading-relaxed sm:text-sm'
                  }`}
                >
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        </section>
        </main>
      )}

      {/* Unified Footer */}
      <footer className="border-t border-[#d4af6a]/25 bg-[#071f15] text-[#FAF7F0]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {/* Help CTA band */}
          <div className="flex flex-col gap-4 rounded-3xl border border-[#d4af6a]/30 bg-gradient-to-r from-[#0c3524] to-[#0e3d2a] p-5 text-start shadow-lg sm:p-8 md:flex-row md:items-center md:justify-between md:gap-6">
            <div>
              <h2
                className={`font-bold text-[#FAF7F0] ${
                  isUrdu
                    ? 'text-2xl leading-[2.1] sm:text-3xl'
                    : "font-['Lora',serif] text-xl tracking-tight sm:text-2xl lg:text-3xl"
                }`}
              >
                {t.footerSupport}
              </h2>
              <p
                className={`mt-2 text-[#d8e2d5] ${
                  isUrdu ? 'text-sm leading-[2.1]' : 'text-sm sm:text-base'
                }`}
              >
                {t.aboutSupport}:{' '}
                <a
                  href="tel:+923092919377"
                  dir="ltr"
                  className="font-semibold text-amber-200 underline decoration-[#d4af6a]/60 underline-offset-4 transition-colors hover:text-[#f3d9a4]"
                >
                  03092919377
                </a>
              </p>
            </div>
            <a
              href="https://wa.me/923092919377"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.footerSupport} on WhatsApp`}
              className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#b08b4f] px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-900/30 transition-all hover:-translate-y-0.5 hover:bg-[#9b7a44] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 md:w-auto md:shrink-0 ${
                isUrdu ? 'text-base leading-relaxed' : 'text-sm sm:text-base'
              }`}
            >
              <svg
                className="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.064 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.711.226 1.358.194 1.87.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.89-9.884a9.82 9.82 0 0 1 6.988 2.898 9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.438 9.884-9.888 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89c0 2.096.547 4.143 1.588 5.946L.057 24l6.304-1.654a11.89 11.89 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.334 11.893-11.89a11.82 11.82 0 0 0-3.478-8.416z" />
              </svg>
              <span>{t.chatOnWhatsApp}</span>
            </a>
          </div>

          {/* Main footer grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 text-start lg:mt-10 lg:grid-cols-3 lg:gap-10">
            {/* Brand */}
            <div className="flex flex-col items-start">
              <div className="flex h-14 w-44 items-center justify-start bg-transparent">
                <img
                  src={Logo}
                  alt={t.brandName}
                  className="h-full w-full object-contain object-left"
                />
              </div>
              <p
                className={`mt-3 font-semibold text-amber-200 ${
                  isUrdu ? 'text-sm leading-loose' : 'text-sm'
                }`}
              >
                {t.brandTagline}
              </p>
              <p
                className={`mt-2 text-[#d8e2d5] ${
                  isUrdu ? 'text-sm leading-[2.1]' : 'text-sm leading-relaxed'
                }`}
              >
                {t.footerDesc}
              </p>
            </div>

            {/* Quick links */}
            <nav aria-label={t.quickLinks}>
              <h3
                className={`font-bold text-[#FAF7F0] ${
                  isUrdu
                    ? 'text-base leading-loose'
                    : "font-['Lora',serif] text-base"
                }`}
              >
                {t.quickLinks}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
                <li>
                  <a
                    href={getPagePath('home', uiLang)}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToPage('home');
                    }}
                    className={`text-[#d8e2d5] transition-colors hover:text-amber-200 ${
                      isUrdu ? 'text-sm leading-loose' : 'text-sm'
                    }`}
                  >
                    {t.navHome}
                  </a>
                </li>
                <li>
                  <a
                    href={getPagePath('about-us', uiLang)}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToPage('about-us');
                    }}
                    className={`text-[#d8e2d5] transition-colors hover:text-amber-200 ${
                      isUrdu ? 'text-sm leading-loose' : 'text-sm'
                    }`}
                  >
                    {t.navAbout}
                  </a>
                </li>
                <li>
                  <a
                    href={getPagePath('support-mission', uiLang)}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToPage('support-mission');
                    }}
                    className={`text-[#d8e2d5] transition-colors hover:text-amber-200 ${
                      isUrdu ? 'text-sm leading-loose' : 'text-sm'
                    }`}
                  >
                    {t.navDonate}
                  </a>
                </li>
                <li>
                  <a
                    href={getPagePath('request', uiLang)}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToRequestForm();
                    }}
                    className={`text-[#d8e2d5] transition-colors hover:text-amber-200 ${
                      isUrdu ? 'text-sm leading-loose' : 'text-sm'
                    }`}
                  >
                    {t.navCta}
                  </a>
                </li>
              </ul>
            </nav>

            {/* Request CTA */}
            <div className="flex flex-col items-start">
              <h2
                className={`font-bold text-[#F3D999] ${
                  isUrdu
                    ? 'text-xl leading-[2.1] sm:text-2xl'
                    : "font-['Lora',serif] text-2xl"
                }`}
              >
                {t.homeCtaHeading}
              </h2>
              <p
                className={`mt-2 text-[#d8e2d5] ${
                  isUrdu ? 'text-sm leading-[2.1]' : 'text-sm leading-relaxed'
                }`}
              >
                {t.homeCtaLead}
              </p>
              <a
                href={getPagePath('request', uiLang)}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToRequestForm();
                }}
                className={`mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3 font-semibold text-[#FAF7F0] transition-all hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto ${
                  isUrdu ? 'text-sm leading-relaxed' : 'text-sm'
                }`}
              >
                {t.heroPrimaryCta}
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className={`mt-8 border-t border-white/10 pt-6 text-center text-[#a8bfae] lg:mt-10 ${
              isUrdu ? 'text-xs leading-loose' : 'text-xs'
            }`}
          >
            {t.footerNote}
          </div>
        </div>
      </footer>

    </div>
  );
};

export default GetAQuran;