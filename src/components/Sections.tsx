import { useState } from 'react'
import type { Section, Shot } from '../data/projects'
import Zoom from './Zoom'

function Figure({ shot, alt }: { shot: Shot; alt: string }) {
  return (
    <figure>
      <Zoom name={shot.img} alt={shot.caption ?? alt} scroll={shot.scroll} />
      {shot.caption && <figcaption>{shot.caption}</figcaption>}
    </figure>
  )
}

export default function Sections({ sections, title }: { sections: Section[]; title: string }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={i} className="sec">
          {s.title && <h2>{s.title}</h2>}
          {s.text && <p>{s.text}</p>}
          <div className="wrapg">
            {s.kind === 'gallery' && (
              <div className={`gal c${s.cols ?? 2}`}>
                {s.shots.map((sh) => <Figure key={sh.img} shot={sh} alt={title} />)}
              </div>
            )}
            {s.kind === 'phones' && (
              <div className="phones">
                {s.shots.map((sh) => <Figure key={sh.img} shot={sh} alt={`${title}, мобильная версия`} />)}
              </div>
            )}
            {s.kind === 'video' && (
              <div className="videos">
                {s.videos.map((v) => (
                  <figure key={v.src} className={v.tall ? 'tall' : undefined}>
                    <video src={v.src} poster={v.poster} controls playsInline preload="metadata" aria-label={v.label} />
                    <figcaption>{v.label}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {s.kind === 'compare' && (
              <div className="cmp">
                <Side label="До" items={s.before} title={title} />
                <Side label="После" items={s.after} title={title} />
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  )
}

function Side({ label, items, title }: { label: string; items: { label: string; img: string }[]; title: string }) {
  const [n, setN] = useState(0)
  return (
    <div>
      <div className="caps">{label}</div>
      <div className="tabs" role="tablist" aria-label={label}>
        {items.map((it, i) => (
          <button key={it.label} role="tab" type="button" aria-selected={n === i} onClick={() => setN(i)}>
            {it.label}
          </button>
        ))}
      </div>
      <Zoom key={items[n].img} name={items[n].img} alt={`${title}: ${items[n].label}`} scroll />
    </div>
  )
}
