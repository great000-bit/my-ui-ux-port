import type { PortfolioProject } from '../types/portfolio'

export const projects: PortfolioProject[] = [
  {
    slug: 'wacontacts',
    title: 'WaContacts',
    category: 'Product design · Mobile experience',
    summary: 'A product experience shaped around contact discovery, promotion building and marketplace participation.',
    accent: '#f20d24',
    surface: '#131313',
    index: '01',
    scope: ['Product design', 'UI/UX', 'Interaction design'],
    published: true,
  },
  {
    slug: 'adsfirr',
    title: 'AdsFirr',
    category: 'Ad-tech platform · Responsive product',
    summary: 'An advertising product spanning advertiser and publisher journeys, placement, analytics and payouts.',
    accent: '#d83163',
    surface: '#361a21',
    index: '02',
    scope: ['Product architecture', 'Interface design', 'Design system'],
    published: true,
  },
  {
    slug: 'whazzonline-vendor-onboarding',
    title: 'Whazzonline',
    category: 'Vendor onboarding · Product flow',
    summary: 'A focused onboarding experience designed to make a multi-step vendor setup journey easier to follow.',
    accent: '#f5f5f5',
    surface: '#111111',
    index: '03',
    scope: ['User flow', 'Product design', 'Responsive UI'],
    published: true,
  },
]

export const getProject = (slug: string) => projects.find((project) => project.slug === slug)
