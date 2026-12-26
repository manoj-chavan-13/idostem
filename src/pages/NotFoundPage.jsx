import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <p className="font-semibold text-brand">404</p>
      <h1 className="mt-3 text-5xl">Page not found</h1>
      <p className="mt-4 text-slate-600">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white"
      >
        Return home
      </Link>
    </section>
  )
}
