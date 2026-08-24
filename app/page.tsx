'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Atom,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Globe2,
  GraduationCap,
  Library,
  Menu,
  Microscope,
  PenLine,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
} from 'lucide-react'

const services = [
  {
    id: 'writing',
    label: 'Writing support',
    eyebrow: 'Express your ideas clearly',
    description: 'Feedback and coaching that helps you build stronger arguments, structure, and academic voice.',
    icon: PenLine,
    color: 'blue',
    details: ['Essay structure', 'Citation guidance', 'Clarity & flow'],
    price: 'From $39 / €36',
  },
  {
    id: 'research',
    label: 'Research support',
    eyebrow: 'Turn questions into insight',
    description: 'Practical guidance for literature reviews, methodology, data literacy, and project planning.',
    icon: Microscope,
    color: 'teal',
    details: ['Research design', 'Literature reviews', 'Data literacy'],
    price: 'From $49 / €45',
  },
  {
    id: 'admissions',
    label: 'Admissions guidance',
    eyebrow: 'Apply with confidence',
    description: 'Strategic support for US, UK, and European applications, from your first shortlist to interview day.',
    icon: GraduationCap,
    color: 'gold',
    details: ['Personal statements', 'School selection', 'Interview prep'],
    price: 'From $59 / €54',
  },
  {
    id: 'tutoring',
    label: 'Tutoring',
    eyebrow: 'Make difficult subjects click',
    description: 'One-to-one sessions with subject specialists who adapt to your course, level, and learning style.',
    icon: BookOpen,
    color: 'ink',
    details: ['Coursework help', 'Exam preparation', 'Weekly support'],
    price: 'From $35 / €32',
  },
]

const serviceCatalog = [
  { title: 'Writing & editing', icon: PenLine, items: ['Essay writing support', 'Research writing', 'Summary writing', 'Dissertation & thesis support', 'Proofreading & editing', 'Citation & referencing'] },
  { title: 'Research & data', icon: Microscope, items: ['Literature reviews', 'Research proposals', 'Methodology guidance', 'Qualitative research', 'Quantitative research', 'Data analysis & statistics'] },
  { title: 'Subjects & tutoring', icon: BookOpen, items: ['Mathematics & statistics', 'Sciences & engineering', 'Business & economics', 'Humanities & social sciences', 'Languages & ESL', 'Computer science'] },
  { title: 'Admissions & careers', icon: GraduationCap, items: ['US college applications', 'UK & EU applications', 'Personal statements', 'CVs & cover letters', 'Interview preparation', 'Scholarship applications'] },
]

const resources = [
  { title: 'How to build an argument that holds up', type: 'Writing', read: '6 min read', description: 'A practical framework for moving from a promising idea to a persuasive academic argument.' },
  { title: 'The literature review, demystified', type: 'Research', read: '8 min read', description: 'Learn how to map a field, spot a gap, and turn sources into a clear scholarly conversation.' },
  { title: 'US vs UK applications: what changes?', type: 'Admissions', read: '7 min read', description: 'A clear comparison of timelines, essays, references, and what admissions teams look for.' },
  { title: 'A better way to plan your study week', type: 'Study skills', read: '5 min read', description: 'Build a realistic study rhythm that leaves room for deep work, rest, and the unexpected.' },
]

const blogPosts = [
  { title: 'The new rules of academic confidence', category: 'Student life', read: '5 min read', date: '12 Aug 2026', description: 'A practical reset for students who want to replace deadline panic with a repeatable system for doing strong work.' },
  { title: 'How to write a research summary that earns attention', category: 'Writing', read: '7 min read', date: '04 Aug 2026', description: 'The signal, structure, and synthesis behind concise summaries that make complex ideas feel clear.' },
  { title: 'US, UK or Europe? Choosing your academic route', category: 'Admissions', read: '9 min read', date: '28 Jul 2026', description: 'A grounded guide to comparing academic cultures, application cycles, and the kind of support each route rewards.' },
  { title: 'Research methods without the jargon', category: 'Research', read: '6 min read', date: '19 Jul 2026', description: 'Understand the method behind your question and make better decisions about evidence, scope, and analysis.' },
]

const faqs = [
  ['Is this academic integrity compliant?', 'Yes. We provide coaching, feedback, and skill-building only. Our experts never write assessed work, take exams, or misrepresent your work as their own.'],
  ['Can you support students outside the US and Europe?', 'Absolutely. We work with students globally and match support to your institution, curriculum, time zone, and academic conventions.'],
  ['How quickly can I meet with an expert?', 'Most students can find an available expert within 24 hours. For urgent deadlines, use the availability filter when browsing services.'],
  ['What if I am not sure what I need?', 'Start with a free service guide. A learning coordinator can help you choose the right kind of support before you book.'],
]

export default function Page() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [serviceFilter, setServiceFilter] = useState('All services')
  const [resourceFilter, setResourceFilter] = useState('All')
  const [blogFilter, setBlogFilter] = useState('All')
  const [blogQuery, setBlogQuery] = useState('')
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  const filteredBlogs = useMemo(() => blogPosts.filter((post) => {
    const matchesFilter = blogFilter === 'All' || post.category === blogFilter
    const matchesQuery = `${post.title} ${post.description}`.toLowerCase().includes(blogQuery.toLowerCase())
    return matchesFilter && matchesQuery
  }), [blogFilter, blogQuery])

  const filteredResources = useMemo(() => resources.filter((resource) => {
    const matchesFilter = resourceFilter === 'All' || resource.type === resourceFilter
    const matchesQuery = `${resource.title} ${resource.description}`.toLowerCase().includes(query.toLowerCase())
    return matchesFilter && matchesQuery
  }), [query, resourceFilter])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="site-header">
        <div className="container flex h-20 items-center justify-between">
          <button className="brand" onClick={() => scrollTo('top')} aria-label="Northstar Academic home">
            <span className="brand-mark"><span /></span>
            <span>northstar<span className="brand-dot">.</span></span>
          </button>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            <div className="services-nav-wrap">
              <button className="services-nav-trigger" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen}>Services <ChevronDown className={servicesOpen ? 'rotate-180' : ''} /></button>
              {servicesOpen && <div className="services-mega-menu"><div className="mega-intro"><span className="eyebrow"><span className="eyebrow-line" /> All academic support</span><h3>Find the right<br /><em>kind of help.</em></h3><p>From your first idea to your final submission, get expert support across every field.</p><button className="button button-primary" onClick={() => { setServicesOpen(false); scrollTo('services') }}>View all services <ArrowRight data-icon="inline-end" /></button></div><div className="mega-categories">{serviceCatalog.map((category) => { const Icon = category.icon; return <div className="mega-category" key={category.title}><div className="mega-category-title"><Icon /> <strong>{category.title}</strong></div>{category.items.map((item) => <button key={item} onClick={() => { setServicesOpen(false); setServiceFilter(item.includes('Research') || item.includes('Literature') || item.includes('Methodology') ? 'Research support' : item.includes('Tutoring') ? 'Tutoring' : item.includes('Admissions') || item.includes('Personal') || item.includes('Interview') || item.includes('Scholarship') ? 'Admissions guidance' : 'Writing support'); scrollTo('services') }}>{item}</button>)}</div>})}</div></div>}
            </div>
            <button onClick={() => scrollTo('process')}>How it works</button>
            <button onClick={() => scrollTo('resources')}>Resources</button>
            <Link className="nav-highlight" href="/pricing">Pricing</Link>
            <Link className="nav-highlight" href="/quotes">Quotes</Link>
            <button className="nav-highlight" onClick={() => scrollTo('blogs')}>Blogs</button>
            <button onClick={() => scrollTo('about')}>About</button>
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <Link className="text-button" href="/pricing">Pricing</Link>
            <Link className="button button-primary" href="/quotes">Get a quote <ArrowRight data-icon="inline-end" /></Link>
          </div>
          <button className="icon-button lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
          {['services', 'process', 'resources', 'blogs', 'about', 'faq'].map((item) => <button key={item} onClick={() => scrollTo(item)}>{item === 'faq' ? 'Questions?' : item === 'process' ? 'How it works' : item[0].toUpperCase() + item.slice(1)}</button>)}
          <Link className="button button-primary" href="/quotes">Get a quote <ArrowRight data-icon="inline-end" /></Link>
        </nav>}
      </header>

      <section id="top" className="hero-section">
        <div className="hero-grid" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Support for where you&apos;re going</div>
            <h1>Think further.<br /><em>Go further.</em></h1>
            <p className="hero-lede">Academic support for ambitious students, wherever you are in the world. Build the skills, confidence, and clarity to do your best work.</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/pricing">Explore services <ArrowRight data-icon="inline-end" /></Link>
              <button className="button button-link" onClick={() => scrollTo('process')}>See how it works <span className="link-arrow">↘</span></button>
            </div>
            <div className="hero-trust"><div className="avatar-stack"><span>AM</span><span>JS</span><span>LN</span><span>+</span></div><span>Trusted by students in <strong>42 countries</strong></span></div>
          </div>
          <div className="hero-panel-wrap">
            <div className="hero-panel">
              <div className="panel-top"><span>YOUR ACADEMIC COMPASS</span><span className="panel-status"><span /> ONLINE</span></div>
              <div className="compass-visual"><img src="/academic-graduate-clear.png" alt="University graduate in academic gown" /><div className="compass-overlay"><GraduationCap /><span>Northstar<br /><small>Academic support</small></span></div></div>
              <div className="panel-bottom"><div><span className="panel-label">NEXT OPENING</span><strong>Today, 16:30 UTC</strong></div><button className="round-arrow" onClick={() => scrollTo('services')} aria-label="Browse services"><ArrowRight /></button></div>
            </div>
            <div className="hero-note"><Sparkles /><span>Expert guidance, built around <strong>your goals.</strong></span></div>
          </div>
        </div>
      </section>

      <section className="proof-strip"><div className="container proof-content"><span className="proof-kicker">Built for serious progress</span><div className="proof-item"><ShieldCheck /><span><strong>Integrity first</strong> Always your work</span></div><div className="proof-item"><Globe2 /><span><strong>42 countries</strong> One global network</span></div><div className="proof-item"><Clock3 /><span><strong>24/7 coverage</strong> Across time zones</span></div></div></section>

      <section id="services" className="section services-section"><div className="container"><div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> Find your next step</div><h2>Support that meets<br /><em>you where you are.</em></h2></div><p>Choose a focused service or combine support to match the way you learn, work, and grow.</p></div><div className="filter-row" role="tablist" aria-label="Service categories">{['All services', ...services.map((service) => service.label)].map((filter) => <button key={filter} role="tab" aria-selected={serviceFilter === filter} className={serviceFilter === filter ? 'filter-pill active' : 'filter-pill'} onClick={() => setServiceFilter(filter)}>{filter}</button>)}</div><div className="services-grid">{services.filter((service) => serviceFilter === 'All services' || service.label === serviceFilter).map((service) => { const Icon = service.icon; return <article className={`service-card ${service.color}`} key={service.id}><div className="service-card-top"><span className="service-icon"><Icon /></span><span className="service-index">0{services.indexOf(service) + 1}</span></div><div><div className="card-eyebrow">{service.eyebrow}</div><h3>{service.label}</h3><p>{service.description}</p></div><div className="service-details">{service.details.map((detail) => <span key={detail}><Check /> {detail}</span>)}</div><div className="service-footer"><span>{service.price}</span><button onClick={() => scrollTo('process')}>Explore <ArrowRight data-icon="inline-end" /></button></div></article> })}</div></div></section>

      <section id="process" className="section process-section"><div className="container"><div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> A clearer way forward</div><h2>Progress, not <em>pressure.</em></h2><p>Good support does more than solve today&apos;s problem. It helps you feel more capable tomorrow.</p></div><div className="process-grid"><div className="process-line" />{[['01', 'Choose your support', 'Tell us what you are working on and where you want to get to.'], ['02', 'Meet your expert', 'Connect with a specialist who understands your subject and your context.'], ['03', 'Make real progress', 'Leave with clearer thinking, stronger skills, and a plan you can own.']].map(([number, title, description]) => <div className="process-step" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div></div></section>

      <section id="about" className="section values-section"><div className="container values-grid"><div className="values-copy"><div className="eyebrow"><span className="eyebrow-line" /> Why Northstar</div><h2>Ambition deserves<br /><em>the right direction.</em></h2><p>We believe academic support should make you more independent, not less. That is why every session is designed around clarity, capability, and your own voice.</p><button className="button button-outline" onClick={() => scrollTo('faq')}>Our approach <ArrowRight data-icon="inline-end" /></button></div><div className="values-list"><div className="value-row"><span className="value-number">01</span><div><h3>Experts who teach</h3><p>Subject specialists who know how to explain, not just what to say.</p></div><Users /></div><div className="value-row"><span className="value-number">02</span><div><h3>Global by design</h3><p>Support that respects different curricula, cultures, and academic systems.</p></div><Globe2 /></div><div className="value-row"><span className="value-number">03</span><div><h3>Work you can own</h3><p>Ethical guidance that keeps your ideas, voice, and growth at the centre.</p></div><Target /></div></div></div></section>

      <section id="resources" className="section resources-section"><div className="container"><div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> The Northstar library</div><h2>Ideas for your<br /><em>next breakthrough.</em></h2></div><p>Short, practical guides to help you think better, work smarter, and navigate what comes next.</p></div><div className="resource-toolbar"><div className="search-box"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the library" aria-label="Search resources" /></div><div className="resource-filters" role="tablist" aria-label="Resource categories">{['All', 'Writing', 'Research', 'Admissions', 'Study skills'].map((filter) => <button key={filter} role="tab" aria-selected={resourceFilter === filter} className={resourceFilter === filter ? 'resource-filter active' : 'resource-filter'} onClick={() => setResourceFilter(filter)}>{filter}</button>)}</div></div><div className="resources-grid">{filteredResources.map((resource, index) => <article className="resource-card" key={resource.title}><div className="resource-card-top"><span className="resource-type">{resource.type}</span><span className="resource-read">{resource.read}</span></div><div className={`resource-art art-${index}`}><img src={['/library-writing-enhanced.png', '/library-research-enhanced.png', '/library-admissions-enhanced.png', '/library-study-skills-enhanced.png'][index]} alt={`${resource.type} academic guide`} /></div><h3>{resource.title}</h3><p>{resource.description}</p><button onClick={() => scrollTo('top')}>Read guide <ArrowRight data-icon="inline-end" /></button></article>)}</div>{filteredResources.length === 0 && <div className="empty-resources"><Search /><h3>No guides found</h3><p>Try a different search or browse all resources.</p></div>}<div className="resource-footer"><span>New guides, twice a month.</span><button className="button button-link" onClick={() => { setQuery(''); setResourceFilter('All') }}>View all resources <ArrowRight data-icon="inline-end" /></button></div></div></section>

      <section id="blogs" className="section blogs-section"><div className="container"><div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> The Northstar journal</div><h2>Ideas worth<br /><em>taking with you.</em></h2></div><p>Perspectives, practical advice, and honest conversations for your academic journey.</p></div><div className="blog-toolbar"><div className="search-box"><Search /><input value={blogQuery} onChange={(event) => setBlogQuery(event.target.value)} placeholder="Search the journal" aria-label="Search blog posts" /></div><div className="resource-filters" role="tablist" aria-label="Blog categories">{['All', 'Student life', 'Writing', 'Research', 'Admissions'].map((filter) => <button key={filter} role="tab" aria-selected={blogFilter === filter} className={blogFilter === filter ? 'resource-filter active' : 'resource-filter'} onClick={() => setBlogFilter(filter)}>{filter}</button>)}</div></div><div className="blogs-grid">{filteredBlogs.map((post, index) => <article className={`blog-card blog-card-${index}`} key={post.title}><div className="blog-card-art"><span>{String(index + 1).padStart(2, '0')}</span><ArrowRight /></div><div className="blog-card-meta"><span>{post.category}</span><span>{post.date}</span></div><h3>{post.title}</h3><p>{post.description}</p><button className="blog-read" onClick={() => scrollTo('top')}>Read article <ArrowRight data-icon="inline-end" /></button><span className="blog-time">{post.read}</span></article>)}</div>{filteredBlogs.length === 0 && <div className="empty-resources"><Search /><h3>No articles found</h3><p>Try another keyword or browse all journal posts.</p></div>}</div></section>

      <section id="faq" className="section faq-section"><div className="container faq-grid"><div><div className="eyebrow"><span className="eyebrow-line" /> Good to know</div><h2>Questions,<br /><em>answered.</em></h2><p>Still curious? Our learning coordinators are here to help you find the right fit.</p><button className="button button-outline" onClick={() => scrollTo('services')}>Browse services <ArrowRight data-icon="inline-end" /></button></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}><button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>{question}<ChevronDown /></button>{openFaq === index && <p className="faq-answer">{answer}</p>}</div>)}</div></div></section>

      <section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow light"><span className="eyebrow-line" /> Your next chapter starts here</div><h2>Ready to move<br /><em>forward?</em></h2></div><button className="button button-light button-large" onClick={() => scrollTo('services')}>Browse all services <ArrowRight data-icon="inline-end" /></button></div></section>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><button className="brand light-brand" onClick={() => scrollTo('top')}><span className="brand-mark"><span /></span><span>northstar<span className="brand-dot">.</span></span></button><p>Academic support for wherever<br />you are going next.</p></div><div className="footer-column"><span className="footer-label">Explore</span><button onClick={() => scrollTo('services')}>Services</button><button onClick={() => scrollTo('process')}>How it works</button><button onClick={() => scrollTo('resources')}>Resources</button><button onClick={() => scrollTo('blogs')}>Blogs</button></div><div className="footer-column"><span className="footer-label">Services</span><button onClick={() => setServiceFilter('Writing support') || scrollTo('services')}>Writing support</button><button onClick={() => scrollTo('services')}>Research support</button><button onClick={() => scrollTo('services')}>Admissions guidance</button></div><div className="footer-column"><span className="footer-label">Connect</span><a href="mailto:hello@northstar.ac">hello@northstar.ac</a><span>Global support, UTC−8 to UTC+3</span></div></div><div className="container footer-bottom"><span>© 2026 Northstar Academic</span><span>Built for your next breakthrough.</span><span>Privacy · Terms</span></div></footer>
    </main>
  )
}
