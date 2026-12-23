import { Link } from 'react-router-dom'
import { FiClock, FiArrowRight } from 'react-icons/fi'

function ProjectCard({ project }) {
  return (
    <Link to={`/work/${project.id}`} className="card card-link project-card">
      <div className="project-top">
        <span className="tag tag-accent">{project.category}</span>
        <span className="muted-small">{project.posted}</span>
      </div>

      <h3>{project.title}</h3>
      <p className="clamp">{project.description}</p>

      <div className="tags">
        {project.skills.map((skill) => (
          <span className="tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <div className="card-footer">
        <div>
          <span className="price">{project.budget}</span>
          <p className="muted-small duration">
            <FiClock /> {project.duration}
          </p>
        </div>
        <span className="card-more">
          View <FiArrowRight />
        </span>
      </div>
    </Link>
  )
}

export default ProjectCard
