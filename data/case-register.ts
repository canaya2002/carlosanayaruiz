/**
 * Fichas de los 40 proyectos. Sin nombres de empresa.
 * El resultado es estimado: no hay una medición publicada por encargo.
 * La única cifra agregada vive en el héroe y no se reparte aquí.
 */

export interface Bilingual {
  es: string
  en: string
}

export interface CaseProject {
  n: number
  year: number
  sector: Bilingual
  problem: Bilingual
  built: Bilingual
  deliverables: { es: readonly string[]; en: readonly string[] }
  stack: readonly string[]
  outcome: Bilingual
  role: Bilingual
  duration: Bilingual
}

export interface CaseGroup {
  id: string
  title: Bilingual
  service: '/desarrollo-web' | '/automatizacion-ia' | '/dashboards'
  slug: Bilingual
  seoTitle: Bilingual
  seoDescription: Bilingual
  h1: Bilingual
  intro: Bilingual
  projects: readonly CaseProject[]
}

const ROLE: Bilingual = {
  es: 'Desarrollador externo: del diseño a la entrega.',
  en: 'Outside developer: from design through delivery.',
}

function job(
  n: number,
  year: number,
  sector: [string, string],
  problem: [string, string],
  built: [string, string],
  deliverables: [readonly string[], readonly string[]],
  stack: readonly string[],
  outcome: [string, string]
): CaseProject {
  return {
    n,
    year,
    sector: { es: sector[0], en: sector[1] },
    problem: { es: problem[0], en: problem[1] },
    built: { es: built[0], en: built[1] },
    deliverables: { es: deliverables[0], en: deliverables[1] },
    stack,
    outcome: {
      es: `Estimado: ${outcome[0]}`,
      en: `Estimated: ${outcome[1]}`,
    },
    role: ROLE,
    duration: {
      es: `Entrega en ${year}. La duración exacta en semanas no se publica.`,
      en: `Delivered in ${year}. The exact length in weeks is not published.`,
    },
  }
}

const WEB = ['Next.js', 'TypeScript', 'React', 'PostgreSQL'] as const
const AUTO = ['Python', 'FastAPI', 'Node.js', 'PostgreSQL'] as const
const AI = ['Python', 'LLM APIs', 'PostgreSQL'] as const
const CLOUD = ['Docker', 'AWS', 'CI/CD'] as const
const INTEG = ['TypeScript', 'Node.js', 'PostgreSQL'] as const
const BOARD = ['TypeScript', 'React', 'PostgreSQL'] as const

export const CASE_GROUPS: readonly CaseGroup[] = [
  {
    id: 'web',
    title: { es: 'Desarrollo web y plataformas', en: 'Web development and platforms' },
    service: '/desarrollo-web',
    slug: { es: 'plataformas', en: 'platforms' },
    seoTitle: { es: 'Portales web a medida en México', en: 'Custom web portals in Mexico' },
    seoDescription: {
      es: 'Portales web y desarrollo de software a medida en México: SaaS, ERP, recursos humanos, salud y comercio. Sin nombres de cliente. La primera versión, sin costo.',
      en: 'Custom web portals and software in Mexico: SaaS, ERP, human resources, health, and commerce. No client names. The first version is free.',
    },
    h1: { es: 'Portales web a medida', en: 'Custom web portals' },
    intro: {
      es: 'Desarrollo de software a medida para equipos en México: portales web con roles, tableros y el flujo que el equipo ya opera. No publico el nombre de la empresa. El resultado de cada ficha es estimado.',
      en: 'Custom software for teams in Mexico: web portals with roles, dashboards, and the flow the team already runs. I do not publish the company name. Each outcome is estimated.',
    },
    projects: [
      job(1, 2024, ['Consultoría TI', 'IT consulting'],
        ['El equipo consultor trabajaba en herramientas sueltas y cada usuario veía más de lo que debía.', 'The consulting team worked in separate tools, and every user could see more than they should.'],
        ['Plataforma SaaS multiusuario con roles, tableros y el mismo dato para todo el equipo.', 'A multi-user SaaS platform with roles, dashboards, and one shared set of data for the team.'],
        [['Acceso por rol', 'Tableros del equipo', 'Base en PostgreSQL'], ['Role-based access', 'Team dashboards', 'PostgreSQL database']],
        ['Next.js', 'TypeScript', 'PostgreSQL'],
        ['el equipo consulta un solo sistema en lugar de armar el reporte a mano.', 'the team checks one system instead of assembling the report by hand.']),
      job(2, 2024, ['ERP para pymes', 'SMB ERP'],
        ['Inventario, compras y almacén no compartían el mismo estado.', 'Inventory, purchasing, and the warehouse did not share one status.'],
        ['Portal de inventarios y órdenes de compra conectado por APIs al movimiento de almacén.', 'An inventory portal and purchase orders connected by API to warehouse movement.'],
        [['Inventario en línea', 'Órdenes de compra', 'Movimientos por API'], ['Live inventory', 'Purchase orders', 'Movements over API']],
        WEB,
        ['compras y almacén dejan de conciliar en hojas separadas.', 'purchasing and the warehouse stop reconciling in separate sheets.']),
      job(3, 2024, ['Software de recursos humanos', 'Human resources software'],
        ['El expediente del empleado vivía en formatos y correos, y la autorización no tenía un orden.', 'The employee file lived in forms and email, and approval had no order.'],
        ['Expedientes digitales con formularios dinámicos y autorizaciones por nivel.', 'Digital files with dynamic forms and approvals by level.'],
        [['Expediente digital', 'Formularios dinámicos', 'Autorización por nivel'], ['Digital file', 'Dynamic forms', 'Approval by level']],
        WEB,
        ['el expediente se abre en un portal y la autorización deja de ir por correo.', 'the file opens in a portal and approval stops traveling by email.']),
      job(4, 2025, ['Plataforma educativa', 'Education platform'],
        ['El módulo de la plataforma no mostraba si la gente participaba.', 'The platform module did not show whether people were taking part.'],
        ['Módulo en React con paneles y métricas de participación para quien opera el curso.', 'A React module with panels and participation metrics for the person running the course.'],
        [['Módulo en React', 'Paneles de operación', 'Métricas de participación'], ['React module', 'Operating panels', 'Participation metrics']],
        ['React', 'Next.js', 'TypeScript'],
        ['quien opera el curso ve la participación sin exportar una hoja.', 'the person running the course sees participation without exporting a sheet.']),
      job(5, 2026, ['Retail B2B', 'B2B retail'],
        ['El cliente de mayoreo pedía por teléfono y el catálogo no estaba en un portal.', 'The wholesale buyer ordered by phone, and the catalog was not in a portal.'],
        ['Portal comercial con catálogo, pedidos y promociones para el equipo de venta.', 'A commercial portal with a catalog, orders, and promotions for the sales team.'],
        [['Catálogo', 'Pedidos', 'Promociones'], ['Catalog', 'Orders', 'Promotions']],
        WEB,
        ['el pedido entra por el portal y ventas deja de reescribirlo.', 'the order enters through the portal and sales stops retyping it.']),
      job(6, 2025, ['CRM de ventas', 'Sales CRM'],
        ['Las conversaciones de venta por WhatsApp no tenían un panel común.', 'WhatsApp sales conversations had no shared panel.'],
        ['Panel unificado de conversaciones para que el equipo vea el mismo hilo.', 'A single conversation panel so the team sees the same thread.'],
        [['Bandeja única', 'Hilo por conversación', 'Paso al asesor'], ['One inbox', 'Thread per conversation', 'Hand-off to an advisor']],
        ['Next.js', 'TypeScript', 'Node.js'],
        ['el equipo atiende desde un panel y no desde chats sueltos.', 'the team works from one panel instead of loose chats.']),
      job(7, 2024, ['Software administrativo', 'Administrative software'],
        ['Los reportes financieros se armaban en archivos que no coincidían.', 'Financial reports were built in files that did not match.'],
        ['Consolidación de reportes financieros en una sola lectura para administración.', 'Consolidation of financial reports into one reading for administration.'],
        [['Reportes consolidados', 'Una lectura', 'Cierre del periodo'], ['Consolidated reports', 'One reading', 'Period close']],
        ['TypeScript', 'PostgreSQL', 'Next.js'],
        ['administración cierra el periodo sobre un reporte, no sobre varias hojas.', 'administration closes the period on one report, not on several sheets.']),
      job(8, 2025, ['E-commerce de moda', 'Fashion e-commerce'],
        ['El catálogo y la analítica de la tienda se operaban en herramientas distintas.', 'The store catalog and its analytics were run in different tools.'],
        ['Administración de catálogos y una lectura de analítica para quien opera la tienda.', 'Catalog administration and an analytics reading for the person running the store.'],
        [['Catálogo', 'Analítica de tienda', 'Operación diaria'], ['Catalog', 'Store analytics', 'Daily operation']],
        WEB,
        ['catálogo y lectura de tienda quedan en el mismo lugar.', 'the catalog and the store reading live in the same place.']),
      job(9, 2025, ['Salud', 'Health'],
        ['Citas, pacientes y avisos se coordinaban por teléfono.', 'Appointments, patients, and notices were coordinated by phone.'],
        ['Portal de pacientes, citas y notificaciones para el equipo de la clínica.', 'A patient portal, appointments, and notifications for the clinic team.'],
        [['Portal de pacientes', 'Citas', 'Notificaciones'], ['Patient portal', 'Appointments', 'Notifications']],
        WEB,
        ['la cita y el aviso salen del portal y no de una libreta.', 'the appointment and the notice come from the portal, not from a notebook.']),
    ],
  },
  {
    id: 'automation',
    title: { es: 'Automatización empresarial', en: 'Business automation' },
    service: '/automatizacion-ia',
    slug: { es: 'automatizacion', en: 'automation' },
    seoTitle: { es: 'Automatización de procesos en México', en: 'Process automation in Mexico' },
    seoDescription: {
      es: 'Automatización de procesos para empresas en México: CFDI, nómina, logística y comercio exterior. Sin nombres de cliente. Cada resultado está marcado como estimado.',
      en: 'Process automation for businesses in Mexico: CFDI, payroll, logistics, and foreign trade. No client names. Each outcome is marked as estimated.',
    },
    h1: { es: 'Automatización de procesos', en: 'Process automation' },
    intro: {
      es: 'Automatización de procesos que hoy se hacen a mano: el flujo queda escrito, conectado y con manejo de error. Trabajo como desarrollador externo para equipos en México. No hay nombre de empresa en estas fichas.',
      en: 'Automation of processes that are done by hand today: the flow is written down, connected, and able to handle errors. I work as an outside developer for teams in Mexico. These records do not name a company.',
    },
    projects: [
      job(10, 2024, ['Facturación electrónica', 'Electronic invoicing'],
        ['Emitir y dar seguimiento a un CFDI dependía de captura y de revisión a ojo.', 'Issuing and tracking a CFDI depended on typing and on a visual check.'],
        ['Emisión y seguimiento de CFDI con validación y un lugar claro para el error.', 'CFDI issue and tracking with validation and a clear place for the error.'],
        [['Emisión', 'Validación', 'Seguimiento del error'], ['Issue', 'Validation', 'Error tracking']],
        AUTO,
        ['la emisión deja de depender de que alguien revise el XML a mano.', 'issuing no longer depends on someone checking the XML by hand.']),
      job(11, 2024, ['Software de recursos humanos', 'Human resources software'],
        ['La aprobación de nómina y el reporte se perseguían por correo.', 'Payroll approval and the report were chased by email.'],
        ['Flujos de aprobación y reportes de nómina con el orden del equipo.', 'Approval flows and payroll reports in the team’s order.'],
        [['Flujo de aprobación', 'Reporte de nómina', 'Registro del paso'], ['Approval flow', 'Payroll report', 'A record of each step']],
        AUTO,
        ['el reporte de nómina sale del flujo y no de una cadena de correos.', 'the payroll report comes from the flow, not from an email chain.']),
      job(12, 2025, ['Logística de envíos', 'Shipping logistics'],
        ['La solicitud de envío y el cambio de estado se capturaban otra vez en cada sistema.', 'The shipment request and each status change were typed again in every system.'],
        ['Solicitudes de envío y estados por webhooks, con aviso cuando el estado cambia.', 'Shipment requests and statuses via webhooks, with a notice when the status changes.'],
        [['Solicitud de envío', 'Estado por webhook', 'Aviso de cambio'], ['Shipment request', 'Status by webhook', 'Change notice']],
        ['Node.js', 'TypeScript', 'PostgreSQL'],
        ['el estado del envío llega por webhook y nadie lo vuelve a capturar.', 'the shipment status arrives by webhook and nobody types it again.']),
      job(13, 2024, ['Software contable', 'Accounting software'],
        ['La clasificación contable se repetía con criterios que no estaban escritos.', 'Accounting classification was repeated with rules that were not written down.'],
        ['Clasificación de información contable con reglas que el equipo puede revisar.', 'Classification of accounting data with rules the team can review.'],
        [['Reglas de clasificación', 'Cola de revisión', 'Registro de la regla'], ['Classification rules', 'Review queue', 'A record of the rule']],
        AUTO,
        ['la clasificación sigue la regla escrita y no la memoria de quien captura.', 'classification follows the written rule, not the memory of the person typing.']),
      job(14, 2025, ['Logística multitransportista', 'Multi-carrier logistics'],
        ['Cada transportista avisaba el cambio de estado por un canal distinto.', 'Each carrier reported a status change on a different channel.'],
        ['Notificaciones de cambios de estado reunidas para el equipo de tráfico.', 'Status-change notifications gathered for the traffic team.'],
        [['Aviso por transportista', 'Estado unificado', 'Historial del aviso'], ['Notice per carrier', 'One status', 'Notice history']],
        ['Node.js', 'TypeScript', 'PostgreSQL'],
        ['el cambio de estado llega en un solo lugar, venga del transportista que venga.', 'the status change arrives in one place, whichever carrier sent it.']),
      job(15, 2024, ['Logística', 'Logistics'],
        ['Entregas, rutas e incidencias se anotaban donde cada operador podía.', 'Deliveries, routes, and incidents were written down wherever each operator could.'],
        ['Registro de entregas, rutas e incidencias para la operación del día.', 'A log of deliveries, routes, and incidents for the day’s operation.'],
        [['Registro de entrega', 'Ruta', 'Incidencia'], ['Delivery log', 'Route', 'Incident']],
        AUTO,
        ['la incidencia queda en el registro de la ruta y no en un mensaje.', 'the incident stays on the route log, not in a message.']),
      job(16, 2025, ['Comercio exterior', 'Foreign trade'],
        ['Las operaciones de comercio exterior se consolidaban al cierre, a mano.', 'Foreign-trade operations were consolidated by hand at the close.'],
        ['Consolidación y reportes de operaciones para el equipo que cierra el periodo.', 'Consolidation and operations reports for the team that closes the period.'],
        [['Consolidación', 'Reporte de operación', 'Cierre'], ['Consolidation', 'Operations report', 'Close']],
        ['Python', 'PostgreSQL', 'FastAPI'],
        ['el cierre arma el reporte desde las operaciones y no desde archivos sueltos.', 'the close builds the report from the operations, not from loose files.']),
      job(17, 2025, ['Consultoría TI', 'IT consulting'],
        ['Los procesos internos del equipo de consultoría se disparaban a mano entre herramientas.', 'The consulting team’s internal processes were triggered by hand between tools.'],
        ['Procesos internos con Python, FastAPI e Inngest, con un paso claro cuando algo falla.', 'Internal processes with Python, FastAPI, and Inngest, with a clear step when something fails.'],
        [['API en FastAPI', 'Proceso en Inngest', 'Manejo del fallo'], ['FastAPI service', 'Inngest process', 'Failure handling']],
        ['Python', 'FastAPI', 'Inngest'],
        ['el proceso corre solo y el fallo queda visible para el equipo.', 'the process runs on its own and the failure stays visible to the team.']),
      job(18, 2025, ['Facturación', 'Invoicing'],
        ['La conciliación de documentos de facturación se hacía comparando archivos.', 'Invoice documents were reconciled by comparing files.'],
        ['Conciliación documental por APIs, con la diferencia a la vista.', 'Document reconciliation through APIs, with the difference in view.'],
        [['Lectura por API', 'Cruce documental', 'Diferencia visible'], ['Read via API', 'Document match', 'Visible difference']],
        ['Python', 'FastAPI', 'PostgreSQL'],
        ['la diferencia documental aparece en el cruce y no al final del mes.', 'the document difference shows up in the match, not at month end.']),
    ],
  },
  {
    id: 'ai',
    title: { es: 'IA aplicada', en: 'Applied AI' },
    service: '/automatizacion-ia',
    slug: { es: 'ia-aplicada', en: 'applied-ai' },
    seoTitle: { es: 'IA para empresas en México', en: 'AI for businesses in Mexico' },
    seoDescription: {
      es: 'IA para empresas en México: clasificación de documentos, extracción, asistentes con contenido validado y revisión humana. Sin nombres de cliente. Resultado estimado.',
      en: 'AI for businesses in Mexico: document classification, extraction, assistants with validated content, and human review. No client names. Estimated outcome.',
    },
    h1: { es: 'IA para empresas', en: 'AI for businesses' },
    intro: {
      es: 'IA para empresas cuando el documento o la conversación ya existen y alguien del equipo tiene que revisarlos. El modelo propone; la persona decide. No publico clientes ni una cifra por encargo.',
      en: 'AI for businesses when the document or the conversation already exists and someone on the team has to review it. The model proposes; a person decides. I do not publish clients or a figure per engagement.',
    },
    projects: [
      job(19, 2025, ['Legal', 'Legal'],
        ['El borrador jurídico partía de cero en cada asunto parecido.', 'Each similar legal matter started the draft from zero.'],
        ['Generador de borradores con un LLM y un paso de revisión profesional antes de usar el texto.', 'A draft generator with an LLM and a professional review step before the text is used.'],
        [['Borrador', 'Revisión humana', 'Límite de lo que el modelo afirma'], ['Draft', 'Human review', 'A limit on what the model may claim']],
        AI,
        ['el equipo parte de un borrador y no de una hoja en blanco. La revisión sigue siendo de la persona.', 'the team starts from a draft, not a blank page. Review stays with a person.']),
      job(20, 2025, ['Salud', 'Health'],
        ['Las dudas de cita se respondían fuera de la base que el equipo ya había validado.', 'Appointment questions were answered outside the base the team had already validated.'],
        ['Asistente de citas apoyado en una base de conocimiento del propio equipo.', 'An appointment assistant backed by the team’s own knowledge base.'],
        [['Base de conocimiento', 'Respuesta de cita', 'Paso a una persona'], ['Knowledge base', 'Appointment answer', 'Hand-off to a person']],
        AI,
        ['la respuesta de cita sale de la base validada y no de una búsqueda suelta.', 'the appointment answer comes from the validated base, not from a loose search.']),
      job(21, 2025, ['Seguros', 'Insurance'],
        ['Los documentos del expediente llegaban sin clasificar y sin los campos separados.', 'Case documents arrived unclassified, with the fields still mixed in.'],
        ['Clasificación de documentos y extracción de campos para priorizar el expediente.', 'Document classification and field extraction so the case can be prioritized.'],
        [['Clasificación', 'Extracción de campos', 'Prioridad del expediente'], ['Classification', 'Field extraction', 'Case priority']],
        ['Python', 'LLM APIs', 'OCR'],
        ['el expediente entra ordenado y el equipo revisa campos, no un montón de archivos.', 'the case arrives sorted and the team reviews fields, not a pile of files.']),
      job(22, 2025, ['Identidad digital', 'Digital identity'],
        ['La revisión documental buscaba inconsistencias a ojo.', 'Document review looked for inconsistencies by eye.'],
        ['Revisión documental y detección de inconsistencias para que una persona confirme.', 'Document review and inconsistency detection so a person can confirm.'],
        [['Revisión documental', 'Inconsistencia marcada', 'Confirmación humana'], ['Document review', 'Marked inconsistency', 'Human confirmation']],
        ['Python', 'OCR', 'LLM APIs'],
        ['la inconsistencia queda marcada antes de la revisión humana.', 'the inconsistency is marked before the human review.']),
      job(23, 2026, ['CRM de ventas', 'Sales CRM'],
        ['El primer filtro del prospecto lo hacía quien tuviera el chat abierto.', 'The first filter on a lead was whoever had the chat open.'],
        ['Agente con IA que califica prospectos y los pasa a un asesor humano.', 'An AI agent that qualifies leads and hands them to a human advisor.'],
        [['Calificación', 'Criterio escrito', 'Pase al asesor'], ['Qualification', 'Written criteria', 'Hand-off to an advisor']],
        ['TypeScript', 'LLM APIs', 'Node.js'],
        ['el asesor recibe un prospecto ya filtrado y sigue siendo quien cierra.', 'the advisor receives a lead that is already filtered and is still the one who closes.']),
      job(24, 2026, ['Retail', 'Retail'],
        ['La recomendación de compra y la duda del cliente no tenían un mismo canal.', 'The product recommendation and the shopper’s question did not share a channel.'],
        ['Motor de recomendaciones y asistente de compras sobre el catálogo existente.', 'A recommendation engine and a shopping assistant on the existing catalog.'],
        [['Recomendación', 'Asistente de compra', 'Catálogo como fuente'], ['Recommendation', 'Shopping assistant', 'Catalog as the source']],
        AI,
        ['la sugerencia sale del catálogo y no de un texto genérico.', 'the suggestion comes from the catalog, not from generic text.']),
      job(25, 2026, ['Educación', 'Education'],
        ['El asistente podía responder fuera del contenido que el equipo había validado.', 'The assistant could answer outside the content the team had validated.'],
        ['Asistente cuyas respuestas salen de contenido validado por el equipo.', 'An assistant whose answers come from content the team validated.'],
        [['Contenido validado', 'Respuesta acotada', 'Hueco cuando no hay fuente'], ['Validated content', 'Bounded answer', 'A gap when there is no source']],
        ['LLM APIs', 'Next.js', 'PostgreSQL'],
        ['si el contenido validado no cubre la pregunta, el asistente no la inventa.', 'if the validated content does not cover the question, the assistant does not invent it.']),
      job(26, 2026, ['Software contable', 'Accounting software'],
        ['Los datos de la factura se capturaban otra vez desde el PDF.', 'Invoice data was typed again from the PDF.'],
        ['Extracción de facturas con OCR y un LLM, con revisión antes de contabilizar.', 'Invoice extraction with OCR and an LLM, with a review before posting.'],
        [['OCR', 'Extracción', 'Revisión antes de contabilizar'], ['OCR', 'Extraction', 'Review before posting']],
        ['Python', 'OCR', 'LLM APIs'],
        ['la captura parte de los campos extraídos y una persona los confirma.', 'entry starts from the extracted fields and a person confirms them.']),
    ],
  },
  {
    id: 'cloud',
    title: { es: 'Cloud y DevOps', en: 'Cloud and DevOps' },
    service: '/desarrollo-web',
    slug: { es: 'cloud', en: 'cloud' },
    seoTitle: { es: 'Cloud y DevOps para empresas', en: 'Cloud and DevOps for businesses' },
    seoDescription: {
      es: 'Infraestructura cloud y DevOps para empresas en México: Docker, CI/CD, AWS, secretos y monitoreo. Sin nombres de cliente. Resultado estimado.',
      en: 'Cloud infrastructure and DevOps for businesses in Mexico: Docker, CI/CD, AWS, secrets, and monitoring. No client names. Estimated outcome.',
    },
    h1: { es: 'Cloud y DevOps', en: 'Cloud and DevOps' },
    intro: {
      es: 'La infraestructura que sostiene el software a medida: contenedores, despliegues, secretos y un lugar donde ver si el servicio sigue en pie. Hecho como desarrollador externo. Sin nombres.',
      en: 'The infrastructure under the custom software: containers, deploys, secrets, and a place to see whether the service is still up. Built as an outside developer. No names.',
    },
    projects: [
      job(27, 2024, ['Hosting', 'Hosting'],
        ['El uso de recursos se miraba cuando algo ya se había caído.', 'Resource use was checked after something had already fallen over.'],
        ['Monitoreo y un ajuste de recursos para ver el servicio antes del corte.', 'Monitoring and a resource adjustment so the service is visible before it drops.'],
        [['Monitoreo', 'Uso de recursos', 'Aviso'], ['Monitoring', 'Resource use', 'An alert']],
        CLOUD,
        ['el aviso sale antes de que el equipo se entere por el usuario.', 'the alert goes out before the team hears about it from a user.']),
      job(28, 2025, ['Consultoría TI', 'IT consulting'],
        ['El despliegue del equipo de consultoría dependía de pasos que alguien recordaba.', 'The consulting team’s deploy depended on steps someone had to remember.'],
        ['Docker, CI/CD y despliegues automatizados con el mismo camino cada vez.', 'Docker, CI/CD, and automated deploys that take the same path every time.'],
        [['Imagen Docker', 'Pipeline de CI/CD', 'Despliegue repetible'], ['Docker image', 'CI/CD pipeline', 'Repeatable deploy']],
        ['Docker', 'CI/CD', 'AWS'],
        ['el despliegue deja de ser una lista que vive en la cabeza de una persona.', 'the deploy stops being a list that lives in one person’s head.']),
      job(29, 2025, ['Logística', 'Logistics'],
        ['El backend de la operación logística no tenía un respaldo claro ni un camino de despliegue.', 'The logistics backend had no clear backup and no deploy path.'],
        ['Modernización del backend en AWS, con respaldos y un despliegue controlado.', 'Backend modernization on AWS, with backups and a controlled deploy.'],
        [['Backend en AWS', 'Respaldos', 'Despliegue controlado'], ['Backend on AWS', 'Backups', 'Controlled deploy']],
        ['AWS', 'Docker', 'CI/CD'],
        ['hay un respaldo y un camino de despliegue, no solo el servidor que ya estaba.', 'there is a backup and a deploy path, not only the server that was already there.']),
      job(30, 2026, ['Salud', 'Health'],
        ['Datos de salud y secretos compartían ambiente con pruebas.', 'Health data and secrets shared an environment with tests.'],
        ['Ambientes separados, secretos fuera del código y un rastro de auditoría.', 'Separate environments, secrets out of the code, and an audit trail.'],
        [['Ambientes separados', 'Secretos', 'Auditoría'], ['Separate environments', 'Secrets', 'Audit trail']],
        ['AWS', 'Docker', 'CI/CD'],
        ['la prueba deja de correr contra el ambiente donde están los datos reales.', 'the test stops running against the environment that holds real data.']),
      job(31, 2026, ['Retail', 'Retail'],
        ['El servicio de la tienda no repartía carga ni avisaba cuando un nodo dejaba de responder.', 'The store service did not spread load or warn when a node stopped answering.'],
        ['Contenedores, balanceo y monitoreo del servicio que atiende la tienda.', 'Containers, load balancing, and monitoring for the service that serves the store.'],
        [['Contenedores', 'Balanceo', 'Monitoreo'], ['Containers', 'Load balancing', 'Monitoring']],
        CLOUD,
        ['un nodo caído se ve en el monitoreo y el tráfico tiene a dónde ir.', 'a fallen node shows up in monitoring and the traffic has somewhere to go.']),
      job(32, 2026, ['Comercio exterior', 'Foreign trade'],
        ['Un cambio en una operación detenía piezas que no tenían por qué esperar.', 'A change in one operation stopped pieces that did not need to wait.'],
        ['Servicios desacoplados y eventos asíncronos entre las partes del sistema.', 'Decoupled services and asynchronous events between parts of the system.'],
        [['Servicios separados', 'Eventos', 'Reintento'], ['Separate services', 'Events', 'Retry']],
        ['AWS', 'Docker', 'Node.js'],
        ['una parte puede fallar y reintentar sin frenar el resto del flujo.', 'one part can fail and retry without stopping the rest of the flow.']),
    ],
  },
  {
    id: 'integrations',
    title: { es: 'Integraciones comerciales y financieras', en: 'Commercial and financial integrations' },
    service: '/automatizacion-ia',
    slug: { es: 'integraciones', en: 'integrations' },
    seoTitle: { es: 'Integraciones de sistemas en México', en: 'System integrations in Mexico' },
    seoDescription: {
      es: 'Integraciones para empresas en México: pagos, open finance, gastos, contratos y expedientes. Webhooks y conciliación. Sin nombres de cliente.',
      en: 'Integrations for businesses in Mexico: payments, open finance, expenses, contracts, and case files. Webhooks and reconciliation. No client names.',
    },
    h1: { es: 'Integraciones de sistemas', en: 'System integrations' },
    intro: {
      es: 'Integraciones entre el sistema que el equipo ya usa y el que falta conectar: pagos, documentos y expedientes. El dato cruza por API o por webhook. Sin nombres de empresa.',
      en: 'Integrations between the system the team already uses and the one that still needs connecting: payments, documents, and case files. Data crosses by API or webhook. No company names.',
    },
    projects: [
      job(33, 2025, ['Fintech de pagos', 'Payments fintech'],
        ['El pago, el webhook y la conciliación no cerraban el mismo estado.', 'The payment, the webhook, and the reconciliation did not close the same status.'],
        ['Recepción de webhooks, estados del pago y conciliación transaccional.', 'Webhook intake, payment statuses, and transaction reconciliation.'],
        [['Webhook', 'Estado del pago', 'Conciliación'], ['Webhook', 'Payment status', 'Reconciliation']],
        INTEG,
        ['el estado del pago y la conciliación describen el mismo movimiento.', 'the payment status and the reconciliation describe the same movement.']),
      job(34, 2025, ['Open finance', 'Open finance'],
        ['Las fuentes financieras autorizadas no entraban al sistema del equipo.', 'Authorized financial sources did not enter the team’s system.'],
        ['Conexión a fuentes financieras autorizadas, con el permiso como parte del diseño.', 'A connection to authorized financial sources, with permission as part of the design.'],
        [['Conexión autorizada', 'Lectura de la fuente', 'Corte si el permiso falta'], ['Authorized connection', 'Source read', 'A stop if permission is missing']],
        INTEG,
        ['la fuente entra solo cuando la autorización está, y el equipo lo puede ver.', 'the source comes in only when authorization is in place, and the team can see that.']),
      job(35, 2025, ['Gastos corporativos', 'Corporate expenses'],
        ['El gasto y el comprobante se conciliaban al final, comparando listas.', 'The expense and the receipt were reconciled at the end, by comparing lists.'],
        ['Conciliación de gastos contra el comprobante que ya llegó.', 'Expense reconciliation against the receipt that already arrived.'],
        [['Gasto', 'Comprobante', 'Diferencia'], ['Expense', 'Receipt', 'Difference']],
        INTEG,
        ['la diferencia entre gasto y comprobante aparece en el cruce, no en el cierre.', 'the gap between expense and receipt shows up in the match, not at the close.']),
      job(36, 2025, ['Firma electrónica', 'E-signature'],
        ['Generar, aprobar y seguir un contrato eran tres herramientas.', 'Generating, approving, and tracking a contract were three tools.'],
        ['Flujos de contratos: generación, aprobación y seguimiento en un mismo recorrido.', 'Contract flows: generation, approval, and tracking on one path.'],
        [['Generación', 'Aprobación', 'Seguimiento'], ['Generation', 'Approval', 'Tracking']],
        ['TypeScript', 'Next.js', 'PostgreSQL'],
        ['el contrato tiene un estado y el equipo no lo busca en tres lados.', 'the contract has a status and the team does not look for it in three places.']),
      job(37, 2026, ['Legal', 'Legal'],
        ['El expediente y la alerta del asunto no vivían en el mismo registro.', 'The case file and the matter’s alert did not live in the same record.'],
        ['CRM con expedientes y alertas para el equipo que da seguimiento.', 'A CRM with case files and alerts for the team doing the follow-up.'],
        [['Expediente', 'Alerta', 'Seguimiento'], ['Case file', 'Alert', 'Follow-up']],
        INTEG,
        ['la alerta sale del expediente y no de un recordatorio suelto.', 'the alert comes from the case file, not from a loose reminder.']),
    ],
  },
  {
    id: 'dashboards',
    title: { es: 'Dashboards y analítica', en: 'Dashboards and analytics' },
    service: '/dashboards',
    slug: { es: 'analitica', en: 'analytics' },
    seoTitle: { es: 'Tableros y dashboards en México', en: 'Dashboards for businesses in Mexico' },
    seoDescription: {
      es: 'Tableros y dashboards para empresas en México: indicadores de recursos humanos, analítica de e-commerce y panel financiero. Sin nombres de cliente.',
      en: 'Dashboards for businesses in Mexico: human-resources indicators, e-commerce analytics, and a finance panel. No client names.',
    },
    h1: { es: 'Tableros y dashboards', en: 'Dashboards and boards' },
    intro: {
      es: 'Tableros para leer lo que la operación ya produce: indicadores, analítica y alertas. El número sale del dato que existe. No invento un resultado por empresa.',
      en: 'Dashboards for reading what the operation already produces: indicators, analytics, and alerts. The number comes from data that exists. I do not invent a result per company.',
    },
    projects: [
      job(38, 2025, ['Software de recursos humanos', 'Human resources software'],
        ['Los indicadores de recursos humanos se armaban cuando alguien los pedía.', 'Human-resources indicators were assembled when someone asked for them.'],
        ['Tablero de indicadores de RH con la lectura que el equipo usa para decidir.', 'An HR indicator board with the reading the team uses to decide.'],
        [['Indicadores', 'Periodo', 'Exportación'], ['Indicators', 'Period', 'Export']],
        BOARD,
        ['el indicador está en el tablero y no hay que armarlo para cada reunión.', 'the indicator is on the board and does not have to be assembled for every meeting.']),
      job(39, 2026, ['E-commerce', 'E-commerce'],
        ['Producto y tráfico se miraban en reportes que no decían lo mismo.', 'Product and traffic were read in reports that did not say the same thing.'],
        ['Analítica de productos y tráfico en un tablero para quien opera la tienda.', 'Product and traffic analytics on one board for the person running the store.'],
        [['Producto', 'Tráfico', 'Una lectura'], ['Product', 'Traffic', 'One reading']],
        BOARD,
        ['producto y tráfico se leen juntos y no en dos exportaciones.', 'product and traffic are read together, not in two exports.']),
      job(40, 2026, ['Gastos corporativos', 'Corporate expenses'],
        ['La desviación del gasto se veía cuando el periodo ya había cerrado.', 'An expense deviation showed up after the period had already closed.'],
        ['Panel financiero con alertas de desviación sobre el gasto que ya está registrado.', 'A finance panel with deviation alerts on expenses already recorded.'],
        [['Panel financiero', 'Alerta de desviación', 'Periodo abierto'], ['Finance panel', 'Deviation alert', 'Open period']],
        BOARD,
        ['la alerta sale durante el periodo y no solo en el cierre.', 'the alert goes out during the period, not only at the close.']),
    ],
  },
]

export const CASE_PROJECTS: readonly CaseProject[] = CASE_GROUPS.flatMap((group) => group.projects)

export function projectAnchor(n: number): string {
  return `proyecto-${String(n).padStart(2, '0')}`
}

export function sectorBySlug(slug: string, locale: 'es' | 'en'): CaseGroup | undefined {
  return CASE_GROUPS.find((group) => group.slug[locale] === slug)
}

export function sectorPath(locale: 'es' | 'en', group: CaseGroup): string {
  return locale === 'en' ? `/cases/${group.slug.en}` : `/casos/${group.slug.es}`
}
