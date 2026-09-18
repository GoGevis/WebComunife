import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, title, message, onClose }: SuccessModalProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
    } else {
      setTimeout(() => setShow(false), 300); // Wait for fade out animation
    }
  }, [isOpen]);

  if (!show && !isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[9999] flex items-center justify-center px-4 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div 
        className={`bg-white rounded-[24px] shadow-2xl w-full max-w-sm transform transition-all duration-300 relative text-center flex flex-col items-center ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}
        style={{ padding: '32px' }}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors flex items-center justify-center"
          style={{ width: '32px', height: '32px' }}
          aria-label="Cerrar"
        >
          <X size={18} />
        </button>
        
        <div 
          className="bg-emerald-100 text-emerald-500 shadow-inner flex items-center justify-center mb-5"
          style={{ width: '72px', height: '72px', borderRadius: '50%' }}
        >
          <CheckCircle2 size={40} strokeWidth={2.5} />
        </div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-3" style={{ margin: '0 0 12px 0' }}>{title}</h3>
        <p className="text-slate-600 leading-relaxed" style={{ margin: '0 0 32px 0' }}>{message}</p>
        
        <button 
          onClick={onClose}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center"
          style={{ width: '100%', maxWidth: '200px', height: '48px', borderRadius: '9999px', padding: '0 24px', margin: '0' }}
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
