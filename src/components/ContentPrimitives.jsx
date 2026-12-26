import { Link } from 'react-router-dom'
import { img } from '../data'

export function Picture({ src, className }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={className}
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = img.a
      }}
    />
  )
}

export function ButtonLink({ to = '/contact', children, light = false }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold shadow-lg transition hover:-translate-y-1 ${
        light ? 'bg-white text-ink' : 'bg-brand text-white hover:bg-brand-dark'
      }`}
    >
      {children} <span aria-hidden="true">↗</span>
    </Link>
  )
}

export function ContentSection({ id, title, text, children }) {
  return (
    <section
      id={id}
      className="reveal scroll-mt-28 mx-auto max-w-7xl px-5 py-20"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          {title}
        </h2>
        {text && <p className="mt-4 text-slate-600">{text}</p>}
      </div>
      {children}
    </section>
  )
}
