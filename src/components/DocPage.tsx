import Navbar from './Navbar'
import SaleBanner from './SaleBanner'
import { Footer } from './CTAFooter'

/**
 * Shell for the reading pages (FAQ, ingredients, science, about, policies):
 * the site's own navbar and footer, the title on the left and the text beside
 * it on desktop. Type sizes and link styles come from `.doc` in globals.css.
 */
export default function DocPage({ title, sub, note, children }: { title: React.ReactNode; sub: React.ReactNode; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <SaleBanner />
      <Navbar />
      <main className="edge grid gap-10 bg-white pb-16 pt-[128px] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-[5vw] md:pb-[6vw] md:pt-[136px]">
        <header className="md:sticky md:top-[136px] md:self-start">
          <h1 className="h-section text-navy">{title}</h1>
          <p className="body-lg mt-4 max-w-[26em] text-navy-mid">{sub}</p>
        </header>
        <div className="doc">
          {children}
          {note && <p className="mt-12 border-t border-navy/15 pt-6 text-[0.95rem] leading-relaxed text-navy-mid">{note}</p>}
        </div>
      </main>
      <Footer />
    </>
  )
}
