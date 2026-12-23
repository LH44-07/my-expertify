import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi'
import { projects } from '../data'
import NotFound from './NotFound'

function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) return <NotFound />

  return (
    <section className="section-tight">
      <div className="container">
        <Link to="/work" className="back-link">
          <FiArrowLeft /> Back to projects
        </Link>

        <div className="detail-grid">
          <div className="card detail-main">
            <span className="tag tag-accent">{project.category}</span>
            <h1>{project.title}</h1>
            <p className="muted-small">Posted {project.posted}</p>

            <h3>Project details</h3>
            <p>{project.description}</p>

            <h3>What is needed</h3>
            <ul className="check-list">
              {project.requirements.map((item) => (
                <li key={item}>
                  <FiCheckCircle /> <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3>Skills</h3>
            <div className="tags">
              {project.skills.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <aside className="card detail-aside">
            <p className="aside-price">{project.budget}</p>
            <ul className="facts">
              <li>
                <span>Duration</span>
                <strong>{project.duration}</strong>
              </li>
              <li>
                <span>Level</span>
                <strong>{project.level}</strong>
              </li>
              <li>
                <span>Category</span>
                <strong>{project.category}</strong>
              </li>
            </ul>
            <Link to="/signup" className="btn btn-primary btn-block">
              Apply for this project
            </Link>
            <Link to="/work" className="btn btn-outline btn-block">
              See other projects
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default ProjectDetail
