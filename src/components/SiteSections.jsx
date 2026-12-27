import { Link } from 'react-router-dom'
import { img, steps, stock } from '../data'
import { ButtonLink, ContentSection, Picture } from './ContentPrimitives'

export function WhyStemSection() {
  return (
    <section
      id="why-stem"
      className="reveal scroll-mt-28 mx-auto max-w-7xl px-5 py-24"
    >
      <h2 className="text-3xl leading-snug tracking-tight md:text-5xl">
        IDoSTEM brings robotics into your school.{' '}
        <span className="text-slate-400">
          Students build robots, test sensors and present projects, growing
          critical thinking, creativity and teamwork.
        </span>
      </h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="relative min-h-80 overflow-hidden rounded-3xl">
          <Picture
            src={stock.student}
            className="absolute size-full object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-5">
            <b className="text-4xl">1–12</b>
            <p>Grades we teach</p>
          </div>
        </div>
        <div className="rounded-3xl bg-mist p-8">
          <p>Robo Spark exhibition</p>
          <b className="text-6xl">17+</b>
          <p className="mt-16 text-2xl">
            Student-built projects solving everyday problems.
          </p>
        </div>
        <div className="grid gap-4">
          <div className="rounded-3xl bg-mist p-8">
            <p>Teaching method</p>
            <b className="text-5xl">5 steps</b>
          </div>
          <div className="flex items-center justify-between rounded-3xl bg-brand p-6 text-white">
            <b className="text-2xl">Free labs*</b>
            <Link
              to="/schools"
              className="rounded-xl bg-tint px-4 py-2 text-ink"
            >
              See terms ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SchoolsSection() {
  return (
    <ContentSection
      id="schools"
      title="Free school innovation labs"
      text="*Lab facilities are free of cost to schools, subject to agreed school terms."
    >
      <div className="grid gap-4 md:grid-cols-4">
        <div className="relative min-h-96 overflow-hidden rounded-3xl md:row-span-2">
          <Picture
            src={stock.code}
            className="absolute size-full object-cover"
          />
          <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white p-6 pt-20 text-2xl font-bold">
            Dedicated STEM space
          </p>
        </div>
        <div className="rounded-3xl bg-tint p-8">
          <b className="text-6xl">01</b>
          <p>MoU and planning: grades, class size, costs and timetable.</p>
        </div>
        <div className="rounded-3xl border bg-white p-8 md:col-span-2">
          <b className="text-6xl">02</b>
          <p>Lab setup: worktables, test kits and safety review with staff.</p>
        </div>
        <div className="rounded-3xl bg-tint p-8 md:col-span-2">
          <b className="text-6xl">03</b>
          <p className="mb-6">
            Mentor-led training: builds, testing and an exhibition.
          </p>
          <ButtonLink light>Request a proposal</ButtonLink>
        </div>
        <div className="rounded-3xl bg-tint p-8">
          <b className="text-6xl">🛡️</b>
          <p>Safety is reviewed before students start.</p>
        </div>
      </div>
    </ContentSection>
  )
}

export function PartnersSection() {
  const cities = [
    'Dhule',
    'Shahada',
    'Shirpur',
    'Nandurbar',
    'Jalgaon',
    'Parola',
  ]

  return (
    <section
      id="partners"
      className="reveal scroll-mt-20 mx-auto max-w-6xl px-5 py-24"
    >
      <div className="overflow-hidden rounded-3xl bg-ink p-7 text-white md:p-12">
        <h2 className="max-w-2xl text-3xl md:text-5xl">
          Partner schools across North Maharashtra
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">
          {cities.map((city) => (
            <li key={city} className="bg-ink px-6 py-8 text-2xl font-semibold">
              <i className="mb-4 block h-0.5 w-8 bg-accent" />
              {city}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function TrainersSection() {
  return (
    <ContentSection
      id="trainers"
      title="Trainers and training support"
      text="Simple explanations, live demonstrations and step-by-step project support."
    >
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {[img.g, img.b, img.d, img.arm].map((image) => (
          <Picture
            key={image}
            src={image}
            className="aspect-square w-full rounded-full object-cover grayscale transition duration-500 hover:scale-105 hover:grayscale-0"
          />
        ))}
      </div>
    </ContentSection>
  )
}

export function MethodologySection() {
  return (
    <ContentSection id="methodology" title="Teaching methodology">
      <ol className="m-swipe grid gap-3 rounded-[2rem] bg-mist p-3 md:grid-cols-5">
        {steps.map(([title, description], index) => (
          <li
            key={title}
            className="rounded-3xl bg-white p-6 transition hover:-translate-y-3 hover:bg-ink hover:text-white"
          >
            <b className="text-5xl">{index + 1}</b>
            <h3 className="mt-10 font-bold">{title}</h3>
            <p className="text-sm">{description}</p>
          </li>
        ))}
      </ol>
    </ContentSection>
  )
}

export function AchievementsSection() {
  const milestones = [
    ['Mar 2026', 'Company incorporated'],
    ['Oct 2026', 'Robo Spark exhibition'],
    ['Nov 2026', 'DPIIT recognition, DIPP291516'],
  ]

  return (
    <ContentSection id="achievements" title="Milestones and DPIIT recognition">
      <div className="m-miles grid gap-8 text-center md:grid-cols-3">
        {milestones.map(([date, milestone]) => (
          <div key={date}>
            <b className="text-5xl">↑ {date}</b>
            <p className="mt-3 text-slate-600">{milestone}</p>
          </div>
        ))}
      </div>
    </ContentSection>
  )
}

export function RoboSparkSection() {
  return (
    <ContentSection
      id="robo-spark"
      title="Robo Spark exhibition"
      text="Vasantrao Naik School, Shahada. Classes 5 to 12, covered by Deshonnati."
    >
      <Picture
        src="/1774160077073.jpg"
        className="h-[28rem] w-full rounded-3xl object-cover"
      />
    </ContentSection>
  )
}
