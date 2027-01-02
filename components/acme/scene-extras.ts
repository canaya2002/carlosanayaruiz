import type { PersonId, ToastSpec } from './acme'

/**
 * Ronda 9 — lo que rodea a cada interfaz de ejemplo de empresa de ejemplo: el
 * equipo de la barra, el aviso que entra solo, la «memoria» y el selector de
 * responsables de las cabeceras internas. Todo es ficticio.
 */
type X = {
  team: PersonId[]
  more?: number
  toast: ToastSpec
  memory: [string, string]
  picker: PersonId[]
  pickerTitle: string
}

type Spec = {
  team: PersonId[]
  more?: number
  toast: [PersonId | null, 'check' | 'mail' | 'spark' | 'bell', string, string, string, string]
  memory: [string, string, string, string]
  picker: PersonId[]
  pick: [string, string]
}

const S: Record<string, Spec> = {
  portal: { team: ['sofia', 'ana', 'marco'], more: 4, toast: [null, 'mail', 'Factura enviada a empresa de ejemplo', 'Invoice sent to empresa de ejemplo', 'factura de ejemplo · PDF y XML por correo', 'factura de ejemplo · PDF and XML by email'], memory: ['Preferencia del cliente', 'Customer preference', 'Avisos por WhatsApp', 'WhatsApp updates'], picker: ['marco', 'sofia', 'ana'], pick: ['Responsable del expediente', 'File owner'] },
  kpi: { team: ['mei', 'lucia', 'ana'], more: 2, toast: ['mei', 'check', 'Mei compartió el reporte', 'Mei shared the report', 'Ventas de diciembre · Bajío B2B', 'December sales · Bajío B2B'], memory: ['Meta del trimestre', 'Quarter goal', 'Margen arriba de 32 %', 'Margin above 32%'], picker: ['lucia', 'mei', 'ana'], pick: ['¿Quién recibe el resumen?', 'Who gets the summary?'] },
  pipeline: { team: ['omar', 'lucia', 'tomas'], more: 1, toast: [null, 'check', 'Flujo completado', 'Flow completed', 'Corrida de ejemplo terminada', 'Sample run finished'], memory: ['Regla aprendida', 'Learned rule', 'Facturas de proveedor → Finanzas', 'Supplier invoices → Finance'], picker: ['omar', 'lucia', 'tomas'], pick: ['Avisar a', 'Notify'] },
  chat: { team: ['sofia', 'tomas', 'marco'], more: 6, toast: [null, 'spark', 'Memoria actualizada', 'Memory updated', 'El cliente prefiere entregas en sucursal', 'Customer prefers branch pickup'], memory: ['Preferencia de cuenta', 'Account preference', 'Respuestas claras y breves', 'Clear, short answers'], picker: ['tomas', 'sofia', 'marco'], pick: ['Escalar conversación a', 'Escalate chat to'] },
  systems: { team: ['omar', 'james', 'diego'], toast: [null, 'check', 'ERP sincronizado', 'ERP synced', '412 pedidos al día · hace 2 min', '412 orders up to date · 2 min ago'], memory: ['Conexión recordada', 'Saved connection', 'ERP ↔ tienda en línea', 'ERP ↔ online store'], picker: ['omar', 'james', 'diego'], pick: ['Responsable técnico', 'Technical owner'] },
  vitals: { team: ['valeria', 'omar', 'marco'], toast: [null, 'check', 'Despliegue publicado', 'Deploy published', 'acme-industrial.com · 38 s', 'acme-industrial.com · 38 s'], memory: ['Objetivo del sitio', 'Site goal', 'Carga en menos de 2 s', 'Loads under 2 s'], picker: ['valeria', 'omar', 'marco'], pick: ['Revisa el cambio', 'Reviews the change'] },
  site: { team: ['valeria', 'marco', 'sofia'], more: 2, toast: ['marco', 'bell', 'Nueva cotización', 'New quote request', 'Desde acme-industrial.com', 'From acme-industrial.com'], memory: ['Tono de la marca', 'Brand voice', 'Directo y técnico', 'Direct and technical'], picker: ['marco', 'valeria', 'sofia'], pick: ['Atiende la solicitud', 'Handles the request'] },
  orders: { team: ['diego', 'javier', 'sofia'], more: 3, toast: [null, 'check', 'Pedido pedido de ejemplo surtido', 'Order pedido de ejemplo packed', 'Sale hoy a las 16:00', 'Ships today at 4:00 p.m.'], memory: ['Regla de surtido', 'Packing rule', 'Primero los pedidos urgentes', 'Rush orders first'], picker: ['diego', 'javier', 'sofia'], pick: ['Asignar surtido a', 'Assign packing to'] },
  shipments: { team: ['javier', 'diego', 'ana'], toast: ['javier', 'check', 'Entrega confirmada', 'Delivery confirmed', 'Ruta 4 · firma del cliente', 'Route 4 · customer signature'], memory: ['Ruta preferida', 'Preferred route'
, 'Salida norte antes de 8:00', 'North exit before 8:00'], picker: ['javier', 'diego', 'ana'], pick: ['Chofer asignado', 'Assigned driver'] },
  agenda: { team: ['camila', 'sofia', 'ana'], more: 2, toast: [null, 'bell', 'Cita confirmada', 'Appointment confirmed', 'Jueves 10:30 · recordatorio enviado', 'Thu 10:30 · reminder sent'], memory: ['Preferencia del paciente', 'Patient preference', 'Recordatorio un día antes', 'Reminder one day before'], picker: ['camila', 'sofia', 'ana'], pick: ['Atiende la cita', 'Takes the appointment'] },
  matters: { team: ['marco', 'camila', 'lucia'], more: 3, toast: ['lucia', 'check', 'Documento firmado', 'Document signed', 'Poder notarial · Distribuidora MX', 'Power of attorney · Distribuidora MX'], memory: ['Regla del despacho', 'Firm rule', 'Avisar 3 días antes de vencer', 'Alert 3 days before due'], picker: ['marco', 'camila', 'lucia'], pick: ['Responsable del caso', 'Case owner'] },
  inbox: { team: ['sofia', 'tomas', 'marco'], more: 5, toast: ['tomas', 'check', 'Ticket #812 resuelto', 'Ticket #812 solved', 'Respuesta en 6 min', 'Answered in 6 min'], memory: ['Preferencia de cuenta', 'Account preference', 'Responder en menos de 1 h', 'Reply within 1 h'], picker: ['tomas', 'sofia', 'marco'], pick: ['Asignar ticket a', 'Assign ticket to'] },
  default: { team: ['ana', 'omar', 'lucia'], more: 2, toast: [null, 'check', 'Cambio guardado', 'Change saved', 'empresa de ejemplo · hace un momento', 'empresa de ejemplo · just now'], memory: ['Preferencia de cuenta', 'Account preference', 'Todo en un solo lugar', 'Everything in one place'], picker: ['ana', 'omar', 'lucia'], pick: ['Responsable', 'Owner'] },
}

const ALIAS: Record<string, string> = {
  'portal-orders': 'orders', 'client-portal': 'portal', 'kpi-ops': 'kpi', 'pipeline-invoices': 'pipeline',
  'systems-cloud': 'systems', 'erp-map': 'systems', 'python-run': 'pipeline', lighthouse: 'vitals', modules: 'default',
  quote: 'site', industries: 'default', line: 'orders', whitelabel: 'site', calendar: 'agenda', listing: 'site',
}

export function sceneExtras(kind: string, en: boolean): X {
  const s = S[kind] ?? S[ALIAS[kind] ?? 'default'] ?? S.default
  const [who, icon, tEs, tEn, sEs, sEn] = s.toast
  return {
    team: s.team,
    more: s.more,
    toast: { who: who ?? undefined, icon, title: en ? tEn : tEs, sub: en ? sEn : sEs },
    memory: en ? [s.memory[1], s.memory[3]] : [s.memory[0], s.memory[2]],
    picker: s.picker,
    pickerTitle: en ? s.pick[1] : s.pick[0],
  }
}
