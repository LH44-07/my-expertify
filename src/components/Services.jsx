import { Link } from 'react-router-dom'
import { services } from '../data'
import ServiceCard from './ServiceCard'

// shows the first four services on the home page
function Services() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">What we can help with</h2>
            <p>Pick an area and see how we can help.</p>
          </div>
          <Link to="/services" className="text-link">
            View all services →
          </Link>
        </div>

        <div className="grid grid-4">
          {services.slice(0, 4).map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
