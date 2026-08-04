import Hero from '../components/Hero'
import ClientLogos from '../components/ClientLogos'
import AboutPractice from '../components/AboutPractice'
import ServicesGrid from '../components/ServicesGrid'
import EmployerFeature from '../components/EmployerFeature'
import Testimonials from '../components/Testimonials'
import ResultsCta from '../components/ResultsCta'
import Insights from '../components/Insights'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <AboutPractice />
      <ServicesGrid />
      <EmployerFeature />
      <Testimonials />
      <ResultsCta />
      <Insights />
      <Contact />
    </>
  )
}
