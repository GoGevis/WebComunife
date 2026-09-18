"use client";

import React, { useState, useEffect } from "react";
import { X, Send } from "lucide-react";
import versiculosData from "@/data/versiculos.json";
import SuccessModal from "./SuccessModal";

export default function DailyVerseModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [verse, setVerse] = useState({ versiculo: "", referencia: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState({ show: false, title: '', message: '' });

  useEffect(() => {
    // Select a random verse
    const randomVerse = versiculosData[Math.floor(Math.random() * versiculosData.length)];
    setVerse(randomVerse);

    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleSendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;

    try {
      const res = await fetch("/api/versiculo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          versiculo: verse.versiculo,
          referencia: verse.referencia
        })
      });
      const result = await res.json();
      
      if (res.ok && result.ok) {
        setSuccessModal({
          show: true,
          title: "¡Versículo Enviado!",
          message: "Revisa tu bandeja de entrada, te hemos enviado la promesa de hoy."
        });
        setIsOpen(false);
        (e.target as HTMLFormElement).reset();
      } else {
        alert("Error al enviar el versículo: " + (result.error || "Inténtalo de nuevo."));
      }
    } catch (err) {
      alert("Error de red. Verifica tu conexión e intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Ya no usamos "if (!isOpen) return null;" porque el CSS se encarga de mostrar/ocultar con .popup-open.
  
  return (
    <>
    <div className={`popup-overlay ${isOpen ? "popup-open" : ""}`} aria-hidden={!isOpen} style={{ zIndex: 3000 }}>
      <div className={`popup-box popup-box--versiculo ${isOpen ? "popup-open" : ""}`}>
        <button type="button" className="popup-close" onClick={() => setIsOpen(false)} aria-label="Cerrar">
          <X size={24} />
        </button>
        <h2 className="popup-title">Tu Versículo del día</h2>
        <div className="popup-versiculo-wrap">
          <p className="popup-versiculo-text">"{verse.versiculo}"</p>
          <p className="popup-versiculo-ref">— {verse.referencia}</p>
        </div>
        <form className="popup-form" onSubmit={handleSendEmail}>
          <input 
            type="email" 
            name="email" 
            placeholder="Tu correo para recibir el versículo" 
            required 
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button type="submit" className="popup-btn flex items-center justify-center gap-2 w-full" style={{ padding: '10px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }} disabled={isSubmitting}>
            <Send size={16} /> {isSubmitting ? "Enviando..." : "Enviar a mi correo"}
          </button>
          <p className="form-privacy-note mt-3 text-xs text-gray-400 text-center">
            Tus datos están seguros. No compartimos información con terceros.
          </p>
        </form>
      </div>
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
