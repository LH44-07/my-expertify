import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import PageHeader from '../components/PageHeader'

function Contact() {
  // coming from an expert profile pre-fills the message
  const [params] = useSearchParams()
  const expertName = params.get('expert')

  const emptyForm = {
    name: '',
    email: '',
    message: expertName ? `Hi, I would like to request a session with ${expertName}.` : '',
  }

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSent(false)
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email.'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) newErrors.message = 'Please write a short message.'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // no backend yet, so we only show a confirmation
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <>
      <PageHeader
        badge="Contact"
        title="Have a Question?"
        highlight="Let's Talk"
        text="Whether you want to know more about our services or have a general question, feel free to get in touch."
      />

      <section className="section-tight">
        <div className="container two-col contact-grid">
          <div>
            <h2 className="section-title">Get in touch</h2>
            <ul className="contact-list">
              <li>
                <span className="icon-box">
                  <FiMail />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:hello@myexpertify.com">hello@myexpertify.com</a>
                </div>
              </li>
              <li>
                <span className="icon-box">
                  <FiPhone />
                </span>
                <div>
                  <strong>Phone</strong>
                  <span>+91 XXXXX XXXXX</span>
                </div>
              </li>
              <li>
                <span className="icon-box">
                  <FiMapPin />
                </span>
                <div>
                  <strong>Location</strong>
                  <span>India</span>
                </div>
              </li>
            </ul>
          </div>

          <form className="card form-card" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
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
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                className={errors.message ? 'has-error' : ''}
              />
              {errors.message && <span className="error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>

            {sent && (
              <p className="success" role="status">
                Thanks for reaching out. Your message has been sent and we'll reply soon.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

export default Contact
