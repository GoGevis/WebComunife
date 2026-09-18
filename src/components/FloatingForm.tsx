"use client";

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import SuccessModal from './SuccessModal';

export default function FloatingForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState({ show: false, title: '', message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.origen = "Flotante - Eres Nuevo";

    try {
      const res = await fetch("/api/eres-nuevo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      
      if (res.ok && result.ok) {
        setSuccessModal({
          show: true,
          title: "¡Mensaje Enviado!",
          message: "Gracias por dejarnos tus datos. Pronto nos pondremos en contacto contigo."
        });
        setIsOpen(false);
        (e.target as HTMLFormElement).reset();
      } else {
        alert("Hubo un error al guardar tus datos: " + (result.error || "Inténtalo de nuevo."));
      }
    } catch (err) {
      alert("Error de red. Verifica tu conexión e intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <div className={`float-eres-nuevo ${isOpen ? 'active' : ''}`} id="float-eres-nuevo">
        <div className={`float-eres-nuevo-panel ${isOpen ? 'active' : ''}`} id="float-eres-nuevo-panel" aria-hidden={!isOpen}>
            <div className="float-eres-nuevo-panel-inner">
                <button type="button" className="float-eres-nuevo-close" id="float-eres-nuevo-close" aria-label="Cerrar" onClick={() => setIsOpen(false)}>
                    <X size={20} />
                </button>
                <h2 className="float-eres-nuevo-title">Déjanos tus datos</h2>
                <p className="float-eres-nuevo-instruction">Recuerda que Dios tiene un plan perfecto para tu vida, incluso
                    en medio de la tormenta. "El Señor te bendiga y te guarde" (Números 6:24).</p>
                <form className="float-eres-nuevo-form" id="form-eres-nuevo-float" onSubmit={handleSubmit}>
                    <div className="float-eres-nuevo-field">
                        <label htmlFor="eres-nuevo-nombre">Nombre</label>
                        <input type="text" id="eres-nuevo-nombre" name="nombre" placeholder="Ej. María" required />
                    </div>
                    <div className="float-eres-nuevo-field">
                        <label htmlFor="eres-nuevo-apellido">Apellido</label>
                        <input type="text" id="eres-nuevo-apellido" name="apellido" placeholder="Ej. García" />
                    </div>
                    <div className="float-eres-nuevo-field">
                        <label htmlFor="eres-nuevo-telefono">Teléfono</label>
                        <input type="tel" id="eres-nuevo-telefono" name="telefono" placeholder="Ej. (57) 300 123 4567" />
                    </div>
                    <div className="float-eres-nuevo-field">
                        <label htmlFor="eres-nuevo-email">Correo electrónico</label>
                        <input type="email" id="eres-nuevo-email" name="email" placeholder="tu@correo.com" required />
                    </div>
                    <div className="float-eres-nuevo-field">
                        <label htmlFor="eres-nuevo-fecha">¿Cuándo nos visitarás?</label>
                        <input type="date" id="eres-nuevo-fecha" name="fecha" />
                    </div>
                    <div className="float-eres-nuevo-field">
                        <label htmlFor="eres-nuevo-mensaje">Mensaje</label>
                        <textarea id="eres-nuevo-mensaje" name="mensaje" rows={4}
                            placeholder="¿En qué podemos ayudarte?"></textarea>
                    </div>
                    <button type="submit" className="float-eres-nuevo-submit" id="float-eres-nuevo-submit" disabled={isSubmitting}>
                      {isSubmitting ? "Enviando..." : "Enviar"}
                    </button>
                    <p className="form-privacy-note"><span className="form-privacy-icon" aria-hidden="true"><svg
                                xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                strokeLinejoin="round">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg></span> Tus datos están seguros. No compartimos información con terceros.</p>
                </form>
            </div>
        </div>
        <button type="button" className="float-eres-nuevo-btn" id="float-eres-nuevo-btn" aria-expanded={isOpen}
            aria-label="Abrir formulario ¿Eres nuevo?" onClick={() => setIsOpen(!isOpen)}>
            <span className="float-eres-nuevo-text">¿Eres nuevo en Comunife y Sabiduría?</span>
            <span className="float-eres-nuevo-icon"><MessageCircle size={20} /></span>
        </button>
    </div>
    <SuccessModal 
      isOpen={successModal.show} 
      title={successModal.title} 
      message={successModal.message} 
      onClose={() => setSuccessModal({ ...successModal, show: false })} 
    />
    </>
  );
}
