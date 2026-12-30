import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Sections from '../components/Sections'
import { bySlug, projects } from '../data/projects'

export default function Case() {
  const { slug } = useParams()
  const p = bySlug(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (p) document.title = `${p.title} — Оганнисян Рита`
    return () => {
      document.title = 'Оганнисян Рита — дизайнер'
    }
  }, [p])

  if (!p) return <Navigate to="/" replace />

  const idx = projects.findIndex((x) => x.slug === p.slug)
  const next = projects[(idx + 1) % projects.length]

  return (
    <main className="case">
      <Link className="caps under" to="/" state={{ scroll: 'all' }}>← Все работы</Link>
      <h1>{p.title}</h1>
      <p className="sub">{p.subtitle}</p>

      <dl className="meta">
        {[{ label: 'Роль', value: p.role }, ...p.meta].map((m) => (
          <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
        ))}
      </dl>

      {p.note && <p className="note">{p.note}</p>}

      {p.link && (
        <a className="circ caps" href={p.link.href} target="_blank" rel="noreferrer">
          <i>↗</i>{p.link.label}
        </a>
      )}

      <div className="two">
        <div>
          <div className="caps eyebrow">О проекте</div>
          <p>{p.brief}</p>
        </div>
        <div>
          <div className="caps eyebrow">Задача</div>
          <p>{p.task}</p>
        </div>
      </div>

      {p.stats && (
        <div className="nums">
          {p.stats.map((s) => (
            <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      )}

      <section className="sec">
        <h2>Что сделано <em>и почему</em></h2>
        <div className="dec wrapg">
          {p.decisions.map((d) => (
            <div key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Sections key={p.slug} sections={p.sections} title={p.title} />

      <div className="next">
        <div>
          <div className="caps eyebrow">Следующая работа</div>
          <h2>{next.title}</h2>
        </div>
        <Link className="circ caps" to={`/work/${next.slug}`}>
          <i>→</i>Открыть
        </Link>
      </div>
    </main>
  )
}
