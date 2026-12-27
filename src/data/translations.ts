export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Lot Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Robert Davis',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(407) 555-0199',
      locationLabel: 'Property Address or City',
      locationPlaceholder: 'e.g. Geneva, FL or Sanford, FL',
      acreageLabel: 'Estimated Acreage',
      acreageOptions: [
        'Under 1/2 Acre',
        '1/2 – 1 Acre',
        '1 – 2.5 Acres',
        '2.5 – 5 Acres',
        '5+ Acres / Ranch / Development',
      ],
      submitButton: 'Get Your Free Quote',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Quote Request Received',
      successMessage:
        "Thank you! Jim and the Jim's Logging & Land Clearing team will review your project details and follow up shortly — or call us at (407) 349-5678.",
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Enter Your Exact Acreage',
      customAcreageLabel: 'Property Size (decimals supported, e.g. 2.50)',
      customAcreagePlaceholder: 'e.g. 2.50',
      customAcreageHint: 'Type any acreage from 0.10 to 500 acres, or tap a quick size below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Vegetation & Clearing Scope',
      step3Title: '3. Optional Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Logging / Land Clearing',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. An on-site evaluation is required to confirm exact pricing. You can request your free walkthrough directly with Hailee, our virtual assistant, or using the booking calendar right below.',
      estimateNoteAssistantCta: 'Book with Hailee (AI Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Mark Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(407) 555-0142',
      addressLabel: 'Property Address / Parcel ID',
      addressPlaceholder: 'Geneva, FL / Seminole County',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        "Jim's Logging & Land Clearing, Inc. will review your parcel details and follow up to coordinate your free on-site estimate.",
      summaryAcreage: 'Acreage',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: "Jim's Logging & Land Clearing",
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Google Review',
    },
    footer: {
      contactTitle: 'Contact & Office',
      hoursTitle: 'Office Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit contractor PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Thomas Ward',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(407) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / Parcel',
      propertyAddressPlaceholder: 'Geneva / Sanford / Oviedo, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Acreage / Scope Size',
      acreagePlaceholder: 'e.g. 2.50 Acres',
      estimatedAreaPrefix: 'Project Area',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Timber Logging',
          line: '• Commercial timber felling, grapple loading & tri-axle log hauling off site.',
        },
        {
          label: 'Land Clearing',
          line: '• Complete lot clearing, root raking, house/barn pad prep & clearing per walkthrough.',
        },
        {
          label: 'Forestry Mulching',
          line: '• Tracked forestry mulching of saw palmetto, brush & saplings into natural ground cover.',
        },
        {
          label: 'Excavation & Grading',
          line: '• Rough & finish dirt grading, drainage swales & pad compaction.',
        },
        {
          label: 'Stump & Debris Haul-Off',
          line: '• Excavator stump grubbing, root-ball removal & tri-axle dump truck haul-off.',
        },
      ],
      scopePlaceholder:
        'Describe timber logging, land clearing, forestry mulching, excavation, grading, or stump haul-off...',
      scopeFallback:
        'Logging, land clearing, forestry mulching, excavation, grading, and stump/debris haul-off per walkthrough.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard Seminole County & Central Florida logging, land clearing & excavation terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Logging, Land Clearing & Excavation Terms',
      standardTerms: [
        {
          title: 'Underground & Boundary Marking:',
          body: 'Client is responsible for marking property corners, septic tanks, drainfields, wells, irrigation mains, and private utilities prior to mobilization.',
        },
        {
          title: 'Clearing & Debris Handling:',
          body: 'Scope covers logging, clearing, mulching, excavation, grading, or haul-off strictly as itemized above. Unmarked buried concrete, wire, or steel may adjust pricing upon approval.',
        },
        {
          title: 'Access & Utility Locates:',
          body: 'Clear gate/driveway access for excavators, loaders, and tri-axle dump trucks is required. Utility locates and any local site permits are verified prior to work start.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling is weather-dependent for safe ground stability. Final balance is due immediately upon walkthrough and completion of work.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote: 'Licensed & Insured · 1620 E State Road 46, Geneva, FL 32732 · (407) 349-5678',
      authorizedContractorLabel: 'Authorized Contractor',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas en Google',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Roberto Díaz',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(407) 555-0199',
      locationLabel: 'Dirección o Ciudad del Terreno',
      locationPlaceholder: 'Ej. Geneva, FL o Sanford, FL',
      acreageLabel: 'Tamaño Aproximado',
      acreageOptions: [
        'Menos de 1/2 Acre',
        '1/2 – 1 Acre',
        '1 – 2.5 Acres',
        '2.5 – 5 Acres',
        '5+ Acres / Rancho / Desarrollo',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación del terreno.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        "¡Gracias! Jim y el equipo de Jim's Logging & Land Clearing revisarán los datos de tu proyecto y te contactarán pronto — o llama al (407) 349-5678.",
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Indica el Tamaño de Tu Terreno',
      customAcreageLabel: 'Cantidad de acres (admite decimales, ej. 2.50)',
      customAcreagePlaceholder: 'Ej. 2.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.10 hasta 500 acres, o elige un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad de Vegetación y Alcance',
      step3Title: '3. Servicios Adicionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Tala y Limpieza de Terreno',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una visita gratuita de evaluación del terreno, la cual puedes solicitar ahora con Hailee, nuestra asistente virtual, o directamente en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Hailee (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Carlos Méndez',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(407) 555-0142',
      addressLabel: 'Dirección o Parcela del Terreno',
      addressPlaceholder: 'Geneva, FL / Seminole County',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección del terreno.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        "Jim's Logging & Land Clearing, Inc. revisará los datos de tu propiedad y te contactará para coordinar la evaluación gratuita en sitio.",
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: "Jim's Logging & Land Clearing",
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña Google',
    },
    footer: {
      contactTitle: 'Contacto y Oficina',
      hoursTitle: 'Horario de Oficina',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Contratista',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Tomás Morales',
      clientNameFallback: 'Propietario del Terreno',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(407) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Parcela',
      propertyAddressPlaceholder: 'Geneva / Sanford / Oviedo, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Acres / Superficie',
      acreagePlaceholder: 'Ej. 2.50 Acres',
      estimatedAreaPrefix: 'Área del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Tala de Madera',
          line: '• Tala comercial de pinos y árboles, carga con pinza y acarreo en camión de volteo.',
        },
        {
          label: 'Limpieza de Lote',
          line: '• Desmonte completo de terreno, rastrillado de raíces y preparación de plataforma.',
        },
        {
          label: 'Trituración Forestal',
          line: '• Trituración forestal de palmetto y maleza en mantillo protector sin quema.',
        },
        {
          label: 'Excavación y Nivelación',
          line: '• Excavación, movimiento de tierra, nivelación fina y pendientes de drenaje.',
        },
        {
          label: 'Tocones y Acarreo',
          line: '• Extracción de tocones con excavadora y acarreo de escombros en camión de volteo.',
        },
      ],
      scopePlaceholder:
        'Describe tala de madera, limpieza de terrenos, trituración forestal, excavación, nivelación o acarreo...',
      scopeFallback:
        'Tala, limpieza de terrenos, trituración forestal, excavación, nivelación y retiro de tocones según visita.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de tala, limpieza de terrenos y excavación en Seminole County y Florida Central.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Marcado de Servicios y Linderos:',
          body: 'El cliente es responsable de señalar esquinas de parcela, fosas sépticas, pozos, líneas de riego y servicios subterráneos privados antes de iniciar.',
        },
        {
          title: 'Desmonte, Excavación y Escombros:',
          body: 'El alcance cubre tala, limpieza, trituración, excavación, nivelación o acarreo según lo detallado arriba. Escombros enterrados no visibles pueden ajustar el costo previa aprobación.',
        },
        {
          title: 'Acceso y Permisos:',
          body: 'Se requiere acceso despejado para excavadoras, cargadores y camiones de volteo. La ubicación de líneas subterráneas y permisos locales se verifican antes de iniciar.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación depende de condiciones estables del suelo. El saldo final se liquida al concluir e inspeccionar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote: 'Con Licencia y Seguro · 1620 E State Road 46, Geneva, FL 32732 · (407) 349-5678',
      authorizedContractorLabel: 'Contratista Autorizado',
    },
  },
};
