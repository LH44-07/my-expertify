import { useState } from 'react'
import { Link } from 'react-router-dom'

const emptyForm = { name: '', email: '', password: '', role: 'client' }

function Signup() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setDone(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name.'
    if (!form.email.trim()) newErrors.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Please enter a valid email address.'
    if (form.password.length < 6) newErrors.password = 'Password should be at least 6 characters.'
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setDone(true)
      setForm(emptyForm)
    }
  }

  return (
    <section className="auth-section">
      <div className="container">
        <form className="card auth-card" onSubmit={handleSubmit} noValidate>
          <h1>Create your account</h1>
          <p className="muted-small">It only takes a minute.</p>

          <div className="role-options">
            <label>
              <input
                type="radio"
                name="role"
                value="client"
                checked={form.role === 'client'}
                onChange={handleChange}
              />
              <span>
                <strong>I need help</strong>
                <small>Hire experts</small>
              </span>
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="expert"
                checked={form.role === 'expert'}
                onChange={handleChange}
              />
              <span>
                <strong>I'm an expert</strong>
                <small>Find work</small>
              </span>
            </label>
          </div>

          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? 'has-error' : ''}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'has-error' : ''}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className={errors.password ? 'has-error' : ''}
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Sign Up
          </button>

          {done && (
            <p className="success" role="status">
              Form submitted. This is a demo, so no account is created yet.
            </p>
          )}

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Signup
