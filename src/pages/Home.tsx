import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ProjectFeature } from '../components/projects/ProjectFeature'
import { Reveal } from '../components/motion/Reveal'
import { Seo } from '../components/Seo'

export default function Home() {
  return <>
    <Seo title="Great Emman Wori — UI/UX & Product Designer" description="Selected UI/UX and product design work by Great Emman Wori, with supporting frontend development and visual design expertise." />
    <section className="home-hero">
      <div className="hero-topline"><span>Portfolio / 2026</span><span>UI/UX · Product · Frontend</span></div>
      <h1><span>Great Emman</span><span>Wori<span className="red-dot">.</span></span></h1>
      <div className="hero-bottom">
        <p>I design clear digital products, expressive interfaces and the systems that hold them together.</p>
        <div className="hero-role"><span>UI/UX Designer</span><span>Product Designer</span><span>Website Developer</span></div>
        <ArrowDownRight className="hero-arrow" aria-hidden="true" />
      </div>
      <div className="hero-actions"><Link className="button button--primary" to="/work">View selected work<ArrowUpRight aria-hidden="true" /></Link><Link className="text-link" to="/about">About me</Link></div>
    </section>
    <section className="selected-work"><div className="section-title"><span>Selected work</span><span>01—03</span></div>{projects.map((project, index) => <ProjectFeature key={project.slug} project={project} variant={index === 0 ? 'mobile' : index === 1 ? 'dashboard' : 'flow'} />)}</section>
    <section className="home-about">
      <Reveal><p className="section-label">How I work</p><h2>Design sense,<br />product thinking,<br /><em>technical fluency.</em></h2></Reveal>
      <Reveal className="home-about__copy"><p>I work across product definition, interface design and frontend implementation—keeping the idea, the interaction and the final experience connected.</p><Link className="inline-link" to="/about">More about my practice<ArrowUpRight aria-hidden="true" /></Link></Reveal>
    </section>
    <section className="capabilities"><p className="section-label">Capabilities</p>{['Product design', 'UI/UX design', 'Website development', 'Visual design & branding'].map((item, i) => <div className="capability" key={item}><span>0{i + 1}</span><h3>{item}</h3></div>)}</section>
  </>
}
