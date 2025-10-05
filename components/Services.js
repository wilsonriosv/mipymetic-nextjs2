export default function Services() {
  const services = [
    "Desarrollo Web",
    "Aplicaciones Móviles",
    "Consultoría IT",
    "Cloud Computing",
    "Seguridad Digital",
    "Inteligencia Artificial"
  ]

  return (
    <section className="services">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-item">
              <h3>{service}</h3>
              <p>Soluciones profesionales y escalables</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}