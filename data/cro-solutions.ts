import type { Locale } from '@/data/types'
import type { RouteKey } from '@/lib/constants'
import type { StaticPathname } from '@/i18n/routing'

export type CroSolutionId =
  | 'despachos'
  | 'distribuidoras'
  | 'manufactura'
  | 'primera-version'

export interface CroComparisonRow {
  label: string
  agency: string
  saas: string
  factory: string
  ours: string
}

export interface CroLandingSpec {
  id: CroSolutionId
  routeKey: RouteKey
  pathname: StaticPathname
  nicheLabel: string
  eyebrow: string
  title: string
  metaTitle: string
  metaDescription: string
  subtitle: string
  priceBadge: string
  priceRangeDetail: string
  scarcityBadge: string
  whatsappMessage: string
  serviceName: string
  serviceType: string
  proofMetrics: { value: string; label: string; note: string }[]
  pains: { title: string; detail: string }[]
  deliverables: { title: string; detail: string }[]
  fiveDays: { day: string; title: string; detail: string }[]
  comparison: CroComparisonRow[]
  gateRules?: { num: string; title: string; detail: string }[]
  included?: string[]
  notIncluded?: string[]
  faqs: { question: string; answer: string }[]
}

const COMMON_COMPARISON_ES: CroComparisonRow[] = [
  {
    label: 'Primer resultado',
    agency: 'Diagnóstico pagado ($4,900–$10,000 MXN)',
    saas: 'Demo genérica con datos ficticios',
    factory: 'Propuesta y contrato de 6–12 semanas',
    ours: 'Primera versión funcional en 5 días hábiles, $0',
  },
  {
    label: 'Qué recibes',
    agency: 'Flujos amarrados a herramientas de terceros',
    saas: 'Licencia por usuario en renta perpetua',
    factory: 'Software propio con ciclos largos y costosos',
    ours: 'Software propio, código en tu repositorio desde el día 1',
  },
  {
    label: 'Propiedad intelectual',
    agency: 'Dependes de su configuración y custodia',
    saas: 'Nunca es tuyo',
    factory: 'Variable según contrato',
    ours: 'La propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato',
  },
  {
    label: 'Con quién trabajas',
    agency: 'Soporte o consultor rotativo',
    saas: 'Mesa de tickets y chatbots',
    factory: 'Gerente de proyecto intermedio',
    ours: 'Project Manager en el diagnóstico + Ejecutivo de Cuenta humano dedicado',
  },
]

const COMMON_COMPARISON_EN: CroComparisonRow[] = [
  {
    label: 'First result',
    agency: 'Paid discovery ($300–$600 USD)',
    saas: 'Generic demo with dummy data',
    factory: 'Proposal & 6–12 week contract',
    ours: 'Working first version in 5 business days, $0',
  },
  {
    label: 'What you receive',
    agency: 'Workflows locked to third-party tools',
    saas: 'Per-seat perpetual subscription',
    factory: 'Custom software with slow delivery cycles',
    ours: 'Own software, code in your repository from day 1',
  },
  {
    label: 'IP ownership',
    agency: 'Dependent on agency setup',
    saas: 'You never own it',
    factory: 'Contract-dependent',
    ours: 'The intellectual property in the development is transferred to the client upon full payment, in accordance with the contract',
  },
  {
    label: 'Who you speak with',
    agency: 'Rotating support',
    saas: 'Ticket queue & bots',
    factory: 'Account layer far from engineering',
    ours: 'Senior Project Manager on the diagnostic call + dedicated human Account Executive',
  },
]

const FIVE_DAYS_ES = [
  {
    day: 'Día 1',
    title: 'Diagnóstico y carta de alcance',
    detail:
      'Llamada de 15–30 min con el decisor. Definimos el flujo crítico, firmamos la carta de alcance de 1 página y recibimos tus datos de muestra.',
  },
  {
    day: 'Día 2',
    title: 'Arquitectura y flujo operativo',
    detail:
      'Diseñamos las pantallas, reglas de negocio y validaciones exactas de tu operación antes de escribir producción.',
  },
  {
    day: 'Días 3–4',
    title: 'Construcción de la primera versión',
    detail:
      'Nuestro equipo de ingeniería construye el flujo funcional y lo despliega en un entorno de demostración privado con tus datos de muestra.',
  },
  {
    day: 'Día 5',
    title: 'Demo en vivo y decisión sin presión',
    detail:
      'Abres y pruebas tu propio proceso funcionando. Si te sirve, avanzamos a Fase 1 con precio fijo y pagos 30/40/30; si no, no pagas nada.',
  },
]

const FIVE_DAYS_EN = [
  {
    day: 'Day 1',
    title: 'Diagnosis & 1-page scope letter',
    detail:
      '15–30 min call with the decision-maker. We lock the critical workflow, sign the 1-page scope letter, and collect sample data.',
  },
  {
    day: 'Day 2',
    title: 'Architecture & operational flow',
    detail:
      'We map screens, business rules, and validations around your actual workflow before writing production code.',
  },
  {
    day: 'Days 3–4',
    title: 'Engineering the first version',
    detail:
      'Our engineering team builds the working workflow and deploys it to a private demo environment using your sample data.',
  },
  {
    day: 'Day 5',
    title: 'Live demo & zero-pressure decision',
    detail:
      'You test your own process live. If it fits, we move to Phase 1 at a fixed price (30/40/30 milestones); if not, you pay nothing.',
  },
]

export function getCroSolution(id: CroSolutionId, locale: Locale): CroLandingSpec {
  const en = locale === 'en'

  if (id === 'despachos') {
    return {
      id,
      routeKey: 'solucionDespachos',
      pathname: '/soluciones/automatizacion-despachos-contables',
      nicheLabel: en ? 'Accounting & Tax Firms' : 'Despachos Contables y Fiscales',
      eyebrow: en
        ? 'Accounting, tax & legal firms · Mexico'
        : 'Despachos contables, fiscales y legales · México',
      title: en
        ? 'Stop chasing client documents and reconciling CFDIs by hand.'
        : 'Tu despacho pierde horas persiguiendo documentos y conciliando CFDIs a mano.',
      metaTitle: en
        ? 'Automation for Accounting Firms | Free First Version'
        : 'Automatización para Despachos Contables | 5 Días Gratis',
      metaDescription: en
        ? 'Client document portal, case files and CFDI reconciliation with 69-B alerts. Verified case: 117 files, 51% less time. Free first version in 5 business days.'
        : 'Portal de documentos y conciliación CFDI con alertas 69-B. Caso real: 117 expedientes, 51% menos tiempo. Primera versión sin costo en 5 días hábiles.',
      subtitle: en
        ? 'Document intake, case files, CFDI reconciliation with 69-B alerts, and fee reminders—built around your firm. Working first version in 5 business days, at $0.'
        : 'Recepción de documentos, expedientes, conciliación CFDI con alertas 69-B y cobro de honorarios, hecho a la medida de tu despacho. Primera versión funcional en 5 días hábiles, sin costo.',
      priceBadge: en ? 'Phase 1 from $25,000 MXN' : 'Proyectos Fase 1 desde $25,000 MXN',
      priceRangeDetail: en
        ? 'Phase 1 entry module: $25,000–$45,000 MXN · Full firm suite: $80,000–$180,000 MXN · Optional monthly stewardship: $5,000–$9,000 MXN/mo. Milestone payments 30/40/30 + formal CFDI invoice.'
        : 'Módulo de entrada (Fase 1): $25,000–$45,000 MXN · Suite completa del despacho: $80,000–$180,000 MXN · Custodia mensual opcional: $5,000–$9,000 MXN/mes. Pagos por hitos 30/40/30 y factura CFDI.',
      scarcityBadge: en
        ? 'Limited to 3 free first-version slots per month · 1-page scope letter required'
        : 'Máximo 3 cupos al mes para primera versión sin costo · Requiere carta de alcance de 1 página',
      whatsappMessage:
        'Hola Carlos, vengo de la página de automatización para despachos contables y quiero revisar si mi despacho califica para la primera versión sin costo en 5 días.',
      serviceName: en
        ? 'Operational Automation for Accounting and Legal Firms'
        : 'Automatización Operativa para Despachos Contables, Fiscales y Legales',
      serviceType: 'Software Engineering & Operational Automation',
      proofMetrics: [
        {
          value: '117',
          label: en ? 'case files automated' : 'expedientes procesados',
          note: en ? 'Verified real deployment' : 'Caso real verificable en producción',
        },
        {
          value: '500',
          label: en ? 'documents classified' : 'documentos organizados',
          note: en ? 'Zero manual folder chasing' : 'Sin perseguir archivos por WhatsApp',
        },
        {
          value: '51%',
          label: en ? 'less processing time' : 'menos tiempo operativo',
          note: en ? 'Measured on real workflows' : 'Medido sobre flujo documental real',
        },
        {
          value: '44%',
          label: en ? 'fewer capture errors' : 'menos errores de captura',
          note: en ? 'Validation before filing' : 'Validaciones automáticas antes del cierre',
        },
      ],
      pains: en
        ? [
            {
              title: 'Chasing PDFs & XMLs every month',
              detail:
                'Senior accountants waste hours asking clients on WhatsApp and email for bank statements, invoices, and tax files before deadlines.',
            },
            {
              title: 'Manual CFDI & 69-B checks',
              detail:
                'Cross-checking SAT downloads against spreadsheets before annual filings creates bottlenecks and avoidable compliance risk.',
            },
            {
              title: 'Uncollected recurring retainers',
              detail:
                'Without automated billing reminders tied to deliverables, overdue monthly retainers drain firm cash flow.',
            },
          ]
        : [
            {
              title: 'Perseguir PDFs y XMLs cada cierre de mes',
              detail:
                'Tu equipo contable pierde horas valiosas pidiendo estados de cuenta, facturas y constancias por WhatsApp o correo antes de cada declaración.',
            },
            {
              title: 'Conciliación manual de CFDI y listas 69-B',
              detail:
                'Cruzar descargas del SAT en hojas de cálculo eleva el riesgo de errores justo antes de las declaraciones anuales de marzo y abril.',
            },
            {
              title: 'Honorarios recurrentes que se cobran tarde',
              detail:
                'Sin recordatorios automáticos ni visibilidad de cartera vencida, cobrar igualas mensuales depende de llamadas incómodas.',
            },
          ],
      deliverables: en
        ? [
            {
              title: 'Branded client document portal',
              detail:
                'Each client uploads required monthly files in one link; automated reminders chase missing documents without manual follow-up.',
            },
            {
              title: 'Automated case file builder',
              detail:
                'Files are renamed, validated, and structured by client, fiscal period, and status automatically.',
            },
            {
              title: 'Bulk CFDI reconciliation & 69-B alerts',
              detail:
                'Automated matching of issued/received XMLs with instant alerts for canceled CFDIs or SAT 69-B suppliers.',
            },
            {
              title: 'Recurring fee billing reminders',
              detail:
                'Automatic WhatsApp and email reminders for monthly retainers with an internal partner dashboard.',
            },
          ]
        : [
            {
              title: 'Portal de recepción de documentos con tu marca',
              detail:
                'Cada cliente sube sus archivos en un enlace limpio; el sistema envía recordatorios automáticos si falta algún comprobante.',
            },
            {
              title: 'Expediente digital automático',
              detail:
                'Clasificación, renombrado y control de estatus por cliente y periodo fiscal sin mover carpetas a mano.',
            },
            {
              title: 'Descarga y conciliación CFDI + alertas 69-B',
              detail:
                'Cruce automático de XML emitidos y recibidos, detección de cancelados y alertas tempranas de proveedores en 69-B.',
            },
            {
              title: 'Recordatorio automático de honorarios recurrentes',
              detail:
                'Seguimiento de igualas mensuales por correo/WhatsApp y tablero de cartera para socios del despacho.',
            },
          ],
      fiveDays: en ? FIVE_DAYS_EN : FIVE_DAYS_ES,
      comparison: en ? COMMON_COMPARISON_EN : COMMON_COMPARISON_ES,
      faqs: en
        ? [
            {
              question: 'Do we have to replace CONTPAQi or our current accounting software?',
              answer:
                'No. We build around your existing accounting stack (CONTPAQi, Aspel, or exports) so your team keeps what already works for tax filing while automating document intake, case files, and tracking.',
            },
            {
              question: 'Can we have this live before annual tax season (March–April)?',
              answer:
                'Yes. You see a working first version in 5 business days and Phase 1 goes live in 2–4 weeks so your team enters annual filings with automated intake.',
            },
            {
              question: 'Who owns the source code and client data?',
              answer:
                'You do. Upon hiring Phase 1, the repository lives in your own account, with zero per-seat lock-in and formal CFDI invoicing. The intellectual property in the development is transferred to the client upon full payment, in accordance with the contract.',
            },
            {
              question: 'Why are there no public client reviews yet?',
              answer:
                'We never invent testimonials. Since May 2024 we have delivered 40 projects for 25 companies—many under NDA—so instead of asking for blind trust, we build your first working version in 5 days at $0.',
            },
          ]
        : [
            {
              question: '¿Tenemos que cambiar de CONTPAQi o de nuestro software contable actual?',
              answer:
                'No. Construimos sobre tu operación actual (CONTPAQi, Aspel o exportaciones existentes) para automatizar la recepción de documentos, expedientes y conciliación sin migrar lo fiscal.',
            },
            {
              question: '¿Podemos tenerlo listo antes de las declaraciones anuales de marzo y abril?',
              answer:
                'Sí. En 5 días hábiles ves funcionando la primera versión y una Fase 1 típica sale a producción en 2 a 4 semanas, a tiempo para absorber la carga de anuales sin contratar más personal.',
            },
            {
              question: '¿Quién es dueño del código y de la información del despacho?',
              answer:
                'La propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato. Al contratar Fase 1, el código vive en tu propio repositorio desde el día 1, sin rentas por usuario y con facturación CFDI formal (Persona Física con Actividad Empresarial).',
            },
            {
              question: '¿Por qué no muestran reseñas públicas todavía?',
              answer:
                'No inventamos testimonios ni ponemos citas falsas. Desde mayo de 2024 hemos entregado 40 proyectos para 25 empresas —varios bajo confidencialidad— y preferimos eliminar tu riesgo entregando una primera versión funcional en 5 días sin costo.',
            },
          ],
    }
  }

  if (id === 'distribuidoras') {
    return {
      id,
      routeKey: 'solucionDistribuidoras',
      pathname: '/soluciones/portal-pedidos-cobranza-distribuidoras',
      nicheLabel: en ? 'B2B Distributors & Wholesalers' : 'Distribuidoras y Mayoristas B2B',
      eyebrow: en
        ? 'B2B distributors & wholesalers · 20–200 employees · Mexico'
        : 'Distribuidoras y mayoristas B2B · 20–200 empleados · México',
      title: en
        ? 'Your customers order on WhatsApp and your team re-types every line into CONTPAQi or Aspel.'
        : 'Tus clientes hacen pedidos por WhatsApp y tu equipo los recaptura en CONTPAQi o Aspel.',
      metaTitle: en
        ? 'B2B Order & Collections Portal for Distributors'
        : 'Portal de Pedidos y Cobranza para Distribuidoras B2B',
      metaDescription: en
        ? 'B2B order portal and automated collections, integrated with CONTPAQi, Aspel SAE or SAP B1 without changing ERP. Free first version in 5 business days.'
        : 'Portal B2B de pedidos y cobranza automatizada, integrado con CONTPAQi, Aspel SAE o SAP B1 sin cambiar de ERP. Primera versión sin costo en 5 días hábiles.',
      subtitle: en
        ? 'Your own 24/7 B2B order and collections portal, connected to CONTPAQi, Aspel SAE, or SAP B1—no ERP migration, no per-seat fees. Working first version in 5 business days, $0.'
        : 'Portal B2B de pedidos 24/7 con precios por cliente, validación de crédito y cobranza automatizada, conectado a CONTPAQi, Aspel SAE o SAP B1 sin cambiar de ERP. Primera versión en 5 días hábiles, sin costo.',
      priceBadge: en ? 'Phase 1 from $45,000 MXN' : 'Proyectos Fase 1 desde $45,000 MXN',
      priceRangeDetail: en
        ? 'Phase 1 entry module: $45,000–$70,000 MXN · Full B2B portal + collections + ERP sync: $120,000–$300,000 MXN · Optional monthly stewardship: $7,000–$12,000 MXN/mo. Milestone payments 30/40/30 + CFDI.'
        : 'Fase 1 (portal de entrada o cobranza): $45,000–$70,000 MXN · Sistema completo (portal + cobranza + ERP): $120,000–$300,000 MXN · Custodia mensual opcional: $7,000–$12,000 MXN/mes. Pagos 30/40/30 + CFDI.',
      scarcityBadge: en
        ? 'Limited to 3 free first-version slots per month · 1-page scope letter required'
        : 'Máximo 3 cupos al mes para primera versión sin costo · Requiere carta de alcance de 1 página',
      whatsappMessage:
        'Hola Carlos, vengo de la página de portal de pedidos y cobranza para distribuidoras y quiero ver cómo conectarlo sin cambiar nuestro ERP.',
      serviceName: en
        ? 'B2B Order Portal and Automated Collections for Distributors'
        : 'Portal de Pedidos B2B y Cobranza Automatizada para Distribuidoras',
      serviceType: 'Custom B2B Software & ERP Integration',
      proofMetrics: [
        {
          value: '40',
          label: en ? 'projects delivered' : 'proyectos entregados',
          note: en ? 'Operating since May 2024' : 'Operando desde mayo de 2024',
        },
        {
          value: '25',
          label: en ? 'companies served' : 'empresas atendidas',
          note: en ? 'SMBs & large operations' : 'Pymes y empresas en operación real',
        },
        {
          value: en ? '5 days' : '5 días',
          label: en ? 'working first version' : 'primera versión funcional',
          note: en ? 'Tested with your sample data' : 'Probada con tus datos de muestra',
        },
        {
          value: en ? 'Your code' : 'Tu código',
          label: en ? 'intellectual property transferred upon full payment' : 'propiedad intelectual transferida al liquidar el pago total',
          note: en ? 'According to the contract' : 'Según contrato',
        },
      ],
      pains: en
        ? [
            {
              title: 'Double entry from WhatsApp & Excel to ERP',
              detail:
                'Sales reps and inside staff spend hours re-keying SKUs, discounts, and client prices into CONTPAQi or Aspel, causing pricing and stock errors.',
            },
            {
              title: 'Slow accounts receivable & overdue credit',
              detail:
                'Orders get shipped to overdue accounts because credit limits and invoice aging live in manual spreadsheets.',
            },
            {
              title: 'Clients calling for PDFs, XMLs & order status',
              detail:
                'Your team answers repetitive messages asking for statements, invoices, and delivery tracking instead of selling.',
            },
          ]
        : [
            {
              title: 'Recaptura diaria de WhatsApp y Excel al ERP',
              detail:
                'Vendedores y capturistas pierden horas transcribiendo SKUs, listas de precios y descuentos a CONTPAQi o Aspel, generando errores de surtido.',
            },
            {
              title: 'Cartera vencida y pedidos sin control de crédito',
              detail:
                'Se surten pedidos a cuentas vencidas porque la antigüedad de saldos se arma a mano cada lunes en Excel.',
            },
            {
              title: 'Llamadas repetitivas por estados de cuenta y CFDI',
              detail:
                'Tu equipo dedica la mañana a reenviar PDFs, XMLs y estatus de entrega en lugar de cerrar nuevos pedidos.',
            },
          ],
      deliverables: en
        ? [
            {
              title: '24/7 B2B customer order portal',
              detail:
                'Per-client price lists, volume discounts, live stock visibility, and automatic credit limit validation before warehouse release.',
            },
            {
              title: 'ERP bridge (CONTPAQi, Aspel SAE, SAP B1)',
              detail:
                'Syncs catalogs, prices, balances, and approved orders without forcing a risky or expensive ERP migration.',
            },
            {
              title: 'Automated collections & self-service CFDI',
              detail:
                'Automated payment reminders before and after due dates, online account statements, and one-click PDF/XML downloads.',
            },
            {
              title: 'Executive operations dashboard',
              detail:
                'Live visibility of daily orders, overdue receivables, margins by route/rep, and warehouse backlog.',
            },
          ]
        : [
            {
              title: 'Portal B2B de pedidos 24/7',
              detail:
                'Catálogo con precios por cliente, descuentos por volumen, existencias actualizadas y validación automática de límite de crédito.',
            },
            {
              title: 'Conexión sin cambiar tu ERP (CONTPAQi, Aspel SAE, SAP B1)',
              detail:
                'Sincroniza precios, saldos y pedidos aprobados respetando tu contabilidad y facturación actual, sin migraciones traumáticas.',
            },
            {
              title: 'Cobranza automatizada y autoservicio de CFDI',
              detail:
                'Recordatorios automáticos de vencimiento por WhatsApp/correo, estado de cuenta en línea y descarga directa de PDF y XML.',
            },
            {
              title: 'Tablero operativo para dirección',
              detail:
                'Visibilidad real de pedidos del día, cartera vencida por antigüedad, margen por vendedor y pedidos pendientes de surtir.',
            },
          ],
      fiveDays: en ? FIVE_DAYS_EN : FIVE_DAYS_ES,
      comparison: en ? COMMON_COMPARISON_EN : COMMON_COMPARISON_ES,
      faqs: en
        ? [
            {
              question: 'Do we need to migrate away from CONTPAQi, Aspel SAE, or SAP Business One?',
              answer:
                'No. Our portal connects to your existing ERP via API, SDK, or scheduled sync so your accounting and fiscal processes stay untouched.',
            },
            {
              question: 'What if we have complex pricing rules by client, volume, or branch?',
              answer:
                'That is exactly why custom software beats off-the-shelf SaaS. We encode your real commercial and credit rules instead of forcing you into a rigid template.',
            },
            {
              question: 'How do payments and IP ownership work?',
              answer:
                'The 5-day first version is $0. If you move forward with Phase 1 (from $45,000 MXN), payments are split 30/40/30 by accepted milestone, the code lives in your repository from day 1, and the intellectual property in the development is transferred to your company upon full payment, in accordance with the contract.',
            },
            {
              question: 'Will our sales reps and clients actually use it?',
              answer:
                'We design mobile-first interfaces tested directly with your team on Day 5 before you commit a peso, so adoption is validated with real orders.',
            },
          ]
        : [
            {
              question: '¿Tenemos que cambiar de CONTPAQi, Aspel SAE o SAP Business One?',
              answer:
                'No. Conectamos el portal y la cobranza a tu ERP actual mediante API, SDK o sincronización controlada, sin tocar tu contabilidad ni obligarte a migrar.',
            },
            {
              question: '¿Soporta listas de precios por cliente, crédito y descuentos por volumen?',
              answer:
                'Sí. Justamente donde los SaaS genéricos fallan es donde el software a la medida gana: programamos tus reglas reales de crédito, precios y aprobaciones.',
            },
            {
              question: '¿Cómo funcionan los pagos y la propiedad del código?',
              answer:
                'La primera versión en 5 días cuesta $0. Si decides avanzar a Fase 1 (desde $45,000 MXN), se paga 30/40/30 contra entregables aceptados, el código vive en tu repositorio desde el día 1 y la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato.',
            },
            {
              question: '¿Qué pasa si después queremos crecer el sistema con nuevas funciones?',
              answer:
                'Trabajas con una firma con equipo multidisciplinario y continuidad operativa; además, como tienes el código fuente completo y documentado, nunca quedas atrapado con un proveedor.',
            },
          ],
    }
  }

  if (id === 'manufactura') {
    return {
      id,
      routeKey: 'solucionManufactura',
      pathname: '/soluciones/cotizador-produccion-manufactura',
      nicheLabel: en ? 'Light & Industrial Manufacturing' : 'Manufactura Ligera e Industrial',
      eyebrow: en
        ? 'Light & industrial manufacturing · Bajío, Monterrey, Querétaro, Puebla'
        : 'Manufactura ligera e industrial · Bajío, Monterrey, Querétaro, Puebla',
      title: en
        ? 'Quote in minutes, not days—and see your plant floor live.'
        : 'Cotiza en minutos, no en días, y ve tu planta en tiempo real.',
      metaTitle: en
        ? 'Quoting & Production Control for Manufacturers'
        : 'Cotizador y Control de Producción para Manufactura',
      metaDescription: en
        ? 'Custom technical quoting with costing rules, work orders and a plant dashboard, without relying on Excel. Free first version in 5 business days.'
        : 'Cotizador técnico con reglas de costeo, órdenes de producción y tablero de planta, sin Excel. Primera versión sin costo en 5 días hábiles.',
      subtitle: en
        ? 'Your costing Excel becomes a web quoting tool with controlled margins, one-click work orders, and a live plant dashboard. Working first version in 5 business days, at $0.'
        : 'Tu Excel de costeo se vuelve un cotizador web con márgenes controlados, orden de producción en un clic y tablero de planta para dirección. Primera versión en 5 días hábiles, sin costo.',
      priceBadge: en ? 'Phase 1 from $50,000 MXN' : 'Proyectos Fase 1 desde $50,000 MXN',
      priceRangeDetail: en
        ? 'Phase 1 technical quoter or plant visibility module: $50,000–$80,000 MXN · Full quoting + work orders + ERP integration: $150,000–$350,000 MXN. Milestone payments 30/40/30 + CFDI.'
        : 'Fase 1 (cotizador técnico o control de órdenes): $50,000–$80,000 MXN · Sistema completo (cotizador + planta + ERP): $150,000–$350,000 MXN. Pagos por hitos 30/40/30 y factura CFDI.',
      scarcityBadge: en
        ? 'Limited to 3 free first-version slots per month · 1-page scope letter required'
        : 'Máximo 3 cupos al mes para primera versión sin costo · Requiere carta de alcance de 1 página',
      whatsappMessage:
        'Hola Carlos, vengo de la página de cotizador técnico y control de producción para manufactura y quiero revisar nuestro proceso en 15 minutos.',
      serviceName: en
        ? 'Technical Quoting and Production Control Software for Manufacturing'
        : 'Cotizador Técnico y Control de Producción para Manufactura',
      serviceType: 'Custom Industrial Software Engineering',
      proofMetrics: [
        {
          value: '40',
          label: en ? 'projects built' : 'proyectos entregados',
          note: en ? 'Production systems since May 2024' : 'Sistemas en operación desde mayo 2024',
        },
        {
          value: '25',
          label: en ? 'companies served' : 'empresas atendidas',
          note: en ? 'Direct CEO + dedicated team' : 'CEO involucrado + equipo de ingeniería',
        },
        {
          value: en ? '5 days' : '5 días',
          label: en ? 'first working prototype' : 'primera versión funcional',
          note: en ? 'Built with your costing rules' : 'Con tus reglas de costeo reales',
        },
        {
          value: en ? 'Your code' : 'Tu código',
          label: en ? 'intellectual property transferred upon full payment' : 'propiedad intelectual transferida al liquidar el pago total',
          note: en ? 'According to the contract' : 'Según contrato',
        },
      ],
      pains: en
        ? [
            {
              title: 'Quotes trapped in a fragile master Excel',
              detail:
                'Only one engineer or estimator knows the formulas for raw materials, scrap, setup times, and margins—slowing down every RFQ.',
            },
            {
              title: 'Approved quotes re-typed into production orders',
              detail:
                'Every manual handoff between sales, engineering, and floor supervisors creates specification mistakes and rework.',
            },
            {
              title: 'Zero real-time visibility for plant & general management',
              detail:
                'Finding out whether an order is on schedule requires walking the floor or waiting for end-of-week spreadsheets.',
            },
          ]
        : [
            {
              title: 'Cotizaciones atrapadas en un Excel que solo entiende una persona',
              detail:
                'Las fórmulas de materia prima, mermas, tiempos de máquina y márgenes viven en archivos frágiles que frenan cada cotización urgente.',
            },
            {
              title: 'Recaptura manual al pasar de cotización a orden de producción',
              detail:
                'Cada transcripción entre ventas, ingeniería y piso de planta abre la puerta a errores de especificación y retrabajos costosos.',
            },
            {
              title: 'Dirección sin visibilidad real del avance en planta',
              detail:
                'Saber qué orden va atrasada o qué estación es cuello de botella obliga a recorrer la planta o esperar reportes semanales.',
            },
          ],
      deliverables: en
        ? [
            {
              title: 'Technical web quoter with costing rules',
              detail:
                'Materials, scrap factors, machine hours, margin floors, and automatic PDF quote generation in minutes instead of days.',
            },
            {
              title: 'One-click conversion to production orders',
              detail:
                'Approved quotes automatically create structured work orders with specs, target dates, and material requirements.',
            },
            {
              title: 'Floor tracking & executive dashboard',
              detail:
                'Simple station updates from tablet or desktop feeding a live dashboard of on-time delivery, bottlenecks, and margins.',
            },
            {
              title: 'ERP & accounting integration',
              detail:
                'Connects to your existing ERP for material costs, inventory, and invoicing without disrupting operations.',
            },
          ]
        : [
            {
              title: 'Cotizador técnico web con reglas de costeo',
              detail:
                'Materia prima, mermas, horas-máquina, márgenes mínimos, aprobaciones y generación automática de cotización en PDF en minutos.',
            },
            {
              title: 'Conversión directa a orden de producción',
              detail:
                'Cuando el cliente aprueba, la cotización genera la orden de trabajo con especificaciones y fechas sin recapturar nada.',
            },
            {
              title: 'Seguimiento en piso y tablero de dirección',
              detail:
                'Registro sencillo por estación o turno que alimenta un tablero en vivo de entregas a tiempo, cuellos de botella y rentabilidad.',
            },
            {
              title: 'Conexión con tu ERP actual',
              detail:
                'Integración con tu sistema de inventario o facturación para consultar costos actualizados sin cambiar de ERP.',
            },
          ],
      fiveDays: en ? FIVE_DAYS_EN : FIVE_DAYS_ES,
      comparison: en ? COMMON_COMPARISON_EN : COMMON_COMPARISON_ES,
      faqs: en
        ? [
            {
              question: 'Can you replicate our exact Excel costing formulas?',
              answer:
                'Yes. During Day 1 we review your current costing sheet with your estimator and encode the exact variables, margins, and approvals into a secure web application.',
            },
            {
              question: 'How long does a full manufacturing implementation take?',
              answer:
                'You test a working first version of your quoting or order flow in 5 business days at $0. Phase 1 typically deploys in 4–6 weeks, with milestone payments 30/40/30.',
            },
            {
              question: 'Will floor supervisors be able to use it easily?',
              answer:
                'Yes. We design clean, high-contrast interfaces for tablets and shop-floor screens so recording progress takes seconds, not complex ERP menus.',
            },
            {
              question: 'Is our costing logic kept confidential?',
              answer:
                'Strictly. We sign confidentiality terms, deploy into your own infrastructure/repository on Phase 1, and the intellectual property in the development is transferred to your company upon full payment, in accordance with the contract.',
            },
          ]
        : [
            {
              question: '¿Pueden replicar exactamente nuestras fórmulas de costeo en Excel?',
              answer:
                'Sí. El Día 1 revisamos tu hoja actual junto con tu cotizador o gerente de planta y trasladamos tus reglas reales de insumos, mermas, tiempos y márgenes a una aplicación web segura.',
            },
            {
              question: '¿Cuánto tarda una implementación real en manufactura?',
              answer:
                'En 5 días hábiles ves funcionando la primera versión de tu cotizador u orden de producción sin costo. Una Fase 1 productiva suele entregarse en 4 a 6 semanas con pagos por hitos 30/40/30.',
            },
            {
              question: '¿Es fácil de usar en piso de planta?',
              answer:
                'Sí. Diseñamos pantallas claras para tablet o computadora de estación para que registrar avances tome segundos, sin menús complejos de ERP.',
            },
            {
              question: '¿Cómo protegen la confidencialidad de nuestras fórmulas y márgenes?',
              answer:
                'Firmamos confidencialidad, el código y los datos de Fase 1 viven en tu propio repositorio e infraestructura desde el día 1, y la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato.',
            },
          ],
    }
  }

  // id === 'primera-version'
  return {
    id: 'primera-version',
    routeKey: 'primeraVersion',
    pathname: '/primera-version-5-dias',
    nicheLabel: en ? '5-Day First Version Offer' : 'Primera Versión en 5 Días',
    eyebrow: en
      ? 'Zero-risk validation · 3 slots per month'
      : 'Validación sin riesgo · 3 cupos al mes',
    title: en
      ? 'A working first version of your process in 5 business days, at $0.'
      : 'Primera versión funcional de tu proceso en 5 días hábiles, sin costo.',
    metaTitle: en
      ? 'Free First Version in 5 Business Days | Rules & Slots'
      : 'Primera Versión sin Costo en 5 Días Hábiles | Reglas y Cupos',
    metaDescription: en
      ? 'Your working first version free in 5 business days: see your workflow running before paying. 3 slots per month, scope letter; the intellectual property in the development is transferred to the client upon full payment, in accordance with the contract.'
      : 'Tu primera versión funcional sin costo en 5 días hábiles: ves tu proceso funcionando antes de pagar. 3 cupos al mes, carta de alcance; la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato.',
    subtitle: en
      ? 'No paid discovery deck, no blind 3-month contract: we build one critical workflow with your sample data in 5 business days. You decide with real software in front of you.'
      : 'Sin diagnóstico cobrado ni contrato a ciegas: construimos un flujo crítico con tus datos de muestra en 5 días hábiles. Decides con el software funcionando enfrente.',
    priceBadge: en
      ? '$0 for the 5-day first version · Phase 1 from $25,000–$50,000 MXN'
      : '$0 por la primera versión · Fase 1 desde $25,000–$50,000 MXN según nicho',
    priceRangeDetail: en
      ? 'No hidden charges. Before we start Day 1, both parties agree in writing on the exact scope of the 5-day demo and the estimated Phase 1 price range so there are zero surprises on Day 5.'
      : 'Sin letras chiquitas. Antes de iniciar el Día 1 acordamos por escrito en una carta de alcance de 1 página qué flujo entra en los 5 días y el rango de precio de Fase 1 para que no haya sorpresas el Día 5.',
    scarcityBadge: en
      ? 'Strictly capped at 3 slots per month to protect engineering quality'
      : 'Cupo estricto de 3 empresas al mes para garantizar calidad de ingeniería',
    whatsappMessage:
      'Hola Carlos, quiero apartar uno de los 3 cupos del mes para la primera versión funcional en 5 días sin costo.',
    serviceName: en
      ? '5-Day Functional First Version Software Prototype'
      : 'Primera Versión Funcional de Software en 5 Días Hábiles',
    serviceType: 'Software Prototyping & Custom Development',
    proofMetrics: [
      {
        value: en ? '5 days' : '5 días',
        label: en ? 'business days to live demo' : 'hábiles a demo en vivo',
        note: en ? 'With your own sample data' : 'Con tus propios datos de muestra',
      },
      {
        value: en ? '3/mo' : '3 / mes',
        label: en ? 'strict monthly slots' : 'cupos estrictos al mes',
        note: en ? 'Protected engineering capacity' : 'Capacidad real de nuestro equipo',
      },
      {
        value: '30/40/30',
        label: en ? 'milestone payments' : 'pagos por hitos',
        note: en ? 'Only if you hire Phase 1' : 'Solo si decides contratar Fase 1',
      },
      {
        value: en ? 'Your code' : 'Tu código',
        label: en ? 'intellectual property transferred upon full payment' : 'propiedad intelectual transferida al liquidar el pago total',
        note: en ? 'According to the contract; repository from Day 1 of Phase 1' : 'Según contrato; repositorio desde el día 1 de Fase 1',
      },
    ],
    pains: en
      ? [
          {
            title: 'Paid discoveries that end in a slide deck',
            detail:
              'Many agencies charge $4,900–$10,000+ MXN just to tell you what they might build, without showing a single working screen.',
          },
          {
            title: 'Long contracts with 40–50% upfront risk',
            detail:
              'Traditional software factories ask for large deposits before proving they understand your operational rules.',
          },
          {
            title: 'Generic SaaS demos that break on real rules',
            detail:
              'Everything looks great until you ask for your client price lists, credit blocks, or CONTPAQi/Aspel connection.',
          },
        ]
      : [
          {
            title: 'Diagnósticos pagados que terminan en un PDF',
            detail:
              'Muchas agencias cobran $4,900–$20,000 MXN solo por diagnosticar, sin entregarte una sola pantalla real funcionando.',
          },
          {
            title: 'Contratos largos con anticipos fuertes a ciegas',
            detail:
              'Las fábricas tradicionales piden 40–50% de anticipo antes de demostrar que entienden las reglas reales de tu negocio.',
          },
          {
            title: 'Demos genéricas que no aguantan tu operación real',
            detail:
              'Los SaaS se ven bien en la presentación hasta que pides precios por cliente, bloqueos de crédito o conexión con CONTPAQi/Aspel.',
          },
        ],
    deliverables: en
      ? [
          {
            title: 'If you hire Phase 1',
            detail:
              'The codebase transfers to your own repository (the intellectual property in the development is transferred to the client upon full payment, in accordance with the contract), with fixed-price milestones (30/40/30), exit clause per milestone, dedicated Account Executive, direct CEO involvement, and CFDI invoicing.',
          },
          {
            title: 'If you choose not to continue',
            detail:
              'You pay $0. You keep the live demo recording and the documented process flow with zero obligation.',
          },
        ]
      : [
          {
            title: 'Si decides contratar Fase 1',
            detail:
              'El código se transfiere a tu propio repositorio (la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato), avanzamos con precio cerrado y pagos por hitos 30/40/30, cláusula de salida sin penalización, Ejecutivo de Cuenta dedicado, CEO involucrado y factura CFDI.',
          },
          {
            title: 'Si decides no continuar',
            detail:
              'Pagas $0. Te quedas con la grabación de la demo y el documento de flujo de tu proceso, sin compromisos ni llamadas insistentes.',
          },
        ],
    included: en
      ? [
          '1 critical operational workflow built end-to-end (e.g., customer order → credit check → warehouse view).',
          'Populated with your company’s own sample data.',
          'Deployed to a private demonstration URL you can test live on Day 5.',
          'Written Phase 1 proposal with fixed price, timeline, and 30/40/30 milestones.',
        ]
      : [
          '1 flujo crítico completo funcionando (ej. pedido de cliente → validación de crédito → vista para almacén).',
          'Cargado con datos de muestra reales de tu empresa.',
          'Desplegado en un entorno privado de demostración que puedes abrir y probar en vivo el Día 5.',
          'Propuesta cerrada de Fase 1 con precio fijo, calendario y pagos por hitos 30/40/30.',
        ],
    notIncluded: en
      ? [
          'Live production integration with your ERP (CONTPAQi, Aspel, SAP B1) — scoped in Phase 1.',
          'Full historical data migration or multi-branch user rollout.',
          'Ongoing maintenance or hosting — covered optionally after Phase 1.',
        ]
      : [
          'Integración productiva directa con tu ERP (CONTPAQi, Aspel, SAP B1) — entra en Fase 1.',
          'Migración masiva de datos históricos ni alta de todos los usuarios finales.',
          'Mantenimiento continuo o soporte mensual — se contrata opcionalmente al pasar a producción.',
        ],
    gateRules: en
      ? [
          {
            num: '01',
            title: 'Operating company with a real bottleneck',
            detail: 'Companies with 15+ employees, or accounting/legal firms with 5+ team members.',
          },
          {
            num: '02',
            title: 'Decision-maker on Day 1 and Day 5',
            detail: 'The owner or director attends the 15–30 min diagnosis and the Day 5 demo.',
          },
          {
            num: '03',
            title: 'Sample data within 48 hours',
            detail: 'You share sample Excel/PDFs in the first 48 hours so we build on reality, not guesses.',
          },
          {
            num: '04',
            title: '1-page Scope Letter signed before Day 1',
            detail: 'Locks the exact workflow, exclusions, and agreed Phase 1 price range upfront.',
          },
          {
            num: '05',
            title: 'Maximum 3 slots per month',
            detail: 'Once the 3 monthly slots fill, new qualified companies enter the waitlist for next month.',
          },
        ]
      : [
          {
            num: '01',
            title: 'Empresa en operación con dolor concreto',
            detail: 'Empresas de 15 o más empleados, o despachos contables/legales de 5 o más personas.',
          },
          {
            num: '02',
            title: 'Decisor presente el Día 1 y el Día 5',
            detail: 'El dueño o director asiste al diagnóstico inicial y a la demo del Día 5. Sin decisor no se abre cupo.',
          },
          {
            num: '03',
            title: 'Datos de muestra en las primeras 48 horas',
            detail: 'Si los archivos de muestra no llegan en 48 h, el cupo se libera para la siguiente empresa en lista.',
          },
          {
            num: '04',
            title: 'Carta de Alcance de 1 página firmada',
            detail: 'Define por escrito el flujo a construir, qué no incluye y el rango de precio de Fase 1 acordado antes de empezar.',
          },
          {
            num: '05',
            title: 'Máximo 3 cupos al mes',
            detail: 'Limitamos el volumen para que nuestro equipo senior construya cada prototipo con calidad real.',
          },
        ],
    fiveDays: en ? FIVE_DAYS_EN : FIVE_DAYS_ES,
    comparison: en ? COMMON_COMPARISON_EN : COMMON_COMPARISON_ES,
    faqs: en
      ? [
          {
            question: 'Is the 5-day first version truly $0 with no catch?',
            answer:
              'Yes. We absorb the prototyping risk because seeing your own workflow live is the fastest way to prove our engineering standard. Our only requirement is meeting the 5 qualification rules and signing the 1-page scope letter.',
          },
          {
            question: 'What happens to the prototype code if we do not hire Phase 1?',
            answer:
              'If you hire Phase 1, all code is placed in your repository, and the intellectual property in the development is transferred to the client upon full payment, in accordance with the contract. If you decide not to hire, you keep the demo video and flow document at $0, and the demo environment is closed.',
          },
          {
            question: 'How do you invoice in Mexico?',
            answer:
              'We operate formally in Mexico under Persona Física con Actividad Empresarial and issue formal CFDI invoices for every milestone.',
          },
          {
            question: 'How do I reserve one of the 3 monthly slots?',
            answer:
              'Book a 15-minute call on Cal.com or message us directly on WhatsApp (+52 55 6920 1203) to confirm availability and review your workflow.',
          },
        ]
      : [
          {
            question: '¿De verdad cuesta $0 la primera versión en 5 días?',
            answer:
              'Sí. Absorbemos el riesgo de demostrar nuestra ingeniería con tu proceso real porque vale más que mil presentaciones. Lo único que pedimos es cumplir los 5 requisitos y firmar la carta de alcance de 1 página.',
          },
          {
            question: '¿Qué pasa con el código si al final no contratamos Fase 1?',
            answer:
              'Si contratas Fase 1, todo el código pasa a tu repositorio y la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato. Si decides no avanzar, te quedas con la grabación de la demo y el documento de flujo sin pagar un peso, y cerramos el entorno de demo.',
          },
          {
            question: '¿Emiten factura CFDI y contrato formal en México?',
            answer:
              'Sí. Operamos formalmente en México bajo Persona Física con Actividad Empresarial, con contrato de prestación de servicios, confidencialidad, cláusula de salida por hito y factura CFDI.',
          },
          {
            question: '¿Cómo aparto uno de los 3 cupos del mes?',
            answer:
              'Agenda 15 minutos en nuestro calendario o escríbenos directo por WhatsApp (+52 55 6920 1203) para validar tu proceso y confirmar la fecha disponible más próxima.',
          },
        ],
  }
}
