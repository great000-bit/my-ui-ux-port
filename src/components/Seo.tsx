import { Helmet } from 'react-helmet-async'

const origin = 'https://greatemmanwori.cv'
export function Seo({ title, description, path = '/' }: { title: string; description: string; path?: string }) {
  const canonical = `${origin}${path === '/' ? '' : path}`
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Great Emman Wori',
    url: origin,
    jobTitle: 'UI/UX and Product Designer',
    sameAs: ['https://www.linkedin.com/in/great-emman-wori'],
  }
  return <Helmet>
    <title>{title}</title><meta name="description" content={description} /><link rel="canonical" href={canonical} />
    <meta property="og:type" content="website" /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={canonical} />
    <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
    {path === '/' && <script type="application/ld+json">{JSON.stringify(personSchema)}</script>}
  </Helmet>
}
