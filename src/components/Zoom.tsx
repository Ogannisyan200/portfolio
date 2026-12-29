import { useEffect, useRef, useState } from 'react'
import { img as getImg } from '../data/images'

type Props = { name: string; alt: string; scroll?: boolean }

/** Картинка, открывается на весь экран. scroll=true: длинный макет в окне с прокруткой. */
export default function Zoom({ name, alt, scroll = false }: Props) {
  const im = getImg(name)
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const show = () => setOpen(true)

  return (
    <>
      <div
        className={scroll ? 'shot scroll' : 'shot'}
        role="button"
        tabIndex={0}
        aria-label={`${alt}. Открыть на весь экран`}
        onClick={show}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            show()
          }
        }}
      >
        <img src={im.src} width={im.w} height={im.h} alt={alt} loading="lazy" decoding="async" draggable={false} />
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          <button ref={closeRef} type="button" className="lightbox__close" onClick={() => setOpen(false)}>
            Закрыть
          </button>
          <div className="lightbox__body" onClick={(e) => e.stopPropagation()}>
            <img src={im.src} alt={alt} />
          </div>
        </div>
      )}
    </>
  )
}
