import HeroSection from '../components/homePage/HeroSection'
import CounterSection from '../components/homePage/CounterSection'
import StudentFeedback from '../components/homePage/StudentFeedback'
import ParentTestimonialsPage from './ParentTestimonialsPage'
import TopCounsellor from '../components/counsellor/TopCounsellor'
import ValueProposition from '../components/homePage/ValueProposition'
import HowItWorksCP from '../components/homePage/HowItWorksCP'

const HomePage = () => {
  return (
    <main>
        <HeroSection/>
        <CounterSection/>
        <ValueProposition/>
        <HowItWorksCP/>
        <TopCounsellor/>
        <StudentFeedback/>
        <ParentTestimonialsPage/>
    </main>
  )
}

export default HomePage