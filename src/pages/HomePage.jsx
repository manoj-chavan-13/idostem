import { Film, Statement } from '../Extra'
import { Compare, Gallery } from '../Show'
import { Explorer, Faq, Hero, Materials, Programs, Projects } from '../Rich'
import {
  AchievementsSection,
  MethodologySection,
  PartnersSection,
  RoboSparkSection,
  SchoolsSection,
  TrainersSection,
  WhyStemSection,
} from '../components/SiteSections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <WhyStemSection />
      <Programs />
      <Materials />
      <Projects />
      <Explorer />
      <Film />
      <SchoolsSection />
      <Compare />
      <PartnersSection />
      <TrainersSection />
      <MethodologySection />
      <AchievementsSection />
      <RoboSparkSection />
      <Faq />
      <Gallery />
    </>
  )
}
