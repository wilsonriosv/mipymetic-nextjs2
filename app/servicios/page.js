import Link from 'next/link'
import Footer from '@/components/Footer'

export default function Servicios() {
  const servicios = [
    {
      titulo: "Desarrollo Web Full-Stack",
      descripcion: "Creamos sitios web modernos, rápidos y escalables utilizando las últimas tecnologías.",
      icon: "🌐"
    },
    {
      titulo: "Aplicaciones Móviles",
      descripcion: "Desarrollo nativo e híbrido para iOS y Android con experiencias de usuario excepcionales.",
      icon: "📱"
    },
    {
      titulo: "Consultoría Tecnológica",
      descripcion: "Asesoramiento experto para optimizar tu infraestructura tecnológica.",
      icon: "💼"
    },
    {
      titulo: "Soluciones Cloud",
      descripcion: "Migración y gestión de servicios en la nube para máxima eficiencia.",
      icon: "☁️"
    },
    {
      titulo: "Ciberseguridad",
      descripcion: "Protección integral de tus datos y sistemas contra amenazas digitales.",
      icon: "🔒"
    },
    {
      titulo: "IA y Machine Learning",
      descripcion: "Implementación de inteligencia artificial para automatizar y optimizar procesos.",
      icon: "🤖"
    }
  ]

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Nuestros Servicios</h1>
          <p style={{fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto'}}>
            Soluciones tecnológicas integrales para impulsar tu negocio
          </p>
        </div>
      </div>

      <section style={{padding: '80px 0', background: 'var(--light)'}}>
        <div className="container">
          <div className="features-grid">
            {servicios.map((servicio, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{servicio.icon}</div>
                <h3>{servicio.titulo}</h3>
                <p>{servicio.descripcion}</p>
              </div>
            ))}
          </div>
          
          <div style={{textAlign: 'center', marginTop: '60px'}}>
            <Link href="/contacto" className="btn btn-primary" style={{marginRight: '20px'}}>
              Solicitar Cotización
            </Link>
            <Link href="/" className="btn btn-secondary">
              Volver al Inicio
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  )
}