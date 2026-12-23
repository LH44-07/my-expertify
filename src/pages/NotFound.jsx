import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="section">
      <div className="container container-narrow not-found">
        <span className="badge">404</span>
        <h1>
          Page <span className="hl">not found</span>
        </h1>
        <p>The page you are looking for doesn't exist or may have been moved.</p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound
