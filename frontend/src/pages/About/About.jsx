import PageHeader from '../../components/PageHeader.jsx'
import Intro from './sections/Intro.jsx'
import Story from './sections/Story.jsx'
import VisionMission from './sections/VisionMission.jsx'
import Values from './sections/Values.jsx'
import People from './sections/People.jsx'
import VisitOffice from './sections/VisitOffice.jsx'

export default function About() {
  return (
    <>
      <PageHeader title="About Liaxon Consulting" crumb="About Us" subtitle="Empowering businesses. Building systems. Transforming futures." />
      <Intro /><Story /><VisionMission /><Values /><People /><VisitOffice />
    </>
  )
}
