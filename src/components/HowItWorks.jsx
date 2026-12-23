import { Link } from 'react-router-dom'

const steps = [
  {
    number: '01',
    title: 'Choose what you need',
    text: 'Explore the services and areas of expertise.',
  },
  {
    number: '02',
    title: 'Find the right guidance',
    text: 'Look through the available options and connect.',
  },
  {
    number: '03',
    title: 'Take the next step',
    text: 'Use the guidance to work toward your goal.',
  },
]

function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">Getting started is simple</h2>
            <p>Three steps from question to answer.</p>
          </div>
          <Link to="/how-it-works" className="text-link">
            Learn more →
          </Link>
        </div>

        <div className="steps">
          {steps.map((step) => (
            <div className="step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
