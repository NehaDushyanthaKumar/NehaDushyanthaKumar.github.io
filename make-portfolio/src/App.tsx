import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { createBrowserRouter, Link, NavLink, Outlet, RouterProvider, useLocation } from 'react-router'

const siteBase = import.meta.env.VITE_GITHUB_PAGES === '1' ? import.meta.env.BASE_URL : '/'

const profile = {
  name: 'Neha Dushyantha Kumar',
  email: 'nehadushyanth@gmail.com',
  portrait: `${siteBase}assets/neha-profile.webp`,
  linkedin: 'https://www.linkedin.com/in/neha-dushyantha-kumar/',
  github: 'https://github.com/NehaDushyanthaKumar',
}

const preprint = 'https://arxiv.org/abs/2601.18769'
const projects = [
  { id: 'brown-dwarf-atmospheres', title: 'Brown Dwarf Atmospheres', atlasLabel: 'Brown Dwarfs', role: 'Postgraduate Researcher · University of St Andrews', detail: 'August 2026–present · Advisor: Dr. Ryan MacDonald', description: 'I analyze James Webb Space Telescope spectra of some of the lowest-mass brown dwarfs discovered to date. These objects in the young cluster IC 348 show an unusual absorption feature compared with other brown dwarfs.' },
  { id: 'sub-neptune-atmospheres', title: 'Sub-Neptune Atmospheres', atlasLabel: 'Sub-Neptune Atmospheres', role: 'Undergraduate Research Assistant · Pennsylvania State University', detail: 'January 2025–present · Advisor: Dr. Jessica Libby-Roberts', description: 'Is K2-18 b a water-rich Hycean world or a rocky-core sub-Neptune? I investigated how intrinsic temperature and vertical mixing affect predicted molecular abundances and whether spectra can distinguish between those interpretations.', link: [preprint, 'Read the preprint'] },
  { id: 'super-puff-atmopsheres', title: 'Super-Puff Atmospheres', atlasLabel: 'Super-Puff Atmospheres', role: 'Undergraduate Research Assistant · Pennsylvania State University', detail: 'January 2024–January 2025 · Advisor: Dr. Jessica Libby-Roberts', description: 'I used PICASO atmospheric models to test whether high internal temperatures or low atmospheric metallicity could explain the inflated radius of the low-density gas giant TOI-3757 b. I varied the model chemistry and mixing to predict molecular abundances and transmission spectra.' },
  { id: 'gems-collaboration', title: 'GEMS Collaboration', role: 'Collaborator · Remote', detail: 'December 2023–present', description: 'I collaborate with GEMS-JWST, an international team using the James Webb Space Telescope to study giant exoplanets around M-dwarf stars.', link: ['https://gemsjwst.github.io/team.html', 'Meet the GEMS-JWST team'] },
]

const atlasProjects = projects.filter(project => project.atlasLabel)

const navigation = [
  ['Research Experiences', '/research'],
  ['Other Experiences', '/experiences'],
  ['Conferences', '/conferences'],
  ['CV', '/cv'],
  ['Contact Me', '/contact'],
]

const experiences = [
  { title: 'Dr. David Toews Ecology Lab', role: 'Undergraduate Research Assistant · Pennsylvania State University', detail: 'October–December 2025', description: 'I supported conservation research on the Kirtland’s warbler in the Toews Lab. The experience gave me a biological perspective that complements my work on atmospheric chemistry.', link: ['https://davetoews.com/', 'Visit the Toews Lab'] },
  { title: 'Exo-MAFT: Multi-Wavelength Atmospheric Feature Tracker for Exoplanets', role: 'Developer · Code/Astro 2025', detail: 'July 2025–present', description: 'I developed Exo-MAFT to track atmospheric features across wavelength ranges and compare JWST transmission spectra from NIRISS, NIRSpec, NIRCam, and MIRI.', link: [`${profile.github}/Exo-MAFT/`, 'View Exo-MAFT on GitHub'] },
]

const subNeptuneTalk = 'The Role of Intrinsic Temperature and Vertical Mixing in Characterizing Sub-Neptune Atmospheres'
const subNeptuneAbstract = 'Atmospheric models often assume fixed values for intrinsic temperature and vertical mixing, even though both affect atmospheric chemistry. Using PICASO and VULCAN models of K2-18 b analogs, we found that varying these parameters changes the predicted abundances of methane, carbon dioxide, carbon monoxide, and ammonia. Models with both sub-Neptune and Hycean-world compositions can reproduce published transmission spectra, highlighting the need to explore a wider range of thermal and mixing parameters.'
const conferences = [
  { id: 'scottish-exoplanet-and-brown-dwarfs-meeting', title: 'Scottish Exoplanet and Brown Dwarfs Meeting', role: 'Talk · St Andrews, UK', detail: 'September 1, 2026', description: subNeptuneTalk, abstractSummary: subNeptuneAbstract },
  { id: 'american-astronomical-society-aas', title: 'American Astronomical Society (AAS)', role: 'Talk · Phoenix, AZ, USA', detail: 'January 4–8, 2026', description: subNeptuneTalk, abstractSummary: subNeptuneAbstract },
  { id: 'emerging-researchers-in-exoplanet-science-eres-x', title: 'Emerging Researchers in Exoplanet Science (ERES) X', role: 'Talk · Princeton University, NJ, USA', detail: 'June 16–17, 2025', description: 'Mini-Neptune or Water-World? Investigating methane abundance as a key atmospheric tracer.', abstractSummary: 'JWST observations of K2-18 b revealed methane in a hydrogen-rich atmosphere, raising the question of whether it is a rocky-core mini-Neptune or a water-rich Hycean planet. This talk explores whether mini-Neptunes can produce comparable methane abundances and how atmospheric chemistry, internal heat, and vertical mixing affect that interpretation.' },
  { title: '2024 Sagan Summer Workshop', role: 'Poster · Caltech, CA, USA', detail: 'July 20–26, 2024', description: 'Exploring the Inflated Radius of the Super Massive Super-Puff TOI-3757b with Atmospheric Models', link: ['https://nexsci.caltech.edu/workshop/2024/posters/Poster_NehaDushyanthaKumar_35.pdf', 'View the poster (PDF)'] },
]

function Icon({ name, className = 'size-[18px]' }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    orbit: <><circle cx="12" cy="12" r="6.5"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-35 12 12)"/><path d="M18.5 2v4m-2-2h4"/></>,
    down: <path d="M12 4v15m-6-6 6 6 6-6"/>,
    diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
  }
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Planet({ project, index }: { project: typeof projects[number]; index: number }) {
  const uid = project.id
  const radius = [58, 49, 56][index]
  const [accent, ...colors] = [
    ['#e4a488', '#eed0a5', '#a56252', '#56233d', '#291321'],
    ['#a6bcf6', '#d7e4ff', '#6d91c8', '#44447e', '#111931'],
    ['#dca2de', '#f4ccdb', '#aa597f', '#5d316e', '#251330'],
  ][index]
  return (
    <svg aria-hidden="true" viewBox="0 0 212 166" className="h-auto w-[min(100%,212px)] overflow-visible">
      <defs>
        <clipPath id={`${uid}-disc`}><circle cx="106" cy="82" r={radius}/></clipPath>
        <linearGradient id={`${uid}-base`} x1="0" x2="0.7" y1="0" y2="1" gradientUnits="objectBoundingBox">
          {colors.map((color, i) => <stop key={color} offset={`${i * 33.33}%`} stopColor={color}/>)}
        </linearGradient>
        <radialGradient id={`${uid}-shade`} cx="32%" cy="24%" r="78%">
          <stop stopColor="#100b18" stopOpacity="0"/><stop offset=".56" stopColor="#100b18" stopOpacity=".04"/><stop offset="1" stopColor="#100b18" stopOpacity=".87"/>
        </radialGradient>
        <filter id={`${uid}-texture`}><feTurbulence type="fractalNoise" baseFrequency=".07 .29" numOctaves="3" seed={14 + index * 4}/><feColorMatrix type="saturate" values="0"/></filter>
      </defs>
      <circle cx="106" cy="82" r={radius} fill={accent} className="opacity-30 blur-[22px]"/>
      {index === 1 && <ellipse cx="106" cy="82" rx="94" ry="19" transform="rotate(-18 106 82)" fill="none" stroke={accent} strokeOpacity=".75" strokeWidth="2.7"/>}
      <g clipPath={`url(#${uid}-disc)`}>
        <circle cx="106" cy="82" r={radius} fill={`url(#${uid}-base)`}/>
        <g transform={`rotate(${[-12, -19, 16][index]} 106 82)`}>
          {Array.from({ length: 42 }, (_, i) => {
            const y = 21 + i * 3
            const drift = Math.cos(i * 1.72) * 9
            return <path key={i} d={`M34 ${y} C 73 ${y + 12 + drift}, 137 ${y - 12 + drift}, 177 ${y + 3}`} fill="none" stroke={colors[(i + Math.floor(i / 5)) % 4]} strokeWidth={1 + (i * 7 % 11) / 2} opacity={.23 + (i % 4) * .09}/>
          })}
        </g>
        <rect x="43" y="20" width="127" height="124" filter={`url(#${uid}-texture)`} opacity=".37" style={{ mixBlendMode: 'soft-light' }}/>
        <circle cx="106" cy="82" r={radius} fill={`url(#${uid}-shade)`}/>
      </g>
      <circle cx="106" cy="82" r={radius - .4} fill="none" stroke={accent} strokeOpacity=".32"/>
      {index === 1 && <g transform="rotate(-18 106 82)" fill="none" stroke={accent}><path d="M12 82a94 19 0 0 0 188 0" strokeWidth="2.7"/><path d="M8 85a98 21 0 0 0 196 0" strokeOpacity=".5"/></g>}
    </svg>
  )
}

function ResearchMap() {
  const map = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = map.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element) return
    let frame = 0
    const update = () => {
      frame = 0
      const bounds = element.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / Math.min(bounds.height, window.innerHeight * .65)))
      element.style.setProperty('--orbit-progress', motion.matches ? '1' : `${progress}`)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <section id="atlas" tabIndex={-1} aria-labelledby="atlas-title" className="relative isolate overflow-hidden border-t border-line text-center">
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-10 sm:px-8 sm:pt-14">
        <h2 id="atlas-title" className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-none tracking-[-.04em]">Research Experience</h2>
        <div ref={map} className="relative mx-auto mt-5 grid max-w-[940px] sm:grid-cols-3">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1 hidden h-[195px] w-full overflow-visible sm:block" viewBox="0 0 970 195" preserveAspectRatio="none">
            <path d="M0 119C179 3 358 16 499 85s298 92 471-15M0 151c169-104 319-108 483-38s342 68 487-15" stroke="currentColor" strokeOpacity=".44" strokeDasharray="1 7" strokeLinecap="round" fill="none"/>
          </svg>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full sm:hidden" viewBox="0 0 260 580" preserveAspectRatio="none">
            <path d="M36 0C204 124 206 195 92 290S45 474 234 580M64 0C229 122 222 201 115 290S63 462 249 580" stroke="currentColor" strokeOpacity=".44" strokeDasharray="1 7" strokeLinecap="round" fill="none"/>
          </svg>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" fill="currentColor">
            {[[4, 24], [12, 63], [31, 17], [35, 54], [41, 33], [59, 12], [65, 72], [72, 49], [87, 27], [96, 58], [21, 88]].map(([x, y], i) => <circle key={x} cx={`${x}%`} cy={`${y}%`} r={i % 3 === 0 ? 1.7 : 1} opacity={i % 3 === 0 ? .85 : .55}/>)}
          </svg>
          {atlasProjects.map((project, index) => (
            <Link key={project.id} to={`/research#${project.id}`} style={{ '--drift': `${[16, 24, 20][index]}px`, '--phase': `${-1.8 * index}s` } as CSSProperties} className={`group relative flex min-h-44 flex-col items-center justify-start rounded-xl px-1 pb-4 sm:px-3 sm:pb-5 ${index === 1 ? 'sm:pt-6' : ''}`}>
              <span className="block w-full max-w-[194px] motion-safe:[transform:translateY(calc((1_-_var(--orbit-progress,1))*var(--drift)))] sm:max-w-[212px]">
                <span className="flex justify-center transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110"><span className="block w-full motion-safe:animate-[float_7s_ease-in-out_infinite] motion-safe:[animation-delay:var(--phase)]"><Planet project={project} index={index}/></span></span>
              </span>
              <span className="relative bg-page px-2 font-display text-[21px] leading-tight underline-offset-4 group-hover:underline sm:text-[22px]">{project.atlasLabel}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Layout() {
  const [menu, setMenu] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname, hash } = useLocation()
  const path = pathname.replace(/\/$/, '') || '/'
  const pageTitle = navigation.find(([, href]) => href === path)?.[0]
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${profile.name}` : `${profile.name} — Astrophysics`
    const frame = requestAnimationFrame(() => {
      const id = hash.slice(1)
      const target = id ? document.getElementById(id) : null
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
      } else {
        document.getElementById('main')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, pageTitle])
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-surface focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-20 border-b border-line bg-page/95 backdrop-blur-md" onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus() } }}>
        <div className="mx-auto flex min-h-[65px] max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <NavLink to="/" end onClick={() => setMenu(false)} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold"><Icon name="orbit" className="size-6"/>Home</NavLink>
          <nav aria-label="Main navigation" className="hidden items-center gap-[clamp(12px,2.05vw,30px)] lg:flex">
            {navigation.map(([label, href]) => <NavLink key={href} to={href} className="inline-flex min-h-11 items-center whitespace-nowrap text-sm text-muted underline-offset-8 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline">{label}</NavLink>)}
          </nav>
          <button ref={menuButton} type="button" aria-expanded={menu} aria-controls="mobile-navigation" aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(value => !value)} className="grid size-11 place-items-center rounded-full border border-line hover:bg-surface lg:hidden"><Icon name={menu ? 'close' : 'menu'}/></button>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} className="border-t border-line px-5 py-2 lg:hidden">
          {navigation.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center px-2 text-sm text-muted underline-offset-4 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline">{label}</NavLink>)}
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="grow outline-none"><Outlet /></main>
      <footer className="border-t border-line">
        <p className="px-5 py-5 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </div>
  )
}

function Home() {
  const [portraitFailed, setPortraitFailed] = useState(false)
  return (
    <>
      <section aria-labelledby="intro-title" className="px-5 pt-12 pb-9 text-center sm:px-8 sm:pt-14 sm:pb-10">
        <div className="relative isolate mx-auto w-full max-w-[416px]">
          <svg aria-hidden="true" className="pointer-events-none absolute -top-4 left-1/2 -z-10 h-[calc(100%+2rem)] w-[108%] -translate-x-1/2 sm:w-[144%] md:w-[172%]" viewBox="0 0 720 286" preserveAspectRatio="none">
            <g fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity=".37" strokeDasharray="1 6.5" strokeLinecap="round">
              <path vectorEffect="non-scaling-stroke" d="M18 219C99 242 223 202 369 140S620 40 706 66"/>
              <path vectorEffect="non-scaling-stroke" d="M12 236C105 253 233 214 378 153S624 59 705 81"/>
            </g>
            <path d="M98 89v12m-6-6h12m520 100v14m-7-7h14" fill="none" stroke="currentColor" strokeOpacity=".64" vectorEffect="non-scaling-stroke"/>
            <g fill="currentColor">
              <circle cx="25" cy="154" r="2" opacity=".76"/><circle cx="28" cy="254" r="1.4" opacity=".58"/><circle cx="119" cy="259" r="2" opacity=".68"/><circle cx="208" cy="7" r="1.8" opacity=".72"/><circle cx="518" cy="277" r="1.5" opacity=".62"/><circle cx="655" cy="43" r="1.7" opacity=".61"/><circle cx="691" cy="114" r="1.9" opacity=".76"/><circle cx="676" cy="235" r="1.5" opacity=".56"/>
            </g>
          </svg>
          <div className="aspect-[1.64] overflow-hidden rounded-[12px] border border-line bg-surface">
            {portraitFailed ? <div className="grid size-full place-content-center justify-items-center gap-3"><Icon name="orbit" className="size-10"/>Portrait unavailable</div> : <img src={profile.portrait} alt="Neha Dushyantha Kumar writing equations on a whiteboard" width="1100" height="733" className="size-full object-cover object-center"/>}
          </div>
        </div>
        <h1 id="intro-title" className="mx-auto mt-6 max-w-[840px] font-display text-[clamp(2.5rem,6.2vw,4.55rem)] leading-[1.06] tracking-[-.045em]">{profile.name}</h1>
        <p className="mt-4 text-[clamp(1rem,2.1vw,1.2rem)] text-muted">Postgraduate Researcher · University of St Andrews</p>
        <a href="#atlas" aria-label="Scroll to research experience" className="mt-5 inline-grid size-11 place-items-center rounded-full border border-line hover:bg-surface"><Icon name="down"/></a>
      </section>
      <ResearchMap />
    </>
  )
}

const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:decoration-2'

function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[810px] px-5 py-12 sm:px-8 sm:py-16">
    <h1 className="border-b border-line pb-5 font-display text-[clamp(2.55rem,6vw,4.1rem)] leading-[1.04] tracking-[-.045em]">{title}</h1>
    {children}
  </div>
}

type EntryData = { id?: string; title: string; role: string; detail: string; description: string; link?: string[]; abstractSummary?: string }

function Entry({ entry }: { entry: EntryData }) {
  return <article id={entry.id} tabIndex={entry.id ? -1 : undefined} className="border-b border-line py-7 target:border-ink">
    <h2 className="font-display text-[clamp(1.6rem,4vw,2.1rem)] leading-tight tracking-[-.025em]">{entry.title}</h2>
    <p className="mt-3 text-[15px] font-semibold">{entry.role}</p>
    <p className="mt-1 text-sm text-muted">{entry.detail}</p>
    <p className="mt-3 text-[16px] leading-[1.7] text-muted">{entry.description}</p>
    {entry.abstractSummary && <details className="mt-1"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold underline underline-offset-4">Abstract summary</summary><p className="text-[16px] leading-[1.7] text-muted">{entry.abstractSummary}</p></details>}
    {entry.link && <a href={entry.link[0]} className={`mt-1 ${textLink}`}>{entry.link[1]} <Icon name="diagonal" className="size-4 shrink-0"/></a>}
  </article>
}

function EntriesPage({ title, entries }: { title: string; entries: EntryData[] }) {
  return <TextPage title={title}>{entries.map(entry => <Entry key={entry.title} entry={entry}/>)}</TextPage>
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'research', element: <EntriesPage title="Research Experiences" entries={projects}/> },
      { path: 'experiences', element: <EntriesPage title="Other Experiences" entries={experiences}/> },
      { path: 'conferences', element: <EntriesPage title="Conferences" entries={conferences}/> },
      { path: 'cv', element: <TextPage title="Curriculum Vitae"><p className="mt-6 text-base leading-relaxed text-muted">A CV isn’t available to download yet. You can request a copy by email.</p><a href={`mailto:${profile.email}?subject=CV%20request`} className={`mt-2 ${textLink}`}><Icon name="mail" className="size-4"/> Request a copy</a></TextPage> },
      { path: 'contact', element: <TextPage title="Contact Me"><p className="mt-6 text-base leading-relaxed text-muted">I’d love to hear from you about research or potential collaborations.</p><ul className="mt-3">{[[profile.email, `mailto:${profile.email}`, 'mail'], ['LinkedIn', profile.linkedin, 'diagonal'], ['GitHub', profile.github, 'diagonal']].map(([label, href, icon]) => <li key={href}><a href={href} className={textLink}><Icon name={icon} className="size-4"/> {label}</a></li>)}</ul></TextPage> },
      { path: '*', element: <TextPage title="Page not found"><Link to="/" className={`mt-4 ${textLink}`}>Back to home</Link></TextPage> },
    ],
  },
], { basename: siteBase })

function App() {
  return <RouterProvider router={router}/>
}

export default App
