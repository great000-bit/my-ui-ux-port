import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject } from '../../types/portfolio'
import { Reveal } from '../motion/Reveal'
import { AssetStage } from './AssetStage'

export function ProjectFeature({ project, variant }: { project: PortfolioProject; variant: 'mobile' | 'dashboard' | 'flow' }) {
  return <article className={`project-feature project-feature--${variant}`} style={{ '--project-accent': project.accent, '--project-surface': project.surface } as React.CSSProperties}>
    <Reveal className="project-feature__intro">
      <div className="project-number">{project.index}</div>
      <div><p className="meta">{project.category}</p><h2>{project.title}</h2><p className="project-summary">{project.summary}</p></div>
      <Link className="circle-link" to={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}><ArrowUpRight aria-hidden="true" /></Link>
    </Reveal>
    <Reveal className="project-visual" delay={0.1}>
      {variant === 'mobile' && <div className="mobile-composition"><AssetStage project={project.title} label="Marketplace cover" ratio="tall" accent={project.accent} /><AssetStage project={project.title} label="Promotion builder flow" ratio="tall" accent={project.accent} /></div>}
      {variant === 'dashboard' && <AssetStage project={project.title} label="Advertiser dashboard overview" accent={project.accent} />}
      {variant === 'flow' && <div className="flow-composition"><AssetStage project={project.title} label="Vendor onboarding — entry" accent={project.accent} /><AssetStage project={project.title} label="Vendor onboarding — completion" accent={project.accent} /></div>}
    </Reveal>
  </article>
}
