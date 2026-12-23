import { useState, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { experts, projects, services } from '../data'

const popular = ['Career Guidance', 'Resume Review', 'React', 'Python']

function Hero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const heroRef = useRef(null)

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/experts?search=${encodeURIComponent(query.trim())}`)
  }

  // store the mouse position in CSS variables, the CSS draws the glow
  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const hero = heroRef.current
    const rect = hero.getBoundingClientRect()
    hero.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    hero.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section className="hero" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-dots" aria-hidden="true" />

      <div className="container hero-inner">
        <h1>
          Not sure what to do next? <span className="hl">Ask an expert.</span>
        </h1>

        <p className="hero-sub">
          My Expertify helps you connect with people, guidance and services that can help you
          move forward.
        </p>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="e.g. career guidance, React, resume review"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search experts"
          />
          <button type="submit" className="btn btn-primary">
            <FiSearch /> Search
          </button>
        </form>

        <p className="popular">
          Popular:
          {popular.map((item) => (
            <Link key={item} to={`/experts?search=${encodeURIComponent(item)}`}>
              {item}
            </Link>
          ))}
        </p>

        <div className="stats">
          <div>
            <strong>{experts.length}</strong>
            <span>Experts listed</span>
          </div>
          <div>
            <strong>{projects.length}</strong>
            <span>Open projects</span>
          </div>
          <div>
            <strong>{services.length}</strong>
            <span>Services</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
