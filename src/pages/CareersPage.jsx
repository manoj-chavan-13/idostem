import Banner from '../Banner'
import { stock } from '../data'

const roles = [
  {
    title: 'Robotics Trainer',
    team: 'Training team',
    image: stock.robot,
    summary: 'Teach robotics and STEM in our school labs and help students turn ideas into working models.',
    work: ['Run practical robotics, electronics and coding sessions for school students', 'Guide students to design, assemble and test their projects', 'Keep lab kits ready and follow safety checks', 'Track student progress and prepare teams for exhibitions'],
    need: ['Diploma or degree in engineering, science or computers', 'Working knowledge of Arduino, sensors and motors', 'Clear explanation in Marathi or Hindi, with basic English', 'Patience with children and willingness to travel to partner schools'],
  },
  {
    title: 'Marketing Executive',
    team: 'Marketing team',
    image: stock.team,
    summary: 'Introduce IDoSTEM to schools and parents, and help more students get access to robotics learning.',
    work: ['Visit schools and present our programs to principals and managements', 'Follow up on enquiries and arrange demo sessions', 'Plan campaigns and share updates on social media', 'Support events and keep a record of school contacts'],
    need: ['Graduate in any stream', 'Confident speaking in Marathi or Hindi, with basic English', 'Comfortable with field visits across North Maharashtra', 'Sales, school outreach or social media experience is a plus'],
  },
]

const applyLink = (title) =>
  `mailto:info@idostem.com?subject=${encodeURIComponent(`Application: ${title}`)}&body=${encodeURIComponent(
    'Name:\nPhone:\nCity:\nExperience:\n\nMy resume is attached.',
  )}`

const principles = [
  ['Students first', 'Every session and every school visit should leave a child more curious.'],
  ['Build, then explain', 'We prefer a working model on the table to a long lecture.'],
  ['Own your work', 'Take a school, a batch or a campaign and see it through.'],
]

const process = ['Apply by email', 'Conversation', 'Practical round', 'Decision']

export default function CareersPage() {
  return (
    <>
      <Banner crumb="Careers" word="Careers" title="Careers" text="Help students learn by building." />

      <section className="mx-auto max-w-7xl px-6 pt-20">
        <h2 className="max-w-3xl text-4xl leading-tight md:text-5xl">Your work can start a child’s first invention.</h2>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink/20 pt-8">
          <p className="max-w-xl text-lg text-slate-600">Join the team taking robotics and STEM learning into schools across North Maharashtra.</p>
          <button onClick={() => document.getElementById('open-roles').scrollIntoView({ behavior: 'smooth' })}
            className="rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-brand">
            View open roles
          </button>
        </div>
        <div className="m-mosaic mt-16 grid gap-3 md:h-[36rem] md:grid-cols-12 md:grid-rows-2">
          <img src={stock.team} alt="" className="h-80 w-full rounded-3xl object-cover md:col-span-7 md:row-span-2 md:h-full" />
          <img src={stock.robot} alt="" className="h-64 w-full rounded-3xl object-cover md:col-span-5 md:h-full" />
          <img src={stock.kids} alt="" className="h-64 w-full rounded-3xl object-cover md:col-span-5 md:h-full" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[2fr_3fr]">
        <h2 className="self-start text-4xl md:text-5xl lg:sticky lg:top-32">How we work</h2>
        <div>
          {principles.map(([title, text]) => (
            <div key={title} className="m-principle border-t border-ink/20 py-7">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-3 max-w-lg text-base text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="open-roles" className="mx-3 scroll-mt-24 rounded-[2.5rem] bg-ink px-6 py-20 text-white md:mx-5">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl">Open roles</h2>
          <div className="mt-14 border-b border-white/15">
            {roles.map((role) => (
              <details key={role.title} className="group border-t border-white/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7">
                  <span>
                    <b className="block text-2xl font-semibold transition group-hover:text-accent md:text-3xl">{role.title}</b>
                    <span className="mt-3 block text-white/60">{role.team}, North Maharashtra</span>
                  </span>
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 text-2xl transition group-open:rotate-45 group-open:bg-white group-open:text-ink">+</span>
                </summary>
                <div className="pb-12">
                  <p className="max-w-3xl text-lg text-white/80">{role.summary}</p>
                  <div className="mt-10 grid gap-10 md:grid-cols-2">
                    {[['What you will do', role.work], ['What you need', role.need]].map(([title, list]) => (
                      <div key={title}>
                        <h3 className="text-xl">{title}</h3>
                        <ul className="mt-4">
                          {list.map((line) => <li key={line} className="border-t border-white/10 py-3 text-white/70">{line}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <a href={applyLink(role.title)} className="mt-10 inline-block rounded-full bg-white px-8 py-4 font-semibold text-ink transition hover:bg-accent hover:text-white">Apply for this role</a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-4xl md:text-5xl">From application to offer</h2>
        <ol className="m-timeline mt-14 grid border-t border-ink/20 md:grid-cols-4">
          {process.map((step, i) => (
            <li key={step} className="relative pt-8 pr-6 pb-6 before:absolute before:-top-1.5 before:left-0 before:size-3 before:rounded-full before:bg-accent">
              <span className="text-slate-500">Step {i + 1}</span>
              <h3 className="mt-2 text-xl">{step}</h3>
            </li>
          ))}
        </ol>
        <p className="mt-16 text-lg">
          Don’t see your role? Write to <a href="mailto:info@idostem.com" className="font-bold text-brand underline underline-offset-4">info@idostem.com</a>
        </p>
      </section>
    </>
  )
}