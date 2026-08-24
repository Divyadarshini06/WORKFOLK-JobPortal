import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ArrowUpRight, Bookmark, BriefcaseBusiness, Check, ChevronDown, Clock3, MapPin, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'

type Job = {
  id: number
  title: string
  company: string
  location: string
  type: string
  category: string
  salary: string
  posted?: string
  description: string
  logo: string
  color: string
}

type User = { id: number; name: string; email: string }

const demoJobs: Job[] = [
  { id: 1, title: 'Senior Product Designer', company: 'Northstar Labs', location: 'Remote · US', type: 'Full-time', category: 'Design', salary: '$145k – $175k', posted: '2h ago', description: 'Shape calm, useful tools for people doing their best work. You will own product design from first sketch to final detail.', logo: 'N', color: '#f2b8a2' },
  { id: 2, title: 'Frontend Engineer', company: 'Fieldnote', location: 'Brooklyn, NY', type: 'Full-time', category: 'Engineering', salary: '$130k – $160k', posted: '5h ago', description: 'Build fast, accessible interfaces for a new generation of independent businesses and their customers.', logo: 'F', color: '#c5d8cf' },
  { id: 3, title: 'Content Marketing Lead', company: 'Common Thread', location: 'Austin, TX', type: 'Full-time', category: 'Marketing', salary: '$105k – $125k', posted: '1d ago', description: 'Give a thoughtful brand a sharper voice. Lead stories, campaigns, and a small team of excellent writers.', logo: 'C', color: '#d9c6a4' },
  { id: 4, title: 'Data Analyst', company: 'Civic Signal', location: 'Washington, DC', type: 'Full-time', category: 'Data', salary: '$95k – $115k', posted: '1d ago', description: 'Turn public-interest data into clear decisions. Partner with researchers and engineers on work that matters.', logo: 'C', color: '#b7c9df' },
  { id: 5, title: 'Customer Success Manager', company: 'Morrow Health', location: 'Remote · Worldwide', type: 'Full-time', category: 'Operations', salary: '$88k – $108k', posted: '2d ago', description: 'Help care teams get more from the tools they trust. You will make complex moments feel simple and human.', logo: 'M', color: '#d9b8cf' },
]

const categories = ['All roles', 'Engineering', 'Design', 'Marketing', 'Data', 'Operations']

const salaryValue = (salary: string) => Number(salary.replace(/[$,]/g, '').match(/\d+/)?.[0] || 0)

function App() {
  const [jobs, setJobs] = useState<Job[]>(demoJobs)
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [activeCategory, setActiveCategory] = useState('All roles')
  const [sort, setSort] = useState('Most recent')
  const [saved, setSaved] = useState<number[]>([])
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [applied, setApplied] = useState<number[]>([])
  const [user, setUser] = useState<User | null>(() => JSON.parse(localStorage.getItem('workfolk-user') || 'null'))
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [authError, setAuthError] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [jobFormOpen, setJobFormOpen] = useState(false)
  const [jobForm, setJobForm] = useState({ title: '', company: '', location: '', type: 'Full-time', category: 'Engineering', salary: '', description: '', logo: '', color: '#c5d8cf' })
  const [jobBusy, setJobBusy] = useState(false)
  const [jobError, setJobError] = useState('')

  useEffect(() => {
    fetch('/api/jobs')
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: Job[]) => data.length && setJobs(data))
      .catch(() => undefined)
  }, [])

  const filteredJobs = useMemo(() => jobs
    .filter((job) => activeCategory === 'All roles' || job.category === activeCategory)
    .filter((job) => `${job.title} ${job.company} ${job.category}`.toLowerCase().includes(keyword.toLowerCase()))
    .filter((job) => !location || job.location.toLowerCase().includes(location.toLowerCase()))
    .sort((first, second) => sort === 'Salary: high to low' ? salaryValue(second.salary) - salaryValue(first.salary) : second.id - first.id), [jobs, activeCategory, keyword, location, sort])

  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  const submitAuth = async (event: FormEvent) => {
    event.preventDefault()
    setAuthBusy(true)
    setAuthError('')
    try {
      const response = await fetch(`/api/auth/${authMode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(authForm) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to sign in')
      setUser(result)
      localStorage.setItem('workfolk-user', JSON.stringify(result))
      setAuthOpen(false)
      setAuthForm({ name: '', email: '', password: '' })
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to sign in')
    } finally {
      setAuthBusy(false)
    }
  }

  const submitJob = async (event: FormEvent) => {
    event.preventDefault()
    setJobBusy(true)
    setJobError('')
    try {
      const response = await fetch('/api/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(jobForm) })
      if (!response.ok) throw new Error('Unable to post job')
      const result = await response.json()
      setJobs([...jobs, result])
      setJobFormOpen(false)
      setJobForm({ title: '', company: '', location: '', type: 'Full-time', category: 'Engineering', salary: '', description: '', logo: '', color: '#c5d8cf' })
    } catch (error) {
      setJobError(error instanceof Error ? error.message : 'Unable to post job')
    } finally {
      setJobBusy(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark"><Sparkles size={15} /></span>workfolk</a>
        <nav><a href="#jobs">Find a job</a><a href="#companies">For companies</a><a href="#about">About us</a></nav>
        <div className="top-actions">{user ? <button className="text-button" onClick={() => { setUser(null); localStorage.removeItem('workfolk-user') }}>Hi, {user.name} · Sign out</button> : <button className="text-button" onClick={() => { setAuthMode('login'); setAuthOpen(true); setAuthError('') }}>Sign in</button>}<button className="outline-button" onClick={() => setJobFormOpen(true)}>Post a job <ArrowUpRight size={15} /></button></div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> A better way to work</p><h1>Find work that<br /><em>feels like you.</em></h1><p className="hero-description">Thoughtful opportunities at companies building what matters. No noise, just the good stuff.</p></div>
          <div className="hero-note"><span className="note-line" /><p>Curated roles<br />for curious people.</p></div>
        </section>

        <section className="search-panel" id="jobs">
          <div className="search-field"><Search size={20} /><input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Job title, keyword or company" /></div>
          <div className="search-field location-field"><MapPin size={20} /><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Anywhere" /></div>
          <button className="search-button" onClick={() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })}>Search roles <ArrowUpRight size={17} /></button>
        </section>

        <section className="content-grid" id="results">
          <aside className="sidebar"><div className="sidebar-heading"><span>Explore</span><SlidersHorizontal size={17} /></div><div className="category-list">{categories.map((category) => <button key={category} className={activeCategory === category ? 'category active' : 'category'} onClick={() => setActiveCategory(category)}><span>{category}</span>{category === 'All roles' && <span className="count">{jobs.length}</span>}</button>)}</div><div className="sidebar-rule" /><div className="side-callout" id="companies"><span className="callout-icon"><BriefcaseBusiness size={16} /></span><p><strong>Hiring?</strong><br />Meet your next great hire.</p><button onClick={() => setJobFormOpen(true)}>Learn more <ArrowUpRight size={14} /></button></div></aside>
          <div className="results-area"><div className="results-header"><div><p className="section-kicker">Open opportunities</p><h2>{filteredJobs.length} roles worth a look</h2></div><label className="sort-select"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option>Most recent</option><option>Salary: high to low</option></select><ChevronDown size={15} /></label></div><div className="job-list">{filteredJobs.map((job, index) => <article className="job-card" key={job.id} style={{ animationDelay: `${index * 70}ms` }}><div className="company-logo" style={{ backgroundColor: job.color }}>{job.logo}</div><div className="job-main"><div className="job-title-row"><div><h3>{job.title}</h3><p className="company-name">{job.company}</p></div><button className={saved.includes(job.id) ? 'save-button saved' : 'save-button'} onClick={() => toggleSaved(job.id)} aria-label="Save job"><Bookmark size={19} fill={saved.includes(job.id) ? 'currentColor' : 'none'} /></button></div><div className="job-meta"><span><MapPin size={14} />{job.location}</span><span><BriefcaseBusiness size={14} />{job.type}</span><span className="salary">{job.salary}</span></div><p className="job-description">{job.description}</p><div className="job-footer"><span><Clock3 size={14} /> Posted {job.posted || 'recently'}</span><button onClick={() => setSelectedJob(job)}>View role <ArrowUpRight size={15} /></button></div></div></article>)}{filteredJobs.length === 0 && <div className="empty-state"><Search size={25} /><h3>No roles found</h3><p>Try a broader keyword or location.</p></div>}</div></div>
        </section>
      </main>

      <footer id="about"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Sparkles size={15} /></span>workfolk</a><p>Good work starts with<br />the right people.</p></div><div><p className="footer-label">Explore</p><a href="#jobs">Find a job</a><a href="#companies">Post a job</a></div><div><p className="footer-label">Elsewhere</p><a href="#about">Our story</a><a href="#about">Contact</a></div><p className="copyright">© 2025 Workfolk</p></footer>

      {selectedJob && <div className="modal-backdrop" onClick={() => setSelectedJob(null)}><div className="apply-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedJob(null)} aria-label="Close"><X size={19} /></button><div className="modal-logo" style={{ backgroundColor: selectedJob.color }}>{selectedJob.logo}</div><p className="section-kicker">{selectedJob.company}</p><h2>{selectedJob.title}</h2><p className="modal-meta">{selectedJob.location} · {selectedJob.type} · {selectedJob.salary}</p><p>{selectedJob.description}</p>{applied.includes(selectedJob.id) ? <div className="applied-state"><Check size={18} /> Application started</div> : <button className="search-button modal-apply" onClick={() => setApplied([...applied, selectedJob.id])}>Apply for this role <ArrowUpRight size={17} /></button>}</div></div>}
      {authOpen && <div className="modal-backdrop" onClick={() => setAuthOpen(false)}><form className="apply-modal auth-modal" onSubmit={submitAuth} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setAuthOpen(false)} aria-label="Close"><X size={19} /></button><p className="section-kicker">Welcome to workfolk</p><h2>{authMode === 'login' ? 'Good to see you.' : 'Join the good work.'}</h2><p className="modal-meta">{authMode === 'login' ? 'Sign in to keep track of roles you love.' : 'Create an account to save and apply to roles.'}</p>{authMode === 'register' && <input className="auth-input" required placeholder="Your name" value={authForm.name} onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })} />}<input className="auth-input" required type="email" placeholder="Email address" value={authForm.email} onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })} /><input className="auth-input" required minLength={6} type="password" placeholder="Password (6+ characters)" value={authForm.password} onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })} />{authError && <p className="auth-error">{authError}</p>}<button className="search-button modal-apply" disabled={authBusy}>{authBusy ? 'Please wait...' : authMode === 'login' ? 'Sign in' : 'Create account'} <ArrowUpRight size={17} /></button><button type="button" className="auth-switch" onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError('') }}>{authMode === 'login' ? 'Need an account? Register' : 'Already registered? Sign in'}</button></form></div>}
      {jobFormOpen && <div className="modal-backdrop" onClick={() => setJobFormOpen(false)}><form className="apply-modal auth-modal" onSubmit={submitJob} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setJobFormOpen(false)} aria-label="Close"><X size={19} /></button><p className="section-kicker">Post a new role</p><h2>Hire someone great.</h2><p className="modal-meta">Share a role that makes a difference.</p><input className="auth-input" required placeholder="Job title" value={jobForm.title} onChange={(event) => setJobForm({ ...jobForm, title: event.target.value })} /><input className="auth-input" required placeholder="Company name" value={jobForm.company} onChange={(event) => setJobForm({ ...jobForm, company: event.target.value })} /><input className="auth-input" required placeholder="Location" value={jobForm.location} onChange={(event) => setJobForm({ ...jobForm, location: event.target.value })} /><select className="auth-input" value={jobForm.type} onChange={(event) => setJobForm({ ...jobForm, type: event.target.value })}><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></select><select className="auth-input" value={jobForm.category} onChange={(event) => setJobForm({ ...jobForm, category: event.target.value })}><option>Engineering</option><option>Design</option><option>Marketing</option><option>Data</option><option>Operations</option></select><input className="auth-input" placeholder="Salary range (e.g., $130k – $160k)" value={jobForm.salary} onChange={(event) => setJobForm({ ...jobForm, salary: event.target.value })} /><textarea className="auth-input" required placeholder="Job description" value={jobForm.description} onChange={(event) => setJobForm({ ...jobForm, description: event.target.value })} style={{ minHeight: '100px' }} /><input className="auth-input" required placeholder="Company logo (single character)" maxLength={1} value={jobForm.logo} onChange={(event) => setJobForm({ ...jobForm, logo: event.target.value.toUpperCase() })} /><input className="auth-input" type="color" value={jobForm.color} onChange={(event) => setJobForm({ ...jobForm, color: event.target.value })} />{jobError && <p className="auth-error">{jobError}</p>}<button className="search-button modal-apply" disabled={jobBusy}>{jobBusy ? 'Posting...' : 'Post job'} <ArrowUpRight size={17} /></button></form></div>}
    </div>
  )
}

export default App
