import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { PageShell } from './components/layout/PageShell'

const Home = lazy(() => import('./pages/Home'))
const Work = lazy(() => import('./pages/Work'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const WaContacts = lazy(() => import('./pages/projects/WaContacts'))
const AdsFirr = lazy(() => import('./pages/projects/AdsFirr'))
const Whazzonline = lazy(() => import('./pages/projects/Whazzonline'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoader() { return <div className="page-loader" role="status"><span>Loading</span></div> }
export default function App() { return <Suspense fallback={<PageLoader />}><Routes><Route element={<PageShell />}><Route index element={<Home />} /><Route path="work" element={<Work />} /><Route path="work/wacontacts" element={<WaContacts />} /><Route path="work/adsfirr" element={<AdsFirr />} /><Route path="work/whazzonline-vendor-onboarding" element={<Whazzonline />} /><Route path="about" element={<About />} /><Route path="contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Route></Routes></Suspense> }
