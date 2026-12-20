import type { CSSProperties } from 'react'
import { AcmeMark, Av, AvStack } from '@/components/acme/acme'

/**
 * Ronda 10: escena lateral para las secciones de texto de las páginas de
 * servicio (fases, stack y preguntas). Ejemplo ficticio con Distribuidora del Bajío;
 * decorativa (aria-hidden), sin botones, quieta con prefers-reduced-motion.
 * En escritorio se fija al lado del texto; en teléfono va bajo el título.
 */
type Kind = 'process' | 'stack' | 'faq'

const v = (i: number) => ({ ['--i' as string]: i }) as CSSProperties

export function SideScene({ kind, en }: { kind: Kind; en: boolean }) {
  return (
    <div className={'r10-side r9-spot r10-side-' + kind} aria-hidden="true">
      {kind === 'process' ? <Process en={en} /> : kind === 'stack' ? <Stack en={en} /> : <Faq en={en} />}
      <span className="r10-side-cap">{en ? 'Example interface · Distribuidora del Bajío' : 'Interfaz de ejemplo · Distribuidora del Bajío'}</span>
    </div>
  )
}

function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="r10-side-head">
      <AcmeMark size={22} />
      <span>
        <b>{title}</b>
        <small>{sub}</small>
      </span>
      <AvStack ids={['ana', 'diego', 'valeria']} size={20} />
    </div>
  )
}

function Process({ en }: { en: boolean }) {
  const rows = en
    ? [['Discovery', 'Done'], ['First version', 'Approved'], ['Build', 'In progress'], ['Delivery', 'Next']]
    : [['Descubrimiento', 'Listo'], ['Primera versión', 'Aprobada'], ['Construcción', 'En curso'], ['Entrega', 'Sigue']]
  return (
    <>
      <Head title={en ? 'Project · Distribuidora MX' : 'Proyecto · Distribuidora MX'} sub={en ? 'Customer portal' : 'Portal de clientes'} />
      <ol className="r10-side-phases">
        {rows.map(([name, state], i) => (
          <li key={name} data-s={i < 2 ? 'done' : i === 2 ? 'now' : 'next'} style={v(i)}>
            <i />
            <b>{name}</b>
            <em>{state}</em>
          </li>
        ))}
      </ol>
      <div className="r10-side-meter">
        <span>{en ? 'Build progress' : 'Avance de construcción'}</span>
        <b>68 %</b>
        <div><i /></div>
      </div>
      <div className="r10-side-toast">
        <Av id="valeria" size={26} />
        <span>
          <b>{en ? 'Valeria approved phase 2' : 'Valeria aprobó la fase 2'}</b>
          <small>{en ? 'Written scope · signed' : 'Alcance por escrito · firmado'}</small>
        </span>
      </div>
    </>
  )
}

function Stack({ en }: { en: boolean }) {
  const lines = en
    ? [['Build', '42 s'], ['Tests', '128 / 128'], ['Lighthouse', '98'], ['Production', 'live']]
    : [['Compilación', '42 s'], ['Pruebas', '128 / 128'], ['Lighthouse', '98'], ['Producción', 'en vivo']]
  return (
    <>
      <Head title={en ? 'Deploy · Distribuidora MX' : 'Despliegue · Distribuidora MX'} sub="main · #214" />
      <ul className="r10-side-log">
        {lines.map(([k, val], i) => (
          <li key={k} style={v(i)}>
            <i />
            <span>{k}</span>
            <b>{val}</b>
          </li>
        ))}
      </ul>
      <div className="r10-side-chips">
        {['Next.js', 'TypeScript', 'Python', 'PostgreSQL', 'Vercel'].map((c, i) => (
          <span key={c} style={v(i)}>{c}</span>
        ))}
      </div>
      <div className="r10-side-toast">
        <Av id="diego" size={26} />
        <span>
          <b>{en ? 'Diego: deployed to production' : 'Diego: desplegado a producción'}</b>
          <small>{en ? 'No downtime' : 'Sin caída del servicio'}</small>
        </span>
      </div>
    </>
  )
}

function Faq({ en }: { en: boolean }) {
  return (
    <>
      <Head title={en ? 'Questions · Distribuidora MX' : 'Preguntas · Distribuidora MX'} sub={en ? 'Before starting' : 'Antes de empezar'} />
      <div className="r10-side-chat">
        <p className="q" style={v(0)}>
          <Av id="tomas" size={24} />
          <span>{en ? 'What if the first version is not useful?' : '¿Y si la primera versión no nos sirve?'}</span>
        </p>
        <p className="a" style={v(1)}>
          <span>{en ? 'Nothing happens. No cost and no commitment.' : 'No pasa nada. No hay costo ni compromiso.'}</span>
          <span className="r10-side-ca">CA</span>
        </p>
        <p className="q" style={v(2)}>
          <Av id="camila" size={24} />
          <span>{en ? 'Whose is the code?' : '¿De quién es el código?'}</span>
        </p>
        <p className="a" style={v(3)}>
          <span>{en ? 'Yours. Everything delivered is yours.' : 'Tuyo. Todo lo que se entrega es tuyo.'}</span>
          <span className="r10-side-ca">CA</span>
        </p>
        <p className="r10-side-typing" style={v(4)}>
          <i /><i /><i />
        </p>
      </div>
    </>
  )
}
