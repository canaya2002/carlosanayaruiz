export type UiKind = 'seo' | 'portal' | 'flow' | 'board'

const KINDS: UiKind[] = ['seo', 'portal', 'flow', 'board']

export function ProductUi({ kind, en, rich = false }: { kind: UiKind; en: boolean; rich?: boolean }) {
  return (
    <div className="app-ui" data-kind={kind}>
      {KINDS.map((id) => (
        <div
          key={id}
          className={`app-pane pane-${id}`}
          aria-hidden={kind !== id}
        >
          <aside className="app-side">
            <strong>{en ? 'Demo' : 'Demo'}</strong>
            <Side id={id} en={en} />
          </aside>
          <div className="app-main">
            <div className="app-top">
              <span className="app-dots" />
              <span className="app-search" />
            <span className="demo-chip">{en ? 'Demo project' : 'Proyecto demo'}</span>
          </div>
          <span className="live-toast">{en ? 'Updated' : 'Actualizado'}</span>
            {id === 'seo' ? <Seo en={en} /> : null}
            {id === 'portal' ? <Portal en={en} rich={rich} /> : null}
            {id === 'flow' ? <Flow en={en} /> : null}
            {id === 'board' ? <Board en={en} /> : null}
          </div>
        </div>
      ))}
    </div>
  )
}

function Side({ id, en }: { id: UiKind; en: boolean }) {
  const rows: Record<UiKind, string[]> = {
    seo: en
      ? ['Overview', 'Indexing', 'Sitemap', 'Canonicals', 'Vitals']
      : ['Resumen', 'Indexación', 'Sitemap', 'Canonicals', 'Vitales'],
    portal: en
      ? ['Files', 'Messages', 'Documents', 'Approvals']
      : ['Expedientes', 'Mensajes', 'Documentos', 'Aprobaciones'],
    flow: en
      ? ['Flows', 'Events', 'Rules', 'History']
      : ['Flujos', 'Eventos', 'Reglas', 'Historial'],
    board: en
      ? ['Today', 'Channels', 'Reply time', 'Open']
      : ['Hoy', 'Canales', 'Respuesta', 'Abiertos'],
  }
  return (
    <>
      {rows[id].map((label, index) => (
        <span key={label} className={index === 0 ? 'on' : undefined}>
          {label}
        </span>
      ))}
    </>
  )
}

function Seo({ en }: { en: boolean }) {
  const rows = [
    ['/servicios', en ? 'indexed' : 'indexada', 'ok'],
    ['/blog/rag', en ? 'indexed' : 'indexada', 'ok'],
    ['/tag/old', en ? 'excluded' : 'excluida', 'wait'],
    ['/en/about', 'canonical', 'ok'],
    ['/draft', en ? 'blocked' : 'bloqueada', 'wait'],
  ]
  return (
    <div className="app-body">
      <div className="kpi-row">
        <p><b>128</b><span>{en ? 'urls' : 'urls'}</span></p>
        <p><b>96</b><span>{en ? 'indexed' : 'indexadas'}</span></p>
        <p><b>2.1s</b><span>LCP</span></p>
      </div>
      <div className="bar-chart" aria-hidden="true">
        {['38%', '52%', '47%', '70%', '64%', '81%', '74%', '92%'].map((h) => (
          <i key={h} style={{ height: h }} />
        ))}
      </div>
      <ul className="ui-table">
        {rows.map(([path, status, tone]) => (
          <li key={path}>
            <span>{path}</span>
            <em data-tone={tone}>{status}</em>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Portal({ en, rich = false }: { en: boolean; rich?: boolean }) {
  const rows = en
    ? [
        ['AR', 'Ana R.', 'File reviewed', 'up to date'],
        ['ML', 'Marco L.', 'Monday note', 'sent'],
        ['JG', 'Julia G.', 'Approval', 'waiting'],
        ['CP', 'Carmen P.', 'Invoice', 'up to date'],
      ]
    : [
        ['AR', 'Ana R.', 'Expediente', 'al día'],
        ['ML', 'Marco L.', 'Nota del lunes', 'enviada'],
        ['JG', 'Julia G.', 'Aprobación', 'en espera'],
        ['CP', 'Carmen P.', 'Factura', 'al día'],
      ]
  return (
    <div className="app-body">
      {rich ? (
        <>
          <p className="demo-title">{en ? 'Client portal' : 'Portal de clientes'}</p>
          <div className="demo-kpis">
            <p><b>12</b><span>{en ? 'open' : 'abiertos'}</span></p>
            <p><b>4</b><span>{en ? 'waiting' : 'en espera'}</span></p>
            <p><b>24 h</b><span>{en ? 'reply' : 'respuesta'}</span></p>
          </div>
        </>
      ) : null}
      <ul className="ui-table people">
        {rows.map(([initials, name, item, status]) => (
          <li key={name}>
            <b className="avatar">{initials}</b>
            <span>
              <strong>{name}</strong>
              {item}
            </span>
            <em data-tone={status.includes('espera') || status === 'waiting' ? 'wait' : 'ok'}>
              {status}
            </em>
          </li>
        ))}
      </ul>
      <div className="bar-chart" aria-hidden="true">
        {['40%', '62%', '48%', '74%', '58%', '86%'].map((h) => (
          <i key={h} style={{ height: h }} />
        ))}
      </div>
    </div>
  )
}

function Flow({ en }: { en: boolean }) {
  const nodes = en
    ? ['Form received', 'Rule', 'Send the note', 'Update the board']
    : ['Formulario', 'Regla', 'Enviar la nota', 'Actualizar tablero']
  return (
    <div className="app-body flow-canvas" aria-hidden="true">
      <span className="wire wire-h" />
      <span className="wire wire-v" />
      <span className="wire wire-h2" />
      {nodes.map((label, index) => (
        <p key={label} className={`flow-node n${index}`}>
          <i />
          {label}
        </p>
      ))}
    </div>
  )
}

function Board({ en }: { en: boolean }) {
  const rows = en
    ? [
        ['Portal', '12 open', '24 h'],
        ['Automation', '4 running', '2 h'],
        ['SEO', '7 checks', 'today'],
      ]
    : [
        ['Portal', '12 abiertos', '24 h'],
        ['Automatización', '4 en curso', '2 h'],
        ['SEO', '7 revisiones', 'hoy'],
      ]
  return (
    <div className="app-body">
      <div className="kpi-row">
        <p><b>12</b><span>{en ? 'open' : 'abiertos'}</span></p>
        <p><b>24 h</b><span>{en ? 'reply' : 'respuesta'}</span></p>
        <p><b>4</b><span>{en ? 'flows' : 'flujos'}</span></p>
      </div>
      <div className="bar-chart" aria-hidden="true">
        {['44%', '60%', '36%', '78%', '66%', '88%'].map((h) => (
          <i key={h} style={{ height: h }} />
        ))}
      </div>
      <ul className="ui-table">
        {rows.map(([name, mid, right]) => (
          <li key={name}>
            <span>{name}</span>
            <em>{mid}</em>
            <em data-tone="ok">{right}</em>
          </li>
        ))}
      </ul>
    </div>
  )
}
