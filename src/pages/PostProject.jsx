import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { categories } from '../data'

const emptyForm = { title: '', category: '', budget: '', description: '' }

function PostProject() {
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
    if (!form.title.trim()) newErrors.title = 'Please give your project a title.'
    if (!form.category) newErrors.category = 'Please choose a category.'
    if (!form.budget.trim()) newErrors.budget = 'Please enter a budget or range.'
    if (form.description.trim().length < 20) newErrors.description = 'Please describe your project in a few lines.'
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setDone(true)
      setForm(emptyForm)
    }
  }

  return (
    <>
      <PageHeader
        badge="For Clients"
        title="Post a"
        highlight="Project"
        text="Tell us what you need help with and experts can get in touch."
      />

      <section className="section-tight">
        <div className="container container-narrow">
          <form className="card form-card" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="title">Project title</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Portfolio website for a photographer"
                value={form.title}
                onChange={handleChange}
                className={errors.title ? 'has-error' : ''}
              />
              {errors.title && <span className="error">{errors.title}</span>}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={errors.category ? 'has-error' : ''}
                >
                  <option value="">Select a category</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.category && <span className="error">{errors.category}</span>}
              </div>

              <div className="field">
                <label htmlFor="budget">Budget (₹)</label>
                <input
                  id="budget"
                  name="budget"
                  type="text"
                  placeholder="e.g. 5,000 – 10,000"
                  value={form.budget}
                  onChange={handleChange}
                  className={errors.budget ? 'has-error' : ''}
                />
                {errors.budget && <span className="error">{errors.budget}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows="6"
                placeholder="What do you need help with? Add any details that would help an expert understand."
                value={form.description}
                onChange={handleChange}
                className={errors.description ? 'has-error' : ''}
              />
              {errors.description && <span className="error">{errors.description}</span>}
            </div>

            <button type="submit" className="btn btn-primary">
              Post Project
            </button>

            {done && (
              <p className="success" role="status">
                Your project has been submitted. This is a demo, so it isn't saved anywhere yet.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

export default PostProject
