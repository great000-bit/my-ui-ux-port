import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject } from '../../types/portfolio'
export function NextProject({ project }: { project: PortfolioProject }) { return <section className="next-project"><p>Continue exploring</p><Link to={`/work/${project.slug}`}><span>{project.title}</span><ArrowRight aria-hidden="true" /></Link></section> }
