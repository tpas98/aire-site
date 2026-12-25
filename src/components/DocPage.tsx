import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import Navbar from './Navbar'
import SaleBanner from './SaleBanner'
import { Footer } from './CTAFooter'

type El = ReactElement<{ children?: ReactNode; id?: string }>
type Entry = { id: string; label: string }

const isEl = (n: ReactNode): n is El => isValidElement(n)
const textOf = (n: ReactNode): string =>
  Array.isArray(n) ? n.map(textOf).join('') : isEl(n) ? textOf(n.props.children) : typeof n === 'string' || typeof n === 'number' ? String(n) : ''
const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Gives every <section> an id from its heading, and collects them for the list beside the text. */
function outline(node: ReactNode, toc: Entry[]): ReactNode {
  return Children.map(node, (child) => {
    if (!isEl(child)) return child
    if (child.type === 'div') return cloneElement(child, {}, outline(child.props.children, toc))
    if (child.type !== 'section') return child
    const h2 = Children.toArray(child.props.children).find((c) => isEl(c) && c.type === 'h2')
    if (!h2) return child
    const label = textOf(h2)
    const id = child.props.id ?? slug(label)
    toc.push({ id, label })
    return cloneElement(child, { id })
  })
}

/**
 * Shell for the reading pages (FAQ, ingredients, science, about, policies), in
 * the same dark still-water look as the shop's: title and an "On this page"
 * list on the left, the text beside it. Text styles come from `.doc` in globals.css.
 */
export default function DocPage({ title, sub, note, children }: { title: ReactNode; sub: ReactNode; note?: ReactNode; children: ReactNode }) {
  const toc: Entry[] = []
  const body = outline(children, toc)
  return (
    <>
      <SaleBanner />
      <Navbar />
      <main className="relative isolate bg-ink text-white">
        <div aria-hidden="true" className="doc-water absolute inset-x-0 top-0 -z-10" />
        <div className="edge grid gap-10 pb-16 pt-[128px] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-[5vw] md:pb-[6vw] md:pt-[136px]">
          <div className="md:sticky md:top-[112px] md:max-h-[calc(100vh-128px)] md:self-start md:overflow-y-auto md:[scrollbar-width:none]">
            <h1 className="h-section">{title}</h1>
            <p className="body-lg mt-4 max-w-[26em] text-white/80">{sub}</p>
            {toc.length > 3 && (
              <nav aria-label="On this page" className="mt-8 hidden border-t border-white/15 pt-5 md:block">
                <ul className={toc.length > 12 ? 'space-y-1' : 'space-y-2'}>
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className={`text-white/75 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline ${toc.length > 12 ? 'text-[0.95rem]' : 'text-[1.0625rem]'}`}>{t.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
          <div className="doc">
            {body}
            {note && <p className="mt-12 border-t border-white/15 pt-6 text-[0.95rem] leading-relaxed text-white/75">{note}</p>}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
