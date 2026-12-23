import { FiCheckCircle } from 'react-icons/fi'
import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'

const points = [
  'Students planning their studies and careers',
  'Professionals looking to grow or change direction',
  'Individuals who need a knowledgeable second opinion',
]

const beliefs = [
  { title: 'Guidance should be easy to find', text: 'You should not need a personal contact to reach someone who knows the subject.' },
  { title: 'Advice should be practical', text: 'The most useful advice is the kind you can act on the same week.' },
  { title: 'Everyone starts somewhere', text: 'Questions from beginners are welcome, and so are experts who like to help.' },
]

function About() {
  return (
    <>
      <PageHeader
        badge="About"
        title="A Little"
        highlight="About Us"
        text="Who we are and why we are building My Expertify."
      />

      <section className="section-tight">
        <div className="container two-col">
          <div>
            <h2 className="section-title">Built around a simple idea</h2>
            <p>
              My Expertify is built around a simple idea: finding the right guidance shouldn't
              be difficult. We aim to make it easier for students, professionals and individuals
              to find useful expertise and support.
            </p>
            <p>
              Most of us have been stuck at some point, not knowing who to ask or where to begin.
              We want to shorten that step, so more time goes into doing the work and less into
              searching for help.
            </p>
          </div>

          <div className="card info-card">
            <h3>Who we help</h3>
            <ul className="check-list">
              {points.map((point) => (
                <li key={point}>
                  <FiCheckCircle /> <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <h2 className="section-title">What we believe</h2>
          <div className="grid grid-3">
            {beliefs.map((item) => (
              <div className="reason" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

export default About
