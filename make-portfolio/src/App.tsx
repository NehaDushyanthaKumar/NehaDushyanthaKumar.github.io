import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { createBrowserRouter, Link, NavLink, Outlet, RouterProvider, useLocation } from 'react-router'
import { HugoContent, hugoPages } from './HugoContent'

const siteBase = import.meta.env.VITE_GITHUB_PAGES === '1' ? import.meta.env.BASE_URL : '/'

const profile = {
  name: 'Neha Dushyantha Kumar',
  email: 'nehadushyanth@gmail.com',
  portrait: `${siteBase}assets/neha-profile.webp`,
}

const atlasProjects = [
  { id: 'brown-dwarf-atmospheres', atlasLabel: 'Brown Dwarfs' },
  { id: 'sub-neptune-atmospheres', atlasLabel: 'Sub-Neptune Atmospheres' },
  { id: 'super-puff-atmopsheres', atlasLabel: 'Super-Puff Atmospheres' },
]

const navigation = [
  ['Research Experiences', '/research'],
  ['Other Experiences', '/experiences'],
  ['Conferences', '/conferences'],
  ['CV', '/cv'],
  ['Contact Me', '/contact'],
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

function Planet({ project, index }: { project: typeof atlasProjects[number]; index: number }) {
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

function TextPage({ title, children, stars = false }: { title: string; children: ReactNode; stars?: boolean }) {
  return <div className="relative isolate mx-auto w-full max-w-[810px] px-5 py-12 sm:px-8 sm:py-16">
    {stars && <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 w-full text-white sm:h-48" viewBox="0 0 810 180" preserveAspectRatio="none">
      <g fill="none" stroke="currentColor" strokeOpacity=".23" strokeDasharray="1 7" strokeLinecap="round">
        <path vectorEffect="non-scaling-stroke" d="M0 158C213 187 414 32 810 30"/>
        <path vectorEffect="non-scaling-stroke" d="M0 172C216 199 447 48 810 45"/>
      </g>
      <g fill="currentColor" opacity=".56">
        <circle cx="33" cy="40" r="1.4"/><circle cx="150" cy="146" r="1.6"/><circle cx="300" cy="30" r="1.3"/><circle cx="472" cy="45" r="1.3"/><circle cx="592" cy="83" r="1.5"/><circle cx="736" cy="22" r="1.3"/><circle cx="786" cy="123" r="1.5"/>
      </g>
      <path vectorEffect="non-scaling-stroke" d="M680 50v10m-5-5h10M64 126v8m-4-4h8" fill="none" stroke="currentColor" strokeOpacity=".5"/>
    </svg>}
    <h1 className="border-b border-line pb-5 font-display text-[clamp(2.55rem,6vw,4.1rem)] leading-[1.04] tracking-[-.045em]">{title}</h1>
    {children}
  </div>
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      ...hugoPages.map(({ path, title, source }) => ({
        path,
        element: <TextPage title={title} stars><HugoContent source={source}/></TextPage>,
      })),
      { path: 'cv', element: <TextPage title="Curriculum Vitae"><p className="mt-6 text-base leading-relaxed text-muted">A CV isn’t available to download yet. You can request a copy by email.</p><a href={`mailto:${profile.email}?subject=CV%20request`} className={`mt-2 ${textLink}`}><Icon name="mail" className="size-4"/> Request a copy</a></TextPage> },
      { path: '*', element: <TextPage title="Page not found"><Link to="/" className={`mt-4 ${textLink}`}>Back to home</Link></TextPage> },
    ],
  },
], { basename: siteBase })

function App() {
  return <RouterProvider router={router}/>
}

export default App
