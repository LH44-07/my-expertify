import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiMapPin, FiCheckCircle } from 'react-icons/fi'
import { experts, initials } from '../data'
import NotFound from './NotFound'

function ExpertProfile() {
  const { id } = useParams()
  const expert = experts.find((e) => e.id === id)

  if (!expert) return <NotFound />

  return (
    <section className="section-tight">
      <div className="container">
        <Link to="/experts" className="back-link">
          <FiArrowLeft /> Back to experts
        </Link>

        <div className="detail-grid">
          <div className="card detail-main">
            <div className="profile-head">
              <span className="avatar avatar-lg">{initials(expert.name)}</span>
              <div>
                <h1>{expert.name}</h1>
                <p className="profile-title">{expert.title}</p>
                <p className="muted-small location">
                  <FiMapPin /> {expert.location}
                </p>
              </div>
            </div>

            <h3>About</h3>
            <p>{expert.about}</p>

            <h3>Skills</h3>
            <div className="tags">
              {expert.skills.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

            <h3>Can help you with</h3>
            <ul className="check-list">
              {expert.helps.map((item) => (
                <li key={item}>
                  <FiCheckCircle /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="card detail-aside">
            <p className="aside-price">
              ₹{expert.rate.toLocaleString('en-IN')}
              <small> / hour</small>
            </p>
            <ul className="facts">
              <li>
                <span>Category</span>
                <strong>{expert.category}</strong>
              </li>
              <li>
                <span>Experience</span>
                <strong>{expert.experience}</strong>
              </li>
              <li>
                <span>Location</span>
                <strong>{expert.location}</strong>
              </li>
            </ul>
            <Link to={`/contact?expert=${encodeURIComponent(expert.name)}`} className="btn btn-primary btn-block">
              Request a Session
            </Link>
            <Link to="/experts" className="btn btn-outline btn-block">
              See other experts
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default ExpertProfile
