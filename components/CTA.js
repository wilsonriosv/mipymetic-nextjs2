import Link from 'next/link'

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>¿Listo para comenzar?</h2>
        <p style={{fontSize: '1.2rem', marginBottom: '30px'}}>
          Contáctanos hoy y descubre cómo podemos ayudarte
        </p>
        <Link href="/contacto" className="btn btn-primary">
          Solicita una Consulta Gratuita
        </Link>
      </div>
    </section>
  )
}