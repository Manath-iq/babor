import { useEffect, useRef } from 'react'
import { Icon } from './Icon'
import { salon } from './salon'
import { Star } from './Sections'

export type Panel = { kind: 'booking' | 'gift' }

export function SalonDialog({ panel, onClose }: { panel: Panel, onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const exitAnimation = useRef<Animation | null>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => {
      exitAnimation.current?.cancel()
      element.close()
    }
  }, [])
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [panel])
  const close = () => {
    const element = dialog.current
    if (!element || exitAnimation.current) return
    const finish = () => {
      // Native close restores focus while the dialog is still in the document.
      element.close()
      onClose()
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return
    }
    element.classList.add('is-closing')
    const animation = element.animate(
      [{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(9px) scale(.99)' }],
      { duration: 180, easing: getComputedStyle(element).getPropertyValue('--ease').trim(), fill: 'forwards' },
    )
    exitAnimation.current = animation
    animation.finished.then(finish, () => {})
  }
  return <dialog ref={dialog} className="panel" aria-labelledby="panel-title" onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === dialog.current) close() }}>
    <div className="panel-inner">
      <button className="close" aria-label="Закрыть" onClick={close}><Icon name="close" /></button><Star />
      <h2 id="panel-title" ref={heading} tabIndex={-1}>{panel.kind === 'gift' ? 'Заказать сертификат' : 'Запись в BABOR'}</h2>
        {panel.kind === 'gift' && <p className="gift-note">Позвоните или напишите администратору, чтобы выбрать сумму или услугу и договориться о получении.</p>}
        <p className="address">{salon.address}<br />{salon.hours}</p>
        <a className="phone" href={salon.tel}>{salon.phone}</a>
        <div className="contact-links"><a href={salon.telegram}>Написать в Telegram <Icon name="arrow-up-right" /></a></div>
    </div>
  </dialog>
}
