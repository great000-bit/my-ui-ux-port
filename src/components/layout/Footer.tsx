import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-kicker">Have a product in mind?</p>
      <Link className="footer-cta" to="/contact">Let’s make it clear.<ArrowUpRight aria-hidden="true" /></Link>
      <div className="footer-bottom">
        <p>Great Emman Wori</p>
        <p>UI/UX & Product Designer</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
