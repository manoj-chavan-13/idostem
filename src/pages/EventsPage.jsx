import { useEffect, useState } from 'react'
import Banner from '../Banner'
import { stock } from '../data'

// demo: true shows a "Sample" tag. Replace with real details, then remove the flag.
const upcoming = [
  { demo: true, day: '23', month: 'Jan', year: '2027', title: 'STEM Marathon', place: 'Shahada', grades: 'Grades 5–10', image: stock.team,
    text: 'Teams solve build challenges against the clock and explain their ideas to a panel.' },
  { demo: true, day: '13', month: 'Feb', year: '2027', title: 'Robotics Workshop', place: 'Shirpur', grades: 'Grades 3–7', image: stock.robot,
    text: 'A hands-on day of wiring motors, testing sensors and driving a first robot.' },
  { demo: true, day: '20', month: 'Mar', year: '2027', title: 'Young Coders Camp', place: 'Dhule', grades: 'Grades 6–9', image: stock.code,
    text: 'Block coding and simple electronics, ending with a project each student can show.' },
]

const past = [
  { demo: true, date: 'September 2026', title: 'Sensor Lab Day', place: 'Nandurbar', image: stock.circuit,
    text: 'Students built light and distance sensor circuits in small groups.' },
  { demo: true, date: 'August 2026', title: 'Teacher Orientation', place: 'Jalgaon', image: stock.student,
    text: 'A walkthrough of lab activities and safe project guidance for teachers.' },
]

const input =
  'mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-white'

const Tag = () => (
  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">Sample</span>
)

const Head = ({ t, s }) => (
  <div className="mb-14 grid gap-4 md:grid-cols-2 md:items-end">
    <h2 className="text-5xl leading-none md:text-7xl">{t}</h2>
    <p className="max-w-md text-lg text-slate-600 md:justify-self-end">{s}</p>
  </div>
)

const Pill = ({ src }) => (
  <img src={src} alt="" className="float mx-2 inline-block h-[.8em] w-[1.3em] -rotate-6 rounded-2xl object-cover align-middle shadow-xl" />
)

const useReveal = () =>
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.isIntersecting && e.target.classList.add('seen')),
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

export default function EventsPage() {
  useReveal()
  const [choice, setChoice] = useState('General enquiry')
  const [featured, ...others] = upcoming

  const enquire = (title) => {
    setChoice(title)
    document.getElementById('event-form').scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const body = [...new FormData(event.currentTarget)]
      .map(([name, value]) => `${name}: ${value}`)
      .join('\n')
    window.location.href = `mailto:info@idostem.com?subject=${encodeURIComponent(
      `Events enquiry: ${choice}`,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <Banner crumb="Events" word="Events" title="Events" text="Exhibitions and STEM marathons." />

      <section className="reveal mx-auto max-w-7xl px-5 py-24">
        <Head t={<>Upcoming <Pill src={stock.robot} /> events</>} s="Pick an event and ask us for a seat." />

        <article className="grid overflow-hidden rounded-[2rem] bg-ink text-white shadow-2xl lg:grid-cols-2">
          <img src={featured.image} alt="" className="h-72 w-full object-cover lg:h-full" />
          <div className="p-8 md:p-12">
            <div className="flex items-start justify-between gap-4">
              <p><b className="text-7xl leading-none">{featured.day}</b><span className="ml-3 text-xl text-white/70">{featured.month} {featured.year}</span></p>
              {featured.demo && <Tag />}
            </div>
            <h3 className="mt-10 text-3xl md:text-4xl">{featured.title}</h3>
            <p className="mt-3 text-white/70">{featured.text}</p>
            <p className="mt-5 font-semibold">{featured.place}, {featured.grades}</p>
            <button onClick={() => enquire(featured.title)} className="mt-8 rounded-full bg-white px-8 py-4 font-semibold text-ink transition hover:bg-tint">
              Ask for a seat ↗
            </button>
          </div>
        </article>

        <ul className="m-events stag mt-5 grid gap-5">
          {others.map((item) => (
            <li key={item.title} className="grid items-center gap-5 rounded-[2rem] border bg-white p-8 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl md:grid-cols-[8rem_1fr_auto]">
              <p className="text-slate-500"><b className="block text-5xl text-brand">{item.day}</b>{item.month} {item.year}</p>
              <div>
                <div className="flex flex-wrap items-center gap-3"><h3 className="text-2xl">{item.title}</h3>{item.demo && <Tag />}</div>
                <p className="mt-2 max-w-xl text-slate-600">{item.text}</p>
                <p className="mt-2 text-sm font-semibold">{item.place}, {item.grades}</p>
              </div>
              <button onClick={() => enquire(item.title)} className="justify-self-start rounded-full border bg-white px-6 py-3 font-semibold transition hover:bg-ink hover:text-white">
                Ask for a seat ↗
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal bg-mist px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <Head t="Past events" s="What students and teachers have been building." />
          <div className="m-swipe stag grid gap-5 lg:grid-cols-4">
            <article className="relative min-h-[28rem] overflow-hidden rounded-[2rem] text-white lg:col-span-2">
              <img src={stock.kids} alt="" className="absolute size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/90 to-transparent p-8 pt-32">
                <p className="text-white/70">October 2026, Vasantrao Naik School, Shahada</p>
                <h3 className="mt-2 text-4xl">Robo Spark exhibition</h3>
                <p className="mt-3 max-w-md">17 student-built projects from Classes 5 to 12, covered by Deshonnati.</p>
              </div>
            </article>
            {past.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-[2rem] border bg-white shadow-xl transition duration-500 hover:-translate-y-3">
                <img src={item.image} alt="" loading="lazy" className="h-52 w-full object-cover" />
                <div className="p-6">
                  {item.demo && <Tag />}
                  <p className="mt-4 text-sm text-slate-500">{item.date}, {item.place}</p>
                  <h3 className="mt-2 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="event-form" className="reveal mx-3 my-5 scroll-mt-24 rounded-[2.5rem] bg-ink px-5 py-16 text-white md:mx-5 md:px-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl leading-tight md:text-5xl">Come and see what students build</h2>
            <p className="mt-5 max-w-md text-white/70">Tell us which event interests you. This opens a ready-made email draft for you to send.</p>
            <a href="tel:+919130918799" className="mt-8 block text-2xl font-semibold">+91 91309 18799</a>
            <a href="mailto:info@idostem.com" className="mt-2 block text-white/70">info@idostem.com</a>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold">Your name<input name="Name" required className={input} /></label>
            <label className="text-sm font-semibold">Email<input name="Email" type="email" required className={input} /></label>
            <label className="text-sm font-semibold sm:col-span-2">
              Event
              <select name="Event" value={choice} onChange={(e) => setChoice(e.target.value)} className={input}>
                {['General enquiry', ...upcoming.map((e) => e.title)].map((title) => (
                  <option key={title} className="text-ink">{title}</option>
                ))}
              </select>
            </label>
            <button className="justify-self-start rounded-full bg-accent px-8 py-4 font-semibold transition hover:scale-105">Send enquiry ↗</button>
          </form>
        </div>
      </section>
    </>
  )
}