import { PeriodBoard, type BoardPreset } from './period-board'
import { FlowRun, type FlowPreset } from './flow-run'
import { StockTable, type StockPreset } from './stock-table'
import { AuditSim, type AuditPreset } from './audit-sim'
import { Tracker, type TrackerPreset } from './tracker'

/**
 * Un solo punto de entrada para las demos: `kind` = «pieza:preajuste». Las
 * páginas de servidor eligen la demo con una cadena y nada más, así que todos
 * los datos de ejemplo viven en los componentes de cliente.
 */
export type DemoKind =
  | `board:${BoardPreset}`
  | `flow:${FlowPreset}`
  | `stock:${StockPreset}`
  | `audit:${AuditPreset}`
  | `track:${TrackerPreset}`

export function Demo({ kind, en, compact = false }: { kind: DemoKind; en: boolean; compact?: boolean }) {
  const [piece, preset] = kind.split(':') as [string, string]
  switch (piece) {
    case 'board':
      return <PeriodBoard preset={preset as BoardPreset} en={en} compact={compact} />
    case 'flow':
      return <FlowRun preset={preset as FlowPreset} en={en} compact={compact} />
    case 'stock':
      return <StockTable preset={preset as StockPreset} en={en} compact={compact} />
    case 'audit':
      return <AuditSim preset={preset as AuditPreset} en={en} compact={compact} />
    default:
      return <Tracker preset={preset as TrackerPreset} en={en} compact={compact} />
  }
}
