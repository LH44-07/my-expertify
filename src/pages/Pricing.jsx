import { Link } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'
import PageHeader from '../components/PageHeader'

// sample plans for the demo
const plans = [
  {
    name: 'Basic',
    price: '₹0',
    period: 'free',
    text: 'For getting to know the platform.',
    features: ['Browse experts and projects', 'Post one project', 'Contact form support'],
    featured: false,
  },
  {
    name: 'Plus',
    price: '₹499',
    period: '/ month',
    text: 'For students and individuals who need regular help.',
    features: [
      'Everything in Basic',
      'Post unlimited projects',
      'Message experts directly',
      'Priority replies',
    ],
    featured: true,
  },
  {
    name: 'Pro',
    price: '₹1,499',
    period: '/ month',
    text: 'For small teams and frequent users.',
    features: [
      'Everything in Plus',
      'Up to 5 team members',
      'Session history and notes',
      'Dedicated support contact',
    ],
    featured: false,
  },
]

const faqs = [
  {
    q: 'Do I have to pay to join?',
    a: 'No. The Basic plan is free and lets you browse experts and post a project.',
  },
  {
    q: 'Do the plans include expert fees?',
    a: 'No. Plans cover your use of the platform. Each expert sets their own hourly rate, which you can see on their profile.',
  },
  {
    q: 'Can I change my plan later?',
    a: 'Yes, you can move between plans whenever you need to.',
  },
  {
    q: 'Is this the final pricing?',
    a: 'These are sample prices for the project demo and may change.',
  },
]

function Pricing() {
  return (
    <>
      <PageHeader
        badge="Pricing"
        title="Simple,"
        highlight="Clear Pricing"
        text="Start for free and move to a paid plan only if you need more."
      />

      <section className="section-tight">
        <div className="container">
          <div className="grid grid-3 plans">
            {plans.map((plan) => (
              <div className={plan.featured ? 'card plan plan-featured' : 'card plan'} key={plan.name}>
                {plan.featured && <span className="plan-badge">Most popular</span>}
                <h3>{plan.name}</h3>
                <p className="plan-price">
                  {plan.price} <small>{plan.period}</small>
                </p>
                <p className="muted-small">{plan.text}</p>
                <ul className="check-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <FiCheck /> <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={plan.featured ? 'btn btn-primary btn-block' : 'btn btn-outline btn-block'}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <h2 className="section-title">Common questions</h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Pricing
