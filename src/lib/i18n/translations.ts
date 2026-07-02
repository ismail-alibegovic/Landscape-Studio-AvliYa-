/**
 * Avliya Landscape Studio — bilingual translations (EN / BS)
 * All user-facing strings live here, organized by section.
 */

export type Locale = "en" | "bs";

export const LOCALES: Locale[] = ["en", "bs"];

export interface Translation {
  // Meta
  htmlLang: string;
  documentTitle: string;
  metaDescription: string;

  // Header / Nav
  nav: {
    studio: string;
    philosophy: string;
    process: string;
    projects: string;
    services: string;
    gallery: string;
    contact: string;
  };
  header: {
    contactUs: string;
    menu: string;
    close: string;
    contactLabel: string;
    followLabel: string;
    locationShort: string;
    footerTagline: string;
    openMenu: string;
    closeMenu: string;
  };
  languageToggle: {
    label: string;
    en: string;
    bs: string;
  };

  // Hero
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
    description: string;
    discover: string;
    cornerLeft: string;
    cornerRight: string;
  };

  // Studio Intro
  studio: {
    eyebrow: string;
    heading: string;
    description: string;
    cards: Array<{ title: string; caption: string }>;
  };

  // Philosophy
  philosophy: {
    eyebrow: string;
    heading: string;
    p1: string;
    p2: string;
    stats: Array<{ v: string; l: string }>;
  };

  // Process Timeline
  process: {
    eyebrow: string;
    heading: string;
    steps: Array<{ no: string; title: string; period: string; description: string }>;
  };

  // Projects
  projects: {
    eyebrow: string;
    heading: string;
    hint: string;
    startProject: string;
    items: Array<{
      title: string;
      location: string;
      year: string;
      type: string;
      description: string;
    }>;
  };

  // Quote
  quote: {
    part1: string;
    word1: string;
    word2: string;
    word3: string;
    part2: string;
    attribution: string;
  };

  // Services
  services: {
    eyebrow: string;
    heading: string;
    list: Array<{ title: string; description: string }>;
    capabilitiesLabel: string;
    capabilities: string[];
  };

  // Booking
  booking: {
    eyebrow: string;
    line1: string;
    line2: string;
    description: string;
    studioLabel: string;
    studioValue: string;
    appointment: string;
    directLabel: string;
    cta: string;
  };

  // Gallery
  gallery: {
    eyebrow: string;
    heading: string;
    images: Array<{ alt: string }>;
  };

  // Contact Form
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    studioLeadLabel: string;
    studioLeadName: string;
    studioLeadRole: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    followLabel: string;
    instagramLabel: string;
    facebookLabel: string;
    formTitle: string;
    formSubtitle: string;
    fieldName: string;
    fieldEmail: string;
    fieldPhone: string;
    fieldLocation: string;
    fieldSize: string;
    fieldMessage: string;
    defaultMessage: string;
    newsletterLabel: string;
    submit: string;
    successEyebrow: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };

  // Footer
  footer: {
    eyebrow: string;
    wordmark: string;
    startProject: string;
    description: string;
    navLabel: string;
    followLabel: string;
    contactLabel: string;
    locationValue: string;
    studioLeadLabel: string;
    studioLeadName: string;
    studioLeadRole1: string;
    studioLeadRole2: string;
    copyright: string;
    privacy: string;
    terms: string;
    designedIn: string;
  };

  // Scroll to top
  scrollToTop: string;
}

const en: Translation = {
  htmlLang: "en",
  documentTitle: "Avliya Landscape Studio — Gardens with a Sense of Future",
  metaDescription:
    "Avliya Landscape Studio designs and builds exterior and interior landscapes — a fusion of functionality, aesthetics, and sustainability. Based in Sarajevo, Bosnia & Herzegovina.",

  nav: {
    studio: "Studio",
    philosophy: "Philosophy",
    process: "Process",
    projects: "Projects",
    services: "Services",
    gallery: "Gallery",
    contact: "Contact",
  },
  header: {
    contactUs: "Contact us",
    menu: "Menu",
    close: "Close",
    contactLabel: "Contact",
    followLabel: "Follow",
    locationShort: "Sarajevo, Bosnia & Herzegovina",
    footerTagline: "Landscape architecture & horticulture",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  languageToggle: {
    label: "Language",
    en: "EN",
    bs: "BS",
  },

  hero: {
    eyebrow: "Avliya Landscape Studio — Sarajevo",
    line1: "Gardens with",
    line2: "a sense of",
    line3: "future.",
    description:
      "Exterior and interior landscape design — a fusion of functionality, aesthetics, and sustainability, composed of woody species, perennials, and ornamental grasses.",
    discover: "Discover the studio",
    cornerLeft: "01 / Studio",
    cornerRight: "Est. Sarajevo",
  },

  studio: {
    eyebrow: "Avliya Landscape Studio",
    heading:
      "A studio at the intersection of nature, architecture, and the quiet rhythm of the seasons.",
    description:
      "We design and build exterior and interior landscapes — gardens, courtyards, terraces, and green interiors — composed with perennials, ornamental grasses, and woody species chosen for the Balkan climate and the life of the people who inhabit them.",
    cards: [
      {
        title:
          "A studio where horticulture meets architectural precision at every scale",
        caption: "Planting composition",
      },
      {
        title:
          "Exterior landscapes shaped by light, season, and the rhythm of the site",
        caption: "Garden in autumn light",
      },
      {
        title:
          "Interior landscapes that bring living greenery into the daily rhythm of a home",
        caption: "Indoor greenery",
      },
      {
        title:
          "A practice rooted in Sarajevo, designed for the climate of the Balkans",
        caption: "Native perennials",
      },
    ],
  },

  philosophy: {
    eyebrow: "Philosophy",
    heading:
      "Green space is a fusion of functionality, aesthetics, and sustainability.",
    p1:
      "Through the considered selection of woody species, perennials, and ornamental grasses, we shape spaces that change with the seasons — spaces that hold their structure through winter and bloom with intention in spring.",
    p2:
      "Every project begins with a reading of the site: its light, its soil, its microclimate, and the daily rituals of the people who will live within it. The garden is then composed as a slow conversation between architecture and nature — never finished, always becoming.",
    stats: [
      { v: "12+", l: "Years practice" },
      { v: "80+", l: "Projects realised" },
      { v: "2.1k", l: "Community" },
    ],
  },

  process: {
    eyebrow: "Our Process",
    heading: "A living environment that is composed step by step.",
    steps: [
      {
        no: "01",
        title: "Consultation",
        period: "Week 1",
        description:
          "A first conversation at the site or in our studio. We listen to your daily rituals, your wishes, and the life you imagine inside the garden. We read the light, the soil, the views, and the boundaries.",
      },
      {
        no: "02",
        title: "Concept",
        period: "Weeks 2 – 4",
        description:
          "A design narrative emerges — the spatial idea, the planting palette, the materials. Sketches, mood imagery, and a planting strategy that responds to the rhythm of the Balkan seasons.",
      },
      {
        no: "03",
        title: "Design",
        period: "Weeks 4 – 8",
        description:
          "The concept becomes drawings: layout, levels, lighting, irrigation, and a detailed planting plan with woody species, perennials, and ornamental grasses selected for your microclimate.",
      },
      {
        no: "04",
        title: "Execution",
        period: "On site",
        description:
          "Our team builds the garden — soil preparation, hard landscaping, planting, and the first season of care. We work with trusted horticultural partners across Bosnia & Herzegovina.",
      },
      {
        no: "05",
        title: "Care",
        period: "Ongoing",
        description:
          "A garden is never finished. We offer seasonal maintenance, pruning, and replanting so the landscape matures with intention over the years.",
      },
    ],
  },

  projects: {
    eyebrow: "Selected Projects",
    heading:
      "A selection of gardens, courtyards, and green interiors across Bosnia & Herzegovina.",
    hint: "Drag horizontally to explore →",
    startProject: "Start a project",
    items: [
      {
        title: "Courtyard in the Old Town",
        location: "Sarajevo, BA",
        year: "2024",
        type: "Exterior",
        description:
          "A sheltered courtyard for a restored townhouse — limestone, hornbeam, and a fountain that marks the hours.",
      },
      {
        title: "Terrace above the Miljacka",
        location: "Sarajevo, BA",
        year: "2024",
        type: "Exterior",
        description:
          "A long terrace planted with ornamental grasses that move with the river wind and hold their form through winter.",
      },
      {
        title: "Green Interior, Residential",
        location: "Sarajevo, BA",
        year: "2023",
        type: "Interior",
        description:
          "A double-height living wall composed of ferns, pothos, and philodendrons — a small forest inside the home.",
      },
      {
        title: "Hillside Garden, Bjelašnica",
        location: "Bjelašnica, BA",
        year: "2023",
        type: "Exterior",
        description:
          "A mountain garden of native shrubs, stone, and perennials — designed to disappear under snow and return each spring.",
      },
      {
        title: "Cypress Walk, Mostar",
        location: "Mostar, BA",
        year: "2022",
        type: "Exterior",
        description:
          "A gravel allée of Italian cypress underplanted with lavender and santolina — Mediterranean form against Herzegovinian stone.",
      },
      {
        title: "Pergola & Rose Walk",
        location: "Ilidža, BA",
        year: "2022",
        type: "Exterior",
        description:
          "A walk of climbing roses and wisteria under a steel pergola, underplanted with salvia and catmint.",
      },
    ],
  },

  quote: {
    part1: "A garden is never finished — it is a slow conversation between",
    word1: "architecture",
    word2: "light",
    word3: "the seasons",
    part2: ".",
    attribution: "Avliya Landscape Studio",
  },

  services: {
    eyebrow: "Interior & Exterior",
    heading:
      "Gardens, courtyards, and green interiors — designed for the life that flows through them.",
    list: [
      {
        title: "Spacious floor-to-ceiling planting",
        description:
          "Layered compositions of trees, shrubs, and perennials that frame views and create depth from every window.",
      },
      {
        title: "Ceiling heights of mature woody species",
        description:
          "Hornbeam, amelanchier, and parrotia trained as living architecture — structure that holds the garden through every season.",
      },
      {
        title: "Enchanting perennial & grass borders",
        description:
          "Long-season borders of salvia, nepeta, calamagrostis, and miscanthus — composed for movement, light, and pollinators.",
      },
    ],
    capabilitiesLabel: "Capabilities",
    capabilities: [
      "Exterior landscape design",
      "Interior green design",
      "Horticulture & planting",
      "Courtyards & terraces",
      "Living walls",
      "Lighting design",
      "Irrigation systems",
      "Seasonal maintenance",
      "Native plant communities",
      "Garden architecture",
    ],
  },

  booking: {
    eyebrow: "Book a consultation",
    line1: "Let's compose",
    line2: "your garden.",
    description:
      "Book a first conversation with our studio. We will read the site together and explore what the garden could become — over the next season, and over the next decade.",
    studioLabel: "Studio",
    studioValue: "Sarajevo, Bosnia & Herzegovina",
    appointment: "By appointment only",
    directLabel: "Direct",
    cta: "Start a project",
  },

  gallery: {
    eyebrow: "Gallery",
    heading:
      "Moments from the studio — light, season, and a slow conversation with the site.",
    images: [
      { alt: "Stone path through perennial garden" },
      { alt: "Indoor green wall" },
      { alt: "Garden in autumn light" },
      { alt: "Designed planting composition" },
      { alt: "Italian garden — cypress allée with parterre hedges" },
    ],
  },

  contact: {
    eyebrow: "Contact",
    heading: "Tell us about your site.",
    description:
      "Share the location, the size, and a few words about how you live in the space. We reply to every enquiry within two working days.",
    studioLeadLabel: "Studio lead",
    studioLeadName: "Mirna Krpo",
    studioLeadRole: "Landscape architect & horticulturist",
    emailLabel: "Email",
    locationLabel: "Location",
    locationValue: "Sarajevo\nBosnia & Herzegovina",
    followLabel: "Follow",
    instagramLabel: "Instagram — @avliya_landscape_studio",
    facebookLabel: "Facebook — AvliYa Landscape",
    formTitle: "Enquiry",
    formSubtitle: "Avliya Landscape Studio",
    fieldName: "Name *",
    fieldEmail: "Email *",
    fieldPhone: "Phone",
    fieldLocation: "Site location",
    fieldSize: "Approx. size (m²)",
    fieldMessage: "Message",
    defaultMessage:
      "Hello! I'm interested in a landscape design for my garden and would appreciate more information.",
    newsletterLabel:
      "I would like to subscribe to the studio newsletter and receive occasional updates about new projects and seasonal notes.",
    submit: "Send",
    successEyebrow: "Message sent",
    successTitle: "Thank you.",
    successBody:
      "Your enquiry has reached the studio. We will be in touch within two working days to schedule a first conversation.",
    sendAnother: "Send another message",
  },

  footer: {
    eyebrow: "Avliya Landscape Studio",
    wordmark: "Avliya",
    startProject: "Start a project",
    description:
      "Landscape architecture, horticulture & interior/exterior green design from Sarajevo, Bosnia & Herzegovina.",
    navLabel: "Navigation",
    followLabel: "Follow",
    contactLabel: "Contact",
    locationValue: "Sarajevo\nBosnia & Herzegovina",
    studioLeadLabel: "Studio lead",
    studioLeadName: "Mirna Krpo",
    studioLeadRole1: "Landscape architect",
    studioLeadRole2: "& horticulturist",
    copyright: "Avliya Landscape Studio. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
    designedIn: "Designed in the spirit of slow gardens — Sarajevo",
  },

  scrollToTop: "Scroll to top",
};

const bs: Translation = {
  htmlLang: "bs",
  documentTitle: "Avliya Landscape Studio — Vrtovi sa osjećajem budućnosti",
  metaDescription:
    "Avliya Landscape Studio projektuje i gradi eksterijerne i interijerne pejzaže — spoj funkcionalnosti, estetike i održivosti. Bazirano u Sarajevu, Bosna i Hercegovina.",

  nav: {
    studio: "Studio",
    philosophy: "Filozofija",
    process: "Proces",
    projects: "Projekti",
    services: "Usluge",
    gallery: "Galerija",
    contact: "Kontakt",
  },
  header: {
    contactUs: "Kontaktirajte nas",
    menu: "Meni",
    close: "Zatvori",
    contactLabel: "Kontakt",
    followLabel: "Pratite",
    locationShort: "Sarajevo, Bosna i Hercegovina",
    footerTagline: "Pejzažna arhitektura i hortikultura",
    openMenu: "Otvori meni",
    closeMenu: "Zatvori meni",
  },
  languageToggle: {
    label: "Jezik",
    en: "EN",
    bs: "BS",
  },

  hero: {
    eyebrow: "Avliya Landscape Studio — Sarajevo",
    line1: "Vrtovi sa",
    line2: "osjećajem",
    line3: "budućnosti.",
    description:
      "Eksterijerni i interijerni pejzažni dizajn — spoj funkcionalnosti, estetike i održivosti, komponovan od drvenastih vrsta, perena i ukrasnih trava.",
    discover: "Otkrijte studio",
    cornerLeft: "01 / Studio",
    cornerRight: "Sarajevo",
  },

  studio: {
    eyebrow: "Avliya Landscape Studio",
    heading:
      "Studio na presjeku prirode, arhitekture i tihog ritma sezona.",
    description:
      "Projektujemo i gradimo eksterijerne i interijerne pejzaže — vrtove, dvorišta, terase i zelene interijere — komponovane sa perenama, ukrasnim travama i drvenastim vrstama odabranim za balkansku klimu i život ljudi koji ih nastanjuju.",
    cards: [
      {
        title:
          "Studio gdje se hortikultura susreće sa arhitektonkom preciznošću na svakoj skali",
        caption: "Kompozicija sadnje",
      },
      {
        title:
          "Eksterijerni pejzaži oblikovani svjetlošću, sezonom i ritmom lokacije",
        caption: "Vrt u jesenjem svjetlu",
      },
      {
        title:
          "Interijerni pejzaži koji unose živu zelen u dnevni ritam doma",
        caption: "Zeleno interijera",
      },
      {
        title:
          "Praksa ukorijenjena u Sarajevu, dizajnirana za klimu Balkana",
        caption: "Autohtone perene",
      },
    ],
  },

  philosophy: {
    eyebrow: "Filozofija",
    heading:
      "Zeleni prostor je spoj funkcionalnosti, estetike i održivosti.",
    p1:
      "Kroz promišljen odabir drvenastih vrsta, perena i ukrasnih trava, oblikujemo prostore koji se mijenjaju sa sezonama — prostore koji zadržavaju strukturu kroz zimu i cvjetaju sa namjerom u proljeće.",
    p2:
      "Svaki projekat počinje čitanjem lokacije: njene svjetlosti, zemlje, mikroklime i dnevnih rituala ljudi koji će u njoj živjeti. Vrt se zatim komponuje kao spor razgovor između arhitekture i prirode — nikada završen, uvijek u nastajanju.",
    stats: [
      { v: "12+", l: "Godina prakse" },
      { v: "80+", l: "Realizovanih projekata" },
      { v: "2.1k", l: "Zajednica" },
    ],
  },

  process: {
    eyebrow: "Naš proces",
    heading: "Životna sredina koja se komponuje korak po korak.",
    steps: [
      {
        no: "01",
        title: "Konsultacije",
        period: "Sedmica 1",
        description:
          "Prvi razgovor na lokaciji ili u našem studiju. Slušamo vaše dnevne rituale, vaše želje i život koji zamišljate u vrtu. Čitamo svjetlost, zemlju, poglede i granice.",
      },
      {
        no: "02",
        title: "Koncept",
        period: "Sedmice 2 – 4",
        description:
          "Pojavljuje se narativ dizajna — prostorna ideja, paleta sadnje, materijali. Skice, mood slike i strategija sadnje koja odgovara ritmu balkanskih sezona.",
      },
      {
        no: "03",
        title: "Dizajn",
        period: "Sedmice 4 – 8",
        description:
          "Koncept postaje crteži: layout, nivoi, osvjetljenje, navodnjavanje i detaljan plan sadnje sa drvenastim vrstama, perenama i ukrasnim travama odabranim za vašu mikroklimu.",
      },
      {
        no: "04",
        title: "Izvođenje",
        period: "Na terenu",
        description:
          "Naš tim gradi vrt — priprema zemlje, tvrdi pejzaž, sadnja i prva sezona njege. Radimo sa pouzdanim hortikulturnim partnerima širom Bosne i Hercegovine.",
      },
      {
        no: "05",
        title: "Njega",
        period: "Kontinuirano",
        description:
          "Vrt nikada nije završen. Nudimo sezonsko održavanje, rezidbu i presađivanje kako bi pejzaž sazrijevao sa namjerom kroz godine.",
      },
    ],
  },

  projects: {
    eyebrow: "Odabrani projekti",
    heading:
      "Izbor vrtova, dvorišta i zelenih interijera širom Bosne i Hercegovine.",
    hint: "Prevucite horizontalno za istraživanje →",
    startProject: "Započnite projekat",
    items: [
      {
        title: "Dvorište u starom gradu",
        location: "Sarajevo, BIH",
        year: "2024",
        type: "Eksterijer",
        description:
          "Zaštićeno dvorište obnovljene gradske kuće — krečnjak, grab i česma koja obilježava sate.",
      },
      {
        title: "Terasa iznad Miljacke",
        location: "Sarajevo, BIH",
        year: "2024",
        type: "Eksterijer",
        description:
          "Duga terasa zasađena ukrasnim travama koje se pomiču sa riječnim vjetrom i zadržavaju formu kroz zimu.",
      },
      {
        title: "Zeleni interijer, stambeni",
        location: "Sarajevo, BIH",
        year: "2023",
        type: "Interijer",
        description:
          "Dvospratni zeleni zid od paprati, pothosa i filodendrona — mala šuma unutar doma.",
      },
      {
        title: "Vrt na padini, Bjelašnica",
        location: "Bjelašnica, BIH",
        year: "2023",
        type: "Eksterijer",
        description:
          "Planinski vrt autohtonih žbunova, kamena i perena — dizajniran da nestane pod snijegom i vrati se svakog proljeća.",
      },
      {
        title: "Aleja čempresa, Mostar",
        location: "Mostar, BIH",
        year: "2022",
        type: "Eksterijer",
        description:
          "Šljunčana aleja italijanskih čempresa podsađena lavandom i santolinom — mediteranska forma naspram hercegovačkog kamena.",
      },
      {
        title: "Pergola i aleja ruža",
        location: "Ilidža, BIH",
        year: "2022",
        type: "Eksterijer",
        description:
          "Aleja penjačkih ruža i glicinije ispod čelične pergole, podsađena žalfijom i mačjom metvicom.",
      },
    ],
  },

  quote: {
    part1: "Vrt nikada nije završen — to je spor razgovor između",
    word1: "arhitekture",
    word2: "svjetlosti",
    word3: "sezona",
    part2: ".",
    attribution: "Avliya Landscape Studio",
  },

  services: {
    eyebrow: "Interijer i eksterijer",
    heading:
      "Vrtovi, dvorišta i zeleni interijeri — dizajnirani za život koji kroz njih protiče.",
    list: [
      {
        title: "Prostrana sadnja od poda do plafona",
        description:
          "Slojevite kompozicije drveća, žbunova i perena koje uokviruju poglede i stvaraju dubinu iz svakog prozora.",
      },
      {
        title: "Visine zrelih drvenastih vrsta",
        description:
          "Grab, japonska kruška i parocija formirani kao živa arhitektura — struktura koja drži vrt kroz svaku sezonu.",
      },
      {
        title: "Očaravajuće bordure perena i trava",
        description:
          "Bordure duge sezone od žalfije, mačje metvice, treskovine i miscanthusa — komponovane za pokret, svjetlost i oprašivače.",
      },
    ],
    capabilitiesLabel: "Mogućnosti",
    capabilities: [
      "Eksterijerni pejzažni dizajn",
      "Interijerni zeleni dizajn",
      "Hortikultura i sadnja",
      "Dvorišta i terase",
      "Zeleni zidovi",
      "Dizajn osvjetljenja",
      "Sistemi za navodnjavanje",
      "Sezonsko održavanje",
      "Autohtone biljne zajednice",
      "Vrtna arhitektura",
    ],
  },

  booking: {
    eyebrow: "Zakažite konsultacije",
    line1: "Komponujmo",
    line2: "vaš vrt.",
    description:
      "Zakažite prvi razgovor sa našim studijem. Zajedno ćemo pročitati lokaciju i istražiti šta vrt može postati — kroz sljedeću sezonu i kroz sljedeću deceniju.",
    studioLabel: "Studio",
    studioValue: "Sarajevo, Bosna i Hercegovina",
    appointment: "Samo po dogovoru",
    directLabel: "Direktno",
    cta: "Započnite projekat",
  },

  gallery: {
    eyebrow: "Galerija",
    heading:
      "Trenuci iz studija — svjetlost, sezona i spor razgovor sa lokacijom.",
    images: [
      { alt: "Kameni put kroz vrt perena" },
      { alt: "Zeleni zid interijera" },
      { alt: "Vrt u jesenjem svjetlu" },
      { alt: "Komponovana sadnja" },
      { alt: "Italijanski vrt — aleja čempresa sa parterre živicama" },
    ],
  },

  contact: {
    eyebrow: "Kontakt",
    heading: "Recite nam o vašoj lokaciji.",
    description:
      "Podijelite lokaciju, veličinu i nekoliko riječi o tome kako živite u prostoru. Odgovaramo na svaki upit u roku od dva radna dana.",
    studioLeadLabel: "Voditelj studija",
    studioLeadName: "Mirna Krpo",
    studioLeadRole: "Pejzažni arhitekta i hortikulturista",
    emailLabel: "Email",
    locationLabel: "Lokacija",
    locationValue: "Sarajevo\nBosna i Hercegovina",
    followLabel: "Pratite",
    instagramLabel: "Instagram — @avliya_landscape_studio",
    facebookLabel: "Facebook — AvliYa Landscape",
    formTitle: "Upit",
    formSubtitle: "Avliya Landscape Studio",
    fieldName: "Ime *",
    fieldEmail: "Email *",
    fieldPhone: "Telefon",
    fieldLocation: "Lokacija",
    fieldSize: "Približna veličina (m²)",
    fieldMessage: "Poruka",
    defaultMessage:
      "Zdravo! Zanima me pejzažni dizajn za moj vrt i cijenio/la bih više informacija.",
    newsletterLabel:
      "Želim da se prijavim na newsletter studija i primam povremena obavještenja o novim projektima i sezonskim bilješkama.",
    submit: "Pošalji",
    successEyebrow: "Poruka poslata",
    successTitle: "Hvala vam.",
    successBody:
      "Vaš upit je stigao do studija. Javićemo se u roku od dva radna dana da zakažemo prvi razgovor.",
    sendAnother: "Pošaljite drugu poruku",
  },

  footer: {
    eyebrow: "Avliya Landscape Studio",
    wordmark: "Avliya",
    startProject: "Započnite projekat",
    description:
      "Pejzažna arhitektura, hortikultura i interijerni/eksterijerni zeleni dizajn iz Sarajeva, Bosna i Hercegovina.",
    navLabel: "Navigacija",
    followLabel: "Pratite",
    contactLabel: "Kontakt",
    locationValue: "Sarajevo\nBosna i Hercegovina",
    studioLeadLabel: "Voditelj studija",
    studioLeadName: "Mirna Krpo",
    studioLeadRole1: "Pejzažni arhitekta",
    studioLeadRole2: "& hortikulturista",
    copyright: "Avliya Landscape Studio. Sva prava zadržana.",
    privacy: "Privatnost",
    terms: "Uslovi",
    designedIn: "Dizajnirano u duhu sporih vrtova — Sarajevo",
  },

  scrollToTop: "Nazad na vrh",
};

export const translations: Record<Locale, Translation> = { en, bs };
