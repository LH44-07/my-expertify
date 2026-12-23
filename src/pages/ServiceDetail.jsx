import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi'
import { services } from '../data'
import NotFound from './NotFound'

function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)

  if (!service) return <NotFound />

  const Icon = service.icon
  const others = services.filter((s) => s.slug !== slug)

  return (
    <section className="section-tight">
      <div className="container">
        <Link to="/services" className="back-link">
          <FiArrowLeft /> Back to services
        </Link>

        <div className="detail-grid">
          <div className="card detail-main">
            <span className="icon-box icon-box-lg">
              <Icon />
            </span>
            <h1>{service.title}</h1>
            <p>{service.description}</p>

            <h3>What you can get help with</h3>
            <ul className="check-list">
              {service.points.map((point) => (
                <li key={point}>
                  <FiCheckCircle /> <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="card detail-aside">
            <h3>Want to get started?</h3>
            <p className="muted-small">Browse experts or send us a message.</p>
            <Link to="/experts" className="btn btn-primary btn-block">
              Find Experts
            </Link>
            <Link to="/contact" className="btn btn-outline btn-block">
              Contact Us
            </Link>

            <h4 className="aside-heading">Other services</h4>
            <ul className="side-links">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default ServiceDetail
