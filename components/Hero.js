import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero">
      {/* Imagen de fondo de alta calidad como alternativa al video */}
      <div 
        className="hero-background"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>
      
      {/* También incluyo un video que SÍ funciona */}
      <video 
        className="hero-video" 
        autoPlay 
        loop 
        muted 
        playsInline
        poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-heights-in-a-sunset-26070-large.mp4" type="video/mp4" />
        <source src="https://storage.coverr.co/videos/RfXWfwnGHBD8FutCNqx9WPzmvRWpUU8N?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHBJZCI6Ijg3NjdFMzIzRjlGQzEzN0E4QTAyIiwiaWF0IjoxNjM5MTU0NjkyfQ.P7VHcKNY8xJZ0eFhLcVZLXPV0S4yTTnlV5wLr0_hHkE" type="video/mp4" />
      </video>
      
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>BIENVENIDO MyPiMeTIC</h1>
        <p>Transformando el futuro con tecnología de vanguardia</p>
        <div className="cta-buttons">
          <Link href="/servicios" className="btn btn-primary">
            Nuestros Servicios
          </Link>
          <Link href="/contacto" className="btn btn-secondary">
            Contacto
          </Link>
        </div>
      </div>
    </section>
  )
}