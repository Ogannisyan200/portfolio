import { Link } from 'react-router-dom'
import Logo from './Logo'
import { Star } from './Icons'
import { PERSON } from '../config'

const nav = [
  { id: 'works', label: 'Портфолио' },
  { id: 'about', label: 'Обо мне' },
  { id: 'services', label: 'Услуги' },
  { id: 'contacts', label: 'Контакты' },
]

export default function Header() {
  return (
    <header>
      <Link className="logo" to="/" state={{ scroll: 'top' }} aria-label="На главную">
        <Logo />
      </Link>
      <nav className="caps" aria-label="Разделы">
        {nav.map((n) => (
          <Link key={n.id} to="/" state={{ scroll: n.id }}>{n.label}</Link>
        ))}
      </nav>
      <a className="talk caps" href={PERSON.telegramUrl} target="_blank" rel="noreferrer">
        <span className="under">Обсудить проект</span>
        <Star />
      </a>
    </header>
  )
}
