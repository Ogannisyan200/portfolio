import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { img } from '../data/images'

export default function Tile({ project: p }: { project: Project }) {
  const cv = img(p.cover)
  return (
    <Link className="tile" to={`/work/${p.slug}`}>
      <div className="pic">
        <img src={cv.src} width={cv.w} height={cv.h} alt="" loading="lazy" decoding="async" />
      </div>
      <div>
        <b>{p.title}</b>
        <span>{p.type}</span>
      </div>
    </Link>
  )
}
