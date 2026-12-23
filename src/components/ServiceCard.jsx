import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

function ServiceCard({ service }) {
  const Icon = service.icon

  return (
    <Link to={`/services/${service.slug}`} className="card card-link service-card">
      <span className="icon-box">
        <Icon />
      </span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <span className="card-more">
        Learn more <FiArrowRight />
      </span>
    </Link>
  )
}

export default ServiceCard
