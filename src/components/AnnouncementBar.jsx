import { Link } from 'react-router-dom'
import { FiX } from 'react-icons/fi'

function AnnouncementBar({ onClose }) {
  return (
    <div className="announce">
      <p>Sign up as a client today and post your first project for free.</p>
      <Link to="/signup" className="btn btn-primary">
        Start now
      </Link>
      <button className="announce-close" onClick={onClose} aria-label="Close announcement">
        <FiX size={18} />
      </button>
    </div>
  )
}

export default AnnouncementBar
