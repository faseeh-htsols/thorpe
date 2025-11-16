import { INavItem, BannerDataType, BannerDataDictionary } from "@/types";

export const BannerData: BannerDataDictionary = {
  home: {
    backgroundImage: "/home-banner.jpg",
    title: "Welcome to Thorpe Hesley Dental",
    description: "Providing NHS and private treatments for decades",
    tagline: "Providing NHS and private treatments for decades",
    buttonText: "Book Your Appointment",
    buttonLink: "/contact-us",
    phoneNumber: "0114 245 7561",
    phoneLink: "tel:01142457561",
  },
  crownsAndBridges: {
    backgroundImage: "/crown-banner.jpg",
    title: "Crowns And Bridges",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Crowns And Bridges" },
    ],
  },
  Invisalign: {
    backgroundImage: "/inv-banner.jpg",
    title: "Invisalign®",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Invisalign®" },
    ],
  },

  hygiene: {
    backgroundImage: "/dental-banner.jpg",
    title: "Dental Examination & Hygiene",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Dental Examination & Hygiene" },
    ],
  },
  fillings: {
    backgroundImage: "/filling-banner.jpg",
    title: "Fillings",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Fillings" },
    ],
  },
  TeethWhitening: {
    backgroundImage: "/teeth-banner.jpg",
    title: "Teeth Whitening",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Teeth Whitening" },
    ],
  },
  airflow: {
    backgroundImage: "/air-banner.jpg",
    title: "Airflow",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Airflow" },
    ],
  },

  veneersSmileMakeovers: {
    backgroundImage: "/ven-banner.jpg",
    title: "Veneers & Smile Makeovers",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Veneers & Smile Makeovers" },
    ],
  },
  smilefastCompositeBonding: {
    backgroundImage: "/smilefast-banner.jpg",
    title: "SmileFast Composite Bonding",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "SmileFast Composite Bonding" },
    ],
  },

  dentalImplants: {
    backgroundImage: "/dentalimplant-banner.jpg",
    title: "Dental Implants",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Dental Implants" },
    ],
  },
  rootCanalTreatments: {
    backgroundImage: "/root-banner.jpg",
    title: "Root Canal Treatments",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Root Canal Treatments" },
    ],
  },
  extractionsAndWisdomTeeth: {
    backgroundImage: "/extraction-banner.jpg",
    title: "Extractions & Wisdom Teeth",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Extractions & Wisdom Teeth" },
    ],
  },
  singleMissingTooth: {
    backgroundImage: "/single-banner.jpg",
    title: "Single Missing Tooth",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Single Missing Tooth" },
    ],
  },
  multipleMissingTeeth: {
    backgroundImage: "/multi-banner.jpg",
    title: "Multiple Missing Teeth",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Multiple Missing Teeth" },
    ],
  },
  allTeethMissing: {
    backgroundImage: "/all-banner.jpg",
    title: "All Teeth Missing",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "All Teeth Missing" },
    ],
  },
  dentures: {
    backgroundImage: "/denture-banner.jpg",
    title: "Dentures",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Treatments", link: "/treatments" },
      { name: "Dentures" },
    ],
  },
  about: {
    backgroundImage: "/about.jpg",
    title: "About Thorpe Hesley",
    breadcrumbs: [{ name: "Home", link: "/" }, { name: "About Us" }],
  },
  team: {
    backgroundImage: "/team.png",
    title: "Meet The Team",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "About Us", link: "/about-us" },
      { name: "Meet The Team" },
    ],
  },
  contact: {
    backgroundImage: "/contact-us.jpg",
    title: "Contact Us",
    // buttonText: "Book Your Appointment",
    // buttonLink: "/contact-us",
    breadcrumbs: [{ name: "Home", link: "/" }, { name: "Contact Us" }],
  },
  fees: {
    backgroundImage: "/pricing-plan.jpg",
    title: "Pricing Plan",
    breadcrumbs: [{ name: "Home", link: "/" }, { name: "Fees" }],
  },
  pricing: {
    backgroundImage: "/pricing-plan.jpg",
    title: "Pricing Plans",

    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Pricing Plans", link: "/pricing-plans" },
    ],
  },
  smileGallery: {
    backgroundImage: "/smile-banner.jpg",
    title: "Smile Gallery",
    breadcrumbs: [{ name: "Home", link: "/" }, { name: "Smile Gallery" }],
  },
  dataProtection: {
    backgroundImage: "/smile-banner.jpg",
    title: "Data Protection",
    breadcrumbs: [{ name: "Home", link: "/" }, { name: "Data Protection" }],
  },
  privacyPolicy: {
    backgroundImage: "/smile-banner.jpg",
    title: "Privacy & Cookie Policy",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Privacy & Cookie Policy" },
    ],
  },
  complaints: {
    backgroundImage: "/smile-banner.jpg",
    title: "Complaints Procedure",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Complaints Procedure" },
    ],
  },
  termsOfUse: {
    backgroundImage: "/smile-banner.jpg",
    title: "Terms and Conditions",
    breadcrumbs: [
      { name: "Home", link: "/" },
      { name: "Terms and Conditions" },
    ],
  },
};

export const NAV_ITEMS: INavItem[] = [
  { name: "Home", link: "/" },
  {
    name: "About Us",
    dropdownType: "simple", // "simple" dropdown
    subItems: [
      { name: "About Us", link: "/about-us" },
      { name: "Meet The Team", link: "/about-us/team" },
    ],
  },
  {
    name: "Treatments",
    dropdownType: "mega", // "mega" dropdown
    subItems: [
      {
        title: "Routine Dentistry",
        // title: "Straighten",
        // link: "/treatments/straighten-align",
        navLinks: [
          {
            name: "Dental Examination And Hygiene",
            link: "/treatments/hygiene",
          },
          {
            name: "Fillings",
            link: "/treatments/fillings",
          },
          // /kids-braces
          {
            name: "Crowns And Bridges",
            link: "/treatments/crowns-and-bridges",
          },
          {
            name: "Root Canal Treatments",
            link: "/treatments/root-canal-treatments",
          },
          {
            name: "Dentures",
            link: "/treatments/dentures",
          },
          {
            name: "Extractions And Wisdom Teeth",
            link: "/treatments/extractions-and-wisdom-teeth",
          },
        ],
      },
      {
        title: "Cosmetic Dentistry",
        // title: "Enhance",
        // link: "/treatments/whiten-enhance",
        navLinks: [
          {
            name: "Invisalign®",
            link: "/treatments/invisalign",
          },
          {
            name: "Teeth Whitening",
            link: "/treatments/teeth-whitening",
          },
          {
            name: "Airflow",
            link: "/treatments/airflow",
          },
          {
            name: "Veneers And Smile Makeovers",
            link: "/treatments/veneers-and-smile-makeovers",
          },
          {
            name: "SmileFast Composite Bonding",
            link: "/treatments/smilefast-composite-bonding",
          },
        ],
      },
      {
        // title: "Repair",
        title: "Dental Implants",
        // link: "/treatments/prevent-protect",
        navLinks: [
          {
            name: "What Are Dental Implants",
            link: "/treatments/dental-implants",
          },
          {
            name: "Single Missing Tooth",
            link: "/treatments/single-missing-tooth",
          },
          {
            name: "Multiple Missing Teeth",
            link: "/treatments/multiple-missing-teeth",
          },
          {
            name: "All Teeth Missing",
            link: "/treatments/all-teeth-missing",
          },
        ],
      },
    ],
  },
  { name: "Smile Gallery", link: "/smile-gallery" },
  // { name: "Pricing Plans", link: "/pricing-plans" },
  { name: "Fees", link: "/fees" },
  { name: "Contact Us", link: "/contact-us" },

  // { name: "Book Now", link: "/" }, // Add link for consistency
];
export const WHY_THORPE = {
  heading:
    "Why <span class='text-secondary'>Thorpe Hesley</span> <br/> Dental Care?",
  paras: [
    "If you need a trusted NHS or private dentist in Thorpe Hesley who provides the best in dental care, then you're looking in the right place.",
    "Thorpe Hesley Dental Care has been established for decades and has since gone from strength to strength by building on our strong foundation to offer a broader range of general and cosmetic dental treatments to all our patients.",
    "Patient care is our priority. We invest in the best quality materials, the latest equipment, and our staff continually develop their skills to deliver excellence and a level of care that enhance a patient's treatment journey.",
  ],
  btnContent: "Find Out More",
  btnLink: "/about-us",
  image: "/why-thorpe.jpg",
};
export const TESTIMONIALS = {
  heading: "Testimonials",
  para: "What Our Patients say About Us",
  testimonials: [
    {
      name: "Catalin Barbut",
      para: "Since finding this dental practice, my smile has improved dramatically. The team's genuine care and expertise made me feel at ease from the start. Their cosmetic dentistry services exceeded my expectations, leaving me more confident than ever. I highly recommend them for exceptional care and results.",
    },

    {
      name: "Bogdan Hreniuc",
      para: "Dr. Patrugan was fantastic! They were incredibly helpful throughout my entire appointment. Not only were they gentle during the procedure, but they also took the time to explain everything clearly beforehand. I never felt confused or unsure about what was happening, which really put me at ease. Even complex procedures were broken down in a way that was easy to understand. I highly recommend Dr. Patrugan.",
    },
    {
      name: "Catalin Barbut",
      para: "Since finding this dental practice, my smile has improved dramatically. The team's genuine care and expertise made me feel at ease from the start. Their cosmetic dentistry services exceeded my expectations, leaving me more confident than ever. I highly recommend them for exceptional care and results.",
    },

    {
      name: "Bogdan Hreniuc",
      para: "Dr. Patrugan was fantastic! They were incredibly helpful throughout my entire appointment. Not only were they gentle during the procedure, but they also took the time to explain everything clearly beforehand. I never felt confused or unsure about what was happening, which really put me at ease. Even complex procedures were broken down in a way that was easy to understand. I highly recommend Dr. Patrugan.",
    },
  ],
};
export const OUR_VALUES = {
  heading: "Our Values",
  data: [
    {
      name: "Exceptional Service",
      para: "Our experienced dentists take the time to listen and explain treatment options to meet your individual needs, whilst providing high quality dentistry. We take time to discover and understand your treatment needs and we will give you a full breakdown of costs and what to expect at each appointment.",
      image: "/exceptional-service.svg",
      cta: {
        label: "Exceptional Service",
        href: "/about-us",
      },
    },
    {
      name: "Caring",
      para: "With a relaxed and friendly environment, you can be assured with the knowledge that you are in safe and caring hands at Thorpe Hesley. From our helpful, friendly and knowledgeable reception team, to our experienced and caring dentists, our policy is to ensure that time is spent to understand every patient’s unique needs and provide a lifetime of oral health and wellness for you and your family.",
      image: "/caring.svg",
      cta: {
        label: "Caring",
        href: "/about-us",
      },
    },
    {
      name: "Excellence",
      para: "We always strive to do exceptional work and continue to be known for it. Our team constantly develop their skills to deliver excellence and a level of care which enhance a patient's treatment journey. Furthermore, we received ticks in all areas at our last CQC inspection.",
      image: "/excellence.svg",
      cta: {
        label: "Excellence",
        href: "/about-us",
      },
    },
    {
      name: "Compassion",
      para: "We fully understand that some patients may suffer from dental anxiety and do our utmost best to make their visit a fulfilling and comfortable experience.",
      image: "/compassion.svg",
      cta: {
        label: "Compassion",
        href: "/about-us",
      },
    },
    {
      name: "Education",
      para: "Our team are given learning opportunities to develop their individual skills and to develop as a highly effective care team.",
      image: "/education.svg",
      cta: {
        label: "Education",
        href: "/about-us",
      },
    },
  ],
};
export const OUR_VALUES_FULL = {
  heading: "Our Values",
  data: [
    {
      name: "Exceptional Service",
      para: "Our experienced dentists take the time to listen and explain treatment options to meet your individual needs, whilst providing high quality dentistry. We take time to discover and understand your treatment needs and we will give you a full breakdown of costs and what to expect at each appointment.",
      image: "/exceptional-service.svg",
      cta: {
        label: "Exceptional Service",
        href: "/about-us",
      },
    },
    {
      name: "Caring",
      para: "At Thorpe Hesley Dental, you'll find a relaxed and friendly environment where you're always in safe, caring hands. From our knowledgeable reception team to our experienced dentists, we take time to understand your unique needs and are committed to supporting a lifetime of oral health and wellness for you and your family.",
      image: "/caring.svg",
      cta: {
        label: "Caring",
        href: "/about-us",
      },
    },
    {
      name: "Excellence",
      para: "We always strive to do exceptional work and continue to be known for it. Our team constantly develop their skills to deliver excellence and a level of care which enhance a patient's treatment journey. Furthermore, we received ticks in all areas at our last CQC inspection.",
      image: "/excellence.svg",
      cta: {
        label: "Excellence",
        href: "/about-us",
      },
    },
    {
      name: "Compassion",
      para: "We fully understand that some patients may suffer from dental anxiety and do our utmost best to make their visit a fulfilling and comfortable experience.",
      image: "/compassion.svg",
      cta: {
        label: "Compassion",
        href: "/about-us",
      },
    },
    {
      name: "Education",
      para: "Our team are given learning opportunities to develop their individual skills and to develop as a highly effective care team.",
      image: "/education.svg",
      cta: {
        label: "Education",
        href: "/about-us",
      },
    },
  ],
};
export const PARTNERS_WITH = [
  {
    src: "/denplan.png",
    alt: "Denplan",
  },
  {
    src: "/enlighten.png",
    alt: "Enlighten",
  },
  {
    src: "/general-dental.png",
    alt: "General Dental Council",
  },
  {
    src: "/biohorizons.png",
    alt: "Biohorizons",
  },
  {
    src: "/boutique.png",
    alt: "Boutique Whitening",
  },
  {
    src: "/smilefast.png",
    alt: "SmileFast",
  },
  {
    src: "/care-quality.png",
    alt: "Care Quality Commission",
  },
  {
    src: "/invisalign.png",
    alt: "Invisalign®",
  },
];
export const SMILE_GALLERY_HOME = [
  {
    src: "/smile-gallery/1.webp",
    alt: "Smile Gallery",
  },
  {
    src: "/smile-gallery/2.webp",
    alt: "Smile Gallery",
  },
  {
    src: "/smile-gallery/3.webp",
    alt: "Smile Gallery",
  },
  {
    src: "/smile-gallery/4.webp",
    alt: "Smile Gallery",
  },
  {
    src: "/smile-gallery/5.webp",
    alt: "Smile Gallery",
  },
  {
    src: "/smile-gallery/6.webp",
    alt: "Smile Gallery",
  },
];
export const TREATMENTS_HOME = {
  subHeading: "Treatments",
  heading: "What We Offer",
  tabs: [
    {
      name: "Routine Dentistry",
      icon: "/toothbrush.svg",
      data: [
        {
          image: "/dental-examination-hygiene.png",
          title: "Dental Examination And Hygiene ",
          href: "/treatments/hygiene",
        },
        {
          image: "/fillings.png",
          title: "Fillings",
          href: "/treatments/fillings",
        },
        {
          image: "/crowns-and-bridges.png",
          title: "Crowns And Bridges",
          href: "/treatments/crowns-and-bridges",
        },
        {
          image: "/root-canal-treatments.png",
          title: "Root canal Treatments",
          href: "/treatments/root-canal-treatments",
        },
        {
          image: "/dentures.png",
          title: "Dentures",
          href: "/treatments/dentures",
        },
        {
          image: "/extractions-wisdom-teeth.png",
          title: "Extractions And Wisdom Teeth",
          href: "/treatments/extractions-and-wisdom-teeth",
        },
      ],
    },
    {
      name: "Cosmetic Dentistry",
      data: [
        {
          image: "/dental-examination-hygiene.png",
          title: "Invisalign®",
          href: "/treatments/invisalign",
        },
        {
          image: "/fillings.png",
          title: "Teeth Whitening",
          href: "/treatments/teeth-whitening",
        },
        {
          image: "/crowns-and-bridges.png",
          title: "Airflow",
          href: "/treatments/airflow",
        },
        {
          image: "/root-canal-treatments.png",
          title: "Veneers And Smile Makeovers",
          href: "/treatments/veneers-and-smile-makeovers",
        },
        {
          image: "/dentures.png",
          title: "SmileFast Composite Bonding",
          href: "/treatments/smilefast-composite-bonding",
        },
      ],
    },
    {
      name: "Dental Implants",
      icon: "/dental-implant.svg",
      data: [
        {
          image: "/dental-examination-hygiene.png",
          title: "What Are Dental Implants",
          href: "/treatments/dental-implants",
        },
        {
          image: "/fillings.png",
          title: "Single Missing Tooth",
          href: "/treatments/single-missing-tooth",
        },
        {
          image: "/crowns-and-bridges.png",
          title: "Multiple Missing Teeth",
          href: "/treatments/multiple-missing-teeth",
        },
        {
          image: "/root-canal-treatments.png",
          title: "All Teeth Missing",
          href: "/treatments/all-teeth-missing",
        },
        // {
        //   image: "/dentures.png",
        //   title: "FD",
        //   href: "/",
        // },
      ],
    },
  ],
};
export const MEET_THE_TEAM = {
  heading: "Meet The Team",
  btn: "View Full Team",
  link: "/about-us/team",
  teamMembers: [
    {
      name: "Claudiu Patrugan",
      position: "Dentist",
      gdc: "168916",
      education: "BChD, MFGDP(UK), DPDS.",
      image: "/claudiu-patrugan.png",
    },
    {
      name: "Yasin Elwajeh",
      position: "Dentist",
      gdc: "106372",
      education: "Doctor in Dentistry (DD) Jordan 2012, Statutory Exam 2016",
      image: "/team/unknown-boy.png",
    },
    {
      name: "Stacey Stones",
      position: "Dental Hygienist / Therapist",
      gdc: "152721",
      image: "/stacey-stones.png",
    },
    {
      name: "Clare Varley",
      position: "Practice Manager",
      image: "/clare-varley.png",
    },
    {
      name: "Faye Micklethwaite",
      position: "Dentist",
      gdc: "187527",
      image: "/faye-micklethwaite.png",
    },
    {
      name: "Selina Ahmed",
      position: "Dentist",
      gdc: "271574",
      education: "Doctor in Dentistry (DD) Jordan 2012, Statutory Exam 2016",
      image: "/selina-ahmed.png",
    },
    {
      name: "Alina Patrugan",
      position: "Dental Nurse",
      gdc: "293828",
      image: "/team/patrugan.jpg",
    },
    {
      name: "Emily Wright",
      position: "Apprentice Dental Nurse",
      image: "/team/emily.jpg",
    },
    {
      name: "Dawn Griffin",
      position: "Dental Nurse",
      gdc: "106372",
      image: "/team/dawn.jpg",
    },
  ],
};
export const FOOTER_LINKS = [
  {
    name: "Terms Of Use",
    link: "/terms-of-use",
  },
  {
    name: "Complaints",
    link: "/complaints",
  },
  {
    name: "Data Protection",
    link: "/data-protection",
  },
  {
    name: "Privacy & Cookie Policy",
    link: "/privacy-cookie-policy",
  },
];
export const TEAM_FULL = [
  {
    name: "Claudiu Patrugan",
    designation: "Dentist",
    gdc: "168916",
    education: "BChD, MFGDP(UK), DPDS.",
    image: "/team/claudiu-patrugan.png",
  },
  {
    name: "Yasin Elwajeh",
    designation: "Dentist",
    gdc: "106372",
    education: "Doctor in Dentistry (DD) Jordan 2012, Statutory Exam 2016",
    image: "/team/unknown-boy.png",
  },
  {
    name: "Selina Ahmed",
    designation: "Dental Hygienist / Therapist",
    gdc: "271574",
    education: "Doctor in Dentistry (DD) Jordan 2012, Statutory Exam 2016",
    image: "/team/selina-ahmed.png",
  },
  {
    name: "Stacey Stones",
    designation: "Dental Hygienist / Therapist",
    gdc: "152721",
    image: "/team/stacey-stones.png",
  },
  {
    name: "Clare Varley",
    designation: "Practice Manager",
    image: "/team/clare-varley.png",
  },
  {
    name: "Faye Micklethwaite",
    designation: "Dental Nurse",
    gdc: "187527",
    image: "/team/faye-micklethwaite.png",
  },
  {
    name: "Alina Patrugan",
    designation: "Dental Nurse",
    gdc: "293828",
    image: "/team/patrugan.jpg",
  },
  {
    name: "Emily Wright",
    designation: "Apprentice Dental Nurse",
    image: "/team/emily.jpg",
  },
  {
    name: "Dawn Griffin",
    designation: "Dental Nurse",
    gdc: "128852",
    image: "/team/dawn.jpg",
  },
];
export const TEETH_WHITENING = {
  intro: {
    heading: "The Two Whitening Systems We Offer",
  },
  types: {
    heading: "Benefits Of Invisalign® Over A Traditional Brace",
    description:
      "So, besides the cosmetic benefits of using Invisalign® to obtain the perfect set of teeth, what other advantages does this innovative product have over the traditional metal brace?",
    items: [
      {
        title: "Enlighten",
        description:
          "The best system on the market that guarantees you a B1 shade of white which is the whitest your teeth can naturally go. This includes a revolutionary Evo-white toothpaste and a serum that locks the solution into the tooth surface. Enlighten whitening priced at £550.",
        image: "/t1.jpg",
      },
      {
        title: "Boutique Night or Day",
        description:
          "Uses whitening gel with hydrogen peroxide using a custom tray that fits in the mouth for either 1.5 hours during the day, or overnight as you sleep. Boutique whitening priced at £330.",
        image: "/t2.png",
      },
    ],
  },
  indications: {
    heading: "Why whiten teeth?",
    points: [
      "With time and age your teeth have yellowed",
      "Your teeth are stained from things like drinking coffee & tea and from smoking",
      "You've always wanted a beautiful white smile to boost your confidence and self-esteem",
    ],
    ctaText: "Book Your Appointment",
    ctaLink: "/contact-us",
    image: "/blue-light-2.png",
  },
  image: "/thoot.jpg",
};

export const AIRFLOW_CONTENT = {
  intro:
    "Our Airflow treatment removes simple tooth staining caused by red wine, tea, coffee, and smoking. It can help to improve the lustre of teeth and make them feel incredibly fresh and clean. Although not a tooth whitening treatment, the airflow will improve tooth brightness and can be an immediate, cost-effective way to help bring back that sparkle to your smile*",
  overview: {
    heading: "What is Airflow polishing?",
    paragraphs: [
      "Airflow polishing is a new hygiene cleaning treatment that uses a mixture of air, jet water and sodium bicarbonate to polish and clean your teeth dramatically during your hygiene visits.",
      "The treatment is not a chemical treatment and therefore there will be no risk to patients of any irritation or chemical burns.",
      "Airflow polishing is an advanced version of a scale and polish treatment, but the patient will walk away the same day with amazing, clean results.",
    ],
    cta: {
      text: "Book Your Appointment",
      href: "/contact-us",
    },
    image: "/air.png",
  },
  detail: {
    heading: "How does Airflow polishing work?",
    paragraph:
      "The Airflow polishing system shoots a high pressured blast of water, bicarbonate (variety of flavours), and air through a small nozzle onto the surfaces of the patients teeth and has been proven to be an effective tool at removing stains and plaque. Airflow is able to get into the nooks and crannies of your teeth, giving you an overall effective, good clean, leaving you with fresh, healthy teeth and gums.",
  },
};

export const VENEERS_AND_SMILE_MAKEOVERS_CONTENT = {
  heading: "Are your teeth stained, chipped, or not aligned?",
  paragraphs: [
    "A veneer is a very thin, tooth-coloured piece of porcelain that is bonded on top of your own tooth. Based on your needs, we can adjust the shape of your veneers to make your teeth overall look longer and or closer together. You can have just one veneer or a whole set as part of a smile makeover.",
    "Your veneers will be very carefully matched in size, shape and colour so they blend naturally with your existing teeth. Following minimal preparation of the existing tooth, the veneer is attached with a strong dental adhesive.",
    "At Thorpe Hesley, all of our veneers are produced from materials of the highest quality and we only work with the best dental labs.",
  ],
  priceText: "FROM £450 PER TOOTH",
  image: "/d1.png",
};

export const SMILEFAST_COMPOSITE_BONDING_CONTENT = {
  intro: {
    heading:
      "Are you conscious of gaps between your teeth? Do you want a cost effective smile makeover in one visit?",
    paragraphs: [
      "If the answer is yes to any of the above, then you should consider having dental bonding to improve your smile.",
    ],
  },
  details: {
    paragraphs: [
      "At Thorpe Hesley, we use dental bonding to treat a vast range of dental imperfections:",
    ],
    bulletPoints: [
      "Chipped teeth",
      "Gaps between the teeth",
      "Discolouration",
      "Uneven teeth",
    ],
    closingParagraphs: [
      "Cosmetic dental bonding is used to improve the shape and colour of teeth in a single visit. Composite bonding is less expensive as compared to veneers and involves the use of tooth coloured resin to recontour your teeth leading to huge improvements in a smile.",
      "The procedure is safe and painless and allows you to see the amazing results straightaway.",
    ],
  },
  image: "/3-tooth.png",
};
export const INVISALIGN_CONTENT = {
  intro: {
    heading: "Straighten your teeth discretely with clear aligners",
    description:
      "Invisalign® has revolutionised the treatment of misaligned teeth. If you wish for straight, aligned teeth, you need not settle for uncomfortable traditional braces!<br/><br/>Invisalign® is a virtually invisible method of straightening your teeth. You will be fitted with removable, clear aligners that have been specifically crafted to fit your teeth. You wear them for 22 hours each day for a prolonged period as they gently adjust your teeth to produce a straighter, beautiful smile.",
  },
  types: {
    heading: "Benefits Of Invisalign® Over A Traditional Brace",
    description:
      "So, besides the cosmetic benefits of using Invisalign® to obtain the perfect set of teeth, what other advantages does this innovative product have over the traditional metal brace?",
    items: [
      {
        title: "Invisible Appearance",
        description:
          "Invisalign® trays are virtually invisible! They are clear, so they don't detract from your face or smile.",
        image: "/s1.png",
      },
      {
        title: "Comfort",
        description:
          "Invisalign® trays are made of smooth plastic making Invisalign® much more comfortable than traditional metal braces. There are no sharp/extruding edges or pieces of Invisalign® and the trays are custom made to fit your teeth and mouth.",
        image: "/s2.png",
      },
      {
        title: "Improved Cleanliness",
        description:
          "Invisalign® trays are removable - when you are ready to brush and floss your teeth just remove the trays, clean your teeth, then pop them back in. The trays themselves can also be cleaned.",
        image: "/s3.png",
      },
      {
        title: "Saves Time",
        description:
          "With Invisalign® you will be able to spend less time at the orthodontist or dentist’s office as they only need to be maintained every 6 weeks on average.",
        image: "/s4.png",
      },
      {
        title: "Eat The Foods you Enjoy",
        description:
          "Food restrictions are one of the worst parts about teeth straightening with many orthodontic options. These issues are not a problem for Invisalign®. You can remove the trays and eat whatever you want",
        image: "/s5.png",
      },
      {
        title: "Beautifully Straight Teeth",
        description:
          "The results speak for themselves  and Invisalign leads to beautifully straight teeth and a wonderful smile. Possibly the best reason to use Invisalign®!",
        image: "/s6.png",
      },
    ],
  },
  indications: {
    heading: "Invisalign® ClinCheck ",
    description:
      "Trying to imagine how your teeth would look if they were straight is a thing of the past. We can show you a 3D digital video of your teeth now and after the treatment with an Invisalign® ClinCheck.<br/><br/>A ClinCheck is usually performed after your Free Invisalign® Consultation. There is a small cost to creating the before & after, which is discounted from the price of the treatment if you decide to go ahead.",
    ctaText: "Book Your Appointment",
    ctaLink: "/contact-us",
    image: "/floss-handling.png",
  },
  image: "/thoot.jpg",
};

export const HYGIENE_CONTENT = {
  types: {
    items: [
      {
        title: "Dental Examination",
        description:
          "During your dental checkup, our dentists will conduct a thorough examination of your mouth, teeth and gums. They will also carry out an oral cancer screen as standard. We understand the importance of detecting these conditions as early as possible in order to treat them effectively. It's simple, prevention is better than cure. If dental conditions are left untreated, they can cause unnecessary pain, discomfort and potentially further costs requiring emergency dental treatment.We are committed to providing our patients with very high standards of preventative and general dental care. We advise all patients attend regular dental examinations to help maintain healthy teeth and gums and detect problems early.",
        image: "/de1.png",
      },
      {
        title: "Hygiene",
        description:
          "Our dental hygienists are a huge part of our dental team. Both Katie and Amber play a vital role in the dental health of our patients and help prevent dental disease.",
        image: "/de2.png",
      },
    ],
  },
  indications: {
    heading: "What can our dental hygienists do for you?",
    points: [
      "Personal advice on your oral hygiene needs",
      "Provide professional teeth cleaning",
      "Work in partnership with you to help you keep your teeth for life",
    ],
    ctaText: "Book Your Hygiene Visit",
    ctaLink: "/contact-us",
    image: "/de3.png",
  },
  image: "/de3.png",
  cta: {
    text: "Book Your Appointment",
    href: "/contact-us",
  },
};

export const FILLINGS_CONTENT = {
  intro: {
    heading: "Fillings",
    description:
      "The repair of a decayed, fractured, or cracked tooth is often done by composite filling. The colour of the filling material is retained to tailor the natural color of the teeth and to enhance the beauty of a smile.",
  },
  indications: {
    heading: "Pros in Fillings",
    points: [
      "The composite filling matches the remaining tooth, so it looks completely natural and very comfortable.",
      "The strength of the resin bond with the tooth is good and increases the durability of the tooth, helping the original strength remain.",
      "Composite fillings are used to treat a variety of dental concerns such as filling, fractured, chipped, or broken teeth.",
      "Composite fillings are resistant to corrosion and breakage.",
    ],
    description:
      "Composite fillings restore strength and appearance while providing long-lasting protection for the tooth.",
    ctaText: "Book Your Appointment",
    ctaLink: "/contact-us",
    image: "/fill.png",
  },
  image: "/fill.png",
  cta: {
    text: "Book Your Appointment",
    href: "/contact-us",
  },
};

export const CROWNS_AND_BRIDGES_CONTENT = {
  intro: {
    heading: "What Are Crowns?",
    description:
      "Crown also known as 'cap' is used to cover an already existing tooth that is greatly damaged or in danger of breakage. Crowns are also used to cover the implant screws.",
  },
  types: {
    heading: "Types Of Dental Crowns",
    description: "Based on the material there are four types of dental crowns",
    items: [
      {
        title: "Ceramic Dental Crowns",
        description:
          "Ceramic dental crowns are made up of ceramic based dental materials such as porcelain material. Porcelain is known for its natural translucent color, similar to the teeth. Because of its natural teeth color, it is widely use to prepare teeth that are more visible i:e front teeth however, it can also be use to prepare the posterior (back) teeth or as required.",
        image: "/thoot.jpg",
      },
      {
        title: "Metal Crowns",
        description:
          "As the name suggests, these crowns are made up of metal based alloys. These are non-corrosive, resistant to wear and strong in nature.",
        image: "/cr1.png",
      },
      {
        title: "Gold Alloys",
        description:
          "These crowns are made up of gold alloys. These gold crowns are strong in nature and resistant to wear.",
        image: "/cr2.png",
      },
      {
        title: "Porcelain Fused Metallic Crowns",
        description:
          "Porcelain fused metallic crowns are made up in a combination of porcelain material with metal base.",
        image: "/cr3.png",
      },
    ],
  },
  indications: {
    heading: "Indications For Dental Crowns",
    description:
      "A dental professional will be able to recommend if an individual need a crown or not. However, some of the common indications are as follows",
    points: [
      "A root canal treated back tooth usually requires a crown.",
      "After placement of a dental implant, the screw must not be left empty. It should be cover with dental crown to restore the functions. After all, the main goal of an implant is to provide and restore chewing and speech functions with improve aesthetics.",
      "Crowns can also be used to cover a fractured tooth, poorly shaped or discolored tooth.",
    ],
    ctaText: "Book Your Appointment",
    ctaLink: "/contact-us",
    image: "/tooth-picking.jpg",
  },
  image: "/thoot.jpg",
};
export const DENTAL_BRIDGES_CONTENT = {
  intro: {
    heading: "What Are Dental Bridges?",
    description:
      "A dental bridge is a fixed option which can be used to fill missing teeth. A dental bridge is basically a single unit with multiple crowns connected as one piece. Dental bridges are supported by either natural teeth or implants.",
    subDescription:
      "Dental bridges are made up of a variety of materials and in a combination of metals, porcelain, and gold.",
  },
  types: {
    heading: "Types Of Dental Bridges",
    description: "Dental bridges are available in two main types",
    items: [
      {
        title: "Cantilever Bridges",
        description:
          "These consist of two or three crowns supported to natural or implants on both sides with a free (pontic) tooth in between.",
        image: "/teeth-white.jpg",
      },
      {
        title: "Maryland Bridges",
        description:
          "It consists of wings made up of porcelain or metal on both sides bonded to the natural teeth and a crown in between.",
        image: "/cr4.png",
      },
    ],
  },
  cta: {
    text: "Book Your Appointment",
    href: "/contact-us",
  },

  image: "/teeth-white.jpg",
};
export const WHITENING_PRICE = {
  heading: "Enlighten Whitening £550<br/>Boutique FOR £330",
};
export const WHITENING_ONE = {
  heading: "Is Tooth Whitening Safe?",
  description:
    "Tooth whitening is safe when prescribed by a qualified dental health professional. You should never have your teeth whitened in beauty salons or hairdressing salons as these are unregulated and could cause long-term damage to your teeth and gums.",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const AIRFLOW_ONE = {
  heading: "How does Airflow polishing work?",
  description:
    "The Airflow polishing system shoots a high pressured blast of water, bicarbonate (variety of flavours), and air through a small nozzle onto the surfaces of the patients teeth and has been proven to be an effective tool at removing stains and plaque. Airflow is able to get into the nooks and crannies of your teeth, giving you an overall effective, good clean, leaving you with fresh, healthy teeth and gums.",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};

export const SMILEFAST_COMPOSITE_BONDING_PRICING = {
  heading: "From £250 Per Tooth",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
  image: "/smf.jpg",
  imageLink: "https://smilefast.com",
};

export const INVIS_ONE = {
  heading: "Prices From £1850",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const VEN_ONE = {
  heading: "From £450 Per Tooth",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const SIN_ONE = {
  heading: "Single Implant From £2,300",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const ALL_ONE = {
  heading: "Fixed Teeth In A Day Starting From £14,000",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const HYGIENE_CARE = {
  // heading: "Care For Dental Bridges And Crowns",
  description:
    "Our hygienists will scale your teeth to remove plaque (a soft, sticky layer of bacteria, food &amp; saliva) and hard tartar (calculus) deposits that have built up on your teeth over time. Most importantly, the hygienists will give you expert advice on how to keep your mouth healthy.<br/><br/>If tartar is allowed to build up on the teeth, it provides the right conditions for bacteria to thrive beside the gums. Regular cleaning, as well as deeper scaling and root-planing (cleaning under the gums), removes tartar and associated bacteria. This helps prevent decay as well as gum disease (gingivitis) and bone loss (periodontal disease), the major cause of tooth loss.<br/><br/>Regular hygiene appointments help maintain teeth for life.",
};
export const CROWNS_AND_BRIDGES_CARE = {
  heading: "Care For Dental Bridges And Crowns",
  description:
    "Crowns and bridges are expensive and do require specific attention and cleaning. Crowns and bridges should be cleaned thoroughly twice a day with brushing and flossing. The design of these both prosthetic devices is such that it collects the food debris and bacteria underneath. Inter-dental brushes and specialized bridge flosses can also be used to keep the bridges and crowns underneath. Dental visits should be maintained and followed regularly.",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const DENTURE_CARE = {
  heading: "Care For Dentures",
  description:
    "Just as natural teeth, dentures should be cleaned regularly and thoroughly. Dentures can be removed and cleaned with a toothbrush with regular toothpaste or specific denture cleaning tablets. Additionally, regular dental visits are compulsory to keep yourself up to date about your oral health.",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};
export const DENTURES_CONTENT = {
  intro: {
    heading: "What Are Dentures?",
    description:
      "Dentures are a great way to restore the functions of the teeth and they remarkably improve the patient's aesthetics as well. Dentures are one of the options available in the market for individuals with complete, or partial teeth loss.",
  },
  types: {
    items: [
      {
        title: "Complete Dentures",
        description:
          "These dentures restore all of the teeth of the patients. The complete dentures are delivered between 8-12 weeks after the removal of previous teeth. The dentures are placed on top of the gums that can be removed as required.",
        image: "/c1.png",
      },
      {
        title: "Partial Dentures",
        description:
          "As the name suggests, partial dentures are used to replace some missing teeth. These dentures are easy and removable. They are made up of either complete acrylic or cobalt chrome metal with acrylic.",
        image: "/c2.png",
      },
    ],
  },
  image: "/dentures.png",
  cta: {
    text: "Book Your Appointment",
    href: "/contact-us",
  },
};

export const DENTURES_VALPLAST_CONTENT = {
  heading: "Valplast Flexible Partial Denture",
  points: [
    "This an exciting newcomer to the denture field. It is ideal for those patients who have lost several but not all their teeth and require a partial denture.",
    "A conventional partial denture consists of an acrylic plate that fits over most of the roof of your mouth, which has a number of false teeth mounted on it.",
    "The Valplast flexible denture differs from these in that the plate is made from a flexible, plastic material which fits neatly into your mouth and is virtually invisible.",
  ],
  description:
    "This type of denture is very light, durable and comes in a range of 4 colours which are designed to match your own gum tissue.",
  ctaText: "Book Your Appointment",
  ctaLink: "/contact-us",
  image: "/big-open.png",
};

export const DENTURES_MANUFACTURING_CONTENT = {
  heading: "How Are Dentures Made?",
  points: [
    "A couple of impressions will be taken that help the dental technicians to make the dentures just as natural teeth. The dental technicians in collaboration with the dentists will make sure that the dentures completely fit your mouth.",
    "The final delivery of the dentures might take multiple visits and trials. Minor to major tweaks can be made according to the structure of the mouth.",
    "For the first time, wearing dentures will be slightly difficult and individuals will feel discomfort. However, over time the mouth and the patient get used to this new addition to the mouth.",
  ],
  ctaText: "Book Your Appointment",
  ctaLink: "/contact-us",
  image: "/m-open.png",
};

export const DENTURES_FAQ = {
  heading:
    "Here are a number of frequently asked questions that we receive from dental patients about Valplast flexible dentures.",
  items: [
    {
      question:
        "Can I have a Valplast flexible denture as part of an NHS treatment?",
      answer:
        "You will need to discuss this with your dentist, but typically they are usually only available as a private treatment.",
    },
    {
      question:
        "Can I have additional teeth added to my Valplast flexible denture at a later date?",
      answer:
        "In most cases you can. Your dentist will need to send your Valplast flexible denture to a certified Valplast laboratory to have the teeth added. This can take 3-5 working days, so you would be without the denture during that time.",
    },
    {
      question: "How much does a Valplast flexible denture cost?",
      answer:
        "You will need to visit your dentist to confirm suitability and pricing. Costs depend on the number of teeth required and are usually higher than standard acrylic dentures. Please refer to the current price list for guidance.",
    },
  ],
};

export const EXTRACTIONS_AND_WISDOM_TEETH_CONTENT = {
  heading: "Extractions & Wisdom Teeth",
  paragraphs: [
    "Teeth usually require extracting if they have extensive tooth decay or if your wisdom teeth don't have enough room to break into your mouth, they can be painful and damage adjacent teeth. By providing minor oral surgery at our dental practice, we can treat patients without them having to be referred out and wait for long periods of time suffering with pain.",
    "Our dental practice is equipped with the necessary surgical team and equipment and we can offer appointments without delay.",
  ],
  cta: {
    text: "Book Your Appointment",
    href: "/contact-us",
  },
  image: "/extract.png",
};
export const ROOT_CANAL_OVERVIEW = {
  heading: "What Are Root Canal Treatments?",
  description:
    "Root canal treatment is required when the blood or nerve supply (dental pulp) of a tooth becomes infected through decay or injury. All these factors allow oral bacteria to invade the pulp, inducing pain, temperature sensitivity, and discomfort while chewing. Treatment saves the tooth and prevents infection spreading through the root canal system.",
};
export const ROOT_CANAL_SYMPTOMS = {
  description:
    "Some of the common symptoms of an infected dental pulp are as follows:",
  points: [
    "Pain upon chewing",
    "Sensitivity to hot and cold",
    "Swelling or puffiness of the face in the affected area",
    "Tooth discoloration",
    "Abscess draining from the affected area",
    "Fever or malaise",
  ],
  footer:
    "It is crucial to inspect and treat an infected tooth as soon as possible.",
};
export const ROOT_CANAL_FAQ = {
  heading: "Frequently Asked Questions",
  items: [
    {
      question: "What happens during the treatment?",
      answer:
        "After assessments, your dentist numbs the tooth, accesses the pulp, cleans and disinfects the canals with specialised instruments, and finally seals them.",
    },
    {
      question: "How long does the treatment take?",
      answer:
        "Most treatments usually take two visits. In most cases, a crown is then required to protect the tooth.",
    },
    {
      question: "What are the alternatives?",
      answer:
        "Extraction is possible, but preserving your natural tooth is preferable when feasible.",
    },
  ],
};

export const FEES = [
  {
    name: "Examination",
    data: [
      {
        treatment: "New Patient Examination (Adults)*",
        price: "£85",
      },
      {
        treatment: "New Patient Examination (Child)**",
        price: "£30",
      },
      {
        treatment: "Routine examination (Adults)",
        price: "£50",
      },
      {
        treatment: "Routine examination (Child)",
        price: "£25",
      },
      {
        treatment: "Emergency Appointment (Same Day)",
        price: "£85",
      },
    ],
  },
  {
    name: "Diagnosis",
    data: [
      {
        treatment: "Intraoral Scan",
        price: "£100",
      },
      {
        treatment: "OPG",
        price: "£100",
      },
      {
        treatment: "CBCT",
        price: "£150",
      },
    ],
  },
  {
    name: "Hygiene Service",
    data: [
      {
        treatment: "Hygienist appointment (New Patient)",
        price: "£100",
      },
      {
        treatment: "Hygienist appointment (20 minutes)",
        price: "£50",
      },
      {
        treatment: "Hygienist appointment (30 minutes)",
        price: "£75",
      },
      {
        treatment: "Hygienist appointment with AirFlow",
        price: "£85",
      },
    ],
  },
  {
    name: "Restorative Dentistry",
    data: [
      {
        treatment: "Fillings",
        price: "from £100",
      },
      {
        treatment: "Root canal treatments",
        price: "from £275",
      },
      {
        treatment: "SmileFast composite bonding (per tooth)",
        price: "£350",
      },
      {
        treatment: "Laboratory composite veneers (per tooth)",
        price: "£350",
      },
      {
        treatment: "Laboratory Constructed Composites (per tooth)",
        price: "£350",
      },
      {
        treatment: "Printed crown",
        price: "from £350",
      },
      {
        treatment: "Laboratory fabricated crown",
        price: "from £550",
      },
      {
        treatment: "Bridges (per unit)",
        price: "from £770",
      },
      {
        treatment: "Inlay/onlay ceramic",
        price: "£770",
      },
    ],
  },
  {
    name: "Dental Implants",
    icon: "/dental-implant.svg",
    data: [
      {
        treatment: "Implant Consultation",
        price: "£75",
      },
      {
        treatment: "Implant including final crown",
        price: "£2,500",
      },
      {
        treatment: "Teeth in a day All on 4 / All on 6",
        price: "from £10,000",
      },
      {
        treatment: "Bone Graft",
        price: "from £400",
      },
      {
        treatment: "Sinus Lift",
        price: "from £500",
      },
    ],
  },
  {
    name: "Orthodontics",
    data: [
      {
        treatment: "Clear Aligners",
        price: "from £3,000",
      },
      {
        treatment: "NiTime Aligners",
        price: "from £3,000",
      },
    ],
  },
  {
    name: "Surgical Dentistry",
    data: [
      {
        treatment: "Extraction single root",
        price: "£150",
      },
      {
        treatment: "Extraction molar",
        price: "£250",
      },
      {
        treatment: "Wisdom tooth",
        price: "£275",
      },
      {
        treatment: "Surgical extraction",
        price: "from £275",
      },
    ],
  },
  {
    name: "Prosthetic Dentistry",
    data: [
      {
        treatment: "Partial denture (upper or lower)",
        price: "£899",
      },
      {
        treatment: "Partial chrome (upper or lower)",
        price: "£1,099",
      },
      {
        treatment: "Dentures full (upper or lower)",
        price: "£899",
      },
      {
        treatment: "Dentures full set (upper and lower)",
        price: "£1,600",
      },
      {
        treatment: "Dentures on Implants",
        price: "£5,000",
      },
    ],
  },
  {
    name: "Tooth Whitening",
    data: [
      {
        treatment: "Boutique Tooth whitening",
        price: "£375",
      },
      {
        treatment: "Top Up Gels (3 syringes)",
        price: "£95",
      },
    ],
  },
  {
    name: "Bite Guards",
    data: [
      {
        treatment: "Night Guard",
        price: "£280",
      },
      {
        treatment: "Sports Guard",
        price: "£150",
      },
      {
        treatment: "Michigan Splint",
        price: "£700",
      },
    ],
  },
];
export type SmileGalleryCategory = {
  id: string;
  title: string;
  beforeImages: string[];
  afterImages: string[];
};

export const SMILE_GALLERY_CATEGORIES: SmileGalleryCategory[] = [
  {
    id: "routine",
    title: "Routine Dentistry",
    beforeImages: [
      "/a1.webp",
      "/b1.webp",
      "/c1.webp",
      "/d2.webp",
      "/e1.webp",
      "/f1.webp",
    ],
    afterImages: [
      "/a2.webp",
      "/b2.webp",
      "/c2.webp",
      "/d1.webp",
      "/e2.webp",
      "/f2.webp",
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    beforeImages: [
      "/a1.webp",
      "/b1.webp",
      "/c1.webp",
      "/d2.webp",
      "/e1.webp",
      "/f1.webp",
    ],
    afterImages: [
      "/a2.webp",
      "/b2.webp",
      "/c2.webp",
      "/d1.webp",
      "/e2.webp",
      "/f2.webp",
    ],
  },
  {
    id: "implants",
    title: "Dental Implants",
    beforeImages: [
      "/a1.webp",
      "/b1.webp",
      "/c1.webp",
      "/d2.webp",
      "/e1.webp",
      "/f1.webp",
    ],
    afterImages: [
      "/a2.webp",
      "/b2.webp",
      "/c2.webp",
      "/d1.webp",
      "/e2.webp",
      "/f2.webp",
    ],
  },
];

export const PRIVACY_COOKIE_POLICY = {
  heading: "PRIVACY & COOKIE POLICY",
  intro: [
    "Welcome to the Thorpe Hesley Dental Practice Partnership privacy notice. Thorpe Hesley Dental Practice Partnership respects your privacy and is committed to protecting your personal data. This privacy notice will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.",
    "This privacy notice is provided in a layered format, so you can click through to the specific areas set out below. Please also use the Glossary to understand the meaning of some of the terms used in this privacy notice.",
  ],
  contentsHeading: "CONTENTS",
  contents: [
    "1. Important information and who we are",
    "1.1 Purpose of this privacy notice",
    "1.2 Controller",
    "1.3 Contact details",
    "1.4 Changes to the privacy notice and your duty to inform us of changes",
    "1.5 Third-party links",
    "2. The data we collect about you",
    "2.1 If you fail to provide personal data",
    "3. How is your personal data collected?",
    "4. How we use your personal data",
    "4.1 Purposes for which we will use your personal data",
    "4.2 Marketing",
    "4.3 Promotional offers from us",
    "4.4 Third-party marketing",
    "4.5 Opting out",
    "4.6 Cookies",
    "4.7 Change of purpose",
    "5. Disclosures of your personal data",
    "6. International transfers",
    "7. Data security",
    "8. Data retention",
    "8.1 How long will you use my personal data for?",
    "9. Your legal rights",
    "9.1 No fee usually required",
    "9.2 What we may need from you",
    "9.3 Time limit to respond",
    "10. Glossary",
    "10.1 Lawful basis",
    "10.2 Third parties",
    "11. Your legal rights",
    "12. Cookies notice",
  ],
  sections: [
    {
      heading: "1. IMPORTANT INFORMATION AND WHO WE ARE",
      subsections: [
        {
          heading: "1.1 Purpose of this privacy notice",
          paragraphs: [
            "This privacy notice aims to give you information on how Thorpe Hesley Dental Practice Partnership collects and processes your personal data through your use of this website, including any data you may provide through this website when you sign up to our newsletter or request information on our services.",
            "This website is not intended for children and we do not knowingly collect data relating to children.",
            "It is important that you read this privacy notice together with any other privacy notice or fair processing notice we may provide on specific occasions when we are collecting or processing personal data about you so that you are fully aware of how and why we are using your data. This privacy notice supplements the other notices and is not intended to override them.",
          ],
        },
        {
          heading: "1.2 Controller",
          paragraphs: [
            'Thorpe Hesley Dental Practice Partnership is the controller and responsible for your personal data (collectively referred to as "Thorpe Hesley Dental Practice Partnership", "we", "us" or "our" in this privacy notice).',
            "If you have any questions about this privacy notice, including any requests to exercise your legal rights, please contact us using the details set out below.",
          ],
        },
        {
          heading: "1.3 Contact details",
          paragraphs: [
            "Full name of legal entity: Thorpe Hesley Dental Practice Partnership",
            "Email address: enquiries@thorpehesleydp.co.uk",
            "Postal address: Sough Hall Avenue, Thorpe Hesley, Rotherham South Yorkshire, S61 2QP",
            "You have the right to make a complaint at any time to the Information Commissioner's Office (ICO), the UK supervisory authority for data protection issues (www.ico.org.uk). We would, however, appreciate the chance to deal with your concerns before you approach the ICO, so please contact us in the first instance.",
          ],
        },
        {
          heading:
            "1.4 Changes to the privacy notice and your duty to inform us of changes",
          paragraphs: [
            "This version was last updated on 1/11/2020.",
            "It is important that the personal data we hold about you is accurate and current. Please keep us informed if your personal data changes during your relationship with us.",
          ],
        },
        {
          heading: "1.5 Third-party links",
          paragraphs: [
            "The Thorpe Hesley Dental Practice Partnership website www.thorpehesleydental.com may include links to third-party websites, plug-ins and applications. Clicking on those links or enabling those connections may allow third parties to collect or share data about you.",
            "We do not control these third-party websites and are not responsible for their privacy statements. When you leave our website, we encourage you to read the privacy notice of every website you visit.",
          ],
        },
      ],
    },
    {
      heading: "2. THE DATA WE COLLECT ABOUT YOU",
      paragraphs: [
        "Personal data, or personal information, means any information about an individual from which that person can be identified. It does not include data where the identity has been removed (anonymous data). We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:",
      ],
      unorderedList: [
        "Identity data includes first name, last name, username or similar identifier, title and job title.",
        "Contact data includes postal address, email address and telephone numbers.",
        "Technical data includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform and other technology on the devices you use to access our website.",
        "Profile data includes your interests, preferences, feedback and survey responses.",
        "Usage data includes information about how you use our website, products and services.",
        "Marketing and communications data includes your preferences in receiving marketing from us and our third parties and your communication preferences.",
      ],
      postListParagraphs: [
        "We also collect, use and share aggregated data such as statistical or demographic data for any purpose. Aggregated data may be derived from your personal data but is not considered personal data in law as this data does not directly or indirectly reveal your identity. For example, we may aggregate your usage data to calculate the percentage of users accessing a specific website feature. However, if we combine or connect aggregated data with your personal data so that it can directly or indirectly identify you, we treat the combined data as personal data which will be used in accordance with this privacy notice. We do not collect any special categories of personal data about you (this includes details about your race or ethnicity, religious or philosophical beliefs, sex life, sexual orientation, political opinions, trade union membership, information about your health and genetic and biometric data). Nor do we collect any information about criminal convictions and offences.",
      ],
      subsections: [
        {
          heading: "2.1 If you fail to provide personal data",
          paragraphs: [
            "Where we need to collect personal data by law, or under the terms of a contract we have with you and you fail to provide that data when requested, we may not be able to perform the contract we have or are trying to enter into with you (for example, to provide you with goods or services).",
            "In this case, we may have to cancel a product or service you have with us, but we will notify you if this is the case at the time.",
          ],
        },
      ],
    },
    {
      heading: "3. HOW IS YOUR PERSONAL DATA COLLECTED?",
      paragraphs: [
        "We use different methods to collect data from and about you including through:",
      ],
      unorderedList: [
        "Direct interactions. You may give us your identity and contact data by filling in forms or by corresponding with us by post, phone, email or otherwise. This includes personal data you provide when you:",
      ],
      postListParagraphs: [
        "-  apply for services; <br/> -  subscribe to our service or publications;<br/>-  request marketing to be sent to you; or <br/> - give us some feedback.",
      ],
      unorderedList2: [
        "Automated technologies or interactions. As you interact with our website, we may automatically collect technical data about your equipment, browsing actions and patterns. We collect this personal data by using cookies and other similar technologies. We may also receive technical data about you if you visit other websites employing our cookies. Please see our cookies notice.",
        "Third parties or publicly available sources. We may receive personal data about you from various third parties and public sources as set out below:",
      ],
      postListParagraphs2: [
        "-  Technical data from the following parties: <br/>a. analytics providers such as Google based outside the EU; and<br/>b. advertising networks and events based inside the EU.<br/>-  Identity and contact data from data brokers or aggregators such as event managers and marketing lead providers based inside the EU. <br/>-  Identity and contact data from publicly availably sources such as Companies House and the Electoral Register based inside the EU.",
      ],
    },
    {
      heading: "4. HOW WE USE YOUR PERSONAL DATA",
      paragraphs: [
        "We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:",
      ],
      unorderedList: [
        "Where we need to perform the contract we are about to enter into or have entered into with you.",
        " Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.",
        "Where we need to comply with a legal or regulatory obligation.",
      ],
      postListParagraphs: [
        "Generally, we do not rely on consent as a legal basis for processing your personal data other than in relation to sending third party direct marketing communications to you via email, text message or postage. You have the right to withdraw consent to marketing at any time by contacting us at enquiries@thorpehesleydp.co.uk.",
      ],
      subsections: [
        {
          heading: "4.1 Purposes for which we will use your personal data",
          paragraphs: [
            "We have set out below, in a table format, a description of all the ways we plan to use your personal data, and which of the legal bases we rely on to do so. We have also identified what our legitimate interests are where appropriate.",
            "Note that we may process your personal data for more than one lawful ground depending on the specific purpose for which we are using your data. Please contact us at enquiries@thorpehesleydp.co.uk if you need details about the specific legal ground we are relying on to process your personal data where more than one ground has been set out in the table below.",
            `Purpose/Activity Type of data Lawful basis for processing including basis of legitimate interest To register you as a new customer <br/>
            (a) Identity <br/>
            (b) Contact Performance of a contract with you<br/>
            To manage our relationship with you which will include:<br/>
            (a) Notifying you about changes to our terms or privacy policy<br/>
            (b) Asking you to leave a review or take a survey
            (a) Identity<br/>
            (b) Contact<br/>
            (c) Profile<br/>
            (d) Marketing and Communications
            (a) Performance of a contract with you<br/>
            (b) Necessary to comply with a legal obligation<br/>
            (c) Necessary for our legitimate interests (to keep our records updated and to study how customers use our products/services)<br/>
            To administer and protect our business and our website (including troubleshooting, data analysis, testing, system maintenance, support, reporting and hosting of data)<br/>
            (a) Identity<br/>
            (b) Contact<br/>
            (c) Technical<br/><br/>
            (a) Necessary for our legitimate interests (for running our business, provision of administration and IT services, network security, to prevent fraud and in the context of a business reorganisation or group restructuring exercise)<br/>
            (b) Necessary to comply with a legal obligation<br/><br/>

            To deliver relevant website content and advertisements to you and measure or understand the effectiveness of the advertising we serve to you<br/>
            (a) Identity<br/>
            (b) Contact<br/>
            (c) Profile<br/>
            (d) Usage<br/>
            (e) Marketing and Communications<br/>
            (f) Technical<br/>
            Necessary for our legitimate interests (to study how customers use our products/services, to develop them, to grow our business and to inform our marketing strategy)<br/><br/>

            To use data analytics to improve our website, products/services, marketing, customer relationships and experiences<br/>
            (a) Technical<br/>
            (b) Usage<br/>
            Necessary for our legitimate interests (to define types of customers for our products and services, to keep our website updated and relevant, to develop our business and to inform our marketing strategy)<br/><br/>

            To make suggestions and recommendations to you about goods or services that may be of interest to you<br/>
            (a) Identity<br/>
            (b) Contact<br/>
            (c) Technical<br/>
            (d) Usage<br/>
            (e) Profile<br/>
            Necessary for our legitimate interests (to develop our products/services and grow our business)`,
          ],
        },
        {
          heading: "4.2 Marketing",
          paragraphs: [
            "We strive to provide you with choices regarding certain personal data uses, particularly around marketing and advertising.",
          ],
        },
        {
          heading: "4.3 Promotional offers from us",
          paragraphs: [
            "We may use your identity, contact, technical, usage and profile data to form a view on what we think you may want or need, or what may be of interest to you. This is how we decide which products, services and offers may be relevant for you.",
            "You will receive marketing communications from us if you have requested information from us or provided us with your details when you subscribed for news and updates, in each case provided you have not opted out of receiving that marketing.",
          ],
        },
        {
          heading: "4.4 Third-party marketing",
          paragraphs: [
            "We will get your express opt-in consent before we share your personal data with any company outside Thorpe Hesley Dental Practice Partnership for marketing purposes.",
          ],
        },
        {
          heading: "4.5 Opting out",
          paragraphs: [
            "You can ask us or third parties to stop sending you marketing messages at any time by following the opt-out links on any marketing message sent to you or by contacting us at enquiries@thorpehesleydp.co.uk.",
          ],
        },
        {
          heading: "4.6 Cookies",
          paragraphs: [
            "You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of our website may become inaccessible or not function properly. For more information about the cookies we use, please see our cookies notice.",
          ],
        },
        {
          heading: "4.7 Change of purpose",
          paragraphs: [
            "We will only use your personal data for the purposes for which we collected it, unless we reasonably consider that we need to use it for another reason and that reason is compatible with the original purpose. If you wish to get an explanation as to how the processing for the new purpose is compatible with the original purpose, please contact us at enquiries@thorpehesleydp.co.uk.",
            "If we need to use your personal data for an unrelated purpose, we will notify you and we will explain the legal basis which allows us to do so.",
            "Please note that we may process your personal data without your knowledge or consent, in compliance with the above rules, where this is required or permitted by law.",
          ],
        },
      ],
    },
    {
      heading: "5. DISCLOSURES OF YOUR PERSONAL DATA",
      paragraphs: [
        "We may have to share your personal data with the parties set out below for the purposes set out in the glossary section, this includes:",
      ],
      unorderedList: [
        "Internal third parties;",
        "External third parties; or",
        "Third parties to whom we may choose to sell, transfer, or merge parts of our business or our assets.",
      ],
      postListParagraphs: [
        "Alternatively, we may seek to acquire other businesses or merge with them. If a change happens to our business, then the new owners may use your personal data in the same way as set out in this privacy notice.",
        "We require all third parties to respect the security of your personal data and to treat it in accordance with the law. We do not allow our third-party service providers to use your personal data for their own purposes and only permit them to process your personal data for specified purposes and in accordance with our instructions.",
      ],
    },
    {
      heading: "6. INTERNATIONAL TRANSFERS",
      paragraphs: [
        "Whenever we transfer your personal data out of the EEA, we ensure a similar degree of protection is afforded to it by ensuring at least one of the following safeguards is implemented:",
      ],
      unorderedList: [
        "We will only transfer your personal data to countries that have been deemed to provide an adequate level of protection for personal data by the European Commission. For further details, see European Commission: Adequacy of the protection of personal data in non-EU countries.",
        "Where we use certain service providers, we may use specific contracts approved by the European Commission which give personal data the same protection it has in Europe. For further details, see European Commission: Model contracts for the transfer of personal data to third countries.",
        "Where we use providers based in the United States of America, we may transfer data to them if they are part of the Privacy Shield which requires them to provide similar protection to personal data shared between Europe and the United States of America. For further details, see European Commission: EU-US Privacy Shield.",
      ],
      postListParagraphs: [
        "Please contact us at enquiries@thorpehesleydp.co.uk if you want further information on the specific mechanism used by us when transferring your personal data out of the EEA.",
      ],
    },
    {
      heading: "7. DATA SECURITY",
      paragraphs: [
        "We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed.",
        "In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know. They will only process your personal data on our instructions and they are subject to a duty of confidentiality.",
        "We have put in place procedures to deal with any suspected personal data breach and will notify you and any applicable regulator of a breach where we are legally required to do so.",
      ],
    },
    {
      heading: "8. DATA RETENTION",
      subsections: [
        {
          heading: "8.1 How long will you use my personal data for?",
          paragraphs: [
            "We will only retain your personal data for as long as necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, accounting or reporting requirements.",
            "To determine the appropriate retention period for personal data, we consider the amount, nature and sensitivity of the personal data, the potential risk of harm from unauthorised use or disclosure of your personal data, the purposes for which we process your personal data and whether we can achieve those purposes through other means, and the applicable legal requirements.",
            "In some circumstances you can ask us to delete your data (see request erasure below for further information).",
            "In some circumstances we may anonymise your personal data (so that it can no longer be associated with you) for research or statistical purposes, in which case we may use this information indefinitely without further notice to you.",
          ],
        },
      ],
    },
    {
      heading: "9. YOUR LEGAL RIGHTS",
      paragraphs: [
        "Under certain circumstances, you have rights under data protection laws in relation to your personal data. Please click on Your legal rights below to find out more about these rights:",
      ],
      unorderedList: [
        "Request access to your personal data.",
        "Request correction of your personal data.",
        "Request erasure of your personal data.",
        "Object to processing of your personal data.",
        "Request restriction of processing your personal data.",
        "Right to withdraw consent.",
      ],
      postListParagraphs: [
        "If you wish to exercise any of the rights set out above, please contact us at enquiries@thorpehesleydp.co.uk.",
      ],
      subsections: [
        {
          heading: "9.1 No fee usually required",
          paragraphs: [
            "You will not have to pay a fee to access your personal data (or to exercise any of the other rights). However, we may charge a reasonable fee if your request is clearly unfounded, repetitive or excessive. Alternatively, we may refuse to comply with your request in these circumstances.",
          ],
        },
        {
          heading: "9.2 What we may need from you",
          paragraphs: [
            "We may need to request specific information from you to help us confirm your identity and ensure your right to access your personal data (or to exercise any of your other rights). This is a security measure to ensure that personal data is not disclosed to any person who has no right to receive it.",
            "We may also contact you to ask you for further information in relation to your request to speed up our response.",
          ],
        },
        {
          heading: "9.3 Time limit to respond",
          paragraphs: [
            "We try to respond to all legitimate requests within one month. Occasionally it may take us longer than a month if your request is particularly complex or you have made a number of requests. In this case, we will notify you and keep you updated.",
          ],
        },
      ],
    },
    {
      heading: "10. GLOSSARY",
      subsections: [
        {
          heading: "10.1 Lawful basis",
          paragraphs: [
            "Legitimate interest means the interest of our business in conducting and managing our business to enable us to give you the best service and the best and most secure experience. We make sure we consider and balance any potential impact on you and your rights before we process your personal data for our legitimate interests.",
            "We do not use your personal data for activities where our interests are overridden by the impact on you (unless we have your consent or are otherwise required or permitted to by law). You can obtain further information about how we assess our legitimate interests against any potential impact on you in respect of specific activities by contacting us at enquiries@thorpehesleydp.co.uk.",
            "Performance of contract means processing your data where it is necessary for the performance of a contract to which you are a party or to take steps at your request before entering into such a contract.",
            "Comply with a legal or regulatory obligation means processing your personal data where it is necessary for compliance with a legal or regulatory obligation that we are subject to.",
          ],
        },
        {
          heading: "10.2 Third parties",
          paragraphs: [
            "Internal third parties",
            "Other companies in the business acting as joint controllers or processors, who are based in the EU and provide IT and system administration services and leadership reporting.",
            "External third parties:",
            "Service providers acting as processors based in the United Kingdom who provide IT and system administration services; professional advisers acting as processors or joint controllers including lawyers, bankers, auditors and insurers based in the United Kingdom who provide consultancy, banking, legal, insurance and accounting services; HM Revenue & Customs, regulators and other authorities acting as processors or joint controllers based in the United Kingdom who require reporting of processing activities in certain circumstances.",
          ],
        },
      ],
    },
    {
      heading: "11. YOUR LEGAL RIGHTS",
      paragraphs: [
        "You have the right to:",
        "Request access to your personal data (commonly known as a data subject access request) which enables you to receive a copy of the personal data we hold about you and to check that we are lawfully processing it.",
        "You can request correction of the personal data that we hold about you. This enables you to have any incomplete or inaccurate data we hold about you corrected, though we may need to verify the accuracy of the new data you provide to us.",
        "You can request erasure of your personal data. This enables you to ask us to delete or remove personal data where there is no good reason for us continuing to process it. You also have the right to ask us to delete or remove your personal data where you have successfully exercised your right to object to processing, where we may have processed your information unlawfully or where we are required to erase your personal data to comply with local law.",
        "You can object to processing of your personal data where we are relying on a legitimate interest (or those of a third party) and there is something about your particular situation which makes you want to object to processing on this ground as you feel it impacts on your fundamental rights and freedoms. You also have the right to object where we are processing your personal data for direct marketing purposes.",
        "You can request restriction of processing of your personal data. This enables you to ask us to suspend the processing of your personal data in certain scenarios, such as if you want us to establish the data's accuracy or where our use of the data is unlawful but you do not want us to erase it.",
        "You can withdraw consent at any time where we are relying on consent to process your personal data. However, this will not affect the lawfulness of any processing carried out before you withdraw your consent.",
      ],
    },
    {
      heading: "12. COOKIES NOTICE",
      paragraphs: [
        'This cookies notice applies to our website www.thorpehesleydental.com, all branded pages on third party platforms and applications accessed or used through such websites or third-party platforms (the "Sites"), which are operated by or on behalf of Thorpe Hesley Dental Practice Partnership ("we", "us", "our").',
        "By using our Sites, you are consenting to our use of cookies in accordance with this cookies notice.",
        "A cookie is a small text file stored by your web browser on your computer or mobile device. Some cookies are essential for the Sites to work and help us provide you with relevant information. They also allow us to recognise your computer (but not specifically who is using it) when you access our Sites and to improve the usability and performance of our Sites.",
        "We use cookies to compile anonymous, aggregated statistics that allow us to understand how people use our Sites and to help us improve their structure and content. We cannot identify you personally from this information.",
        "Google Analytics (__utma, __utmb, __utmc, __utmz): These cookies are used to collect information about how visitors use our Sites. The information includes the time of the current visit, whether you have been to the Site before and what website referred you here. We use this information to estimate our audience size and usage pattern, so that we can improve our Sites by understanding how people use them.",
        "Google Maps (SID, SAPISID, APISID, SSID, HSID, NID, PREF): Google sets a number of cookies on pages which include a Google Map. These cookies measure the number and behaviour of Google Maps users.",
        "Turning off and deleting cookies: You may refuse to accept cookies by activating the setting on your browser which allows you to refuse the setting of cookies. If you select this setting you may be unable to access certain parts of our Sites. Unless you have adjusted your browser settings so that it will refuse cookies, our system will issue cookies when you access our Sites. If you use different devices to view our Sites you will need to ensure that each browser on each device is adjusted to suit your cookie preferences.",
        "If you disable the cookies that we use this may impact your experience while on the Sites.",
        "Changes to this notice: We may revise this cookies notice from time to time. Any changes we may make to our cookies notice in the future will be posted on this page.",
        "Contact us: Questions, comments and requests regarding this cookies notice are welcomed. Please contact us at Thorpe Hesley Dental Practice Partnership.",
      ],
    },
  ],
};

export const DATA_PROTECTION = {
  heading: "DATA PROTECTION",
  intro: [
    "Thorpe Hesley Dental Practice Partnership complies with the 1998 Data Protection Act and the Freedom of Information Act 2000, and this Policy describes our procedures for ensuring that personal information about patients is processed fairly and lawfully.",
    "In order to provide you with a high standard of dental care and attention, we need to hold personal information about you. This personal data comprises:",
  ],

  contents: [
    "> Personal details such as your name, age, address, telephone numbers, email address and your general medical practitioner; > Your past and current medical and dental condition;",
    "> Radiographs, clinical photographs and study model",
    "> Information about the treatment we have provided or propose to provide (and its cost);",
    "> Notes of conversations or incidents that might occur for which a record needs to be kept;",
    "> Records of consent to treatment;",
    "> Any correspondence (relating to you) with other healthcare professionals: such as referrals to specialists, for example.",
  ],
  sections: [
    {
      paragraphs: [
        "We need to keep comprehensive and accurate personal data about our patients in order to provide them with safe and appropriate dental care.",
        "We will process personal data that we hold about you in the following way:",
        "We will retain your dental records while you are a practice patient. If you cease to be a patient, we will continue to hold them for at least another eleven years, or in the case of children until they reach the age of 25, whichever is longer.",
        "Personal data about you is held in the practice's computer system and/or in a manual filing system. The information is not accessible to the public and only authorised members of staff have access to it. Our computer system has secure audit trails and we back up information every working day.",
      ],
    },
    {
      paragraphs: [
        "In order to provide proper and safe dental care, we may need to disclose personal information about you to: > Your general medical practitioner;",
        "> The hospital or community dental services;",
        "> Other health professionals caring for you;",
        "> Dental Insurance Companies of which you are a member.",
        "> Private dental schemes of which you are a member.",
      ],
    },
    {
      paragraphs: [
        "Disclosure will take place on a “need-to-know” basis. Information will only be given to those individuals/organisations who need to have it in order to provide care to you and for the proper administration of Government (whose personnel are also covered by strict confidentiality rules). The recipient will only be given the information that they need to know for these purposes. In very limited circumstances or when required by law or by a court order, personal data may have to be disclosed to a third party not connected with your dental care. In all other situations, disclosure that is not covered by this Policy will occur only when we have your specific consent. Where possible you will be informed of these requests for disclosure.",
        "You have the right to access the data that we hold about you and to receive a copy. Access may be obtained by making a request in writing. We will provide a copy of the record within 28 days of receipt of the request and fee (if applicable) and an explanation of your record should you require it.",
        "If you move to another dental practice we may (at our discretion) loan original x-rays and provide copy notes direct to that practice free of charge on receipt of a written request from them to do so with your written consent.",
        "f you do not wish personal data we hold about you to be disclosed or used in the way that is described in this Policy, please discuss the matter with your dentist. You have the right to object, but please remember that this may affect our ability to provide you with dental care.",
      ],
    },
  ],
};

export const COMPLAINTS = {
  heading: "COMPLAINTS PROCEDURE",
  subheading: "Code of Practice for Patient Complaints",
  intro: [
    "At Thorpe Hesley Dental Practice Partnership we try to ensure that all our patients are pleased with their experience of our service. When patients complain, they are dealt with courteously and promptly so that the matter is resolved as quickly as possible. This procedure is based on these objectives.",
    "Our aim is to react to complaints in the way in which we would want our complaint about a service to be handled. We learn from every mistake that we make and we respond to customers' concerns in a caring and sensitive way.",
  ],
  sections: [
    {
      paragraph: [
        "1.The person responsible for dealing with any complaint about the service which we provide is Claudiu Patrugan.",
        "2.If a patient complains on the telephone or in person, we will listen to their complaint and offer to refer him or her to the Practice Manager immediately. If the Practice Manager is not available at the time, then the patient will be informed when they will be able to talk to the Practice Manager and arrangements will be made for this to happen. The member of staff will take brief details of the complaint and pass them on to the Practice Manager. If we cannot arrange this within a reasonable period or if the patient does not wish to wait to discuss the matter, arrangements will be made for someone else to deal with it.",
        "3.If the patient complains in writing or by email, it will be passed on immediately to Claudiu Patrugan.",
        "4.If a complaint is about any aspect of clinical care or associated charges it will normally be referred to the dentist concerned, unless the patient does not want this to happen.",
        "5.We will acknowledge the patient's complaint in writing and enclose a copy of this code of practice within two working days.",
        "6.We will seek to investigate the complaint within ten working days of receipt to give an explanation of the circumstances which led to the complaint. If the patient does not wish to meet us, then we will attempt to talk to them on the telephone. If we are unable to investigate the complaint within ten working days we will notify the patient, giving reasons for the delay and a likely period within which the investigation will be completed.",
        "7.We will confirm the decision about the complaint in writing immediately after completing our investigation.",
        "8.Proper and comprehensive records are kept of any complaint received as well as any actions taken to improve services as a consequence of a complaint.",
        "9.If patients are not satisfied with the result of our procedure then a complaint may be made to: The Parliamentary and Health Service Ombudsman, Millbank Tower, Millbank, London, SW1P 4QP. Telephone: 0345 015 4033 www.ombudsman.org.uk",
        "The Dental Complaints Service, The Lansdowne Building, 2 Lansdowne Road, Croydon, Greater London, CR9 2ER. Telephone: 08456 120 540 www.dentalcomplaints.org.uk",
        "The General Dental Council, 37 Wimpole Street, London. W1N 8DQ. Telephone: 0845 222 4141, the dentists' regulatory body for complaints about professional misconduct",
      ],
    },
  ],
};
export const TERMS_OF_USE = {
  heading: "TERMS AND CONDITIONS OF USE",
  sections: [
    {
      heading: "  INTRODUCTION",
      paragraphs: [
        "These terms and conditions apply between you, the User of this Website (including any sub-domains, unless expressly excluded by their own terms and conditions), and Thorpe Hesley Dental Practice Partnership, the owner and operator of this Website. Please read these terms and conditions carefully, as they affect your legal rights. Your agreement to comply with and be bound by these terms and conditions is deemed to occur upon your first use of the Website. If you do not agree to be bound by these terms and conditions, you should stop using the Website immediately.",
        "In these terms and conditions, User or Users means any third party that accesses the Website and is not either (i) employed by Thorpe Hesley Dental Practice Partnership and acting in the course of their employment or (ii) engaged as a consultant or otherwise providing services to Thorpe Hesley Dental Practice Partnership and accessing the Website in connection with the provision of such services.",
        "You must be at least 18 years of age to use this Website. By using the Website and agreeing to these terms and conditions, you represent and warrant that you are at least 18 years of age.",
      ],
    },
    {
      heading: " INTELLECTUAL PROPERTY AND ACCEPTABLE USE",
      paragraphs: [
        "1.All Content included on the Website, unless uploaded by Users, is the property of Thorpe Hesley Dental Practice Partnership, our affiliates or other relevant third parties. In these terms and conditions, Content means any text, graphics, images, audio, video, software, data compilations, page layout, underlying code and software and any other form of information capable of being stored in a computer that appears on or forms part of this Website, including any such content uploaded by Users. By continuing to use the Website you acknowledge that such Content is protected by copyright, trademarks, database rights and other intellectual property rights. Nothing on this site shall be construed as granting, by implication, estoppel, or otherwise, any license or right to use any trademark, logo or service mark displayed on the site without the owner's prior written permission.",
        "2.You may, for your own personal, non-commercial use only retrieve, display and view the Content on a computer screen",
        "3.You must not otherwise reproduce, modify, copy, distribute or use for commercial purposes any Content without the written permission of Thorpe Hesley Dental Practice Partnership.",
      ],
    },
    {
      heading: "PROHIBITED USE",
      paragraphs: [
        "1.You may not use the Website for any of the following purposes:",
        "1.1.in any way which causes, or may cause, damage to the Website or interferes with any other person's use or enjoyment of the Website;",
        "1.2.in any way which is harmful, unlawful, illegal, abusive, harassing, threatening or otherwise objectionable or in breach of any applicable law, regulation, governmental order;",
        "1.3.making, transmitting or storing electronic copies of Content protected by copyright without the permission of the owner.",
      ],
    },
    {
      heading: " LINKS TO OTHER WEBSITES",
      paragraphs: [
        "1.This Website may contain links to other sites. Unless expressly stated, these sites are not under the control of Thorpe Hesley Dental Practice Partnership or that of our affiliates.",
        "2.We assume no responsibility for the content of such Websites and disclaim liability for any and all forms of loss or damage arising out of the use of them.",
        "3.The inclusion of a link to another site on this Website does not imply any endorsement of the sites themselves or of those in control of them.",
        "PRIVACY POLICY AND COOKIES POLICY",
        "1.Use of the Website is also governed by our Privacy Policy and Cookies Policy, which are incorporated into these terms and conditions by this reference. To view the Privacy Policy and Cookies Policy, please click on the following: Privacy Policy.",
      ],
    },
    {
      heading: " AVAILABILITY OF THE WEBSITE AND DISCLAIMERS",
      paragraphs: [
        "1.Any online facilities, tools, services or information that Thorpe Hesley Dental Practice Partnership makes available through the Website (the Service) is provided 'as is' and on an 'as available' basis. We give no warranty that the Service will be free of defects and/or faults. To the maximum extent permitted by the law, we provide no warranties (express or implied) of fitness for a particular purpose, accuracy of information, compatibility and satisfactory quality. Thorpe Hesley Dental Practice Partnership is under no obligation to update information on the Website.",
        "2.Whilst Thorpe Hesley Dental Practice Partnership uses reasonable endeavours to ensure that the Website is secure and free of errors, viruses and other malware, we give no warranty or guaranty in that regard and all Users take responsibility for their own security, that of their personal details and their computers.",
        "3.Thorpe Hesley Dental Practice Partnership accepts no liability for any disruption or non-availability of the Website.",
        "4.Thorpe Hesley Dental Practice Partnership reserves the right to alter, suspend or discontinue any part (or the whole of) the Website including, but not limited to, any products and/or services available. These terms and conditions shall continue to apply to any modified version of the Website unless it is expressly stated otherwise.",
      ],
    },
    {
      heading: "LIMITATION OF LIABILITY",
      paragraphs: [
        "1.Nothing in these terms and conditions will: (a) limit or exclude our or your liability for death or personal injury resulting from our or your negligence, as applicable; (b) limit or exclude our or your liability for fraud or fraudulent misrepresentation; or (c) limit or exclude any of our or your liabilities in any way that is not permitted under applicable law.",
        "2.We will not be liable to you in respect of any losses arising out of events beyond our reasonable control.",
        "3.To the maximum extent permitted by law, Thorpe Hesley Dental Practice Partnership accepts no liability for any of the following:",
        "3.1.any business losses, such as loss of profits, income, revenue, anticipated savings, business, contracts, goodwill or commercial opportunities;",
        "3.2.loss or corruption of any data, database or software;",
        "3.3.any special, indirect or consequential loss or damage.",
      ],
    },
    {
      heading: " GENERAL",
      paragraphs: [
        "1.You may not transfer any of your rights under these terms and conditions to any other person. We may transfer our rights under these terms and conditions where we reasonably believe your rights will not be affected.",
        "2.These terms and conditions may be varied by us from time to time. Such revised terms will apply to the Website from the date of publication. Users should check the terms and conditions regularly to ensure familiarity with the then current version.",
        "3.These terms and conditions together with the Privacy Policy and Cookies Policy contain the whole agreement between the parties relating to its subject matter and supersede all prior discussions, arrangements or agreements that might have taken place in relation to the terms and conditions.",
        "4.The Contracts (Rights of Third Parties) Act 1999 shall not apply to these terms and conditions and no third party will have any right to enforce or rely on any provision of these terms and conditions.",
        "5.If any court or competent authority finds that any provision of these terms and conditions (or part of any provision) is invalid, illegal or unenforceable, that provision or part-provision will, to the extent required, be deemed to be deleted, and the validity and enforceability of the other provisions of these terms and conditions will not be affected.",
        "6.Unless otherwise agreed, no delay, act or omission by a party in exercising any right or remedy will be deemed a waiver of that, or any other, right or remedy.",
        "7.This Agreement shall be governed by and interpreted according to the law of England and Wales and all disputes arising under the Agreement (including non-contractual disputes or claims) shall be subject to the exclusive jurisdiction of the English and Welsh courts.",
      ],
    },
  ],
};

export const DENTAL_IMPLANTS_INTRO = {
  heading:
    "Finally Smile With Confidence And Eat The Things You've Always Wanted",
  points: [
    "Do you find it difficult to eat your favourite foods, enjoy a steak or bite into an apple?",
    "Are you embarrassed about your smile or do you suffer from confidence issues due to missing or loose teeth?",
    "Are your dentures loose or do you worry about them falling out?",
  ],
  paragraphs: [
    "The good news is that we can help with all of the above problems.",
    "At Thorpe Hesley, we can offer a fixed solution with dental implants using the world's bestselling and highly researched dental implant companies.",
    "The advantage for you is that you will regain your confidence with the smile you have always dreamed of. You can enjoy your favourite foods as you did with your natural healthy teeth without pain or discomfort.",
  ],
  image: "/i-dental.jpg",
  secondaryImage: "/open-mouth.jpg",
  cta: {
    text: "Book Your Consultation",
    href: "/contact-us",
  },
};

export const DENTAL_IMPLANTS_ABOUT = {
  heading: "What are Dental Implants?",
  paragraphs: [
    "Dental Implants are an excellent fixed solution for one missing tooth or multiple missing teeth that feel and function like your normal teeth. This means you can eat and smile with confidence and they do not need to be removed from your mouth. Implants are considered to be the most secure and reliable teeth replacement solution available today.",
    "Dental Implants are made from 2 components: a titanium root and an aesthetic ceramic crown. This results in the appearance and function of a natural tooth..",
  ],
};

export const DENTAL_IMPLANTS_BENEFITS_CONTENT = {
  types: {
    heading: "What are the benefits of Dental Implants for me?",
    description: "The benefits of having Dental Implants include:",
    items: [
      {
        title: "Replace missing gaps and loose dentures",
        description:
          "Dental implants are a permanent solution to replace missing teeth and loose dentures, which look, function, and feel like natural teeth.",
        image: "/d1.png",
      },
      {
        title: "Improve the appearance of your smile",
        description:
          "Implants look and feel like real teeth, allowing you to smile with confidence without worrying about gaps or slipping dentures.",
        image: "/m2.png",
      },
      {
        title: "Improved comfort and speech",
        description:
          "Unlike dentures which can be ill-fitting and uncomfortable, implants allow you to chew comfortably and speak as normal without worrying that your teeth might fall out.",
        image: "/m3.png",
      },
      {
        title: "Maintain your bone structure",
        description:
          "Dental implants help retain your natural face structure and shape, greatly boosting your confidence and even making you look younger.",
        image: "/m4.png",
      },
      {
        title: "Long-lasting solution",
        description:
          "With proper dental care and hygiene, your dental implants can last for many years while staying secure and comfortable.",
        image: "/m5.png",
      },
      {
        title: "Preserve surrounding teeth",
        description:
          "Unlike bridges, dental implants do not impact the neighbouring teeth - they remain intact and healthy.",
        image: "/m6.png",
      },
      {
        title: "No more adhesive",
        description:
          "Dental implants sit securely in your mouth so you can forget messy adhesives or the worry of taking dentures out.",
        image: "/m7.png",
      },
    ],
  },
  image: "/i-dental.jpg",
};

export const DENTAL_IMPLANTS_CARE = {
  heading: "Life With Dental Implants",
  description:
    "Many of our patients describe their dental implants as being even better than their original teeth. They love biting into a steak or apple again and enjoying a cool ice cream without discomfort. Dental implants let you savour every meal and smile with complete confidence.",
  phoneNumber: "0114 245 7561",
  phoneLink: "tel:01142457561",
};

export const SINGLE_MISSING_TOOTH_CONTENT = {
  heading:
    "Are you embarrassed about your smile or do you suffer from confidence issues due to missing or loose teeth?",
  description:
    "The good news is that we can help!<br/><br/>At Thorpe Hesley, we can offer a fixed solution with dental implants using the world's bestselling and highly researched dental implant companies.<br/><br/>The advantage for you is that you will regain your confidence with the smile you have always dreamed of. You can enjoy your favourite foods as you did with your natural healthy teeth without pain or discomfort.<br/><br/>Over time, a missing tooth can cause neighbouring teeth to move into the gap created and deterioration of the bone surrounding the lost tooth. A single dental implant helps to preserve bone without affecting adjacent teeth. Dental implants help retain your natural face structure and shape, greatly boosting your confidence and even making you look younger.",
  ctaText: "Book A Consultation",
  ctaLink: "/contact-us",
  image: "/sm-woman.jpg",
};

export const MULTIPLE_MISSING_TEETH_CONTENT = {
  intro: {
    heading: "Multiple Missing Teeth",
    description:
      "We can use dental implants to replace one or several adjacent missing teeth. Larger gaps created by two, three or more missing teeth do not necessarily need an implant per tooth. We can fit three or four teeth on a bridge supported by two dental implants. The exact number of implants required will depend on the results of your consultation with our implant surgeon.",
    subDescription:
      "Implant-supported bridges look and function just like natural teeth. With no need for removal or cleaning, there's no risk of damaging adjacent healthy teeth.",
  },
  types: {
    heading: "Benefits of Implant Bridges",
    description: "The benefits of having dental implants include:",
    items: [
      {
        title: "Replace missing gaps & loose dentures",
        description:
          "Dental implants are a permanent solution to replace missing teeth and loose dentures, which look, function and feel like natural teeth.",
        image: "/m1.png",
      },
      {
        title: "Improve the appearance of your smile",
        description:
          "Your smile is a key defining feature – dental implants look and feel like real teeth allowing you to smile with confidence.",
        image: "/m2.png",
      },
      {
        title: "Improved comfort & speech",
        description:
          "Unlike dentures which can be ill-fitting and uncomfortable, implants allow you to chew comfortably and speak without the worry of slipping teeth.",
        image: "/m3.png",
      },
      {
        title: "Maintain your bone structure",
        description:
          "Dental implants help retain your natural face structure and shape, boosting confidence and keeping you looking youthful.",
        image: "/m4.png",
      },
      {
        title: "Long-lasting",
        description:
          "With proper care, dental implants can last for many years while staying secure and comfortable.",
        image: "/m5.png",
      },
      {
        title: "Preserve surrounding teeth",
        description:
          "Unlike traditional bridges, dental implants don't impact neighbouring teeth, so they remain intact.",
        image: "/m6.png",
      },
      {
        title: "No more adhesive",
        description:
          "Implant bridges remove the need for messy denture adhesives – your teeth stay in place so you can enjoy eating what you love.",
        image: "/m7.png",
      },
    ],
  },
  image: "/implants.jpeg",
};

export const ALL_TEETH_MISSING_CONTENT = {
  intro: {
    description:
      "If you have no teeth, or all of your remaining teeth need to be removed, or you are struggling with poorly fitting dentures, then dental implants are often the best solution.",
    subDescription:
      "It is possible to replace all missing teeth with a full mouth of fixed dental implants, or an implant-retained denture.",
  },
  detail: {
    heading: "Fixed Teeth In A Day / Same Day Teeth",
    subHeading: "Are You Worried About Living With Missing Teeth?",
    paragraphs: [
      "If you have no teeth or are about to lose your remaining teeth, immediate full arch dental implants can replace all of your teeth on the same day.",
      "At Thorpe Hesley, we provide life-changing full arch dental implant treatments for patients who need all of their teeth replacing at once. Our implant team can perform full arch reconstructions, restoring a functional, confident smile.",
      "There is no need to compromise with loose or ill-fitting dentures. 'Same day teeth' means implants are placed and a set of natural-looking temporary teeth is fitted right away.",
      "After three months, the temporary teeth are replaced with permanent new teeth that feel and function like natural teeth.",
    ],
    image: "/old-teeth.png",
  },
  benefitsIndication: {
    heading: "Benefits of the Fixed Full Arch of Dental Implants",
    paragraphs: [
      "Our patients never go without teeth at any time during the treatment.",
      "This approach provides a full set of replacement teeth that feel and function as close to healthy natural teeth as possible.",
    ],
    image: "/jaw-image.jpg",
    reverseLayout: true,
  },
  implantRetainedDentures: {
    heading: "Implant Retained Dentures",
    paragraphs: [
      "It is possible to retain loose dentures with a small number of dental implants for a more secure and comfortable fit without the need for sticky adhesive.",
      "Implant retained dentures are held securely in place by a number of implants, meaning they are stable in function and can still be easily removed for cleaning.",
      "They offer a cost-effective solution for replacing a full set of teeth, allowing you to eat the foods you love without worrying about your teeth falling out.",
    ],
    image: "/lady-jaw.jpg",
  },
};
