import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import PageHeader from '../components/PageHeader'
import ExpertCard from '../components/ExpertCard'
import { experts, categories } from '../data'

function FindExperts() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('search') || '')
  const [category, setCategory] = useState('All')

  // the category strip in the header changes ?search=..., so follow it
  useEffect(() => {
    setQuery(params.get('search') || '')
    setCategory('All')
  }, [params])

  const text = query.trim().toLowerCase()

  const results = experts.filter((expert) => {
    const matchesCategory = category === 'All' || expert.category === category
    const matchesText =
      text === '' ||
      expert.name.toLowerCase().includes(text) ||
      expert.title.toLowerCase().includes(text) ||
      expert.category.toLowerCase().includes(text) ||
      expert.skills.some((skill) => skill.toLowerCase().includes(text))
    return matchesCategory && matchesText
  })

  return (
    <>
      <PageHeader
        badge="Experts"
        title="Find the Right"
        highlight="Expert"
        text="Browse people by skill or area and open a profile to learn more about them."
      />

      <section className="section-tight">
        <div className="container">
          <div className="filters">
            <div className="search-field">
              <FiSearch />
              <input
                type="text"
                placeholder="Search by name, skill or topic"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search experts"
              />
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
              <option value="All">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <p className="results-count">
            Showing {results.length} of {experts.length} experts
          </p>

          {results.length > 0 ? (
            <div className="grid grid-3">
              {results.map((expert) => (
                <ExpertCard key={expert.id} expert={expert} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>No experts found</h3>
              <p>Try a different word or choose "All categories".</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default FindExperts
