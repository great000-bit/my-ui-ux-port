import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
export default function NotFound() { return <section className="not-found"><Seo title="Page not found — Great Emman Wori" description="The requested page could not be found." /><span>404</span><h1>This route left<br />the <em>flow.</em></h1><p>The page may have moved or was never published.</p><Link className="button button--primary" to="/"><ArrowLeft aria-hidden="true" />Back home</Link></section> }
