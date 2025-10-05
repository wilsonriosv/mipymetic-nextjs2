'use client'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { useState } from 'react'

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.')
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Contáctanos</h1>
          <p style={{fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto'}}>
            Estamos aquí para ayudarte. Cuéntanos sobre tu proyecto
          </p>
        </div>
      </div>

      <section style={{padding: '80px 0', background: 'var(--light)'}}>
        <div className="container" style={{maxWidth: '1000px'}}>
          
          {/* Información de Contacto */}
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginBottom: '60px'}}>
            <div className="feature-card">
              <div className="feature-icon">📧</div>
              <h3>Email</h3>
              <p>info@mypimetic.com</p>
              <p style={{fontSize: '0.9rem', color: 'var(--gray)'}}>Respondemos en 24h</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Teléfono</h3>
              <p>+34 123 456 789</p>
              <p style={{fontSize: '0.9rem', color: 'var(--gray)'}}>Lun - Vie: 9:00 - 18:00</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Ubicación</h3>
              <p>Madrid, España</p>
              <p style={{fontSize: '0.9rem', color: 'var(--gray)'}}>Atención presencial con cita</p>
            </div>
          </div>

          {/* Formulario de Contacto */}
          <div style={{background: 'white', padding: '50px', borderRadius: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)'}}>
            <h2 style={{fontSize: '2rem', marginBottom: '30px', textAlign: 'center', color: 'var(--primary)'}}>
              Envíanos un mensaje
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--dark)'}}>
                    Nombre *
                  </label>
                  <input 
                    type="text" 
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre completo"
                    style={{
                      width: '100%', 
                      padding: '15px', 
                      borderRadius: '10px', 
                      border: '2px solid #e2e8f0',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  />
                </div>
                
                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--dark)'}}>
                    Email *
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                    style={{
                      width: '100%', 
                      padding: '15px', 
                      borderRadius: '10px', 
                      border: '2px solid #e2e8f0',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  />
                </div>
              </div>

              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--dark)'}}>
                  Teléfono
                </label>
                <input 
                  type="tel" 
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+34 123 456 789"
                  style={{
                    width: '100%', 
                    padding: '15px', 
                    borderRadius: '10px', 
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div style={{marginBottom: '30px'}}>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--dark)'}}>
                  Mensaje *
                </label>
                <textarea 
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows="6" 
                  placeholder="Cuéntanos sobre tu proyecto o consulta..."
                  style={{
                    width: '100%', 
                    padding: '15px', 
                    borderRadius: '10px', 
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    resize: 'vertical'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                ></textarea>
              </div>

              <div style={{display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center'}}>
                <button type="submit" className="btn btn-primary" style={{minWidth: '200px'}}>
                  Enviar Mensaje
                </button>
                <Link href="/" className="btn btn-secondary" style={{minWidth: '200px'}}>
                  Volver al Inicio
                </Link>
              </div>
            </form>
          </div>

          {/* Sección adicional - Horarios */}
          <div style={{marginTop: '60px', textAlign: 'center', padding: '40px', background: 'white', borderRadius: '20px'}}>
            <h3 style={{fontSize: '1.8rem', marginBottom: '20px', color: 'var(--primary)'}}>
              Horario de Atención
            </h3>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', maxWidth: '600px', margin: '0 auto'}}>
              <div>
                <p style={{fontWeight: '600', marginBottom: '5px'}}>Lunes - Viernes</p>
                <p style={{color: 'var(--gray)'}}>9:00 - 18:00</p>
              </div>
              <div>
                <p style={{fontWeight: '600', marginBottom: '5px'}}>Sábados</p>
                <p style={{color: 'var(--gray)'}}>10:00 - 14:00</p>
              </div>
              <div>
                <p style={{fontWeight: '600', marginBottom: '5px'}}>Domingos</p>
                <p style={{color: 'var(--gray)'}}>Cerrado</p>
              </div>
            </div>
          </div>

        </div>
      </section>
      
      <Footer />
    </>
  )
}