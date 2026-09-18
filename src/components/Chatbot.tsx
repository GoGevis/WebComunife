"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Bot, Send } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "¡Hola! Soy tu asistente de Comunife y Sabiduría. ¿En qué puedo apoyarte u orar por ti hoy?", sender: "bot" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue, sender: "user" as const };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Respuesta simulada
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: "¡Amén! Hemos recibido tu mensaje. Dios tiene el control. Estaremos orando por esto.",
        sender: "bot" as const
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div className="chatbot-container" style={{ zIndex: 99992 }}>
      {/* Ventana de chat */}
      <div className={`chatbot-window ${isOpen ? "active" : ""}`} aria-hidden={!isOpen}>
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <span className="chatbot-avatar">
              <Bot size={24} />
            </span>
            <div>
              <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600 }}>Asistente Comunife</h3>
              <span className="chatbot-status">En línea para ayudarte</span>
            </div>
          </div>
          <button type="button" className="chatbot-close" onClick={() => setIsOpen(false)} aria-label="Cerrar chat">
            <X size={20} />
          </button>
        </div>

        <div className="chatbot-messages" style={{ flex: 1, padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "15px" }}>
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.sender}`} style={{
              padding: "12px 16px",
              borderRadius: "18px",
              fontSize: "0.95rem",
              maxWidth: "85%",
              lineHeight: 1.5,
              alignSelf: msg.sender === "bot" ? "flex-start" : "flex-end",
              background: msg.sender === "bot" ? "#f1f5f9" : "#2563eb",
              color: msg.sender === "bot" ? "#0f172a" : "#ffffff",
              borderBottomLeftRadius: msg.sender === "bot" ? "4px" : "18px",
              borderBottomRightRadius: msg.sender === "user" ? "4px" : "18px",
            }}>
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input-area" onSubmit={handleSubmit} style={{
          display: "flex",
          padding: "16px",
          background: "#ffffff",
          borderTop: "1px solid #e2e8f0",
          gap: "10px"
        }}>
          <input 
            type="text" 
            placeholder="Escribe tu mensaje o petición..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{
              flex: 1,
              padding: "12px 16px",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              fontSize: "0.95rem",
              outline: "none",
            }}
          />
          <button type="submit" style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "#2563eb",
            color: "#ffffff",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer"
          }}>
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* Botón Flotante */}
      <button 
        type="button" 
        className="chatbot-trigger" 
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="chatbot-trigger-badge">IA</span>
        <MessageSquare size={28} className="icon-open" />
      </button>
    </div>
  );
}
