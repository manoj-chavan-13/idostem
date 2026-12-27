import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { menu } from '../data'
import Logo from '../Logo'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const [group, setGroup] = useState(null)

  useEffect(() => {
    const lock = isOpen && matchMedia('(max-width: 767px)').matches
    document.documentElement.classList.toggle('menu-open', lock)
    if (!isOpen) setGroup(null)
  }, [isOpen])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const secondaryNavClass = isScrolled ? 'xl:invisible xl:opacity-0' : ''
  const itemClass =
    'block rounded-full px-3 py-2 transition hover:bg-mist hover:text-ink'
  const navLink = ([label, path]) => (
    <NavLink
      key={path}
      to={path}
      end
      className={({ isActive }) => `${itemClass} ${isActive ? 'text-ink' : ''}`}
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className="m-header sticky top-0 z-50"
      onClick={(event) => {
        if (event.target.closest('a')) setIsOpen(false)
      }}
    >
      <div className="relative mx-auto flex h-20 max-w-[88rem] items-center justify-between gap-4 px-5">
        <Link
          to="/"
          aria-label="IDoSTEM home"
          className={`rounded-full px-3 py-2 transition-all ${
            isScrolled ? 'max-xl:bg-white max-xl:shadow-lg' : ''
          } ${secondaryNavClass}`}
        >
          <Logo />
        </Link>

        <button
          type="button"
          className="m-toggle rounded-full border bg-white px-5 py-2 text-sm font-semibold xl:hidden"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>

        <div
          id="primary-navigation"
          className={`${
            isOpen ? 'flex' : 'hidden'
          } m-menu absolute inset-x-0 top-full max-h-[75vh] flex-col overflow-y-auto border-b bg-white p-5 text-sm font-semibold text-ink/60 xl:static xl:flex xl:flex-1 xl:flex-row xl:items-center xl:justify-between xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}
        >
          <nav
            aria-label="Primary navigation"
            className="flex flex-col gap-1 xl:mx-auto xl:flex-row xl:items-center xl:rounded-full xl:border xl:bg-white xl:p-1.5 xl:shadow-lg xl:shadow-ink/10"
          >
            {navLink(['Home', '/'])}
            {menu.map(([label, items]) => (
              <div key={label} className="group relative">
                <button
                  type="button"
                  className={`${itemClass} flex items-center gap-2`}
                  aria-expanded={group === label}
                  onClick={() => setGroup(group === label ? null : label)}
                >
                  {label}
                  <i className="mb-1 size-1.5 rotate-45 border-b-2 border-r-2 border-current" />
                </button>
                <div
                  data-open={group === label || undefined}
                  className="m-sub xl:invisible xl:absolute xl:left-0 xl:top-full xl:pt-3 xl:opacity-0 xl:transition-all xl:group-hover:visible xl:group-hover:opacity-100 xl:group-focus-within:visible xl:group-focus-within:opacity-100">
                  <div className="xl:w-72 xl:rounded-2xl xl:border xl:bg-white xl:p-2 xl:shadow-xl xl:shadow-ink/10">
                    {items.map(([itemLabel, path]) => (
                      <Link
                        key={path}
                        to={`/${path}`}
                        className="block rounded-xl px-4 py-2.5 transition hover:bg-mist hover:text-brand"
                      >
                        {itemLabel}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {navLink(['Events', '/events'])}
            {navLink(['Contact', '/contact'])}
            <Link
              to="/contact"
              className="rounded-full bg-ink px-5 py-2.5 text-center text-white shadow-md transition hover:bg-brand xl:ml-4"
            >
              Book a demo
            </Link>
          </nav>

          <div className="m-contact">
            <a href="tel:+919130918799">+91 91309 18799</a>
            <a href="mailto:info@idostem.com">info@idostem.com</a>
          </div>

          <div
            className={`m-secondary flex flex-col gap-1 transition-all xl:flex-row ${secondaryNavClass}`}
          >
            {navLink(['Careers', '/careers'])}
            <a href="https://idostem.com/portal/" className={itemClass}>
              Sign in
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
