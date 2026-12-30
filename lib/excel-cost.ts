/** Semanas laborables al año. Supuesto visible en la calculadora. */
export const WORK_WEEKS = 48

export interface ExcelCostInput {
  people: number
  /** Horas por persona, por semana. */
  hours: number
  costPerHour: number
}

export function excelCost({ people, hours, costPerHour }: ExcelCostInput) {
  const hoursYear = people * hours * WORK_WEEKS
  const costYear = hoursYear * costPerHour
  return { hoursYear, costYear, costMonth: costYear / 12, workWeeks: hoursYear / 40 }
}

/** Texto del campo a número dentro de rango. Vacío o inválido cuenta como 0. */
export function parseAmount(text: string, max: number): number {
  const value = Number(text)
  return Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : 0
}

/** Miles con separador fijo: el servidor y el navegador imprimen lo mismo. */
export function group(value: number): string {
  return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
