import { Link } from 'react-router-dom'
import { FiArrowRight, FiMapPin } from 'react-icons/fi'
import { initials } from '../data'

function ExpertCard({ expert }) {
  return (
    <Link to={`/experts/${expert.id}`} className="card card-link expert-card">
      <div className="expert-top">
        <span className="avatar">{initials(expert.name)}</span>
        <div>
          <h3>{expert.name}</h3>
          <p className="muted-small">{expert.title}</p>
        </div>
      </div>

      <p className="muted-small location">
        <FiMapPin /> {expert.location} · {expert.experience} experience
      </p>

      <div className="tags">
        {expert.skills.map((skill) => (
          <span className="tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <div className="card-footer">
        <span className="price">
          ₹{expert.rate.toLocaleString('en-IN')}
          <small> / hour</small>
        </span>
        <span className="card-more">
          View profile <FiArrowRight />
        </span>
      </div>
    </Link>
  )
}

export default ExpertCard
