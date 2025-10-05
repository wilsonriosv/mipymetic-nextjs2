export default function Features() {
  const features = [
    {
      icon: "🚀",
      title: "Innovación Constante",
      description: "Soluciones tecnológicas a la vanguardia del mercado"
    },
    {
      icon: "💡",
      title: "Ideas Creativas",
      description: "Transformamos conceptos en realidades digitales"
    },
    {
      icon: "⚡",
      title: "Rendimiento Óptimo",
      description: "Velocidad y eficiencia en cada proyecto"
    },
    {
      icon: "🎯",
      title: "Enfoque Personalizado",
      description: "Soluciones adaptadas a tus necesidades específicas"
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">¿Por qué elegirnos?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}