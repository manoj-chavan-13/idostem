import { menu } from './data'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
const Col = ({ t, l }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className="m-col" data-open={open || undefined}>
      <h3 className="mb-4 text-sm">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {t}
        </button>
      </h3>
      <ul className="space-y-3 text-sm text-slate-500">
        {l.map(([n, h]) => (
          <li key={n}>
            <Link to={h} className="transition hover:text-brand">
              {n}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
const tiles = [
  ['left-[7%] top-12 -rotate-6', 'M5 9h14v10H5zM12 9V5M9 14h.01M15 14h.01'],
  [
    'right-[7%] top-14 rotate-6',
    'M9 18h6M10 21h4M12 3a6 6 0 00-3 11v1h6v-1a6 6 0 00-3-11z',
  ],
  ['left-[10%] bottom-14 rotate-6', 'M8 7l-5 5 5 5M16 7l5 5-5 5'],
  [
    'right-[10%] bottom-14 -rotate-6',
    'M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5',
  ],
]
export default function Footer() {
  return (
    <footer className="m-footer bg-white text-ink">
      <div className="mx-auto max-w-7xl px-5 pt-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top,#3b73f0,#1f4fd6_45%,#0f1b33)] px-6 py-20 text-center text-white shadow-2xl shadow-brand/30">
          <i
            aria-hidden
            className="absolute -left-24 -top-24 size-80 rounded-full border-[3rem] border-white/5"
          />
          <i
            aria-hidden
            className="absolute -bottom-32 -right-20 size-96 rounded-full border-[3.5rem] border-white/5"
          />
          {tiles.map(([pos, d]) => (
            <span
              key={d}
              aria-hidden
              className={`float absolute hidden size-16 place-items-center rounded-2xl bg-white shadow-xl md:grid ${pos}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-8"
                fill="none"
                stroke="#1f4fd6"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={d} />
              </svg>
            </span>
          ))}
          <div className="relative">
            <p className="mx-auto w-fit rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm">
              For grades 1 to 12
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-4xl md:text-6xl">
              Bring a robotics lab to your school
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-white/80">
              Start with a demo. We plan grades, class size, costs and timetable
              with your team.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-2xl bg-white px-8 py-4 font-bold text-ink shadow-xl transition hover:-translate-y-1"
            >
              Book a free demo
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b py-10">
          <Logo className="text-3xl" />
          <p className="text-sm text-slate-500">
            Robotics and STEM education for schools
          </p>
        </div>
        <div className="m-foot grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <h3 className="mb-4 text-sm">Reach out to us</h3>
            <a
              href="tel:+919130918799"
              className="flex max-w-xs items-center gap-4 rounded-2xl border border-brand/15 bg-tint p-4 transition hover:border-brand"
            >
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-full bg-brand text-xl text-white"
              >
                ✆
              </span>
              <span>
                <b className="block">+91 91309 18799</b>
                <span className="text-xs text-slate-500">
                  Call our school team
                </span>
              </span>
            </a>
            <a
              href="mailto:info@idostem.com"
              className="mt-4 block font-semibold hover:text-brand"
            >
              info@idostem.com
            </a>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              218 Near Shree Swami Samarth Mandir, Nandarkheda, Shahada,
              Nandurbar 425422
            </p>
          </div>
          <Col t="Programs" l={menu[0][1].map(([n, h]) => [n, '/' + h])} />
          <Col t="For schools" l={menu[1][1].map(([n, h]) => [n, '/' + h])} />
          <Col
            t="Company"
            l={[
              ['Events', '/events'],
              ['Careers', '/careers'],
              ['Contact', '/contact'],
            ]}
          />
        </div>
        <p
          aria-hidden
          className="select-none bg-gradient-to-b from-brand/15 to-transparent bg-clip-text text-center font-logo text-[13vw] font-bold leading-[.85] tracking-tighter text-transparent xl:text-[10.5rem]"
        >
          IDoSTEM
        </p>
        <div className="flex flex-wrap justify-between gap-4 border-t py-6 text-xs text-slate-500">
          <p>
            An initiative of NCEIR Innovation Tech Private Limited. CIN
            U85490MR2026PTC474134
          </p>
          <a href="https://idostem.com/privacy/" className="hover:text-brand">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
