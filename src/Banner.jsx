import { Link } from 'react-router-dom'

const art = {
  Programs:
    'M-60 0a60 60 0 10120 0a60 60 0 10-120 0M-22 0a22 22 0 1044 0a22 22 0 10-44 0M0-88V-60M0 60V88M-88 0H-60M60 0H88M-62-62L-42-42M42 42L62 62M62-62L42-42M-42 42L-62 62',
  Schools:
    'M-90 70H90M-70 70V-20L0-70L70-20V70M-18 70V25H18V70M-48 0h24v22h-24zM24 0h24v22H24zM0-70V-105H30L20-95L30-85H0',
  Journey:
    'M-55-30a55 55 0 10110 0a55 55 0 10-110 0M-30 16L-45 90L0 65L45 90L30 16M0-62L10-40L34-38L16-22L22 2L0-11L-22 2L-16-22L-34-38L-10-40Z',
  Contact:
    'M0 80C-40 30-60 0-60-25a60 60 0 11120 0C60 0 40 30 0 80ZM-22-25a22 22 0 1044 0a22 22 0 10-44 0M-100 95H100',
  Events:
    'M-80-55H80V80H-80zM-80-20H80M-45-80V-35M45-80V-35M-45 15h20M-10 15h20M25 15h20M-45 48h20M-10 48h20',
  Careers: 'M-85-30H85V70H-85zM-35-30V-62H35V-30M-85 15H85M-14 2h28v26h-28z',
}
export default function Banner({ crumb, word, title, text }) {
  return (
    <div className="m-banner px-3 md:px-5">
      <div className="relative flex min-h-[28rem] items-end overflow-hidden rounded-[2.5rem] bg-[linear-gradient(110deg,#0f1b33_10%,#173ca8_60%,#3b73f0)] text-white">
        <div aria-hidden className="grid-bg absolute inset-0" />
        <svg
          aria-hidden
          className="absolute inset-y-0 right-0 h-full w-full opacity-40 md:w-3/4 md:opacity-100"
          viewBox="0 0 900 480"
          preserveAspectRatio="xMaxYMid slice"
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g transform="translate(560 235)">
            <circle r="130" strokeOpacity=".3" />
            <circle r="185" strokeOpacity=".18" strokeDasharray="3 10" />
            <circle r="250" strokeOpacity=".1" />
            <path
              d={art[word]}
              strokeWidth="3"
              pathLength="1"
              className="trace"
            />
          </g>
          <g strokeOpacity=".35">
            <path d="M0 90H200L260 150H375M900 60H800L720 140H690M120 480V420L180 360H360L420 300M900 400H760L700 340" />
          </g>
          <g fill="#f4511e" stroke="none">
            {[
              [375, 150],
              [690, 140],
              [420, 300],
              [700, 340],
              [690, 235],
              [495, 123],
            ].map(([x, y]) => (
              <circle key={x + '-' + y} cx={x} cy={y} r="6" />
            ))}
          </g>
        </svg>
        <p
          aria-hidden
          className="absolute right-4 top-6 hidden rotate-180 font-logo text-7xl font-bold text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.35)] [writing-mode:vertical-rl] lg:block"
        >
          {word}
        </p>
        <div className="rise relative max-w-3xl px-7 pb-20 pt-16 md:px-16">
          <h1 className="text-4xl leading-tight md:text-7xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{text}</p>
        </div>
        <div className="m-crumb absolute bottom-0 right-10 flex gap-3 rounded-t-3xl bg-white px-8 py-4 text-sm text-ink before:absolute before:-left-6 before:bottom-0 before:size-6 before:bg-[radial-gradient(circle_at_0_0,transparent_1.5rem,#fff_1.5rem)] after:absolute after:-right-6 after:bottom-0 after:size-6 after:bg-[radial-gradient(circle_at_100%_0,transparent_1.5rem,#fff_1.5rem)]">
          <Link
            to="/"
            className="underline decoration-brand underline-offset-4"
          >
            Home
          </Link>
          <span className="text-slate-400">/</span>
          {crumb}
        </div>
      </div>
    </div>
  )
}
