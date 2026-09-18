"use client";

import React, { useState, useEffect } from "react";
import { HeartHandshake, X, ArrowRight, ShieldCheck, CreditCard, CheckCircle2, FileText, Download } from "lucide-react";

export default function DonationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("Diezmo");
  const [amount, setAmount] = useState<number | "">("");
  const [frequency, setFrequency] = useState("Única vez");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");

  // Abrir modal si la URL contiene #donaciones
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#donaciones") {
        setIsOpen(true);
        // Removemos el hash para que vuelva a funcionar el click la proxima vez
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    
    // Check initial
    handleHashChange();
    
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const close = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStep(1);
      setCategory("Diezmo");
      setAmount("");
      setFrequency("Única vez");
      setDonorName("");
      setDonorEmail("");
    }, 300);
  };

  const handleNextStep1 = () => {
    if (!amount || amount <= 0) {
      alert("Por favor selecciona o ingresa un monto válido.");
      return;
    }
    setStep(2);
  };

  const handlePay = () => {
    if (!donorName || !donorEmail) {
      alert("Por favor ingresa tu nombre y correo para el certificado.");
      return;
    }
    // Simulate payment
    setStep(3);
  };

  const handleDownloadCert = () => {
    // Generate dummy blob for download simulation
    const blob = new Blob([`Certificado de Donación\nNombre: ${donorName}\nConcepto: ${category}\nMonto: $${amount}\nFrecuencia: ${frequency}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `certificado-comunife-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="donation-modal-overlay">
      <div className="donation-modal card-premium">
        <div className="donation-modal-header">
          <HeartHandshake size={24} />
          <h2 className="donation-modal-title">Dar con Propósito</h2>
          <p className="donation-modal-sub">Tu generosidad construye el Reino.</p>
          <button type="button" className="donation-modal-close" onClick={close}>
            <X size={20} />
          </button>
        </div>

        <div className="donation-modal-body">
          {/* Paso 1 */}
          <div className={`donation-step ${step === 1 ? "" : "hidden"}`}>
            <p className="donation-step-title">1. ¿Qué deseas entregar hoy?</p>
            <div className="donation-categories">
              {["Diezmo", "Ofrenda", "Misiones", "Pro-Templo"].map((cat) => (
                <button 
                  key={cat} 
                  type="button" 
                  className={`donation-cat-opt ${category === cat ? "active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="donation-step-title" style={{ marginTop: "16px" }}>2. Selecciona o ingresa el monto (COP)</p>
            <div className="donation-amounts">
              {[50000, 100000, 500000].map((val) => (
                <button 
                  key={val} 
                  type="button" 
                  className={`donation-amount-opt ${amount === val ? "active" : ""}`}
                  onClick={() => setAmount(val)}
                >
                  ${val.toLocaleString("es-CO")}
                </button>
              ))}
              <div className="donation-custom-amount">
                <span className="currency-symbol">$</span>
                <input 
                  type="number" 
                  placeholder="Otro monto" 
                  value={amount} 
                  onChange={(e) => setAmount(Number(e.target.value))} 
                />
              </div>
            </div>

            <p className="donation-step-title" style={{ marginTop: "16px" }}>3. ¿Con qué frecuencia?</p>
            <div className="donation-frequency">
              {["Única vez", "Mensual", "Quincenal"].map((freq) => (
                <button 
                  key={freq} 
                  type="button" 
                  className={`donation-freq-opt ${frequency === freq ? "active" : ""}`}
                  onClick={() => setFrequency(freq)}
                >
                  {freq}
                </button>
              ))}
            </div>

            <div className="donation-total-display" style={{ marginTop: "16px" }}>
              <span>Total <em>({frequency})</em>: </span>
              <strong>${Number(amount || 0).toLocaleString("es-CO")}</strong>
            </div>

            <button type="button" className="donation-next-btn" onClick={handleNextStep1}>
              Continuar al Pago
              <ArrowRight size={18} className="inline ml-2" />
            </button>
          </div>

          {/* Paso 2 */}
          <div className={`donation-step ${step === 2 ? "" : "hidden"}`}>
            <p className="donation-step-title">3. Tus datos para el Certificado</p>
            <div className="donation-form-group">
              <label>Nombre Completo *</label>
              <input 
                type="text" 
                placeholder="Como aparecerá en el certificado" 
                value={donorName} 
                onChange={(e) => setDonorName(e.target.value)} 
              />
            </div>
            <div className="donation-form-group" style={{ marginTop: "15px" }}>
              <label>Correo Electrónico *</label>
              <input 
                type="email" 
                placeholder="Para enviarte el certificado" 
                value={donorEmail} 
                onChange={(e) => setDonorEmail(e.target.value)} 
              />
            </div>

            <div className="donation-summary-card" style={{ marginTop: "24px" }}>
              <div className="summary-item"><span>Concepto:</span> <strong>{category}</strong></div>
              <div className="summary-item"><span>Monto:</span> <strong>${Number(amount || 0).toLocaleString("es-CO")}</strong></div>
            </div>
            <p className="donation-security-notice">
              <ShieldCheck size={18} className="inline mr-2" />
              Tu donación se procesará mediante una pasarela segura (PSE, Tarjetas) o efectivo local.
            </p>
            <button type="button" className="donation-pay-btn" onClick={handlePay}>
              <CreditCard size={18} className="inline mr-2" />
              Pagar ahora de forma segura
            </button>
            <button type="button" className="donation-back-btn" onClick={() => setStep(1)}>
              Regresar
            </button>
          </div>

          {/* Paso 3 */}
          <div className={`donation-step ${step === 3 ? "" : "hidden"}`}>
            <div className="donation-success-icon">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="donation-success-title">¡Gracias por tu Generosidad!</h3>
            <p className="donation-success-text">Tu aporte ha sido recibido con éxito. Dios bendiga tu vida y tu hogar.</p>

            <div className="donation-cert-box">
              <FileText size={24} />
              <div className="donation-cert-info">
                <span>Certificado generado con éxito</span>
                <small>certificado-comunife-001.txt</small>
              </div>
              <button type="button" className="donation-cert-btn" onClick={handleDownloadCert}>
                Descargar
                <Download size={16} className="inline ml-1" />
              </button>
            </div>

            <p className="donation-cert-notice">También hemos enviado una copia a tu correo electrónico.</p>
            <button type="button" className="donation-next-btn" onClick={close} style={{ background: "var(--navy-mid)" }}>
              Finalizar
            </button>
          </div>
        </div>

        <div className="donation-modal-footer">
          <div className="payment-logos">
            <img src="/image/pagos_colombia.png" alt="PSE Visa Mastercard" style={{ height: "40px", objectFit: "contain", width: "auto" }} />
          </div>
          <p><ShieldCheck size={14} className="inline mr-1" /> Transacción encriptada</p>
        </div>
      </div>
    </div>
  );
}
