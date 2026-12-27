import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { img, stock } from './data'
const P = ({ src, className }) => (
  <img
    src={src}
    alt=""
    className={className}
    onError={(e) => {
      e.currentTarget.onerror = null
      e.currentTarget.src = img.a
    }}
  />
)
const box = 'reveal scroll-mt-28 mx-auto max-w-7xl px-5 py-24'
const Head = ({ t, s }) => (
  <div className="mb-14 grid gap-4 md:grid-cols-2 md:items-end">
    <h2 className="text-5xl font-semibold leading-none tracking-tight md:text-7xl">
      {t}
    </h2>
    <p className="max-w-md text-lg text-slate-600 md:justify-self-end">{s}</p>
  </div>
)

export function Hero() {
  const words = ['builders.', 'coders.', 'inventors.', 'thinkers.']
  const [n, setN] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const t = setInterval(() => setN((x) => x + 1), 2200)
    return () => clearInterval(t)
  }, [])
  const In = ({ p, d }) => (
    <P
      src={p}
      className={`float mx-2 inline-block h-[.8em] w-[1.3em] rounded-2xl object-cover align-middle shadow-xl ${d}`}
    />
  )
  return (
    <section className="m-hero relative -mt-20 overflow-hidden pt-36 text-center">
      <div aria-hidden className="ribs" />
      <div className="relative px-5">
        <h1 className="mx-auto max-w-6xl text-5xl font-semibold leading-[1.1] tracking-tight md:text-8xl">
          {'Turning students'.split(' ').map((w, i) => (
            <span
              key={i}
              className="word"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {w}&nbsp;
            </span>
          ))}
          <In p={stock.kids} d="-rotate-6" />{' '}
          {'into'.split(' ').map((w, i) => (
            <span
              key={i}
              className="word"
              style={{ animationDelay: `${0.16 + i * 0.08}s` }}
            >
              {w}&nbsp;
            </span>
          ))}
          <In p={stock.robot} d="rotate-6" />{' '}
          {'confident'.split(' ').map((w, i) => (
            <span
              key={i}
              className="word"
              style={{ animationDelay: `${0.24 + i * 0.08}s` }}
            >
              {w}&nbsp;
            </span>
          ))}
          <span
            key={n}
            className="word text-accent"
            style={{ animationDelay: n ? '0s' : '.32s' }}
          >
            {words[n % 4]}
          </span>
        </h1>
        <p className="rise mx-auto my-8 max-w-2xl text-xl text-slate-600 [animation-delay:.2s]">
          Robotics and STEM education for grades 1 to 12: school innovation
          labs, grade-wise books, mentor-led training and real student projects.
        </p>
        <div className="rise flex flex-wrap justify-center gap-3 [animation-delay:.35s]">
          <Link
            to="/contact"
            className="rounded-full bg-brand px-8 py-4 font-semibold text-white transition hover:scale-105"
          >
            Book a free demo ↗
          </Link>
          <Link
            to="/projects"
            className="rounded-full border bg-white px-8 py-4 font-semibold transition hover:scale-105"
          >
            See student projects
          </Link>
        </div>
      </div>
      <p className="hand mt-10 -rotate-3 text-3xl">Follow the builds ↓</p>
      <div className="relative overflow-hidden pb-16">
        <div className="marquee flex w-max gap-6 py-6 [--g:.75rem]">
          {[0, 1].flatMap((c) =>
            [
              [stock.kids, 'School labs'],
              [stock.circuit, 'Electronics'],
              [stock.robot, 'Robotics'],
              [stock.code, 'Coding'],
              [stock.team, 'Teamwork'],
              [stock.student, 'Learning'],
            ].map(([p, t], i) => (
              <Link
                to="/programs"
                key={c + t}
                className={`relative block h-72 w-56 shrink-0 overflow-hidden rounded-3xl border-4 border-white shadow-2xl transition duration-500 hover:scale-110 ${i % 2 ? 'rotate-3 translate-y-4' : '-rotate-3'}`}
              >
                <P src={p} className="size-full object-cover" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1 font-semibold">
                  {t}
                </span>
              </Link>
            )),
          )}
        </div>
      </div>
    </section>
  )
}

export function Programs() {
  return (
    <section id="programs" className={box}>
      <Head
        t="Educational programs"
        s="Three connected parts: a space to build, a mentor to guide and a stage to present."
      />
      <div className="m-swipe stag grid gap-5 lg:grid-cols-3">
        {[
          [
            'School innovation lab',
            stock.circuit,
            'A dedicated space for demonstrations, guided activities and project work.',
            [
              'Robotics models and electronics',
              'Activity kits and learning resources',
              'Worktables and safety review',
              'Free facilities under agreed school terms',
            ],
          ],
          [
            'Mentor-led training',
            stock.kids,
            'Trainers explain ideas simply, show how they work and support every build.',
            [
              'Concept-based instruction',
              'Practical demonstrations',
              'Guided project development',
              'Regular feedback',
            ],
          ],
          [
            'Exhibitions and events',
            stock.team,
            'Students present what they made and explain the problem it solves.',
            [
              'Project planning',
              'Student presentations',
              'Robo Spark exhibition',
              'STEM marathons and camps',
            ],
          ],
        ].map(([t, p, d, l], i) => (
          <article
            key={t}
            className="group flex flex-col rounded-[2rem] border bg-white p-3 shadow-xl transition duration-500 hover:-translate-y-3 hover:bg-ink hover:text-white"
          >
            <div className="h-56 overflow-hidden rounded-3xl">
              <P
                src={p}
                className="size-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-3xl font-semibold">{t}</h3>
              <p className="my-4 opacity-70">{d}</p>
              <ul>
                {l.map((x) => (
                  <li key={x} className="border-t border-current/15 py-3">
                    ✓ {x}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Materials() {
  return (
    <section id="learning-materials" className={box}>
      <Head
        t="Academic learning materials"
        s="Books and resources that connect what students read with what they build."
      />
      <div className="m-materials stag grid gap-4 md:grid-cols-3">
        {[
          [
            'Grade-wise books',
            'Material matched to each class level.',
            'bg-brand text-white md:col-span-2',
          ],
          [
            'Illustrated concepts',
            'Chapters explained with clear visuals.',
            'bg-tint',
          ],
          [
            'Electronics fundamentals',
            'Robotics and circuit basics before the first build.',
            'bg-tint',
          ],
          [
            'Practical experiments',
            'Activities that let students test an idea.',
            'bg-tint',
          ],
          ['Chapter exercises', 'Practice after each topic.', 'bg-mist'],
          [
            'Knowledge assessments',
            'Checks that show what each student understands.',
            'bg-ink text-white md:col-span-3',
          ],
        ].map(([t, d, c], i) => (
          <article
            key={t}
            className={`${c} flex min-h-56 flex-col justify-between rounded-[2rem] p-8 transition duration-300 hover:scale-[1.02]`}
          >
            <b className="text-6xl font-light opacity-40">0{i + 1}</b>
            <div>
              <h3 className="text-3xl font-semibold">{t}</h3>
              <p className="mt-2 opacity-75">{d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const builds = [
  [
    'Obstacle avoiding robot',
    stock.robot,
    'Steers around anything in its path.',
    [
      'Ultrasonic sensor measures distance',
      'Robot decides whether to turn',
      'Motors change direction',
    ],
  ],
  [
    'Smart dustbin',
    stock.student,
    'A lid that opens without touch.',
    [
      'Sensor detects someone nearby',
      'Controller receives the signal',
      'Lid opens automatically',
    ],
  ],
  [
    'Water level indicator',
    stock.circuit,
    'Shows how full a tank is.',
    [
      'Ultrasonic sensor reads the level',
      'Display shows the reading',
      'LED and buzzer give alerts',
    ],
  ],
  [
    'Line following robot',
    stock.code,
    'Follows a path drawn on the floor.',
    [
      'Sensors read a dark line',
      'Controller compares readings',
      'Motors keep it on the path',
    ],
  ],
  [
    'Fire fighting robot',
    stock.kids,
    'Finds a fire and puts it out.',
    [
      'Robot detects the fire',
      'It moves towards the source',
      'It sprays water',
    ],
  ],
]
export function Projects() {
  return (
    <section id="projects" className={box}>
      <Head
        t="Practical robotics projects"
        s="Each build teaches a simple loop: sense, decide and act."
      />
      <div className="space-y-8">
        {builds.map(([t, p, d, s], i) => (
          <article
            key={t}
            className={`m-build sticky grid gap-6 rounded-[2rem] border p-6 shadow-2xl md:grid-cols-[1fr_1fr_18rem] ${['bg-white', 'bg-tint', 'bg-ink text-white', 'bg-white', 'bg-brand text-white'][i]} ${i % 2 ? 'md:rotate-1' : 'md:-rotate-1'}`}
            style={{ top: 100 + i * 14 }}
          >
            <div>
              <h3 className="text-4xl font-semibold">
                0{i + 1} {t}
              </h3>
              <p className="mt-4 text-lg">{d}</p>
            </div>
            <ol className="space-y-3">
              {s.map((x, k) => (
                <li key={x} className="rounded-2xl bg-white/80 p-3 text-ink">
                  <b>{['Sense', 'Decide', 'Act'][k]}: </b>
                  {x}
                </li>
              ))}
            </ol>
            <P src={p} className="h-52 w-full rounded-2xl object-cover" />
          </article>
        ))}
      </div>
    </section>
  )
}

export function Explorer() {
  const all = [
    ['Security toll gate', 'Controls who passes through a gate.'],
    ['Fire-safe house', 'A home model built around fire safety.'],
    ['Smart stick', 'Assists people who are visually impaired.'],
    ['Automatic street light', 'Lighting that switches on by itself.'],
    ['Solar tracking system', 'A panel that follows the sun.'],
    ['Auto irrigation', 'Waters plants automatically.'],
    ['Auto car parking', 'A model for organised parking.'],
    ['Vehicle barrier', 'A barrier that manages vehicle entry.'],
  ]
  const [i, setI] = useState(0)
  return (
    <section className="reveal mx-3 rounded-[2.5rem] bg-ink px-5 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-5xl font-semibold md:text-7xl">
          Explore what students build
        </h2>
        <div className="m-explore grid gap-8 lg:grid-cols-2">
          <div className="m-chips stag grid gap-3 sm:grid-cols-2">
            {all.map(([t], k) => (
              <button
                key={t}
                aria-pressed={i === k}
                onMouseEnter={() => setI(k)}
                onClick={() => setI(k)}
                className={`rounded-2xl border border-white/15 p-6 text-left text-xl transition-all duration-300 ${i === k ? 'scale-105 bg-white text-ink' : 'hover:bg-white/10'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div
            key={i}
            className="rise flex min-h-96 flex-col justify-end rounded-3xl bg-brand p-10"
          >
            <b className="text-8xl font-light opacity-40">0{i + 1}</b>
            <h3 className="text-5xl font-semibold">{all[i][0]}</h3>
            <p className="mt-4 text-xl">{all[i][1]}</p>
            <p className="mt-6 text-sm opacity-80">
              Part of the student showcase for classes 5 to 12.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const all = {
    Partnership: [
      [
        'How do we start?',
        'Begin with MoU and planning: grades, class size, costs and timetable. Then the lab is set up and mentor-led training starts.',
      ],
      [
        'Is the lab really free?',
        'Lab facilities are provided free of cost to schools, subject to agreed school terms. Confirm them in the MoU.',
      ],
      [
        'What if we lack a dedicated room?',
        'Ask about rotating equipment modules, which suit shared classrooms.',
      ],
      [
        'Which areas do you serve?',
        'Dhule, Shahada, Shirpur, Nandurbar, Jalgaon and Parola.',
      ],
    ],
    Learning: [
      [
        'Which grades can join?',
        'Hands-on learning is designed for grades 1 to 12.',
      ],
      [
        'How is a session taught?',
        'Introduction, demonstration, exploration, practical work and evaluation.',
      ],
      [
        'What material do students get?',
        'Grade-wise books with illustrated concepts, activities and chapter exercises.',
      ],
      [
        'How is progress checked?',
        'Through questions, discussions, activities and assessments.',
      ],
    ],
    Company: [
      [
        'Who runs IDoSTEM?',
        'It is an initiative of NCEIR Innovation Tech Private Limited.',
      ],
      [
        'Are you a recognised startup?',
        'Yes, by DPIIT, certificate DIPP291516.',
      ],
      [
        'Is this a government affiliation?',
        'No. Curriculum references only describe the teaching approach.',
      ],
    ],
  }
  const [tab, setTab] = useState('Partnership')
  return (
    <section className={box}>
      <Head
        t="Questions schools ask"
        s="Clear answers for principals, teachers and parents."
      />
      <div className="mb-8 flex flex-wrap gap-2">
        {Object.keys(all).map((k) => (
          <button
            key={k}
            aria-pressed={k === tab}
            onClick={() => setTab(k)}
            className={`rounded-full px-7 py-3 font-semibold transition ${k === tab ? 'bg-brand text-white' : 'bg-mist hover:bg-tint'}`}
          >
            {k}
          </button>
        ))}
      </div>
      <div key={tab} className="rise grid items-start gap-4 md:grid-cols-2">
        {all[tab].map(([q, a]) => (
          <details
            key={q}
            className="group rounded-3xl border p-7 shadow-sm open:bg-mist"
          >
            <summary className="flex cursor-pointer justify-between gap-4 text-xl font-semibold">
              {q}
              <span className="transition group-open:rotate-45">＋</span>
            </summary>
            <p className="rise mt-4 text-slate-600">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
