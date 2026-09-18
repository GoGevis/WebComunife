"use client";

import React, { useState, useEffect } from "react";
import { X, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function CronogramaModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // El cronograma original se mostraba a los 2 segundos
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`cronograma-overlay ${isOpen ? "cronograma-open" : ""}`} aria-hidden={!isOpen} role="dialog" aria-modal="true" aria-label="Cronograma de Actividades">
        <div className="cronograma-modal">
            <button type="button" className="cronograma-close" aria-label="Cerrar cronograma" onClick={() => setIsOpen(false)}>
                <X size={20} strokeWidth={2.5} />
            </button>
            <div className="cronograma-img-wrap">
                <img src="/image/CronogramaActividades.jpg" alt="Cronograma de Actividades - Comunidad Cristiana de fe y Sabiduría" className="cronograma-img" />
            </div>
            <div className="cronograma-footer">
                <Link href="/contacto" className="cronograma-contact-btn" onClick={() => setIsOpen(false)}>
                    <MessageSquare size={20} className="inline mr-2" />
                    Contáctanos
                </Link>
                <button type="button" className="cronograma-cerrar-btn" onClick={() => setIsOpen(false)}>
                    Cerrar
                </button>
            </div>
        </div>
    </div>
  );
}
