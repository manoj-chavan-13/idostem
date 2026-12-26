import { useState } from 'react'
const traces = [
  'M0 160H300L380 240H520',
  'M0 670H220L340 550H440',
  'M1440 140H1120L1020 240H920',
  'M1440 670H1180L1060 550H960',
  'M360 0V90L450 180V270',
  'M1080 800V710L990 620V540',
  'M0 400H180L220 440H340',
  'M1440 380H1270L1230 340H1100',
]
const ends = [
  [520, 240],
  [440, 550],
  [920, 240],
  [960, 550],
  [450, 270],
  [990, 540],
  [340, 440],
  [1100, 340],
]
export default function Intro() {
  const [done, setDone] = useState(false)
  const ready = () => {
    document.documentElement.dataset.ready = ''
  }
  if (done) return null
  return (
    <div
      className="intro-wrap intro fixed inset-0 z-[100] grid cursor-pointer place-items-center overflow-hidden bg-ink text-center text-white"
      onClick={() => {
        ready()
        setDone(true)
      }}
      onAnimationStart={(e) => e.target === e.currentTarget && ready()}
      onAnimationEnd={(e) => e.target === e.currentTarget && setDone(true)}
    >
      <div aria-hidden className="grid-bg absolute inset-0" />
      <i
        aria-hidden
        className="glow absolute size-[80vmax] rounded-full bg-[radial-gradient(circle,#1f4fd6bb,transparent_62%)]"
      />
      <svg
        aria-hidden
        className="absolute inset-0 size-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {traces.map((d, i) => (
          <g key={d} style={{ '--d': `${i * 0.09}s` }}>
            <path
              d={d}
              pathLength="1"
              className="trace"
              stroke="#6d93ee"
              strokeOpacity=".55"
              strokeWidth="1.5"
            />
            <circle
              cx={ends[i][0]}
              cy={ends[i][1]}
              r="5"
              fill="#f4511e"
              className="node"
            />
          </g>
        ))}
      </svg>
      <i
        aria-hidden
        className="ring absolute size-64 rounded-full border border-white/40"
      />
      {['Build.', 'Code.', 'Invent.'].map((w, i) => (
        <p
          aria-hidden
          key={w}
          className="flash absolute font-logo text-5xl font-bold md:text-9xl"
          style={{ animationDelay: `${0.3 + i * 0.55}s` }}
        >
          {w}
        </p>
      ))}
      <div className="relative px-4">
        <p
          aria-label="IDoSTEM"
          className="flex justify-center overflow-hidden py-3 font-logo text-5xl font-bold md:text-9xl"
        >
          {[...'IDoSTEM'].map((c, i) => (
            <span
              aria-hidden
              key={i}
              className="letter"
              style={{ animationDelay: `${2 + i * 0.07}s` }}
            >
              <span
                className={`shine ${i > 2 ? 'blue' : ''}`}
                style={{ animationDelay: `${2.8 + i * 0.06}s` }}
              >
                {c}
              </span>
            </span>
          ))}
        </p>
        <i
          aria-hidden
          className="bar mx-auto mt-5 block h-1 w-56 rounded bg-accent"
          style={{ animationDelay: '2.5s', animationDuration: '.9s' }}
        />
        <p className="flash-in mt-6 text-lg text-white/80 md:text-2xl">
          Turning students into confident builders
        </p>
      </div>
      <i
        aria-hidden
        className="progress absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-brand to-accent"
      />
      <button className="absolute bottom-8 right-8 rounded-full border border-white/25 px-5 py-2 text-sm text-white/70">
        Skip intro
      </button>
    </div>
  )
}
