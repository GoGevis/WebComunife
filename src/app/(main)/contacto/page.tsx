"use client";

import React, { useState } from "react";
import { Clock, MapPin, Mail, Send } from "lucide-react";
import SuccessModal from "@/components/SuccessModal";

export default function ContactoPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState({ show: false, title: '', message: '' });

  const handleContacto = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      
      if (res.ok && result.ok) {
        setSuccessModal({
          show: true,
          title: "¡Mensaje Enviado!",
          message: "Nos pondremos en contacto contigo a la brevedad."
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
      <section className="planifica-hero">
          <div className="planifica-hero-bg"></div>
          <div className="planifica-hero-overlay"></div>
          <div className="planifica-hero-content">
              <p className="planifica-hero-label">Contacto</p>
              <h1 className="planifica-hero-title">¿Tienes alguna pregunta?</h1>
              <h2 className="planifica-hero-sub">Estamos aquí para ayudarte</h2>
              <p className="planifica-hero-text">Escríbenos y te responderemos lo antes posible.</p>
          </div>
      </section>

      <section className="planifica-form-section" id="contacto-form">
          <div className="planifica-form-bg"></div>
          <div className="container">
              <div className="planifica-form-card">
                  <div className="planifica-form-header">
                      <h2 className="planifica-form-title">Escríbenos</h2>
                      <p className="planifica-form-sub">Completa el formulario y nos pondremos en contacto contigo a la brevedad.</p>
                  </div>
                  <form className="planifica-form" onSubmit={handleContacto}>
                      <div className="planifica-form-grid">
                          <div className="planifica-form-group">
                              <label htmlFor="contacto-nombre">Nombre completo *</label>
                              <input type="text" id="contacto-nombre" name="nombre" placeholder="Tu nombre" required />
                          </div>
                          <div className="planifica-form-group">
                              <label htmlFor="contacto-email">Correo electrónico *</label>
                              <input type="email" id="contacto-email" name="email" placeholder="tu@email.com" required />
                          </div>
                          <div className="planifica-form-group">
                              <label htmlFor="contacto-telefono">Teléfono</label>
                              <input type="tel" id="contacto-telefono" name="telefono" placeholder="Ej. (57) 300 123 4567" />
                          </div>
                          <div className="planifica-form-group">
                              <label htmlFor="contacto-asunto">Asunto</label>
                              <select id="contacto-asunto" name="asunto">
                                  <option value="">Selecciona un asunto</option>
                                  <option value="Información general">Información general</option>
                                  <option value="Oración">Oración</option>
                                  <option value="Eventos">Eventos</option>
                                  <option value="Grupos">Grupos</option>
                                  <option value="Otro">Otro</option>
                              </select>
                          </div>
                          <div className="planifica-form-group planifica-form-group--full">
                              <label htmlFor="contacto-mensaje">Mensaje *</label>
                              <textarea id="contacto-mensaje" name="mensaje" rows={4} placeholder="¿En qué podemos ayudarte?" required></textarea>
                          </div>
                      </div>
                      <button type="submit" className="planifica-form-submit" disabled={isSubmitting}>
                          <Send size={16} className="inline mr-2" />
                          {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                      </button>
                  </form>
              </div>
          </div>
      </section>

      <section className="planifica-info">
          <div className="container">
              <div className="planifica-info-grid">
                  <div className="planifica-info-card">
                      <h3><Clock size={20} className="inline mr-2" /> Horarios de servicio</h3>
                      <p>Cada domingo</p>
                      <p><strong>Presencial y Online</strong></p>
                      <p><strong>10:00 am - 12:00 m</strong></p>
                  </div>
                  <div className="planifica-info-card">
                      <h3><MapPin size={20} className="inline mr-2" /> Ubicación</h3>
                      <p><strong>Comunidad Cristiana de fe y Sabiduría</strong></p>
                      <p>Calle 63 # 28-48</p>
                      <p>Bogotá, Colombia</p>
                  </div>
                  <div className="planifica-info-card">
                      <h3><Mail size={20} className="inline mr-2" /> Contáctanos</h3>
                      <p>(57) 3178954011</p>
                      <p><a href="mailto:iglesiacomunidadcristianafs@gmail.com">iglesiacomunidadcristianafs@gmail.com</a></p>
                  </div>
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
