import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { img, stock } from './data'
const P = ({ src, className }) => (
  <img
    src={src}
    alt="IDoSTEM"
    loading="lazy"
    className={className}
    onError={(e) => {
      e.currentTarget.onerror = null
      e.currentTarget.src = img.a
    }}
  />
)

export function Gallery() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [])
  const cols = [
    [[img.a, 'h-56']],
    [
      [img.b, 'h-64'],
      [img.c, 'h-40'],
    ],
    [
      [img.arm, 'h-60'],
      [img.d, 'h-60'],
    ],
    [[img.e, 'h-80']],
    [
      [img.f, 'h-44'],
      [img.g, 'h-96'],
    ],
  ]
  return (
    <section
      id="gallery"
      className="reveal scroll-mt-28 mx-auto max-w-7xl px-5 py-24"
    >
      <div className="relative">
        <div className="mb-10 lg:absolute lg:left-0 lg:top-0">
          <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Inside our labs.
            <br />
            Real learning.
          </h2>
          <p className="my-5 max-w-xs text-lg font-medium">
            Moments from robotics classrooms where students build and test.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:scale-105"
          >
            Visit a lab
          </Link>
        </div>
        <div className="stag grid grid-cols-2 items-end gap-3 lg:h-[46rem] lg:grid-cols-5">
          {cols.map((c, i) => (
            <div key={i} className="flex flex-col justify-end gap-3">
              {i === 3 && (
                <ul className="mb-4 hidden space-y-3 text-lg font-semibold lg:block">
                  {[
                    'Curious minds.',
                    'Real builds.',
                    'Guided practice.',
                    'Shared pride.',
                  ].map((t) => (
                    <li key={t}>↗ {t}</li>
                  ))}
                </ul>
              )}
              {c.map(([p, h]) => (
                <button
                  key={p}
                  onClick={() => setOpen(p)}
                  aria-label="Enlarge photo"
                  className={`${h} overflow-hidden rounded-2xl`}
                >
                  <P
                    src={p}
                    className="size-full object-cover grayscale transition duration-700 hover:scale-110 hover:grayscale-0"
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {open && (
        <div
          role="dialog"
          className="fixed inset-0 z-[90] grid place-items-center bg-black/90 p-6"
          onClick={() => setOpen(null)}
        >
          <P src={open} className="rise max-h-[85vh] max-w-full rounded-3xl" />
          <button
            autoFocus
            className="absolute right-6 top-6 rounded-full bg-white px-5 py-2 font-semibold"
          >
            Close
          </button>
        </div>
      )}
    </section>
  )
}

const models = [
  [
    'Zero-investment partnership',
    'Starting a lab',
    stock.circuit,
    'Lab setup, subject to agreed school terms.',
    [
      'Robotics models and electronics',
      'Activity kits',
      'Guided lab activities',
    ],
  ],
  [
    'Rotating equipment modules',
    'Shared classrooms',
    stock.robot,
    'A different kit for each project cycle.',
    [
      'Fresh equipment per cycle',
      'Project-based work',
      'Suited to shared rooms',
    ],
  ],
  [
    'In-house mentor',
    'Regular classes',
    stock.kids,
    'Guided sessions on your campus.',
    ['Live demonstrations', 'Step-by-step project support', 'Regular feedback'],
  ],
]
export function Compare() {
  const [s, setS] = useState(0)
  const [t, f, p, d, l] = models[s]
  return (
    <section
      id="school-model"
      className="reveal scroll-mt-20 mx-auto max-w-6xl px-5 py-24"
    >
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl">Choose your school model</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Three ways to bring robotics to your students. Costs and terms are
          agreed with each school in the MoU.
        </p>
      </div>
      <div className="m-tabs mt-10 grid border-b md:grid-cols-3">
        {models.map(([n, b], i) => (
          <button
            key={n}
            aria-pressed={i === s}
            onClick={() => setS(i)}
            className={`border-b-2 px-4 py-3 transition ${i === s ? 'border-brand text-ink' : 'border-transparent text-slate-500 hover:text-ink'}`}
          >
            <b className="block text-lg">{n}</b>
            <span className="text-sm">Best for {b.toLowerCase()}</span>
          </button>
        ))}
      </div>
      <div
        key={s}
        className="rise mt-6 grid overflow-hidden rounded-3xl border bg-white shadow-xl shadow-ink/5 lg:grid-cols-2"
      >
        <div className="p-8 md:p-12">
          <h3 className="text-2xl">{t}</h3>
          <p className="mt-2 text-slate-600">{d}</p>
          <ul className="my-8">
            {l.map((x) => (
              <li key={x} className="flex gap-3 border-t py-4">
                <span className="text-brand">✓</span>
                {x}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
          >
            Request this proposal
          </Link>
        </div>
        <div className="relative min-h-80">
          <P src={p} className="absolute size-full object-cover" />
        </div>
      </div>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {[
          ['MoU and planning', 'Grades, class size, costs and timetable.'],
          ['Lab setup', 'Worktables, test kits and safety review.'],
          ['Mentor-led training', 'Regular builds and an exhibition.'],
        ].map(([a, b], i) => (
          <li key={a} className="flex gap-4 border-t-2 border-ink pt-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-bold text-white">
              {i + 1}
            </span>
            <div>
              <b>{a}</b>
              <p className="text-sm text-slate-600">{b}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
