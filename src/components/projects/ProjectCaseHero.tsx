import type { PortfolioProject } from '../../types/portfolio'

export function ProjectCaseHero({ project, statement }: { project: PortfolioProject; statement: string }) {
  return <header className="case-hero" style={{ '--project-accent': project.accent, '--project-surface': project.surface } as React.CSSProperties}>
    <p className="case-index">Project {project.index} / Selected work</p>
    <h1>{project.title}</h1>
    <div className="case-hero__bottom"><p>{statement}</p><dl><div><dt>Focus</dt><dd>{project.scope.join(' · ')}</dd></div><div><dt>Format</dt><dd>{project.category}</dd></div></dl></div>
  </header>
}
