import Logo from './Logo'
import { Star } from './Icons'
import { PERSON } from '../config'

export default function Footer() {
  return (
    <footer className="block end" id="contacts">
      <h2>Давайте создадим <em>что-то вместе</em></h2>
      <div className="links">
        <a className="circ caps" href={PERSON.telegramUrl} target="_blank" rel="noreferrer">
          <i><Star /></i>Написать в Telegram
        </a>
        <a className="circ caps" href={PERSON.resume} download>
          <i>↓</i>Скачать резюме
        </a>
      </div>
      <div className="logo"><Logo /></div>
      <div className="name">{PERSON.nameLatin}</div>
      <div className="caps" style={{ color: 'var(--mute)', marginTop: 10, fontSize: 9 }}>Design &amp; Development</div>
    </footer>
  )
}
