function PageHeader({ badge, title, highlight, text }) {
  return (
    <section className="page-header">
      <div className="container">
        {badge && <span className="badge">{badge}</span>}
        <h1>
          {title} {highlight && <span className="hl">{highlight}</span>}
        </h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}

export default PageHeader
