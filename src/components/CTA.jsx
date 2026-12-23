import { Link } from 'react-router-dom'

function CTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>Ready to take the next step?</h2>
            <p>Post what you need help with, or browse experts and start a conversation.</p>
          </div>
          <div className="cta-buttons">
            <Link to="/post-project" className="btn btn-primary">
              Post a Project
            </Link>
            <Link to="/experts" className="btn btn-outline">
              Find Experts
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
