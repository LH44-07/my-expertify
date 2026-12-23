import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'

const clientSteps = [
  { title: 'Tell us what you need', text: 'Post a project or pick one of the services.' },
  { title: 'Connect with an expert', text: 'Browse profiles and request a session with the one that fits.' },
  { title: 'Get it done', text: 'Work with the expert and use the guidance to reach your goal.' },
]

const expertSteps = [
  { title: 'Create an account', text: 'Sign up as an expert and list your skills.' },
  { title: 'Find projects', text: 'Browse open projects and apply to the ones you can help with.' },
  { title: 'Help and earn', text: 'Work with the client and build your profile over time.' },
]

function Steps({ items }) {
  return (
    <ol className="step-list">
      {items.map((item, index) => (
        <li key={item.title}>
          <span className="step-number">{index + 1}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function HowItWorksPage() {
  return (
    <>
      <PageHeader
        badge="How It Works"
        title="Getting Started Is"
        highlight="Simple"
        text="Whether you need help or want to offer it, the process is only three steps."
      />

      <section className="section-tight">
        <div className="container grid grid-2">
          <div className="card how-card">
            <h2>If you need help</h2>
            <Steps items={clientSteps} />
          </div>
          <div className="card how-card">
            <h2>If you are an expert</h2>
            <Steps items={expertSteps} />
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

export default HowItWorksPage
