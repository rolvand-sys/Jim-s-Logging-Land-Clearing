import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'jll-v1',
  updatedAt: '2026-12-26T12:00:00.000Z',
  theme: {
    primaryColor: '#4F7C82',
    primaryDarkColor: '#3B6065',
    accentColor: '#B8E3E9',
    lightGreenColor: '#93B1B5',
    darkSurfaceColor: '#0B2E33',
    darkCardColor: '#113C42',
  },
  business: {
    businessName: "Jim's Logging & Land Clearing, Inc.",
    shortName: "Jim's Logging & Land Clearing",
    brandMonogram: 'JLL',
    ownerName: 'Jim Chaudoin',
    assistantName: 'Hailee',
    primaryKeyword: {
      en: 'Logging, Land Clearing & Excavation Services',
      es: 'Tala de Árboles, Limpieza de Terrenos y Excavación',
    },
    cityState: 'Geneva, FL',
    serviceArea:
      'Seminole, Volusia & Orange Counties, Central Florida — Geneva, Sanford, Oviedo, Winter Springs, Chuluota, Lake Mary, Longwood, Apopka & Titusville',
    serviceCities: [
      'Geneva, FL',
      'Sanford, FL',
      'Oviedo, FL',
      'Winter Springs, FL',
      'Chuluota, FL',
      'Lake Mary, FL',
    ],
    phone: '(407) 349-5678',
    phoneHref: 'tel:+14073495678',
    email: '',
    operatingHours: {
      en: 'Mon – Sat 7:00 AM – 6:00 PM · Sun Closed',
      es: 'Lun – Sáb 7:00 AM – 6:00 PM · Dom Cerrado',
    },
    googleRating: 5.0,
    googleReviewCount: 6,
    googleRatingLabel: {
      en: '5.0★ · Google Reviews · Licensed & Insured',
      es: '5.0★ · Reseñas en Google · Con Licencia y Seguro',
    },
    logoUrl: '/assets/jll/logo.png',
    heroImageUrl: '/assets/jll/hero.jpg',
    assistantAvatarUrl: '/assets/jll/hailee-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1200,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot clearing, stump removal or rough grading',
        subtitleEs: 'Lote residencial, extracción de tocones o nivelación',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Forestry mulching, fence-line clearing or pad prep',
        subtitleEs: 'Trituración forestal, linderos o preparación de plataforma',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre timber clearing, grubbing & site prep',
        subtitleEs: 'Limpieza completa de 1 acre, destronque y preparación',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Acreage homesite, pasture clearing or commercial tract',
        subtitleEs: 'Terreno residencial, potrero o parcela comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Timber tracts, ranches & development',
        subtitleEs: 'Descuento multi-acre · Fincas, ranchos y desarrollos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Palmetto, Brush & Tall Grass',
        labelEs: 'Palmetto Ligero, Maleza y Pasto Alto',
        descriptionEn: 'Brush mowing, light Florida scrub, undergrowth & acreage recovery',
        descriptionEs: 'Desbroce ligero, maleza baja y recuperación de terreno',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1350, 1700],
          '1.00': [1750, 2250],
          '2.00': [3200, 4100],
        },
        perAcreRange: [1500, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Scrub, Palmettos & Saplings',
        labelEs: 'Matorral Medio, Palmettos y Brotes',
        descriptionEn: 'Dense Central Florida palmetto scrub, pepper trees & forestry mulching',
        descriptionEs: 'Matorral denso de Florida, árboles jóvenes y trituración forestal',
        fixedRates: {
          '0.25': [1350, 1700],
          '0.50': [1650, 2100],
          '1.00': [2250, 2900],
          '2.00': [4200, 5400],
        },
        perAcreRange: [1950, 2550],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Logging & Stump Grubbing',
        labelEs: 'Arboleda Pesada, Tala y Extracción de Tocones',
        descriptionEn: 'Full logging, excavator stump extraction, root raking & heavy haul-off',
        descriptionEs: 'Tala completa, extracción con excavadora, destronque y acarreo',
        fixedRates: {
          '0.25': [1600, 2050],
          '0.50': [2050, 2650],
          '1.00': [2950, 3900],
          '2.00': [5450, 7100],
        },
        perAcreRange: [2650, 3500],
      },
    ],
    addons: [
      {
        id: 'grading',
        icon: 'wrench',
        price: 850,
        labelEn: 'Excavation, Fill & House Pad Grading',
        labelEs: 'Excavación, Relleno y Nivelación de Plataforma',
        descriptionEn: 'Rough & finish grading for homesites, barns, driveways & drainage slope',
        descriptionEs: 'Nivelación gruesa y fina para casas, galpones, accesos y pendientes',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 650,
        labelEn: 'Excavator Stump Grubbing & Root Rake',
        labelEs: 'Extracción de Tocones y Rastrillado de Raíces',
        descriptionEn: 'Full root-ball excavation and sub-grade raking ready for building or sod',
        descriptionEs: 'Extracción completa de raíces y tocones para dejar el suelo firme',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 700,
        labelEn: 'Tri-Axle Dump Truck Debris Haul-Off',
        labelEs: 'Acarreo de Escombros y Troncos en Volteo',
        descriptionEn: 'Heavy log, brush pile, root ball & storm timber removal off your property',
        descriptionEs: 'Retiro total de troncos, ramas, raíces y madera caída fuera del terreno',
      },
      {
        id: 'driveway',
        icon: 'shovel',
        price: 600,
        labelEn: 'Access Road & Culvert Pad Cut-In',
        labelEs: 'Corte de Camino de Acceso y Terracería',
        descriptionEn: 'Cleared driveway corridor, base compaction & clean entry for heavy trucks',
        descriptionEs: 'Apertura de acceso vehicular, compactación y paso firme para obra',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: '20+ Years Experience Serving Geneva, Seminole County & Central Florida',
        es: 'Más de 20 Años de Experiencia en Geneva, Condado de Seminole y Florida Central',
      },
      licensedLabel: {
        en: 'Licensed & Insured · Since 2006',
        es: 'Con Licencia y Seguro · Desde 2006',
      },
      spanishBadge: {
        en: 'GOBA Member · Central FL',
        es: 'Miembro GOBA · Florida Central',
      },
      subheadline: {
        en: "Jim's Logging & Land Clearing, Inc. delivers dependable commercial logging, complete lot & acreage clearing, forestry mulching, excavation, site grading, and heavy debris haul-off across Geneva, Sanford, Oviedo, Winter Springs & Greater Orlando. Free on-site estimates.",
        es: "Jim's Logging & Land Clearing, Inc. ofrece tala comercial, limpieza completa de lotes y hectáreas, trituración forestal, excavación, nivelación y acarreo pesado en Geneva, Sanford, Oviedo, Winter Springs y Orlando. Estimados gratis en sitio.",
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (407) 349-5678',
        es: 'Llamar (407) 349-5678',
      },
      serviceAreaPrefix: {
        en: 'Proudly Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Share your property details with Jim Chaudoin in Geneva — or call (407) 349-5678 directly.',
        es: 'Envía los detalles de tu terreno a Jim Chaudoin en Geneva — o llama al (407) 349-5678.',
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Residential, Ranch & Commercial',
        es: 'Planificación Preliminar · Residencial, Ranchos y Comercial',
      },
      title: {
        en: "Jim's Logging & Land Clearing Estimator",
        es: 'Calculadora de Tala y Limpieza de Terrenos',
      },
      subtitle: {
        en: 'Get a quick ballpark range for logging, land clearing, forestry mulching, excavator stump grubbing, site grading, or heavy haul-off across Seminole County & Central Florida.',
        es: 'Obtén un rango preliminar para tala, limpieza de terrenos, trituración forestal, extracción de tocones, nivelación o acarreo en Seminole County y Florida Central.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Timber volume, stump count, dirt grading specs, and truck access are confirmed during your free on-site walkthrough.',
        es: 'Cifras preliminares de referencia. El volumen de madera, cantidad de tocones, nivelación y acceso de camiones se confirman en tu visita gratis.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: "Send this ballpark range directly to Jim's Logging & Land Clearing to schedule an on-site walkthrough with Jim.",
        es: "Envía este rango preliminar a Jim's Logging & Land Clearing para coordinar la visita gratuita con Jim.",
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7:00 AM – 6:00 PM · 1620 E State Road 46, Geneva, FL',
        es: 'Lun – Sáb 7:00 AM – 6:00 PM · 1620 E State Road 46, Geneva, FL',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Evaluación Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient window Monday through Saturday for Jim to walk your property, evaluate timber, clearing, or grading requirements, and provide an exact written quote.',
        es: 'Elige un horario de lunes a sábado para que Jim visite tu terreno, evalúe la tala, limpieza o excavación y te entregue una cotización exacta.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Services · Logging, Land Clearing & Excavation',
        es: '6 Servicios Principales · Tala, Desmonte y Excavación',
      },
      title: {
        en: 'Heavy Logging, Land Clearing & Site Prep Pros',
        es: 'Especialistas en Tala, Limpieza de Terrenos y Excavación',
      },
      subtitle: {
        en: 'Backed by 20+ years in Central Florida, heavy excavators, wheel loaders, forestry mulchers, and tri-axle dump trucks based right on State Road 46 in Geneva.',
        es: 'Respaldados por más de 20 años en Florida Central, excavadoras pesadas, cargadores frontales, trituradoras forestales y camiones de volteo desde nuestra base en Geneva.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Recent Projects · Geneva, Sanford, Oviedo & Central FL',
        es: 'Proyectos Recientes · Geneva, Sanford, Oviedo y Florida Central',
      },
      title: {
        en: "See Jim's Logging & Land Clearing at Work",
        es: 'Nuestro Equipo y Trabajos en Campo',
      },
      subtitle: {
        en: 'Nine field highlights showcasing timber harvesting, excavator stump removal, palmetto forestry mulching, homesite grading, and tri-axle haul-off across Central Florida.',
        es: 'Nueve muestras reales de nuestro trabajo en tala de pinos, extracción de tocones, trituración de palmetto, nivelación de lotes y acarreo en Florida Central.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0★ Trusted Local Contractor · Geneva, FL',
        es: 'Contratista Local 5.0★ · Geneva, FL',
      },
      title: {
        en: 'Trusted by Homeowners, Builders & Landowners',
        es: 'La Confianza de Propietarios y Constructores',
      },
      subtitle: {
        en: 'Recognized across Geneva, Seminole County, and Greater Orlando for reliable heavy equipment, clean lot turnovers, honest quotes, and decades of experience.',
        es: 'Reconocidos en Geneva, el condado de Seminole y Orlando por maquinaria confiable, entregas limpias, presupuestos honestos y décadas de trayectoria.',
      },
      leaveReviewNote: {
        en: "Worked with Jim's Logging & Land Clearing? Leave a review on Google or follow our updates on Facebook.",
        es: "¿Trabajaste con Jim's Logging & Land Clearing? Déjanos tu reseña en Google o síguenos en Facebook.",
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Logging, Land Clearing & Excavation FAQ',
        es: 'Preguntas Sobre Tala, Terrenos y Excavación',
      },
      subtitle: {
        en: 'Clear answers about our Central Florida service area, timber logging, complete lot clearing, stump grubbing, grading, and free estimates.',
        es: 'Respuestas claras sobre nuestra cobertura en Florida Central, tala de madera, limpieza completa de lotes, extracción de tocones, nivelación y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: "Jim's Logging & Land Clearing, Inc. — Licensed & insured Florida contractor since 2006 specializing in logging, land clearing, forestry mulching, excavation, grading & heavy hauling based in Geneva, FL.",
        es: "Jim's Logging & Land Clearing, Inc. — Contratista con licencia y seguro en Florida desde 2006 especializado en tala, limpieza de terrenos, trituración forestal, excavación, nivelación y acarreo desde Geneva, FL.",
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Hailee with Jim's Logging & Land Clearing in Geneva, FL. Ask me about timber logging, lot clearing, forestry mulching, excavation, ballpark pricing, or book a free on-site estimate with Jim!",
      welcomeEs:
        "¡Hola! Soy Hailee de Jim's Logging & Land Clearing en Geneva, FL. Pregúntame sobre tala, limpieza de terrenos, trituración forestal, excavación, precios o agenda un estimado gratis con Jim.",
      extraInstructions:
        "You are Hailee, the friendly bilingual virtual assistant for Jim's Logging & Land Clearing, Inc. (also branded Jim's Logging & Landclearing, Inc. / JLL) based at 1620 E State Road 46, Geneva, FL 32732 (Seminole County, Central Florida / Greater Orlando). Owner / Key Contact: Jim Chaudoin (active since 2006, 20+ years field experience, Greater Orlando Builders Association member, USDOT #822200). Primary Phone: (407) 349-5678 (secondary: (407) 349-0206). Hours: Mon-Sat 7:00 AM - 6:00 PM (Sun Closed). Licensed & insured. Google Business Profile: https://share.google/LtCtm4Agwix0UtOZH. Facebook Page: https://www.facebook.com/p/Jims-Logging-Landclearing-100093987427956/. Service Area: Geneva, Sanford, Oviedo, Winter Springs, Chuluota, Lake Mary, Longwood, Apopka, Titusville, and Seminole/Volusia/Orange Counties. Core Services: Commercial Logging & Timber Harvesting, Complete Land & Lot Clearing, Forestry Mulching & Palmetto Clearing, Excavation & Homesite Grading, Stump Grubbing & Root Raking, and Tri-Axle Dump Truck Debris & Storm Haul-Off. Estimator ballpark figures: Minimum mobilization $1,200; 1/4 acre ~$1,200–$2,050, 1/2 acre ~$1,350–$2,650, 1 acre ~$1,750–$3,900, 2 acres ~$3,200–$7,100, 5+ acres get a 12% bulk discount ($1,500–$3,500/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.",
    },
  },
  services: [
    {
      id: 'logging-timber',
      number: '01',
      icon: 'trees',
      titleEn: 'Commercial Logging & Timber Harvesting',
      titleEs: 'Tala Comercial y Aprovechamiento Forestal',
      summaryEn:
        'Safe, experienced timber felling, selective pine & hardwood logging, grapple loading, and heavy truck transport across wooded tracts in Central Florida.',
      summaryEs:
        'Tala segura y experimentada de pinos y maderas, desmonte selectivo, carga con pinza hidráulica y transporte pesado en parcelas boscosas de Florida Central.',
      highlightsEn: [
        'Selective or full-tract timber harvesting',
        'Heavy hydraulic grapple & log loading',
        'USDOT-compliant timber & log hauling',
      ],
      highlightsEs: [
        'Aprovechamiento selectivo o total de madera',
        'Carga pesada con pinza hidráulica',
        'Transporte autorizado de troncos',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'shield',
      titleEn: 'Complete Land & Lot Clearing',
      titleEs: 'Limpieza Completa de Terrenos y Lotes',
      summaryEn:
        'Full residential, ranch, and commercial parcel clearing — transforming dense Florida pine, oak, and palmetto acreage into clean, build-ready sites.',
      summaryEs:
        'Desmonte completo de lotes residenciales, ranchos y terrenos comerciales para convertir parcelas cerradas en sitios limpios y listos para construir.',
      highlightsEn: [
        'Custom homesites, barn pads & subdivisions',
        'Full root-rake & sub-grade cleanup',
        'Licensed & GOBA-member site prep crew',
      ],
      highlightsEs: [
        'Lotes para casas, galpones y urbanizaciones',
        'Rastrillado profundo de raíces',
        'Contratista con licencia y miembro GOBA',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '03',
      icon: 'layers',
      titleEn: 'Forestry Mulching & Palmetto Clearing',
      titleEs: 'Trituración Forestal y Desbroce de Palmetto',
      summaryEn:
        'High-output tracked forestry mulchers shred thick Florida saw palmetto, Brazilian pepper, vines, and saplings into a clean natural mulch bed with no burning.',
      summaryEs:
        'Cargadores sobre orugas con cabezal forestal que trituran palmetto, maleza densa y brotes en mantillo natural sobre el terreno sin quemas.',
      highlightsEn: [
        'Preserves mature live oaks & shade pines',
        'Zero burn piles or topsoil stripping',
        'Ideal for acreage, trails & fence lines',
      ],
      highlightsEs: [
        'Protege robles maduros y pinos de sombra',
        'Sin pilas de quema ni erosión del suelo',
        'Ideal para linderos, caminos y fincas',
      ],
    },
    {
      id: 'excavation-grading',
      number: '04',
      icon: 'wrench',
      titleEn: 'Excavation, Grading & Site Preparation',
      titleEs: 'Excavación, Nivelación y Terracería',
      summaryEn:
        'Precision excavation, wheel loader dirt work, house pad leveling, pond or swale shaping, and driveway base prep built for Central Florida drainage.',
      summaryEs:
        'Excavación de precisión, movimiento de tierra con cargador frontal, nivelación de plataformas, drenajes y preparación de accesos.',
      highlightsEn: [
        'House & shop pads compacted to grade',
        'Swales, retention & positive drainage slope',
        'Wheel loader & excavator earthmoving',
      ],
      highlightsEs: [
        'Plataformas niveladas para vivienda o nave',
        'Pendientes y cunetas de drenaje seguro',
        'Movimiento de tierra con equipo pesado',
      ],
    },
    {
      id: 'debris-hauling',
      number: '05',
      icon: 'disc',
      titleEn: 'Stump Grubbing & Root Ball Removal',
      titleEs: 'Extracción de Tocones y Raíces',
      summaryEn:
        'Heavy excavator stump pulling and root-ball grubbing to completely clear below-grade obstructions before foundation pouring, fencing, or sod.',
      summaryEs:
        'Extracción pesada de tocones y raíces con excavadora para dejar el subsuelo completamente limpio antes de cimentación, cercas o césped.',
      highlightsEn: [
        'Deep stump & taproot extraction',
        'Clean backfill & rough leveling included',
        'No rotting stumps left under house pads',
      ],
      highlightsEs: [
        'Extracción profunda de tocones y raíces',
        'Relleno limpio y nivelación básica',
        'Terreno firme sin restos enterrados',
      ],
    },
    {
      id: 'storm-hauling',
      number: '06',
      icon: 'shovel',
      titleEn: 'Debris Haul-Off & Storm Cleanup',
      titleEs: 'Acarreo Pesado y Limpieza de Tormentas',
      summaryEn:
        'Tri-axle dump truck and grapple loader haul-off for felled timber, uprooted hurricane trees, brush piles, and heavy site-clearing debris.',
      summaryEs:
        'Retiro en camiones de volteo de tres ejes y pinza hidráulica para troncos, árboles caídos por tormentas, ramas y escombros de obra.',
      highlightsEn: [
        'Fast response for storm-downed trees',
        'High-capacity tri-axle dump truck fleet',
        'Complete off-site timber & brush disposal',
      ],
      highlightsEs: [
        'Respuesta rápida tras huracanes y tormentas',
        'Camiones de volteo de alta capacidad',
        'Retiro total fuera de la propiedad',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'jll-work-01',
      url: '/assets/jll/work-01.jpg',
      titleEn: 'Timber Harvesting & Grapple Log Loading',
      titleEs: 'Tala de Pinos y Carga con Pinza',
      locationEn: 'Geneva, FL · Commercial Logging',
      locationEs: 'Geneva, FL · Tala Comercial',
      captionEn:
        'Tracked excavator with hydraulic grapple loading freshly harvested Central Florida pine logs onto a tri-axle truck for clean timber haul-off.',
      captionEs:
        'Excavadora sobre orugas con pinza hidráulica cargando troncos de pino recién talados en camión de tres ejes en Geneva, FL.',
    },
    {
      id: 'jll-work-02',
      url: '/assets/jll/work-02.jpg',
      titleEn: 'Palmetto & Scrub Forestry Mulching',
      titleEs: 'Trituración Forestal de Palmetto',
      locationEn: 'Sanford, FL · Forestry Mulching',
      locationEs: 'Sanford, FL · Trituración Forestal',
      captionEn:
        'Tracked forestry mulcher clearing dense saw palmetto and underbrush cleanly between mature Florida live oaks without disturbing topsoil.',
      captionEs:
        'Cargador con cabezal forestal despejando palmetto denso y maleza entre robles maduros sin dañar la capa superficial del suelo.',
    },
    {
      id: 'jll-work-03',
      url: '/assets/jll/work-03.jpg',
      titleEn: 'Homesite Pad & Finish Grading',
      titleEs: 'Nivelación de Plataforma Residencial',
      locationEn: 'Oviedo, FL · Excavation & Grading',
      locationEs: 'Oviedo, FL · Excavación y Nivelación',
      captionEn:
        'Wheel loader and motor grader shaping clean fill dirt into a level, well-drained residential building pad ready for foundation work.',
      captionEs:
        'Cargador frontal y motoniveladora conformando una plataforma residencial firme y nivelada lista para cimentación.',
    },
    {
      id: 'jll-work-04',
      url: '/assets/jll/work-04.jpg',
      titleEn: 'Stump Extraction & Mack Dump Haul-Off',
      titleEs: 'Extracción de Tocones y Acarreo',
      locationEn: 'Chuluota, FL · Land Clearing',
      locationEs: 'Chuluota, FL · Limpieza de Terrenos',
      captionEn:
        'Heavy hydraulic excavator lifting massive uprooted root balls directly into our tri-axle dump truck for fast, spotless parcel clearing.',
      captionEs:
        'Excavadora pesada cargando raíces y tocones extraídos directamente al camión de volteo para dejar el lote completamente despejado.',
    },
    {
      id: 'jll-work-05',
      url: '/assets/jll/work-05.jpg',
      titleEn: 'Selective Pine Tract Understory Clearing',
      titleEs: 'Desmonte Selectivo en Pinar',
      locationEn: 'Winter Springs, FL · Brush Clearing',
      locationEs: 'Winter Springs, FL · Desbroce',
      captionEn:
        'Selective undergrowth clearing opening up a wooded pine parcel for clean sightlines, firebreak protection, and usable acreage.',
      captionEs:
        'Desmonte selectivo del sotobosque abriendo visibilidad, accesos y cortafuegos naturales manteniendo el arbolado principal.',
    },
    {
      id: 'jll-work-06',
      url: '/assets/jll/work-06.jpg',
      titleEn: 'Carbide-Tooth Forestry Mulcher Drum',
      titleEs: 'Cabezal Triturador de Carburo',
      locationEn: 'Geneva, FL · Heavy Equipment',
      locationEs: 'Geneva, FL · Maquinaria Pesada',
      captionEn:
        'Commercial carbide-tooth forestry drum engineered to shred tough Florida hardwood saplings, vines, and palmettos in a single pass.',
      captionEs:
        'Tambor profesional con dientes de carburo diseñado para triturar arbustos leñosos, enredaderas y palmetto en una sola pasada.',
    },
    {
      id: 'jll-work-07',
      url: '/assets/jll/work-07.jpg',
      titleEn: 'Acreage & Pasture Clearing Turnaround',
      titleEs: 'Recuperación de Potreros y Lotes',
      locationEn: 'Lake Mary, FL · Acreage Prep',
      locationEs: 'Lake Mary, FL · Preparación de Terreno',
      captionEn:
        'Multi-acre pasture and homesite tract opened up cleanly with mature shade trees preserved and dense overgrowth eliminated.',
      captionEs:
        'Parcela rural despejada por completo conservando los árboles de sombra y dejando el terreno listo para cerco o construcción.',
    },
    {
      id: 'jll-work-08',
      url: '/assets/jll/work-08.jpg',
      titleEn: 'Excavator Timber & Stump Grubbing',
      titleEs: 'Destronque con Excavadora Hidráulica',
      locationEn: 'Seminole County, FL · Excavation',
      locationEs: 'Condado de Seminole, FL · Excavación',
      captionEn:
        'Track excavator pulling deep pine stumps and clearing heavy timber roots to prepare raw wooded acreage for construction.',
      captionEs:
        'Excavadora sobre orugas extrayendo tocones profundos y raíces gruesas para preparar terreno virgen antes de construir.',
    },
    {
      id: 'jll-work-09',
      url: '/assets/jll/work-09.jpg',
      titleEn: 'Root Ball Load-Out & Final Site Prep',
      titleEs: 'Retiro de Raíces y Entrega Limpia',
      locationEn: 'Titusville & Central FL · Site Cleanup',
      locationEs: 'Titusville y Florida Central · Limpieza',
      captionEn:
        'Complete root-ball load-out and dump trailer haul-off leaving cleared acreage smooth, accessible, and ready for the next phase.',
      captionEs:
        'Carga final de tocones y retiro completo en remolque de volteo para entregar el terreno parejo y listo para obra.',
    },
  ],
  reviews: [
    {
      id: 'rev-jll-01',
      author: 'Dale R.',
      location: 'Geneva, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Jim Chaudoin and his crew cleared three heavily wooded acres off SR 46 for our new home pad and barn. They handled the logging, pulled every stump, and graded the lot right on schedule.",
      textEs:
        'Jim Chaudoin y su equipo limpiaron tres acres muy arbolados cerca de SR 46 para nuestra casa y galpón. Hicieron la tala, sacaron cada tocón y nivelaron el lote justo a tiempo.',
    },
    {
      id: 'rev-jll-02',
      author: 'Karen M.',
      location: 'Sanford, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Reliable local outfit with real heavy equipment. Jim walked our property first, gave a straightforward written quote, and left our two acres clean without damaging the big live oaks we wanted to keep.",
      textEs:
        'Empresa local seria con maquinaria pesada de verdad. Jim recorrió primero el terreno, dio un presupuesto claro y dejó nuestros dos acres limpios sin dañar los robles grandes.',
    },
    {
      id: 'rev-jll-03',
      author: 'Brett S.',
      location: 'Oviedo, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "We hired Jim's Logging & Land Clearing after storm damage dropped several large pines near our driveway. Their excavator and dump truck crew cleared the timber and hauled every limb off fast.",
      textEs:
        "Contratamos a Jim's Logging & Land Clearing tras una tormenta que derribó varios pinos grandes junto al acceso. Su excavadora y camión de volteo retiraron toda la madera rápido.",
    },
    {
      id: 'rev-jll-04',
      author: 'Patricia L.',
      location: 'Chuluota, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Top-notch forestry mulching and stump work. Thick palmettos and brush were gone in a single day, and the grading left our backyard draining properly toward the back swale.",
      textEs:
        'Excelente trituración forestal y extracción de tocones. El palmetto espeso desapareció en un día y la nivelación dejó el patio drenando correctamente.',
    },
    {
      id: 'rev-jll-05',
      author: 'Mike T.',
      location: 'Winter Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "As a local builder, we appreciate contractors who show up when they say they will. Jim's crew delivers clean house pads, solid excavation, and zero surprises on billing.",
      textEs:
        'Como constructores locales valoramos a quienes cumplen con los tiempos. El equipo de Jim entrega plataformas limpias, excavación sólida y cero sorpresas en el cobro.',
    },
    {
      id: 'rev-jll-06',
      author: 'Linda G.',
      location: 'Lake Mary, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Fair pricing and over two decades of obvious know-how. They cleared our overgrown lot, hauled away all the debris, and left the site ready for our builder.',
      textEs:
        'Precios justos y más de dos décadas de experiencia evidente. Limpiaron nuestro lote cubierto de maleza, retiraron todo el escombro y lo dejaron listo para construir.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: "What areas does Jim's Logging & Land Clearing cover?",
      questionEs: "¿Qué zonas atiende Jim's Logging & Land Clearing?",
      answerEn:
        'From our yard at 1620 E State Road 46 in Geneva, FL, we serve Seminole, Volusia, and Orange Counties across Central Florida — including Geneva, Sanford, Oviedo, Winter Springs, Chuluota, Lake Mary, Longwood, Apopka, and Titusville.',
      answerEs:
        'Desde nuestra base en 1620 E State Road 46 en Geneva, FL, atendemos los condados de Seminole, Volusia y Orange en Florida Central: Geneva, Sanford, Oviedo, Winter Springs, Chuluota, Lake Mary, Longwood, Apopka y Titusville.',
    },
    {
      id: 'faq-logging',
      questionEn: 'Do you handle both timber logging and full residential lot clearing?',
      questionEs: '¿Realizan tanto tala de árboles como limpieza completa de lotes residenciales?',
      answerEn:
        'Yes. We handle commercial timber logging and selective tree removal as well as complete residential homesite clearing, excavator stump grubbing, root raking, and site grading.',
      answerEs:
        'Sí. Realizamos tanto tala comercial y retiro selectivo de árboles como limpieza completa de lotes residenciales, extracción de tocones con excavadora, rastrillado de raíces y nivelación.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'When is forestry mulching better than full stump excavation?',
      questionEs: '¿Cuándo conviene la trituración forestal frente al destronque completo?',
      answerEn:
        'Forestry mulching is ideal when you want to clear palmettos, brush, and undergrowth while keeping mature trees and natural ground cover. For house pads, driveways, or foundations, we recommend full excavator stump removal and grading.',
      answerEs:
        'La trituración forestal es ideal para despejar palmetto y maleza conservando árboles maduros. Para plataformas de vivienda, caminos o cimentaciones recomendamos extracción total de tocones y nivelación.',
    },
    {
      id: 'faq-hauling',
      questionEn: 'Do you haul away stumps, logs, and storm debris off the property?',
      questionEs: '¿También retiran los tocones, troncos y escombros fuera de la propiedad?',
      answerEn:
        'Yes. Using our excavators, grapple loaders, and tri-axle dump trucks (USDOT #822200), we haul logs, root balls, brush piles, and storm-downed timber completely off your property.',
      answerEs:
        'Sí. Con nuestras excavadoras, pinzas hidráulicas y camiones de volteo de tres ejes (USDOT #822200), retiramos troncos, raíces, ramas y árboles caídos completamente fuera de tu terreno.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How are logging, land clearing, and excavation jobs priced?',
      questionEs: '¿Cómo se calculan los precios de tala, limpieza y excavación?',
      answerEn:
        'Pricing depends on acreage, tree and palmetto density, stump extraction, grading requirements, and truck access. Our estimator provides a fast ballpark range, and Jim Chaudoin confirms an exact written quote on a free site walk.',
      answerEs:
        'El costo depende del tamaño en acres, densidad de arbolado o palmetto, extracción de tocones, nivelación y acceso. La calculadora da un rango preliminar y Jim Chaudoin confirma el precio exacto en una visita gratuita.',
    },
    {
      id: 'faq-contact',
      questionEn: "What are your hours and how do I reach Jim's Logging & Land Clearing?",
      questionEs: "¿Cuál es su horario y cómo contacto a Jim's Logging & Land Clearing?",
      answerEn:
        'We work Monday through Saturday from 7:00 AM to 6:00 PM (closed Sundays). Call (407) 349-5678 or (407) 349-0206, visit us at 1620 E State Road 46, Geneva, FL 32732, or book a free estimate on the calendar.',
      answerEs:
        'Atendemos de lunes a sábado de 7:00 AM a 6:00 PM (domingos cerrado). Llama al (407) 349-5678 o (407) 349-0206, visítanos en 1620 E State Road 46, Geneva, FL 32732 o agenda tu visita gratis en el calendario.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1200;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
