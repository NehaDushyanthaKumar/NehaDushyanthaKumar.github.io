import { useState } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import research from '../../content/research.md?raw'
import experiences from '../../content/experiences.md?raw'
import conferences from '../../content/conferences.md?raw'
import contact from '../../content/contact.md?raw'
import gemsLogo from '../../static/images/gems-logo2.png?url'
import eresPhoto from '../../static/images/eres-2025.jpeg?url'

export const hugoPages = [
  { path: 'research', title: 'Research Experiences', source: research },
  { path: 'experiences', title: 'Other Experiences', source: experiences },
  { path: 'conferences', title: 'Conferences', source: conferences },
  { path: 'contact', title: 'Contact Me', source: contact },
]

const images = {
  '/images/gems-logo2.png': { src: gemsLogo, alt: 'GEMS-JWST collaboration logo', width: 1252, height: 932, className: 'w-full max-w-72 bg-white p-4' },
  '/images/eres-2025.jpeg': { src: eresPhoto, alt: 'Photo from the 2025 Emerging Researchers in Exoplanet Science meeting', width: 1880, height: 923, className: 'w-full bg-surface' },
}

function ContentImage({ image }: { image: (typeof images)[keyof typeof images] }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="block rounded-lg border border-line bg-surface p-4">{image.alt} unavailable</span>
  return <img {...image} onError={() => setFailed(true)} loading="lazy" className={`${image.className} h-auto rounded-lg border border-line`}/>
}

const components: Components = {
  h3: ({ children }) => <h3 className="mt-5 font-display text-xl text-ink">{children}</h3>,
  p: ({ children }) => <p className="mt-3">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  ul: ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-6">{children}</ul>,
  code: ({ children }) => <code className="rounded bg-surface px-1.5 py-0.5 text-sm text-ink">{children}</code>,
  a: ({ href, children }) => <a href={href} className="inline-block min-h-11 py-2 font-semibold text-ink underline underline-offset-4 [overflow-wrap:anywhere] hover:decoration-2">{children}</a>,
  hr: () => <hr className="mt-5 border-line"/>,
  img: ({ src, alt }) => {
    const image = images[src as keyof typeof images]
    return image ? <ContentImage image={image}/> : <span>{alt}</span>
  },
}

export function HugoContent({ source }: { source: string }) {
  // Keep the Markdown as the source of truth. Convert Hugo's inline breaks
  // to Markdown hard breaks so the renderer never has to enable raw HTML.
  const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '').replace(/<br>[ \t]*\r?\n/g, '  \n')
  const sections = body.trim().split(/^##[ \t]+/m).filter(Boolean)

  return sections.map(section => {
    const [heading, ...lines] = section.split(/\r?\n/)
    const title = heading.trim()
    const id = title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
    const markdown = lines.join('\n').trim().replace(/\n---$/, '').trimEnd()
    return <article id={id} key={id} tabIndex={-1} className="border-b border-line py-7 target:border-ink">
      <h2 className="font-display text-[clamp(1.6rem,4vw,2.1rem)] leading-tight tracking-[-.025em]">{title}</h2>
      <div className="text-base leading-[1.7] text-muted">
        <Markdown components={components} remarkPlugins={[remarkGfm]} skipHtml>{markdown}</Markdown>
      </div>
    </article>
  })
}
