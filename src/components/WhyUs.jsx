const reasons = [
  {
    title: 'Easy to Connect',
    text: 'Find relevant guidance without going through complicated processes.',
  },
  {
    title: 'Practical Guidance',
    text: 'Focus on useful advice that can actually be applied.',
  },
  {
    title: 'Different Areas of Expertise',
    text: 'Explore help across career, skills, projects and professional services.',
  },
]

function WhyUs() {
  return (
    <section className="section section-soft">
      <div className="container">
        <h2 className="section-title">Why people would use My Expertify</h2>
        <div className="grid grid-3">
          {reasons.map((reason) => (
            <div className="reason" key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs
