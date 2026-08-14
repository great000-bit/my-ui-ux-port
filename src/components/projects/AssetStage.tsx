import { Image as ImageIcon } from 'lucide-react'

export function AssetStage({ project, label, ratio = 'wide', accent }: { project: string; label: string; ratio?: 'wide' | 'tall' | 'square'; accent?: string }) {
  return <div className={`asset-stage asset-stage--${ratio}`} style={{ '--stage-accent': accent } as React.CSSProperties} role="img" aria-label={`${project}: ${label} — product screen export pending`}>
    <div className="asset-grid" aria-hidden="true" />
    <div className="asset-copy"><ImageIcon aria-hidden="true" /><span>{project}</span><strong>{label}</strong><small>Verified Figma export required</small></div>
  </div>
}
