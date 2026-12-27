import { Link } from 'react-router-dom'
import { menu } from '../data'
import { Compare, Gallery } from '../Show'
import { Explorer, Faq, Materials, Programs, Projects } from '../Rich'
import { Film } from '../Extra'
import Banner from '../Banner'
import {
  AchievementsSection,
  MethodologySection,
  PartnersSection,
  RoboSparkSection,
  SchoolsSection,
  TrainersSection,
  WhyStemSection,
} from '../components/SiteSections'

function ProjectsPageContent() {
  return (
    <>
      <Projects />
      <Explorer />
    </>
  )
}

function SchoolsPageContent() {
  return (
    <>
      <SchoolsSection />
      <Compare />
      <Faq />
    </>
  )
}

function RoboSparkPageContent() {
  return (
    <>
      <RoboSparkSection />
      <Film />
    </>
  )
}

const sectionPages = {
  'why-stem': {
    group: 'Programs',
    title: 'Learning by building',
    text: 'Why robotics belongs in every school day.',
    word: 'Programs',
    Content: WhyStemSection,
  },
  programs: {
    group: 'Programs',
    title: 'Build, mentor, present',
    text: 'A lab, a trainer and a stage, working as one program.',
    word: 'Programs',
    Content: Programs,
  },
  'learning-materials': {
    group: 'Programs',
    title: 'Read it, then build it',
    text: 'Books and activities matched to each grade.',
    word: 'Programs',
    Content: Materials,
  },
  projects: {
    group: 'Programs',
    title: 'Ideas that move',
    text: 'Working models students design, assemble and test.',
    word: 'Programs',
    Content: ProjectsPageContent,
  },
  partners: {
    group: 'For schools',
    title: 'Growing with our schools',
    text: 'Schools across North Maharashtra.',
    word: 'Schools',
    Content: PartnersSection,
  },
  schools: {
    group: 'For schools',
    title: 'A lab on your campus',
    text: 'Plan an innovation lab with the model that suits your school.',
    word: 'Schools',
    Content: SchoolsPageContent,
  },
  trainers: {
    group: 'For schools',
    title: 'Guidance at every step',
    text: 'Trainers who explain, demonstrate and support.',
    word: 'Schools',
    Content: TrainersSection,
  },
  methodology: {
    group: 'For schools',
    title: 'From curiosity to confidence',
    text: 'How each session is taught.',
    word: 'Schools',
    Content: MethodologySection,
  },
  achievements: {
    group: 'Achievements',
    title: 'Our journey so far',
    text: 'Company milestones and DPIIT recognition.',
    word: 'Journey',
    Content: AchievementsSection,
  },
  'robo-spark': {
    group: 'Achievements',
    title: 'Students on stage',
    text: 'Highlights from the Robo Spark exhibition.',
    word: 'Journey',
    Content: RoboSparkPageContent,
  },
  gallery: {
    group: 'Achievements',
    title: 'Moments from our labs',
    text: 'Students building, testing and presenting.',
    word: 'Journey',
    Content: Gallery,
  },
}

export const sectionPageIds = Object.keys(sectionPages)

export default function SectionPage({ id }) {
  const { group, title, text, word, Content } = sectionPages[id]
  const relatedPages = menu
    .flatMap(([, items]) => items)
    .filter(([, path]) => path !== id && sectionPages[path].group === group)
    .slice(0, 3)

  return (
    <>
      <Banner crumb={group} word={word} title={title} text={text} />
      <Content />
      <nav
        aria-label={`More in ${group}`}
        className="m-related mx-auto grid max-w-7xl gap-3 px-5 py-16 md:grid-cols-3"
      >
        {relatedPages.map(([label, path]) => (
          <Link
            key={path}
            to={`/${path}`}
            className="rounded-3xl border bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-xl"
          >
            <span className="text-sm text-slate-500">{group}</span>
            <b className="mt-2 block text-lg">{label}</b>
          </Link>
        ))}
      </nav>
    </>
  )
}
