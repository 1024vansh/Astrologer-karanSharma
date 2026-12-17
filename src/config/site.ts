/**
 * ============================================================================
 *  SITE CONFIGURATION — poori website ka content isi ek file mein hai.
 * ============================================================================
 *
 *  • Har dikhne wala text { hi: "...", en: "..." } format mein hai.
 *    hi = हिंदी, en = English. Dono badlo, website language switcher se
 *    apne aap sahi wala dikhayegi.
 *  • Photos /public/images mein daalo aur path "/images/<file>" likho.
 *  • `draft: true` = DEMO content. "Demo" badge ke saath dikhta hai jab
 *    `previewMode: true` hai; `previewMode: false` karte hi chhup jaata hai.
 *
 *  Detailed help: EDITING_GUIDE.md (project root)
 * ============================================================================
 */

/** Ek text jo dono bhashaon mein hai. */
export type L = { hi: string; en: string };
export type Lang = keyof L;

/** Unsplash ki free-license photo ka link (sirf non-astrologer photos ke liye). */
const unsplash = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  /** true = Demo content (badge ke saath) dikhao. false = demo content chhupao. */
  previewMode: true,
  /** Website khulne par default language. */
  defaultLang: "hi" as Lang,

  // --------------------------------------------------------------------------
  // BRAND, CONTACT & SOCIAL
  // --------------------------------------------------------------------------
  brandName: { hi: "पंडित करण शर्मा", en: "Pandit Karan Sharma" },
  domain: "https://www.panditkaransharma.com", // apna asli domain daalo
  logo: { src: "/images/logo.png", mark: "/images/logo-mark.png", width: 671, height: 133 },

  contact: {
    /** WhatsApp + phone: country code ke saath, sirf digits. */
    whatsappNumber: "919780277164",
    phoneDisplay: "+91 97802-77164",
    phoneLink: "+919780277164",
    email: "astroksharma0501@gmail.com",
    address: { hi: "अमृतसर, पंजाब, भारत", en: "Amritsar, Punjab, India" },
    availability: { hi: "24 घंटे, सातों दिन उपलब्ध", en: "Available 24 Hours, 7 Days a Week" },
  },

  /** Khaali ("") chhodoge to wo icon footer mein nahi dikhega. */
  social: {
    facebook: "",
    instagram: "",
  },

  confidentiality: {
    hi: "आपकी जानकारी पूरी तरह गोपनीय रखी जाएगी।",
    en: "Your personal information will be kept confidential.",
  },

  // --------------------------------------------------------------------------
  // WHATSAPP PREFILLED MESSAGES
  // --------------------------------------------------------------------------
  messages: {
    free: { hi: "नमस्ते पंडित जी 🙏 मुझे Free Consultation चाहिए।", en: "Namaste Pandit Ji 🙏 I would like a free consultation." },
    general: { hi: "नमस्ते पंडित जी 🙏 मुझे ज्योतिष परामर्श चाहिए।", en: "Namaste Pandit Ji 🙏 I would like an astrology consultation." },
    exback: { hi: "नमस्ते पंडित जी 🙏 मेरा रिश्ता टूट गया है। मुझे सुलह (Ex back) के लिए मार्गदर्शन चाहिए।", en: "Namaste Pandit Ji 🙏 My relationship has ended. I would like guidance on reconciliation." },
    love: { hi: "नमस्ते पंडित जी 🙏 मुझे अपने लव रिलेशनशिप की समस्या पर बात करनी है।", en: "Namaste Pandit Ji 🙏 I want to discuss a problem in my love relationship." },
    breakup: { hi: "नमस्ते पंडित जी 🙏 मुझे ब्रेकअप / अलगाव के बारे में बात करनी है।", en: "Namaste Pandit Ji 🙏 I want to talk about a breakup / separation." },
    intercaste: { hi: "नमस्ते पंडित जी 🙏 मुझे अंतर्जातीय विवाह (Inter-caste marriage) के बारे में मार्गदर्शन चाहिए।", en: "Namaste Pandit Ji 🙏 I need guidance about an inter-caste marriage." },
    marriage: { hi: "नमस्ते पंडित जी 🙏 मुझे शादी से जुड़ी समस्या पर बात करनी है।", en: "Namaste Pandit Ji 🙏 I want to discuss a marriage-related problem." },
    dispute: { hi: "नमस्ते पंडित जी 🙏 मुझे पति-पत्नी के झगड़े / रिश्ते में तीसरे व्यक्ति के दखल के बारे में बात करनी है।", en: "Namaste Pandit Ji 🙏 I want to talk about husband-wife disputes / a third person in my relationship." },
    divorce: { hi: "नमस्ते पंडित जी 🙏 मुझे तलाक से जुड़ी स्थिति पर मार्गदर्शन चाहिए।", en: "Namaste Pandit Ji 🙏 I need guidance on a divorce-related situation." },
    kundli: { hi: "नमस्ते पंडित जी 🙏 मुझे कुंडली मिलान / कुंडली विश्लेषण करवाना है।", en: "Namaste Pandit Ji 🙏 I would like Kundli matching / analysis." },
    lalkitab: { hi: "नमस्ते पंडित जी 🙏 मुझे लाल किताब परामर्श चाहिए।", en: "Namaste Pandit Ji 🙏 I would like a Lal Kitab consultation." },
    other: { hi: "नमस्ते पंडित जी 🙏 मेरा एक सवाल है।", en: "Namaste Pandit Ji 🙏 I have a question." },
  },

  // --------------------------------------------------------------------------
  // CTA BUTTON TEXT
  // --------------------------------------------------------------------------
  cta: {
    /** Jab free-slot offer chal raha ho */
    free: { hi: "Free Consultation – WhatsApp पर बात करें", en: "Free Consultation – Chat on WhatsApp" },
    /** Offer khatam / band hone ke baad */
    normal: { hi: "WhatsApp पर बात करें", en: "Chat on WhatsApp" },
    /** Header mein (tablet) chhota label */
    short: { hi: "WhatsApp करें", en: "WhatsApp Us" },
    service: { hi: "इस बारे में WhatsApp करें", en: "Ask on WhatsApp" },
  },

  // --------------------------------------------------------------------------
  // FREE-SLOT CAMPAIGN + COUNTDOWN TIMER
  // --------------------------------------------------------------------------
  campaign: {
    /** false = offer, timer aur "free" wording sab jagah se hat jaayega. */
    enabled: true,
    /** Abhi asli mein kitne free slots khaali hain. 0 = offer band. Sach likho. */
    freeSlotsLeft: 3,
    /**
     * Timer kitne seconds ka hai (240 = 04:00).
     * Har page open / refresh par 04:00 se shuru hota hai, ek baar chalta hai
     * aur 00:00 par ruk jaata hai (dobara repeat nahi hota).
     */
    durationSeconds: 240,
    slotsText: {
      hi: "आज {n} Free Consultation slots उपलब्ध",
      en: "{n} free consultation slots available today",
    },
    timerLabel: { hi: "ऑफ़र समाप्त होने में", en: "Offer ends in" },
    expiredText: {
      hi: "Free consultation का समय समाप्त हो गया। आप अभी भी WhatsApp पर परामर्श के लिए संदेश भेज सकते हैं।",
      en: "The free consultation window has ended. You can still message us on WhatsApp for a consultation.",
    },
    disclaimer: { hi: "*Slots उपलब्धता के अनुसार।", en: "*Subject to slot availability." },
  },

  // --------------------------------------------------------------------------
  // SEO (Google / link preview)
  // --------------------------------------------------------------------------
  seo: {
    title: "Pandit Karan Sharma — Love, Marriage & Relationship Astrologer | Khandani Jyotish, Amritsar",
    description:
      "Fourth-generation khandani astrologer Pandit Karan Sharma (17 years). Kundli and Lal Kitab guidance for love problems, breakups, inter-caste marriage, husband-wife disputes and divorce-related concerns. Consult on WhatsApp in Hindi, Punjabi or English.",
    ogImage: "/images/og-image.jpg",
    keywords: [
      "pandit karan sharma",
      "love problem astrologer",
      "ex back astrologer",
      "inter caste marriage astrologer",
      "marriage problem astrologer",
      "husband wife dispute astrologer",
      "kundli matching",
      "lal kitab expert",
      "astrologer amritsar",
    ],
  },

  // --------------------------------------------------------------------------
  // HERO
  // --------------------------------------------------------------------------
  hero: {
    headline: { hi: "प्यार या शादी में परेशानी? पाएं सही मार्गदर्शन", en: "Trouble in Love or Marriage? Find the Right Guidance" },
    /** Headline ka jo hissa golden dikhe. */
    headlineAccent: { hi: "सही मार्गदर्शन", en: "Right Guidance" },
    description: {
      hi: "ब्रेकअप, रोज़ के झगड़े, रिश्ते में तीसरे व्यक्ति का दखल, अंतर्जातीय विवाह में परिवार का विरोध या तलाक की नौबत — खानदानी ज्योतिषी पंडित करण शर्मा आपकी कुंडली देखकर समझाते हैं कि आपके रिश्ते में क्या चल रहा है और कौन-से उपाय मददगार हो सकते हैं।",
      en: "Breakup, daily arguments, a third person in your relationship, family opposing your inter-caste marriage or talk of divorce — khandani astrologer Pandit Karan Sharma reads your Kundli to explain what is affecting your relationship and which remedies may help.",
    },
    image: "/images/karan-sharma-portrait.jpg",
    /** Photo ka kaunsa hissa dikhe (CSS object-position). */
    imagePosition: "50% 30%",
    points: [
      { hi: "24 घंटे, सातों दिन उपलब्ध", en: "Available 24 hours, 7 days a week" },
      { hi: "आपकी जानकारी पूरी तरह गोपनीय", en: "Your information stays confidential" },
      { hi: "हिंदी, पंजाबी और English में परामर्श", en: "Consultation in Hindi, Punjabi & English" },
    ],
  },

  // --------------------------------------------------------------------------
  // ASTROLOGER PROFILE
  // --------------------------------------------------------------------------
  astrologer: {
    name: { hi: "ज्योतिषी करण शर्मा", en: "Astrologer Karan Sharma" },
    lineage: { hi: "खानदानी ज्योतिष – चौथी पीढ़ी", en: "Khandani Jyotish – Fourth Generation" },
    experience: { hi: "17 वर्षों का अनुभव", en: "17 Years of Experience" },
    expertise: [
      { hi: "कुंडली एक्सपर्ट", en: "Kundli Expert" },
      { hi: "लाल किताब एक्सपर्ट", en: "Lal Kitab Expert" },
      { hi: "लव प्रॉब्लम सॉल्यूशन एक्सपर्ट", en: "Love Problem Solution Expert" },
      { hi: "मैरिज प्रॉब्लम सॉल्यूशन एक्सपर्ट", en: "Marriage Problem Solution Expert" },
      { hi: "डिवोर्स प्रॉब्लम सॉल्यूशन एक्सपर्ट", en: "Divorce Problem Solution Expert" },
      { hi: "इंटर-कास्ट मैरिज प्रॉब्लम सॉल्यूशन एक्सपर्ट", en: "Inter-caste Marriage Problem Solution Expert" },
    ],
  },

  // --------------------------------------------------------------------------
  // CREDENTIALS (4 cards) — sirf sach likho.
  // --------------------------------------------------------------------------
  credentials: [
    { label: { hi: "योग्यता", en: "Qualification" }, value: { hi: "PhD in Astrology", en: "PhD in Astrology" } },
    { label: { hi: "भाषाएं", en: "Languages" }, value: { hi: "हिंदी, पंजाबी, English", en: "Hindi, Punjabi, English" } },
    { label: { hi: "अनुभव", en: "Experience" }, value: { hi: "100K+ परामर्श", en: "100K+ Consultations" } },
    {
      label: { hi: "इन देशों में क्लाइंट्स", en: "Countries Served" },
      value: { hi: "ऑस्ट्रेलिया, न्यूज़ीलैंड, USA, कनाडा, UK", en: "Australia, New Zealand, USA, Canada, UK" },
    },
  ],

  // --------------------------------------------------------------------------
  // SERVICES
  // --------------------------------------------------------------------------
  servicesSection: {
    eyebrow: { hi: "किन परेशानियों में मार्गदर्शन मिलता है", en: "Where we can guide you" },
    heading: { hi: "क्या आप भी इनमें से किसी परेशानी से गुज़र रहे हैं?", en: "Are You Going Through Any of These?" },
    intro: {
      hi: "हर रिश्ता अलग होता है, इसलिए हर परामर्श भी। अपनी परेशानी चुनें और सीधे WhatsApp पर पंडित जी को बताएं — आपकी कुंडली के आधार पर व्यक्तिगत मार्गदर्शन दिया जाएगा।",
      en: "Every relationship is different, and so is every consultation. Choose what you are facing and tell Pandit Ji on WhatsApp — you will receive personal guidance based on your Kundli.",
    },
    midCtaText: {
      hi: "आपकी परेशानी इस लिस्ट में नहीं है? बेझिझक WhatsApp पर अपनी बात बताइए।",
      en: "Don't see your situation here? Share it with us on WhatsApp — in confidence.",
    },
  },
  /**
   * Har card = ek problem. message = card ka WhatsApp message (upar `messages` mein).
   * Card add/remove karne ke liye poora { ... }, block copy / delete karo.
   */
  services: [
    {
      title: { hi: "एक्स-लवर / रिश्ते में सुलह", en: "Ex-Lover Back & Reconciliation" },
      description: {
        hi: "जिसे आप भूल नहीं पा रहे, वह दूर होता जा रहा है? कुंडली से समझें कि रिश्ता क्यों टूटा, सुलह की क्या संभावना है और कौन-से उपाय मददगार हो सकते हैं।",
        en: "Can't let go of someone who is drifting away? Understand from your Kundli why things broke down, what the chances of reconciliation look like and which remedies may help.",
      },
      image: unsplash("photo-1591969851586-adbbd4accf81", 800),
      message: "exback" as const,
    },
    {
      title: { hi: "लव रिलेशनशिप की समस्याएं", en: "Love Relationship Problems" },
      description: {
        hi: "बार-बार झगड़े, शक, बातचीत कम होना या भरोसे की कमी — समझें कि रिश्ते में दूरी क्यों बढ़ रही है और उसे सुधारने की सही दिशा पाएं।",
        en: "Frequent fights, suspicion, silence or broken trust — understand what is creating distance and get direction on how to work on it.",
      },
      image: unsplash("photo-1774814319627-6b105a4dbf03", 800),
      message: "love" as const,
    },
    {
      title: { hi: "ब्रेकअप और अलगाव", en: "Breakup & Separation" },
      description: {
        hi: "ब्रेकअप के बाद मन नहीं लग रहा, या अलग रहने की नौबत आ गई है? कुंडली के आधार पर समझें कि आपके लिए अगला सही कदम क्या होगा।",
        en: "Struggling after a breakup, or heading towards separation? Get Kundli-based clarity on the right next step for you.",
      },
      image: unsplash("photo-1700403455026-3559b076ff03", 800),
      message: "breakup" as const,
    },
    {
      title: { hi: "अंतर्जातीय विवाह", en: "Inter-caste Marriage" },
      description: {
        hi: "परिवार अंतर्जातीय विवाह के लिए नहीं मान रहा? दोनों की कुंडली देखकर सही समय, परिवार से बात करने के रास्ते और संभावित उपायों पर सलाह।",
        en: "Family not agreeing to your inter-caste marriage? Advice on timing, approaching your family and possible remedies, based on both Kundlis.",
      },
      image: unsplash("photo-1771411832116-de13130a2d56", 800),
      message: "intercaste" as const,
    },
    {
      title: { hi: "शादी से जुड़ी समस्याएं", en: "Marriage Problems" },
      description: {
        hi: "शादी में देरी, रिश्ता तय होकर टूट जाना या शादी के बाद तनाव — जानें कि आपकी कुंडली विवाह के बारे में क्या कहती है और क्या उपाय किए जा सकते हैं।",
        en: "Delay in marriage, broken engagements or tension after marriage — learn what your Kundli shows about marriage and which remedies can be considered.",
      },
      image: unsplash("photo-1760080839561-6b1228ed2e60", 800),
      message: "marriage" as const,
    },
    {
      title: { hi: "पति-पत्नी विवाद और तीसरे व्यक्ति का दखल", en: "Husband–Wife Disputes & Third-Person Interference" },
      description: {
        hi: "घर में रोज़ का क्लेश, ससुराल से तनाव या रिश्ते में किसी तीसरे का दखल? घर में शांति और आपसी समझ वापस लाने के लिए व्यक्तिगत मार्गदर्शन।",
        en: "Daily conflict at home, tension with in-laws or someone coming between you? Personal guidance aimed at bringing back peace and understanding.",
      },
      image: unsplash("photo-1630526720753-aa4e71acf67d", 800),
      message: "dispute" as const,
    },
    {
      title: { hi: "तलाक से जुड़ा मार्गदर्शन", en: "Divorce-related Guidance" },
      description: {
        hi: "तलाक की बात चल रही है या केस शुरू हो चुका है? जल्दबाज़ी में बड़ा फैसला लेने से पहले कुंडली के आधार पर अपनी स्थिति को समझें।",
        en: "Divorce being discussed or already in process? Understand your situation through your Kundli before making a big decision in haste.",
      },
      image: unsplash("photo-1770387688483-c86a3cbee5e3", 800),
      message: "divorce" as const,
    },
    {
      title: { hi: "कुंडली मिलान और विश्लेषण", en: "Kundli Matching & Analysis" },
      description: {
        hi: "शादी से पहले गुण मिलान, मांगलिक दोष और दोनों कुंडलियों की अनुकूलता की साफ़ जानकारी — आपके और आपके परिवार के लिए।",
        en: "Guna milan, Manglik dosha and overall compatibility before marriage — explained clearly for you and your family.",
      },
      image: unsplash("photo-1729335511883-29eade10006b", 800),
      message: "kundli" as const,
    },
    {
      title: { hi: "लाल किताब परामर्श", en: "Lal Kitab Consultation" },
      description: {
        hi: "लाल किताब के अनुसार आपकी कुंडली का अध्ययन और आसान, घर पर किए जा सकने वाले उपायों पर मार्गदर्शन।",
        en: "Your chart read through Lal Kitab, with guidance on simple remedies you can do at home.",
      },
      image: unsplash("photo-1737317311926-6ca5b2215735", 800),
      message: "lalkitab" as const,
    },
  ],

  // --------------------------------------------------------------------------
  // WHY CHOOSE US
  // --------------------------------------------------------------------------
  /**
   * Icons: "trust" | "privacy" | "convenience" | "personal" | "confidential" | "whatsapp" | "online"
   * (list: src/components/FeatureIcon.tsx)
   */
  whyChoose: {
    eyebrow: { hi: "रिश्तों की बात, भरोसे के साथ", en: "Relationship matters, handled with care" },
    heading: { hi: "हमें क्यों चुनें?", en: "Why Choose Us?" },
    values: [
      { icon: "trust", title: { hi: "विश्वास", en: "Trust" }, text: { hi: "चार पीढ़ियों की खानदानी परंपरा, 17 वर्षों का अनुभव", en: "A four-generation family tradition, 17 years of experience" } },
      { icon: "privacy", title: { hi: "गोपनीयता", en: "Privacy" }, text: { hi: "आपके रिश्ते की बात सिर्फ आपके और पंडित जी के बीच", en: "Your relationship stays between you and Pandit Ji" } },
      { icon: "convenience", title: { hi: "सुविधा", en: "Convenience" }, text: { hi: "घर बैठे WhatsApp पर, भारत या विदेश से", en: "On WhatsApp from home — in India or abroad" } },
    ],
    blocks: [
      {
        icon: "personal",
        title: { hi: "व्यक्तिगत परामर्श", en: "Personalised Consultation" },
        text: {
          hi: "आपकी — और ज़रूरत हो तो आपके साथी की — कुंडली देखकर आपकी स्थिति के हिसाब से मार्गदर्शन। सबके लिए एक जैसा उपाय नहीं।",
          en: "Guidance based on your Kundli — and your partner's where needed — for your specific situation. No one-size-fits-all remedies.",
        },
      },
      {
        icon: "confidential",
        title: { hi: "गोपनीय बातचीत", en: "Confidential Discussion" },
        text: {
          hi: "प्रेम, शादी और परिवार की बातें बेहद निजी होती हैं। आपकी जानकारी और बातचीत पूरी तरह गोपनीय रखी जाती है।",
          en: "Love, marriage and family matters are deeply personal. Your information and conversations are kept completely confidential.",
        },
      },
      {
        icon: "whatsapp",
        title: { hi: "आसान WhatsApp संपर्क", en: "Easy WhatsApp Contact" },
        text: {
          hi: "कोई फॉर्म नहीं, अपॉइंटमेंट की भागदौड़ नहीं — एक संदेश भेजें और सीधे पंडित जी से बात करें।",
          en: "No forms, no running around for appointments — send one message and speak with Pandit Ji directly.",
        },
      },
      {
        icon: "online",
        title: { hi: "सुविधाजनक ऑनलाइन परामर्श", en: "Convenient Online Consultation" },
        text: {
          hi: "ऑस्ट्रेलिया, कनाडा, USA, UK या भारत के किसी भी शहर से — फ़ोन या वीडियो कॉल पर, बिना यात्रा किए परामर्श लें।",
          en: "From Australia, Canada, the USA, the UK or anywhere in India — consult over phone or video call without travelling.",
        },
      },
    ],
  },

  // --------------------------------------------------------------------------
  // ABOUT
  // --------------------------------------------------------------------------
  about: {
    eyebrow: { hi: "मिलिए पंडित करण शर्मा से", en: "Meet Pandit Karan Sharma" },
    image: "/images/karan-sharma-consultation.jpg",
    imagePosition: "55% 22%",
    paragraphs: [
      {
        hi: "ज्योतिष पंडित करण शर्मा के परिवार की चार पीढ़ियों की परंपरा है। यह ज्ञान उन्हें अपने परिवार से विरासत में मिला, और पिछले 17 वर्षों से वे कुंडली और लाल किताब के आधार पर लोगों को व्यक्तिगत मार्गदर्शन दे रहे हैं।",
        en: "Astrology has been Pandit Karan Sharma's family tradition for four generations. He inherited this knowledge within his family, and for the past 17 years he has guided people through Kundli and Lal Kitab.",
      },
      {
        hi: "उनका विशेष ध्यान प्रेम और शादी से जुड़ी परेशानियों पर है — ब्रेकअप, पति-पत्नी के बीच तनाव, रिश्ते में तीसरे व्यक्ति का दखल, अंतर्जातीय विवाह में परिवार का विरोध और तलाक जैसी कठिन स्थितियां।",
        en: "His particular focus is love and marriage — breakups, tension between husband and wife, third-person interference, family opposition to an inter-caste marriage and difficult situations such as divorce.",
      },
      {
        hi: "वे पहले आपकी पूरी बात ध्यान से सुनते हैं, फिर आपकी कुंडली का अध्ययन करके सरल भाषा में समझाते हैं कि रिश्ते में क्या चल रहा है और कौन-से उपाय मददगार हो सकते हैं — बिना डर दिखाए और बिना झूठे वादों के।",
        en: "He first listens to your whole story, then studies your Kundli and explains in simple language what is affecting the relationship and which remedies may help — without fear-mongering and without false promises.",
      },
    ],
    expertiseHeading: { hi: "विशेषज्ञता", en: "Areas of Expertise" },
  },

  // --------------------------------------------------------------------------
  // GALLERY (photo slider)
  // Photos: public/images/gallery/ folder mein daalo.
  // Har photo = ek line. Order = slider ka order. Line delete = photo hat jaayegi.
  // position (optional): photo ka kaunsa hissa dikhe, e.g. "50% 0%" = upar ka hissa.
  // --------------------------------------------------------------------------
  gallerySection: {
    eyebrow: { hi: "गैलरी", en: "Gallery" },
    heading: { hi: "पंडित करण शर्मा की तस्वीरें", en: "Photos of Pandit Karan Sharma" },
    ctaText: { hi: "अपने रिश्ते के बारे में पंडित जी से सीधे बात करें", en: "Talk to Pandit Ji directly about your relationship" },
  },
  gallery: [
    {
      src: "/images/karan-sharma-portrait.jpg",
      caption: { hi: "पारंपरिक वेशभूषा में पंडित करण शर्मा", en: "Pandit Karan Sharma in traditional attire" },
      position: "50% 30%",
    },
    {
      src: "/images/karan-sharma-consultation.jpg",
      caption: { hi: "बातचीत के दौरान", en: "In conversation" },
      position: "55% 22%",
    },
  ],

  // --------------------------------------------------------------------------
  // YOUTUBE SHORTS — Shorts ka link paste karo (youtube.com/shorts/…).
  // Normal video link bhi chalega, wo bhi vertical (9:16) card mein dikhega.
  // --------------------------------------------------------------------------
  videosSection: {
    eyebrow: { hi: "वीडियो", en: "Videos" },
    heading: { hi: "हमारे वीडियो देखें", en: "Watch Our Videos" },
    intro: {
      hi: "प्रेम, शादी, कुंडली मिलान और लाल किताब से जुड़े आम सवालों पर पंडित जी के छोटे वीडियो।",
      en: "Short videos from Pandit Ji on common questions about love, marriage, Kundli matching and Lal Kitab.",
    },
    ctaText: { hi: "वीडियो देखकर अपनी स्थिति के बारे में पूछना चाहते हैं?", en: "Want to ask about your own situation?" },
    missingLink: { hi: "src/config/site.ts में YouTube link डालें", en: "Add a YouTube link in src/config/site.ts" },
    playLabel: { hi: "वीडियो चलाएं", en: "Play video" },
  },
  videos: [
    {
      title: { hi: "रिश्ते में दूरियां क्यों बढ़ती हैं?", en: "Why Does Distance Grow in a Relationship?" },
      description: { hi: "कुंडली से रिश्ते की परेशानी कैसे समझी जाती है।", en: "How relationship problems are read from a Kundli." },
      url: "https://www.youtube.com/shorts/VIDEO_ID_1",
    },
    {
      title: { hi: "कुंडली मिलान में क्या देखा जाता है", en: "What Kundli Matching Checks" },
      description: { hi: "गुण मिलान और मांगलिक दोष का असली मतलब।", en: "What guna milan and Manglik dosha really mean." },
      url: "https://www.youtube.com/shorts/VIDEO_ID_2",
    },
    {
      title: { hi: "लाल किताब के आसान उपाय", en: "Simple Lal Kitab Remedies" },
      description: { hi: "लाल किताब ज्योतिष का एक सरल परिचय।", en: "A simple introduction to Lal Kitab astrology." },
      url: "https://www.youtube.com/shorts/VIDEO_ID_3",
    },
  ],

  // --------------------------------------------------------------------------
  // REVIEWS — WhatsApp screenshots.
  // Screenshots: public/images/reviews/ folder mein daalo (review-1.jpg, review-2.jpg ...).
  // Har screenshot = ek line: { image: "/images/reviews/review-1.jpg", alt: {...}, draft: false }
  // Order = website par order. Line delete = review hat jaayega.
  // image "" + draft: true = demo placeholder (asli reviews aate hi in lines ko delete kar do).
  // Sirf ASLI reviews, client ki permission ke saath, number/naam chhupa kar.
  // --------------------------------------------------------------------------
  reviewsSection: {
    eyebrow: { hi: "क्लाइंट्स के अनुभव", en: "Client Experiences" },
    heading: { hi: "जिन्होंने पंडित जी से बात की, उनकी राय", en: "From People Who Consulted Pandit Ji" },
    intro: {
      hi: "क्लाइंट्स की अनुमति से साझा किए गए WhatsApp संदेश। निजता के लिए नाम और नंबर छुपाए गए हैं।",
      en: "WhatsApp messages shared with our clients' permission. Names and numbers are hidden for privacy.",
    },
    placeholder: { hi: "यहाँ WhatsApp review का screenshot लगेगा", en: "WhatsApp review screenshot goes here" },
  },
  reviews: [
    { image: "", alt: { hi: "क्लाइंट का WhatsApp review", en: "Client WhatsApp review" }, draft: true },
    { image: "", alt: { hi: "क्लाइंट का WhatsApp review", en: "Client WhatsApp review" }, draft: true },
    { image: "", alt: { hi: "क्लाइंट का WhatsApp review", en: "Client WhatsApp review" }, draft: true },
  ],

  // --------------------------------------------------------------------------
  // FAQ
  // --------------------------------------------------------------------------
  faqSection: {
    eyebrow: { hi: "सवाल-जवाब", en: "FAQ" },
    heading: { hi: "अक्सर पूछे जाने वाले सवाल", en: "Frequently Asked Questions" },
    ctaText: { hi: "आपका सवाल यहाँ नहीं है? सीधे पंडित जी से पूछिए।", en: "Don't see your question? Ask Pandit Ji directly." },
  },
  faqs: [
    {
      q: { hi: "क्या ज्योतिष से मेरे रिश्ते की परेशानी में मदद मिल सकती है?", en: "Can astrology help with my relationship problem?" },
      a: {
        hi: "ज्योतिष आपकी — और ज़रूरत हो तो आपके साथी की — कुंडली के आधार पर यह समझने में मदद करता है कि रिश्ते में तनाव क्यों है, कौन-सा समय अनुकूल है और कौन-से उपाय किए जा सकते हैं। यह मार्गदर्शन है, जिसे आपकी अपनी समझ और प्रयासों के साथ अपनाना होता है।",
        en: "Astrology uses your Kundli — and your partner's where needed — to help you understand why there is tension, which periods are favourable and which remedies can be considered. It is guidance, to be followed alongside your own understanding and effort.",
      },
    },
    {
      q: { hi: "क्या आप गारंटी देते हैं कि मेरा पार्टनर वापस आएगा या शादी बच जाएगी?", en: "Do you guarantee my partner will return or my marriage will be saved?" },
      a: {
        hi: "नहीं। कोई भी ईमानदार ज्योतिषी किसी दूसरे व्यक्ति के फैसले या रिश्ते के नतीजे की गारंटी नहीं दे सकता। पंडित जी आपकी कुंडली के आधार पर स्थिति, संभावनाएं और संभावित उपाय साफ़-साफ़ बताते हैं, ताकि आप सोच-समझकर अगला कदम उठा सकें।",
        en: "No. No honest astrologer can guarantee another person's decision or the outcome of a relationship. Pandit Ji explains your situation, the possibilities and possible remedies clearly from your Kundli, so you can take your next step with clarity.",
      },
    },
    {
      q: { hi: "परामर्श कैसे होता है?", en: "How does a consultation work?" },
      a: {
        hi: "WhatsApp पर संदेश भेजें और अपनी परेशानी के बारे में बताएं। हम आपसे जन्म की जानकारी लेंगे, आपकी कुंडली देखेंगे और तय समय पर कॉल या WhatsApp पर परामर्श होगा।",
        en: "Send a message on WhatsApp and tell us about your concern. We'll take your birth details, study your Kundli and hold the consultation on a call or WhatsApp at an agreed time.",
      },
    },
    {
      q: { hi: "क्या मुझे अमृतसर आना होगा?", en: "Do I need to visit Amritsar in person?" },
      a: {
        hi: "नहीं। परामर्श WhatsApp, फ़ोन या वीडियो कॉल पर होता है, इसलिए आप भारत या विदेश — कहीं से भी बात कर सकते हैं।",
        en: "No. Consultations happen over WhatsApp, phone or video call, so you can consult from anywhere in India or abroad.",
      },
    },
    {
      q: { hi: "क्या मेरी बात गोपनीय रहेगी?", en: "Will my conversation stay confidential?" },
      a: {
        hi: "हाँ। आपकी व्यक्तिगत जानकारी, आपके रिश्ते की बातें और आपकी कुंडली पूरी तरह गोपनीय रखी जाती हैं और किसी के साथ साझा नहीं की जातीं।",
        en: "Yes. Your personal information, the details of your relationship and your Kundli are kept completely confidential and are not shared with anyone.",
      },
    },
    {
      q: { hi: "मुझे कौन-सी जानकारी देनी होगी?", en: "Which details do I need to share?" },
      a: {
        hi: "जन्म तिथि, जन्म का सही समय और जन्म स्थान (शहर)। रिश्ते या शादी से जुड़े सवाल के लिए, हो सके तो अपने पार्टनर की जन्म जानकारी भी साथ रखें। सही समय नहीं पता हो, तो बता दीजिए।",
        en: "Your date, exact time and place (city) of birth. For relationship or marriage questions, keep your partner's birth details ready too if possible. If you don't know the exact time, just let us know.",
      },
    },
    {
      q: { hi: "तलाक हो चुका है या लॉन्ग-डिस्टेंस रिश्ता है, तब भी परामर्श ले सकते हैं?", en: "Can I consult if I'm already divorced or in a long-distance relationship?" },
      a: {
        hi: "हाँ, ऐसी स्थितियों में भी कुंडली के आधार पर मार्गदर्शन लिया जा सकता है। तलाक या कोर्ट केस से जुड़े कानूनी फैसलों के लिए वकील की सलाह ज़रूर लें — ज्योतिष परामर्श उसका विकल्प नहीं है।",
        en: "Yes, you can receive Kundli-based guidance in these situations too. For legal decisions about divorce or court cases, always consult a lawyer — an astrology consultation is not a substitute for legal advice.",
      },
    },
  ],

  // --------------------------------------------------------------------------
  // FINAL CTA
  // --------------------------------------------------------------------------
  finalCta: {
    headline: { hi: "अपने रिश्ते की उलझन आज ही पंडित जी को बताएं", en: "Share Your Relationship Concern with Pandit Ji Today" },
    text: {
      hi: "एक संदेश से शुरुआत करें। अपनी बात गोपनीय रूप से रखें और पाएं आपकी कुंडली पर आधारित व्यक्तिगत सलाह — प्यार, शादी या परिवार, हर उलझन के लिए।",
      en: "Start with a single message. Share your concern in confidence and receive personal advice based on your Kundli — for love, marriage or family.",
    },
  },

  // --------------------------------------------------------------------------
  // FOOTER
  // --------------------------------------------------------------------------
  footer: {
    tagline: {
      hi: "खानदानी ज्योतिष – चौथी पीढ़ी। प्रेम, शादी और रिश्तों से जुड़ी परेशानियों के लिए कुंडली व लाल किताब पर आधारित व्यक्तिगत मार्गदर्शन।",
      en: "Khandani Jyotish – Fourth Generation. Personal guidance for love, marriage and relationship concerns, based on Kundli and Lal Kitab.",
    },
    linksHeading: { hi: "लिंक", en: "Links" },
    contactHeading: { hi: "संपर्क करें", en: "Contact" },
    followHeading: { hi: "हमसे जुड़ें", en: "Follow Us" },
    links: [
      { label: { hi: "सेवाएं", en: "Services" }, href: "/#services" },
      { label: { hi: "हमारे बारे में", en: "About" }, href: "/#about" },
      { label: { hi: "रिव्यू", en: "Reviews" }, href: "/#reviews" },
      { label: { hi: "प्राइवेसी पॉलिसी", en: "Privacy Policy" }, href: "/privacy" },
    ],
    copyright: { hi: "© 2026 पंडित करण शर्मा. सर्वाधिकार सुरक्षित।", en: "© 2026 Pandit Karan Sharma. All Rights Reserved." },
    disclaimer: {
      hi: "ज्योतिष मार्गदर्शन केवल जानकारी के उद्देश्य से है और किसी विशेष परिणाम की गारंटी नहीं देता।",
      en: "Astrology guidance is for informational purposes only and does not guarantee specific outcomes.",
    },
  },

  // --------------------------------------------------------------------------
  // SMALL UI TEXT
  // --------------------------------------------------------------------------
  ui: {
    demo: { hi: "डेमो", en: "Demo" },
    skip: { hi: "मुख्य सामग्री पर जाएं", en: "Skip to content" },
    prev: { hi: "पिछली फोटो", en: "Previous photo" },
    next: { hi: "अगली फोटो", en: "Next photo" },
    slide: { hi: "फोटो", en: "Photo" },
    backHome: { hi: "← होम पेज पर वापस", en: "← Back to home" },
    langSwitch: { hi: "भाषा चुनें", en: "Choose language" },
  },

  // --------------------------------------------------------------------------
  // PRIVACY POLICY PAGE (/privacy)
  // --------------------------------------------------------------------------
  privacy: {
    title: { hi: "प्राइवेसी पॉलिसी", en: "Privacy Policy" },
    updated: { hi: "अंतिम अपडेट: दिसंबर 2026", en: "Last updated: December 2026" },
    sections: [
      {
        heading: { hi: "हम कौन-सी जानकारी लेते हैं", en: "Information you may share" },
        body: {
          hi: "इस वेबसाइट पर कोई फॉर्म नहीं है। जब आप WhatsApp बटन दबाते हैं, तो आप WhatsApp पर पहुँचते हैं। वहाँ आप अपनी इच्छा से नाम, फ़ोन नंबर, जन्म तिथि, जन्म समय, जन्म स्थान और अपनी समस्या के बारे में जानकारी साझा कर सकते हैं।",
          en: "This website has no forms. When you tap a WhatsApp button you are taken to WhatsApp, where you may choose to share your name, phone number, date, time and place of birth, and details about your concern.",
        },
      },
      {
        heading: { hi: "जानकारी का उपयोग", en: "How we use it" },
        body: {
          hi: "आपकी जानकारी का उपयोग केवल आपके सवालों का जवाब देने, परामर्श का समय तय करने और आपकी कुंडली बनाकर परामर्श देने के लिए किया जाता है।",
          en: "Your information is used only to reply to your enquiry, arrange a consultation and prepare your Kundli for that consultation.",
        },
      },
      {
        heading: { hi: "गोपनीयता", en: "Confidentiality" },
        body: {
          hi: "आपकी व्यक्तिगत जानकारी और बातचीत गोपनीय रखी जाती है। हम आपकी जानकारी किसी तीसरे पक्ष को नहीं बेचते।",
          en: "Your personal information and conversations are treated confidentially. We do not sell your information to third parties.",
        },
      },
      {
        heading: { hi: "तीसरे पक्ष की सेवाएं", en: "Third-party services" },
        body: {
          hi: "बातचीत WhatsApp (Meta) के माध्यम से होती है, जिस पर WhatsApp की अपनी प्राइवेसी पॉलिसी लागू होती है। वेबसाइट पर YouTube वीडियो हैं, जो आपके चलाने पर ही लोड होते हैं। कुछ तस्वीरें Unsplash से लोड होती हैं। अगर भविष्य में analytics (जैसे Google Analytics या Meta Pixel) जोड़े जाते हैं, तो यह पेज अपडेट किया जाएगा।",
          en: "Conversations take place on WhatsApp (Meta), which has its own privacy policy. The site shows YouTube videos that load only when you play them, and some images are loaded from Unsplash. If analytics tools (such as Google Analytics or Meta Pixel) are added in future, this page will be updated.",
        },
      },
      {
        heading: { hi: "जानकारी हटवाना या सवाल पूछना", en: "Questions or deletion requests" },
        body: {
          hi: "अपनी जानकारी के बारे में कोई सवाल हो, या आप चाहते हैं कि हम आपकी जानकारी हटा दें, तो WhatsApp या ईमेल पर संपर्क करें। हम आपके अनुरोध पर जल्द से जल्द कार्रवाई करेंगे।",
          en: "If you have a question about your information, or want us to delete it, contact us on WhatsApp or by email and we will act on your request as soon as possible.",
        },
      },
    ],
  },
} as const;

export type Site = typeof site;
export type MessageKey = keyof typeof site.messages;
