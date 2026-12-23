import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import { projects, categories } from '../data'

function FindWork() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const text = query.trim().toLowerCase()

  const results = projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category
    const matchesText =
      text === '' ||
      project.title.toLowerCase().includes(text) ||
      project.category.toLowerCase().includes(text) ||
      project.skills.some((skill) => skill.toLowerCase().includes(text))
    return matchesCategory && matchesText
  })

  return (
    <>
      <PageHeader
        badge="For Freelancers & Experts"
        title="Find Your Next"
        highlight="Project"
        text="Browse projects posted by clients. Filter by skill or category and open a project to read the details."
      />

      <section className="section-tight">
        <div className="container">
          <div className="filters">
            <div className="search-field">
              <FiSearch />
              <input
                type="text"
                placeholder="Search by title, skill or category"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search projects"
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
            Showing {results.length} of {projects.length} projects
          </p>

          {results.length > 0 ? (
            <div className="grid grid-2">
              {results.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>No projects found</h3>
              <p>Try a different word or choose "All categories".</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default FindWork
