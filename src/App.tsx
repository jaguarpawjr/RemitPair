import { useEffect, useRef } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ButtonLink } from './components/ui'
import Examples from './pages/Examples'
import Landing from './pages/Landing'
import Methodology from './pages/Methodology'
import Results from './pages/Results'
import Setup from './pages/Setup'

const NAV = [
  { to: '/setup', label: 'Compare' },
  { to: '/examples', label: 'Worked examples' },
  { to: '/methodology', label: 'How we compare' },
]

export default function App() {
  const { pathname, hash } = useLocation()
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    // After navigation, start at the top and let screen readers begin at the new page.
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="absolute -top-20 left-4 z-50 rounded-lg bg-white px-4 py-3 font-semibold focus:top-4">
        Skip to content
      </a>
      <header className="on-navy bg-navy text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-2">
          <Link to="/" className="flex min-h-11 items-center gap-2.5 text-lg font-extrabold tracking-tight">
            <svg viewBox="0 0 20 16" className="h-4 w-5" aria-hidden="true">
              <rect width="13" height="6" rx="3" fill="#fff" />
              <rect y="10" width="20" height="6" rx="3" fill="#34D399" />
            </svg>
            RemitPair
          </Link>
          <nav aria-label="Main" className="-mx-2 flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `flex min-h-11 items-center px-2 text-sm font-semibold underline-offset-8 hover:underline sm:px-3 sm:text-[15px] ${isActive ? 'underline decoration-2' : 'text-white/85'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/results" element={<Results />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-line bg-white">
        <div className="wrap py-8 text-sm leading-relaxed text-support">
          <p className="max-w-3xl">
            RemitPair is a prototype. It does not send money, is not connected to any provider, and shows quotes recorded
            on 27 December 2026. It is information, not financial advice. Provider names belong to their owners, who have
            not endorsed it.
          </p>
        </div>
      </footer>
    </div>
  )
}

function NotFound() {
  return (
    <div className="wrap py-20">
      <title>Page not found | RemitPair</title>
      <h1 className="text-3xl">This page does not exist</h1>
      <p className="mt-3 text-support">The address may be mistyped or out of date.</p>
      <div className="mt-6">
        <ButtonLink to="/setup">Compare transfers</ButtonLink>
      </div>
    </div>
  )
}
