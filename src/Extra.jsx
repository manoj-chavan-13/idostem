import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { img, stock, projects } from './data'
const P = ({ src, className }) => (
  <img
    src={src}
    alt=""
    loading="lazy"
    className={className}
    onError={(e) => {
      e.currentTarget.onerror = null
      e.currentTarget.src = img.a
    }}
  />
)
const Head = ({ t, s }) => (
  <div className="mx-auto mb-12 max-w-2xl text-center">
    <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">{t}</h2>
    {s && <p className="mt-4 text-slate-600">{s}</p>}
  </div>
)
const box = 'reveal mx-auto max-w-7xl px-5 py-20'

export function Progress() {
  const bar = useRef()
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      bar.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <div
      ref={bar}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left scale-x-0 bg-accent"
    />
  )
}

export function Statement() {
  const In = ({ p }) => (
    <P
      src={p}
      className="float mx-2 inline-block h-[.9em] w-[1.5em] -rotate-6 rounded-xl object-cover align-middle shadow-xl"
    />
  )
  return (
    <section className={box + ' text-center'}>
      <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-7xl">
        A school partner <In p={stock.kids} /> that turns lessons{' '}
        <In p={stock.robot} /> into working <In p={stock.circuit} /> models
      </h2>
    </section>
  )
}

export function Explorer() {
  const [i, setI] = useState(0)
  const pics = [
    stock.robot,
    stock.student,
    stock.circuit,
    stock.code,
    stock.kids,
    stock.team,
  ]
  return (
    <section className={box}>
      <Head
        t="Explore what students build"
        s="Choose a project to see how it works."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="grid gap-2">
          {projects.map(([t], k) => (
            <button
              key={t}
              aria-pressed={i === k}
              onClick={() => setI(k)}
              className={`flex justify-between rounded-2xl p-5 text-left text-lg font-bold transition-all duration-300 ${i === k ? 'translate-x-3 bg-ink text-white' : 'bg-mist hover:bg-tint'}`}
            >
              {t}
              <span>↗</span>
            </button>
          ))}
        </div>
        <div
          key={i}
          className="rise relative min-h-96 overflow-hidden rounded-3xl"
        >
          <P src={pics[i]} className="drift absolute size-full object-cover" />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/90 p-6 backdrop-blur">
            <h3 className="text-2xl font-bold">{projects[i][0]}</h3>
            <p>{projects[i][1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Film() {
  const list = [img.a, stock.team, img.c, stock.code, img.arm, stock.kids]
  return (
    <div className="overflow-hidden py-10">
      <div className="marquee flex w-max gap-4 [--g:.5rem]">
        {[...list, ...list].map((p, i) => (
          <P
            key={i}
            src={p}
            className={`h-56 w-80 shrink-0 rounded-3xl object-cover ${i % 2 ? 'rotate-2' : '-rotate-2'}`}
          />
        ))}
      </div>
    </div>
  )
}

export function Compare() {
  return (
    <section className={box}>
      <Head
        t="Choose your school model"
        s="Costs and terms are agreed with each school in the MoU."
      />
      <div className="grid gap-3 rounded-[2rem] bg-mist p-3 md:grid-cols-3">
        {[
          [
            'Zero-investment partnership',
            'Starting a lab',
            'Lab setup under agreed school terms',
            ['Robotics models', 'Electronic kits', 'Guided activities'],
            'bg-white',
          ],
          [
            'Rotating equipment modules',
            'Shared classrooms',
            'A different kit for each project cycle',
            [
              'New kit every cycle',
              'Project-based sessions',
              'Works without a fixed room',
            ],
            'bg-gradient-to-b from-brand/30 to-white shadow-2xl md:-translate-y-6',
          ],
          [
            'In-house mentor',
            'Regular classes',
            'Guided sessions on your campus',
            ['Demonstrations', 'Step-by-step support', 'Progress feedback'],
            'bg-white',
          ],
        ].map(([t, f, d, l, c]) => (
          <article
            key={t}
            className={`${c} flex flex-col rounded-3xl p-8 transition duration-300 hover:shadow-2xl`}
          >
            <span className="w-fit rounded-full bg-tint px-3 py-1 text-sm font-bold">
              {f}
            </span>
            <h3 className="mt-5 text-2xl font-extrabold">{t}</h3>
            <p className="my-4 text-slate-600">{d}</p>
            <ul className="mb-8 space-y-2">
              {l.map((x) => (
                <li key={x}>✓ {x}</li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-auto rounded-full bg-ink py-3 text-center font-semibold text-white hover:bg-brand"
            >
              Enquire
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className={box}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Questions schools ask
          </h2>
          <p className="my-4 text-slate-600">
            Something else? Call +91 91309 18799.
          </p>
          <P src={img.g} className="h-72 w-full rounded-3xl object-cover" />
        </div>
        <div className="space-y-3">
          {[
            [
              'Which grades can join?',
              'Hands-on learning is designed for grades 1 to 12.',
            ],
            [
              'Is the lab really free?',
              'Lab facilities are provided free of cost to schools. Agreed school terms apply, so confirm them during MoU planning.',
            ],
            [
              'How do we start?',
              'Agree on grades, class size, costs and timetable, set up the lab, then begin mentor-led training.',
            ],
            [
              'What learning material do students get?',
              'Grade-wise books, concept chapters, practical activities and chapter exercises.',
            ],
            [
              'Which areas do you serve?',
              'Dhule, Shahada, Shirpur, Nandurbar, Jalgaon and Parola.',
            ],
            [
              'Is this a government affiliation?',
              'No. Curriculum references describe the teaching approach. DPIIT recognises the company as a startup.',
            ],
          ].map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl bg-mist p-5 open:bg-ink open:text-white"
            >
              <summary className="flex cursor-pointer justify-between font-bold">
                {q}
                <span className="transition group-open:rotate-45">＋</span>
              </summary>
              <p className="rise mt-3 text-sm">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
