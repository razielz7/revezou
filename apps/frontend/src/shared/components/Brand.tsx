// Marca Revezou: símbolo (meia quadra + duas setas em círculo = o revezamento) e nome.
import './Brand.css'

export function RevezouMark({ size = 28 }: { size?: number }) {
  return (
    <svg className="revezou__mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect className="revezou__tile" width="64" height="64" rx="14" />
      <g className="revezou__court">
        <rect x="11" y="16" width="42" height="32" rx="3" />
        <path d="M32 16v6.5M32 41.5V48" />
      </g>
      <g className="revezou__swap">
        <path d="M22.82 29.54A9.5 9.5 0 0 1 41.18 29.54" />
        <path d="M41.18 34.46A9.5 9.5 0 0 1 22.82 34.46" />
        <path className="revezou__tip" d="M42.06 32.82L43.88 28.82L38.48 30.26Z" />
        <path className="revezou__tip" d="M21.94 31.18L20.12 35.18L25.52 33.74Z" />
      </g>
    </svg>
  )
}

/** Logo para cabeçalhos: símbolo + "Revezou". */
export function BrandName({ markSize = 28 }: { markSize?: number }) {
  return (
    <span className="revezou">
      <RevezouMark size={markSize} />
      <span className="revezou__word">Revezou</span>
    </span>
  )
}
