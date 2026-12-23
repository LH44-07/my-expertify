import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setDone(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.email.trim()) newErrors.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Please enter a valid email address.'
    if (!form.password) newErrors.password = 'Please enter your password.'
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setDone(true)
      setForm({ email: '', password: '' })
    }
  }

  return (
    <section className="auth-section">
      <div className="container">
        <form className="card auth-card" onSubmit={handleSubmit} noValidate>
          <h1>Welcome back</h1>
          <p className="muted-small">Log in to your My Expertify account.</p>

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
            Log In
          </button>

          {done && (
            <p className="success" role="status">
              Form submitted. This is a demo, so no real login happens yet.
            </p>
          )}

          <p className="auth-switch">
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Login
