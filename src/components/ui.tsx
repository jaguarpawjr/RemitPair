import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

const BUTTON = 'inline-flex min-h-12 items-center justify-center rounded-lg px-6 font-bold'
const PRIMARY = `${BUTTON} bg-navy text-white hover:bg-navy-soft disabled:bg-control`

export function Button({ children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...rest} className={`${PRIMARY} ${rest.className ?? ''}`}>{children}</button>
}

export function ButtonLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className={PRIMARY}>{children}</Link>
}

export type Tone = 'neutral' | 'good' | 'warn' | 'bad'
const TONES: Record<Tone, string> = {
  neutral: 'bg-info text-navy',
  good: 'bg-good-tint text-good',
  warn: 'bg-warn-tint text-warn',
  bad: 'bg-bad-tint text-bad',
}

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-block rounded px-2 py-0.5 text-[13px] font-bold ${TONES[tone]}`}>{children}</span>
}

export function Notice({ tone = 'neutral', title, children }: { tone?: Tone; title: string; children?: ReactNode }) {
  return (
    <div className={`rounded-lg px-4 py-3 text-[15px] leading-relaxed ${TONES[tone]}`}>
      <p className="font-bold">{title}</p>
      {children && <div className="text-navy">{children}</div>}
    </div>
  )
}

/** Radio buttons drawn as adjoining options. */
export function Choice<T extends string>({ legend, name, options, value, onChange }: {
  legend: string
  name: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[15px] font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-11 items-center rounded-lg border border-control bg-white px-3.5 text-[15px] font-semibold hover:border-navy has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-less"
          >
            <input
              type="radio" name={name} value={o.value} checked={o.value === value}
              onChange={() => onChange(o.value)} className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function InfoTip({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLSpanElement>(null)
  const id = useId()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])
  return (
    <span ref={box} className="relative inline-block align-middle">
      <button
        type="button" aria-label={`About ${label}`} aria-expanded={open} aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="ml-1 grid size-6 place-items-center rounded-full text-support hover:bg-info hover:text-navy"
      >
        <span aria-hidden="true" className="grid size-4 place-items-center rounded-full border border-current text-[11px] leading-none font-bold">?</span>
      </button>
      <span
        id={id} role="note" hidden={!open}
        className="absolute top-7 -left-16 z-30 w-60 rounded-lg bg-navy p-3 text-left text-sm leading-relaxed font-medium text-white shadow-lg sm:left-0"
      >
        {children}
      </span>
    </span>
  )
}

export function ExternalLink({ href, children, button }: { href: string; children: ReactNode; button?: boolean }) {
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      className={button ? `${BUTTON} w-full border-2 border-navy bg-white hover:bg-info sm:w-auto` : 'link'}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
