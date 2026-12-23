import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Services from '../components/Services'
import ExpertCard from '../components/ExpertCard'
import WhyUs from '../components/WhyUs'
import HowItWorks from '../components/HowItWorks'
import CTA from '../components/CTA'
import { experts } from '../data'

function Home() {
  return (
    <>
      <Hero />
      <Services />

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Experts you can talk to</h2>
              <p>A few of the people listed on My Expertify.</p>
            </div>
            <Link to="/experts" className="text-link">
              Browse all experts →
            </Link>
          </div>

          <div className="grid grid-3">
            {experts.slice(0, 3).map((expert) => (
              <ExpertCard key={expert.id} expert={expert} />
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <HowItWorks />
      <CTA />
    </>
  )
}

export default Home
