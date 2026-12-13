/**
 * Tres tarjetas de cristal en perspectiva alrededor del retrato: portal,
 * automatización y tablero. Marcado puro (cero JS en este archivo): la
 * profundidad la da `translateZ` dentro de un contenedor `preserve-3d`, y el
 * parálax lo escribe `FxRoot` como dos variables (`--hx`, `--hy`) solo con
 * puntero fino y movimiento permitido. Sin JS, en táctil o con movimiento
 * reducido, las tarjetas quedan quietas y visibles.
 *
 * Decorativo y `aria-hidden`: el contenido real del héroe es el h1 y el
 * retrato. Las tarjetas se colocan en los cantos para NO tapar la cara, y se
 * ocultan por debajo de 760 px (el encuadre móvil es rostro y hombros).
 */
export function HeroDeck({ en }: { en: boolean }) {
  return (
    <div className="hero-deck" aria-hidden="true">
      <div className="deck-card deck-portal" style={{ ['--z' as string]: '90px', ['--d' as string]: '0.15s' }}>
        <div className="deck-inner">
          <p className="deck-title">
            <i className="deck-dot" />
            {en ? 'Client portal' : 'Portal de clientes'}
          </p>
          <ul className="deck-rows">
            <li>
              <span>#1048</span>
              <em className="ok">{en ? 'Shipped' : 'Enviado'}</em>
            </li>
            <li>
              <span>#1047</span>
              <em className="run">{en ? 'In progress' : 'En curso'}</em>
            </li>
            <li>
              <span>#1046</span>
              <em className="ok">{en ? 'Delivered' : 'Entregado'}</em>
            </li>
          </ul>
        </div>
      </div>

      <div className="deck-card deck-flow" style={{ ['--z' as string]: '140px', ['--d' as string]: '0.35s' }}>
        <div className="deck-inner">
          <p className="deck-title">{en ? 'Automation' : 'Automatización'}</p>
          <svg className="deck-flow-svg" viewBox="0 0 200 44" focusable="false">
            <path className="deck-wire" d="M30 22 H86 M114 22 H170" />
            <path className="deck-wire-run" d="M30 22 H86 M114 22 H170" />
            <circle cx="18" cy="22" r="12" className="deck-node" />
            <circle cx="100" cy="22" r="12" className="deck-node" />
            <circle cx="182" cy="22" r="12" className="deck-node deck-node-on" />
            <path d="M13 22h10M18 17v10" className="deck-glyph" />
            <path d="M95 22l3.5 3.5L106 18" className="deck-glyph" />
            <path d="M177 19h10M177 25h7" className="deck-glyph deck-glyph-on" />
          </svg>
          <p className="deck-sub">
            <span>{en ? 'Form' : 'Formulario'}</span>
            <span>{en ? 'Validate' : 'Validar'}</span>
            <span>CRM</span>
          </p>
        </div>
      </div>

      <div className="deck-card deck-board" style={{ ['--z' as string]: '60px', ['--d' as string]: '0.55s' }}>
        <div className="deck-inner">
          <p className="deck-title">
            {en ? 'Dashboard' : 'Tablero'}
            <b>+8.2%</b>
          </p>
          <svg className="deck-chart" viewBox="0 0 160 52" focusable="false">
            <defs>
              <linearGradient id="deck-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4f46e5" stopOpacity="0.35" />
                <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M2 44 L22 38 L42 40 L62 30 L82 32 L102 22 L122 24 L142 12 L158 8 L158 52 L2 52 Z" fill="url(#deck-g)" />
            <path className="deck-line" pathLength="1" d="M2 44 L22 38 L42 40 L62 30 L82 32 L102 22 L122 24 L142 12 L158 8" />
            <circle cx="158" cy="8" r="3.5" className="deck-tip" />
          </svg>
          <p className="deck-cap">{en ? 'Illustrative example' : 'Ejemplo ilustrativo'}</p>
        </div>
      </div>
    </div>
  )
}
