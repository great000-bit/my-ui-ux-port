import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.classList.add('menu-open')
    closeButtonRef.current?.focus()
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Great Emman Wori — home">
        <span>Great Emman</span><span>Wori</span>
      </NavLink>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map((link) => <NavLink key={link.to} to={link.to}>{link.label}</NavLink>)}
      </nav>
      <button className="menu-trigger" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
        <span>Menu</span><Menu aria-hidden="true" size={20} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={reduceMotion ? undefined : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-top">
              <span className="brand"><span>Great Emman</span><span>Wori</span></span>
              <button ref={closeButtonRef} type="button" aria-label="Close navigation" onClick={() => setOpen(false)}><X aria-hidden="true" /></button>
            </div>
            <nav aria-label="Mobile navigation">
              {links.map((link, index) => (
                <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
                  <span>0{index + 1}</span>{link.label}
                </NavLink>
              ))}
            </nav>
            <p>UI/UX · Product design · Frontend</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
