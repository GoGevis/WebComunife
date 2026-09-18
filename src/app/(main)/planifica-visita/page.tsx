"use client";

import React, { useState } from "react";
import { Shirt, Clock, Baby, UsersRound, Coffee, Send, MapPin, Mail } from "lucide-react";
import SuccessModal from "@/components/SuccessModal";

export default function PlanificaVisitaPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState({ show: false, title: '', message: '' });

  const handlePlanificaVisita = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.origen = "Formulario - Planifica tu Visita (Página)";

    try {
      const res = await fetch("/api/planifica-visita", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      
      if (res.ok && result.ok) {
        setSuccessModal({
          show: true,
          title: "¡Aviso Enviado!",
          message: "Te esperamos con mucha alegría. Nos comunicaremos contigo si es necesario."
        });
        (e.target as HTMLFormElement).reset();
      } else {
        alert("Error al enviar: " + (result.error || "Inténtalo de nuevo."));
      }
    } catch (err) {
      alert("Error de red. Verifica tu conexión e intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="planifica-hero">
          <div className="planifica-hero-bg"></div>
          <div className="planifica-hero-overlay"></div>
          <div className="planifica-hero-content">
              <p className="planifica-hero-label">¿Eres nuevo?</p>
              <h1 className="planifica-hero-title">¡No podemos esperar para conocerte!</h1>
              <h2 className="planifica-hero-sub">Bienvenido</h2>
              <p className="planifica-hero-text">Nos alegra que estés aquí.</p>
          </div>
      </section>

      {/* Primera sección: Bienvenida + Video */}
      <section className="planifica-first">
          <div className="container">
              <div className="planifica-first-grid">
                  <div className="planifica-first-text">
                      <p className="planifica-first-label">Bienvenido</p>
                      <h1 className="planifica-first-title">¡Qué alegría tenerte en casa! Tu lugar está aquí.</h1>
                      <p className="planifica-first-p">En Comunidad Cristiana de fe y Sabiduría, todo lo que hacemos gira en torno a una sola persona: Jesús. Vivimos nuestra fe con intención a través del Encuentro, Discipulado, Servicio e Impacto.</p>
                      <p className="planifica-first-p">Somos una familia diversa de Bogotá que recorre la vida unida en grupos pequeños y celebraciones dominicales.</p>
                      <p className="planifica-first-p">Pero nuestra visión no se detiene aquí; somos un corazón misionero que envía esperanza al mundo, apoya plantadores de iglesias y extiende el amor de Cristo con ayuda práctica donde más se necesita.</p>
                      <a href="#planifica-form" className="planifica-first-btn">Haznos saber que vienes</a>
                  </div>
                  <div className="planifica-first-video">
                      <div className="planifica-video-wrap">
                          <iframe src="https://www.youtube.com/embed/ftaNRe6zGis" title="Bienvenido a Comunife y Sabiduría" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="planifica-faq">
          <div className="container">
              <h2 className="planifica-section-title">Preguntas frecuentes</h2>
              <div className="faq-list">
                  <details className="faq-item">
                      <summary><Shirt size={20} className="inline mr-2" /> ¿Qué ropa debo usar?</summary>
                      <p>¡Ven como te sientas cómodo! La mayoría de nuestros miembros usan jeans y camiseta, pero siéntete libre de vestirte como prefieras, siempre que sea apropiado.</p>
                  </details>
                  <details className="faq-item">
                      <summary><Clock size={20} className="inline mr-2" /> ¿Cómo es un servicio típico?</summary>
                      <p>Nuestros cultos duran aproximadamente 1 hora e incluyen un tiempo de alabanza, un mensaje edificante y programas especiales para niños y jóvenes.</p>
                  </details>
                  <details className="faq-item">
                      <summary><Baby size={20} className="inline mr-2" /> ¿Qué tienen para mis hijos?</summary>
                      <p>¡Sí! Amamos a los más pequeños. Tenemos programas para bebés hasta 5° grado en cada servicio dominical.</p>
                  </details>
                  <details className="faq-item">
                      <summary><UsersRound size={20} className="inline mr-2" /> ¿Y mis hijos adolescentes?</summary>
                      <p>Tenemos reuniones para jóvenes de secundaria y preparatoria. Consúltanos los horarios y ubicaciones.</p>
                  </details>
                  <details className="faq-item">
                      <summary><Coffee size={20} className="inline mr-2" /> ¿Tienen café?</summary>
                      <p>¡Sí! Ven y disfruta una taza de café con nosotros este domingo por la mañana.</p>
                  </details>
              </div>
          </div>
      </section>

      {/* Lugar para toda la familia */}
      <section className="planifica-family">
          <div className="planifica-family-block planifica-family-block--kids">
              <div className="container">
                  <div className="planifica-family-row">
                      <div className="planifica-family-text">
                          <p className="planifica-family-label">Una Gran Familia</p>
                          <h2 className="planifica-family-title">Sembrando la Palabra de Dios y construyendo amistad en el corazón de los <span className="planifica-family-highlight">niños</span>.</h2>
                          <p className="planifica-family-desc">¡Amamos ver a la próxima generación crecer en fe! Todos los domingos nos comprometemos a brindar un espacio de encuentro con Jesús, donde la Biblia cobra vida mediante el juego y la adoración. Nuestro equipo está listo para recibir a tus hijos en un ambiente adecuado para su edad. Para una bienvenida más ágil, te invitamos a llenar el formulario de ABAJO" antes de tu llegada. ¡Será un honor recibirles!</p>
                          <a href="/eres-nuevo" className="planifica-family-btn">Aprende más</a>
                      </div>
                      <div className="planifica-family-img">
                          <img src="/image/NnosIglesia.jpg" alt="Niños aprendiendo sobre Jesús" />
                      </div>
                  </div>
              </div>
          </div>
          <div className="planifica-family-block planifica-family-block--students">
              <div className="container">
                  <div className="planifica-family-row planifica-family-row--reverse">
                      <div className="planifica-family-text">
                          <h2 className="planifica-family-title">Tu familia,<span className="planifica-family-highlight">nuestra familia: </span> Un hogar para encontrarte con Jesús. </h2>
                          <p className="planifica-family-desc">Creemos que nadie debe caminar solo. En este espacio, abrimos las puertas para que cada miembro de tu hogar experimente el amor transformador de Jesús en un ambiente de gracia y aceptación. Más que una reunión, somos una familia extendida donde podrás echar raíces, fortalecer tus vínculos y descubrir el propósito que Dios tiene para ustedes. ¡Bienvenidos a casa!.</p>
                          <a href="/#grupos" className="planifica-family-btn">Aprende más</a>
                      </div>
                      <div className="planifica-family-img">
                          <img src="/image/FamiliaIglesia.jpg" alt="Jóvenes en comunidad" />
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Formulario */}
      <section className="planifica-form-section" id="planifica-form">
          <div className="planifica-form-bg"></div>
          <div className="container">
              <div className="planifica-form-card">
                  <div className="planifica-form-header">
                      <span className="planifica-form-badge">Planifica tu visita</span>
                      <h2 className="planifica-form-title">Avísanos que vendrás</h2>
                      <p className="planifica-form-sub">¡No podemos esperar para conocerte! Avísanos y tendremos un obsequio especial para ti.</p>
                  </div>
                  <form className="planifica-form" onSubmit={handlePlanificaVisita}>
                      <div className="planifica-form-grid">
                          <div className="planifica-form-group">
                              <label htmlFor="planifica-nombre">Nombre completo *</label>
                              <input type="text" id="planifica-nombre" name="nombre" placeholder="Tu nombre" required />
                          </div>
                          <div className="planifica-form-group">
                              <label htmlFor="planifica-email">Correo electrónico *</label>
                              <input type="email" id="planifica-email" name="email" placeholder="tu@email.com" required />
                          </div>
                          <div className="planifica-form-group">
                              <label htmlFor="planifica-telefono">Teléfono</label>
                              <input type="tel" id="planifica-telefono" name="telefono" placeholder="Ej. (57) 300 123 4567" />
                          </div>
                          <div className="planifica-form-group">
                              <label htmlFor="planifica-fecha">¿Cuándo nos visitarás?</label>
                              <input type="date" id="planifica-fecha" name="fecha" />
                          </div>
                          <div className="planifica-form-group planifica-form-group--full">
                              <label htmlFor="planifica-acompanantes">¿Vendrá alguien contigo?</label>
                              <textarea id="planifica-acompanantes" name="mensaje" rows={3} placeholder="Ej: Mi esposa y dos hijos"></textarea>
                          </div>
                      </div>
                      <button type="submit" className="planifica-form-submit" disabled={isSubmitting}>
                          <Send size={16} className="inline mr-2" />
                          {isSubmitting ? "Enviando..." : "Enviar aviso"}
                      </button>
                  </form>
              </div>
          </div>
      </section>
      <SuccessModal 
        isOpen={successModal.show} 
        title={successModal.title} 
        message={successModal.message} 
        onClose={() => setSuccessModal({ ...successModal, show: false })} 
      />
    </>
  );
}
