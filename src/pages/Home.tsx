import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import HeroArt from '../components/HeroArt'
import Logo from '../components/Logo'
import Tile from '../components/Tile'
import { Star } from '../components/Icons'
import { bySlug, categories, projects, type Category } from '../data/projects'
import { PERSON } from '../config'

const skills = ['Figma', 'Дизайн-системы', 'Прототипирование', 'UX и UI', 'Адаптивный дизайн', 'Лендинги', 'Брендбуки', 'Photoshop', 'Illustrator', 'React', 'TypeScript', 'HTML и CSS', 'Storybook']

const steps = [
  { t: 'Исследование', d: 'Разбираю задачу, пользователей и сценарии. Смотрю, как всё работает сейчас и где люди спотыкаются.' },
  { t: 'Прототип', d: 'Собираю структуру и связи экранов в Figma и проверяю логику раньше, чем рисую визуал.' },
  { t: 'Согласование', d: 'Показываю команде и заказчику, закрываю граничные случаи: пустые экраны, ошибки, роли.' },
  { t: 'Продакшн', d: 'Передаю в разработку со спецификацией и компонентами или собираю сама на React и TypeScript.' },
]

/** Три проекта в блоке «Избранное» */
const featured = ['egeland', 'lumen', 'sochigu']

export default function Home() {
  const [cat, setCat] = useState<'all' | Category>('all')
  const loc = useLocation()

  useEffect(() => {
    const id = (loc.state as { scroll?: string } | null)?.scroll
    if (!id || id === 'top') {
      window.scrollTo(0, 0)
      return
    }
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
    return () => window.clearTimeout(t)
  }, [loc.key, loc.state])

  return (
    <main>
      <section className="hero" id="top">
        <HeroArt />
        <div className="copy">
          <div className="caps eyebrow">Дизайн и разработка</div>
          <h1>
            Превращаю идеи
            <br />в <em>результат</em>
          </h1>
          <p>Я Рита Оганнисян — дизайнер и разработчик. Создаю продуманные, современные и удобные цифровые продукты: от прототипа в Figma до кода на React.</p>
          <Link className="circ caps" to="/" state={{ scroll: 'works' }}>
            <i><Star /></i>Смотреть портфолио
          </Link>
        </div>
        <div className="mark"><Logo /></div>
      </section>

      <section className="about" id="about">
        <img className="arch" src="img/arch.webp" width={720} height={724} alt="" />
        <div>
          <div className="caps eyebrow">Обо мне</div>
          <h2>
            Дизайн. Код.
            <br />
            <em>Создаю.</em>
          </h2>
          <p>Помогаю брендам и продуктам уверенно выглядеть в цифровой среде: выверенный дизайн и чистая разработка.</p>
          <Link className="row" to="/" state={{ scroll: 'more' }}>
            <span className="caps under" style={{ marginTop: 32 }}>Подробнее</span>
            <Star />
          </Link>
        </div>
 <ul className="serv caps" id="services">
  <li><svg viewBox="0 0 28 28"><rect x="3" y="3" width="22" height="18" rx="1"/><path d="M14 21v4M8 25h12"/></svg>Веб-дизайн<br />и разработка</li>
  <li><svg viewBox="0 0 28 28"><path d="M24 3c-6 3-11 8-13 12l3 3c4-2 9-8 10-15ZM11 15c-5 0-3 7-8 9 6 2 12 0 11-6"/></svg>UI/UX-дизайн</li>
  <li><svg viewBox="0 0 28 28"><path d="M5 10V5h8M17 5h6v14M23 23H9M5 23v-7l8 7M9 10v3"/></svg>Бренд-дизайн</li>
  <li><svg viewBox="0 0 28 28"><path d="M4 24V14h5v10M11.500 24V4h5v20M19 24V10h5v14M2 24h24"/></svg>Инфографика</li>
 </ul>
      </section>

      <section className="sel" id="works">
        <div className="intro">
          <div className="caps eyebrow">Избранное</div>
          <h2>
            Проекты,
            <br />
            которые <em>говорят.</em>
          </h2>
          <p>Отобранные работы, где дизайн встречается с функциональностью.</p>
          <Link className="circ caps" to="/" state={{ scroll: 'all' }}>
            <i>→</i>Все проекты
          </Link>
        </div>
        {featured.map((s) => {
          const p = bySlug(s)
          return p ? <Tile key={s} project={p} /> : null
        })}
      </section>

      <section className="block" id="all">
        <div className="inner">
          <h2>Все <em>работы</em></h2>
          <div className="filters caps" role="group" aria-label="Категории работ">
            {categories.map((c) => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid">
            {projects.filter((p) => cat === 'all' || p.cats.includes(cat)).map((p) => (
              <Tile key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="more">
        <div className="inner">
          <div className="facts">
            <h2 style={{ marginTop: 0 }}>Люблю дизайн во всех слоях: <em>UX, UI, веб и код</em></h2>
            <div>
              <p>Я дизайнер, который умеет в код. Мне интересны и продуманные сценарии, и аккуратный интерфейс, и момент, когда макет оживает в браузере.</p>
              <p>Работаю в продуктовой команде образовательной платформы: проектирую кабинеты, таблицы, тренажёры и дашборды, а потом сама собираю их на React и TypeScript. Поэтому в моих макетах сразу есть все состояния, сетка и компоненты.</p>
              <div className="skills">{skills.map((s) => <span key={s}>{s}</span>)}</div>
              <a className="circ caps" href={PERSON.resume} download>
                <i>↓</i>Скачать резюме
              </a>
            </div>
          </div>
          <div className="nums">
            <div><b>210 000+</b><span>школьников пользуются интерфейсами платформы EL</span></div>
            <div><b>3 000</b><span>наставников работают в таблицах, которые я спроектировала</span></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="inner">
          <h2>От идеи <em>до продакшна</em></h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
