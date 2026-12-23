import PageHeader from '../components/PageHeader'
import ServiceCard from '../components/ServiceCard'
import CTA from '../components/CTA'
import { services } from '../data'

function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Services"
        title="Explore Our"
        highlight="Services"
        text="Pick the area you need help with. Each service has its own page with more details."
      />

      <section className="section-tight">
        <div className="container">
          <div className="grid grid-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

export default ServicesPage
