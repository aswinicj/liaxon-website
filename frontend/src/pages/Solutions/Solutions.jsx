import PageHeader from '../../components/PageHeader.jsx'
import ServiceList from './sections/ServiceList.jsx'
import WhoWeHelp from './sections/WhoWeHelp.jsx'
import CtaBand from '../../components/CtaBand.jsx'

export default function Solutions() {
  return (
    <>
      <PageHeader title="Our Solutions" subtitle="From your first registration to your next stage of growth, everything a business needs under one roof." />
      <ServiceList />
      <WhoWeHelp />
      <CtaBand title="Not sure which support you need?" text="Tell us about your business and we'll point you to the right starting place." />
    </>
  )
}
