import type { SVGProps } from 'react'
import { LOGO_PATH, LOGO_VIEWBOX } from './logoPath'

/** Монограмма RO. Цвет берётся из color родителя. */
export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={LOGO_VIEWBOX} aria-hidden="true" {...props}>
      <path d={LOGO_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}
