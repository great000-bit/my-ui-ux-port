import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { z } from 'zod'
import { Seo } from '../components/Seo'

const schema = z.object({ name: z.string().min(2, 'Please enter your name.'), email: z.string().email('Enter a valid email.'), company: z.string(), projectType: z.string().min(1, 'Choose a project type.'), message: z.string().min(20, 'Share a little more detail (at least 20 characters).') })
type FormData = z.infer<typeof schema>
const initial: FormData = { name: '', email: '', company: '', projectType: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [copied, setCopied] = useState(false)
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); const result = schema.safeParse(form)
    if (!result.success) { setErrors(Object.fromEntries(result.error.issues.map(issue => [issue.path[0], issue.message]))); return }
    setErrors({}); const brief = `Project enquiry from ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || 'Not provided'}\nProject type: ${form.projectType}\n\n${form.message}`
    await navigator.clipboard.writeText(brief); setCopied(true)
  }
  const update = (key: keyof FormData, value: string) => setForm(current => ({ ...current, [key]: value }))
  return <><Seo title="Contact — Great Emman Wori" description="Start a product design, UI/UX or website project with Great Emman Wori." path="/contact" /><header className="contact-hero"><p>Contact / New projects</p><h1>Have something worth making <em>clear?</em></h1><a href="https://www.linkedin.com/in/great-emman-wori" target="_blank" rel="noreferrer">Message on LinkedIn<ArrowUpRight aria-hidden="true" /></a></header><section className="contact-layout"><aside><p className="section-label">Project brief</p><p>Use the form to prepare a concise brief. It is copied to your clipboard so you can send it through your preferred contact channel.</p></aside><form onSubmit={submit} noValidate>
    <label><span>Name</span><input value={form.name} onChange={e => update('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <small id="name-error">{errors.name}</small>}</label>
    <label><span>Email</span><input type="email" value={form.email} onChange={e => update('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <small id="email-error">{errors.email}</small>}</label>
    <label><span>Company <i>Optional</i></span><input value={form.company} onChange={e => update('company', e.target.value)} /></label>
    <label><span>Project type</span><select value={form.projectType} onChange={e => update('projectType', e.target.value)} aria-invalid={!!errors.projectType}><option value="">Select one</option><option>Product design</option><option>UI/UX design</option><option>Website design & development</option><option>Visual design & branding</option></select>{errors.projectType && <small>{errors.projectType}</small>}</label>
    <label className="full"><span>What are you building?</span><textarea rows={6} value={form.message} onChange={e => update('message', e.target.value)} aria-invalid={!!errors.message} />{errors.message && <small>{errors.message}</small>}</label>
    <button className="button button--primary full" type="submit">{copied ? <><Check aria-hidden="true" />Brief copied</> : <><Copy aria-hidden="true" />Copy project brief</>}</button>{copied && <p className="form-success full" role="status">Your brief is ready. Send it with a <a href="https://www.linkedin.com/in/great-emman-wori" target="_blank" rel="noreferrer">LinkedIn message</a>.</p>}
  </form></section></>
}
