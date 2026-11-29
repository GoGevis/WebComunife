"use client";

import React, { useState, useEffect, useRef } from "react";
import { Clock, Timer, Calendar, MapPin, Video, KeyRound, Repeat, PlayCircle, MessageSquare, User, ArrowRight, Sparkles, X, BookOpenCheck, ShieldCheck, CreditCard, CheckCircle2, FileText, Download, Mail, Phone, Send, ChevronLeft, ChevronRight } from "lucide-react";
import SuccessModal from "@/components/SuccessModal";

export default function HomeContent() {
  const eventsContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState({ show: false, title: '', message: '' });

  const scrollEvents = (direction: 'left' | 'right') => {
    if (eventsContainerRef.current) {
      const scrollAmount = 320; // Aproximadamente el ancho de una tarjeta + gap
      eventsContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    let animationId: number;

    const animateScroll = () => {
      if (!isHovered && eventsContainerRef.current) {
        const container = eventsContainerRef.current;
        // Incremento muy sutil para scroll continuo (1px por frame)
        container.scrollLeft += 0.5;
        
        // Si llega al final, regresa suavemente al inicio
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 1) {
           container.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(animateScroll);
    };

    animationId = requestAnimationFrame(animateScroll);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('activo');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.revelar');
    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }, []);

  const handlePlanificaVisita = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.origen = "Formulario - Planifica tu Visita (Página Principal)";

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
      <section className="invite-section">
          <div className="container">
              <div className="invite-grid">
                  <div className="invite-main">
                      <div className="invite-glass">
                          <h2 className="invite-title">¡Únete a nosotros en la iglesia este domingo!</h2>
                      </div>
                  </div>
                  <div className="invite-info">
                      <div className="invite-info-item">
                          <span className="invite-info-icon"><Clock size={20} /></span>
                          <h3 className="invite-subtitle">Horarios de servicio</h3>
                      </div>
                      <div className="invite-info-item">
                          <span className="invite-info-icon"><Timer size={20} /></span>
                          <p className="invite-desc">Nuestros servicios de fin de semana duran 2 horas.</p>
                      </div>
                      <div className="invite-info-item">
                          <span className="invite-info-icon"><Calendar size={20} /></span>
                          <p className="invite-times">Domingos a las 10 am - 12:00 m.</p>
                      </div>
                      <a href="#contacto" className="invite-btn">Planifica tu visita</a>
                  </div>
              </div>
          </div>
      </section>

      <section className="welcome-dark" id="bienvenida">
          <div className="container">
              <div className="welcome-dark-grid">
                  <div className="welcome-dark-text revelar">
                      <p className="welcome-dark-label">Bienvenido</p>
                      <h2 className="welcome-dark-title">Nuestra esencia: Seguir a <span className="planifica-family-highlight">Jesús</span>, amar como Él</h2>
                      <p className="welcome-dark-desc">Somos un mosaico de historias, rostros y familias de todos los ámbitos, unidos por un mismo anhelo: ser más como Jesús.</p>
                      <p className="welcome-dark-desc">En Comunife y Sabiduría, la fe no se vive en solitario; caminamos juntos a través de grupos pequeños, celebraciones dominicales y eventos especiales. Aquí hay un lugar para ti en esta mesa, para recorrer la vida en familia y crecer en el conocimiento de nuestro Salvador.</p>
                      <a href="#historia" className="welcome-dark-btn">Sobre nosotros</a>
                  </div>
                  <div className="welcome-dark-img revelar">
                      <img src="/image/Comunidad01.jpg" alt="Comunife y Sabiduría - Culto" />
                  </div>
              </div>
          </div>
      </section>

      <section className="events" id="eventos">
          <div className="container">
              <h2 className="section-title revelar">REUNIONES Y EVENTOS</h2>
              <div 
                  className="events-container-wrapper" 
                  onMouseEnter={() => setIsHovered(true)} 
                  onMouseLeave={() => setIsHovered(false)}
              >
                  <button type="button" className="carousel-btn carousel-btn--prev" onClick={() => scrollEvents('left')} aria-label="Anterior">
                      <ChevronLeft size={24} />
                  </button>
                  <div className="events-cards" id="events-cards-container" ref={eventsContainerRef}>
                      <article className="event-card-new revelar">
                          <div className="event-card-img">
                              <img src="/image/Discipulado01.jpg" alt="Comunidad Familiar" />
                          </div>
                          <div className="event-card-body">
                              <h3 className="event-card-title">Comunidad Familiar - Prédica</h3>
                              <p className="event-card-meta"><Calendar size={14} className="inline mr-1" /> Miércoles 07:00 p. m.</p>
                              <p className="event-card-location"><Video size={14} className="inline mr-1" /> Vía Zoom</p>
                              <p className="event-card-location" style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}><KeyRound size={14} className="inline mr-1" /> ID: 366-565-69-31 &nbsp;|&nbsp; Clave: 63-28-48</p>
                          </div>
                      </article>
                      <article className="event-card-new revelar">
                          <div className="event-card-img">
                              <img src="/image/Hero01.jpg" alt="La reunión" />
                          </div>
                          <div className="event-card-body">
                              <h3 className="event-card-title">Reunión Dominical</h3>
                              <p className="event-card-meta"><Calendar size={14} className="inline mr-1" /> 08 de febrero de 2026, 10:00</p>
                              <p className="event-card-location"><MapPin size={14} className="inline mr-1" /> Iglesia Comunidad Cristiana de fe</p>
                          </div>
                      </article>
                      <article className="event-card-new revelar">
                          <div className="event-card-img">
                              <img src="/image/AlboradaConDios.jpg" alt="Alborada con Dios" />
                          </div>
                          <div className="event-card-body">
                              <h3 className="event-card-title">Alborada con Dios</h3>
                              <p className="event-card-meta"><Calendar size={14} className="inline mr-1" /> Todos Martes - Viernes 06:00 a. m.</p>
                              <p className="event-card-location"><Video size={14} className="inline mr-1" /> Vía Zoom</p>
                              <p className="event-card-location" style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}><KeyRound size={14} className="inline mr-1" /> ID: 366-565-69-31 &nbsp;|&nbsp; Clave: 63-28-48</p>
                          </div>
                      </article>
                      <article className="event-card-new revelar">
                          <div className="event-card-img">
                              <img src="/image/ClinicaDelAlma.png" alt="Clinica del Alma" />
                          </div>
                          <div className="event-card-body">
                              <h3 className="event-card-title">Clínica del Alma</h3>
                              <p className="event-card-meta"><Calendar size={14} className="inline mr-1" /> Sábados 08:30 a 10:00</p>
                              <p className="event-card-location" style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}><Repeat size={14} className="inline mr-1" /> Cada 15 días</p>
                              <p className="event-card-location"><MapPin size={14} className="inline mr-1" /> Sede del Campín</p>
                          </div>
                      </article>
                  </div>
                  <button type="button" className="carousel-btn carousel-btn--next" onClick={() => scrollEvents('right')} aria-label="Siguiente">
                      <ChevronRight size={24} />
                  </button>
              </div>
              <div className="events-footer">
                  <div className="events-carousel-indicator"></div>
                  <a href="#eventos" className="invite-btn">
                      <Calendar size={20} className="inline mr-2" />
                      Todos los eventos
                  </a>
              </div>
          </div>
      </section>

      <section className="anio-restitucion" id="restitucion">
          <div className="anio-restitucion-inner container revelar">
              <div className="chalk-board">
                  <div className="chalk-board-lines"></div>
                  <h2 className="chalk-title">AÑO &nbsp; DE &nbsp; RESTITUCIÓN</h2>
                  <div className="chalk-verse">
                      <p className="chalk-text">
                          Vosotros también,
                          <span className="chalk-green"> Hijos de Sion,</span>
                          <span className="chalk-orange"> alegraos y gozaos en JEHOVÁ vuestro Dios,</span>
                          porque os ha dado la primera lluvia a su tiempo,
                          <span className="chalk-magenta"> y hará descender sobre vosotros lluvia temprana y tardía</span>
                          como al principio.
                          <span className="chalk-green-bright"> Las eras se llenarán de trigo, y los lagares rebosarán de vino y aceite.</span>
                      </p>
                      <p className="chalk-text">
                          <span className="chalk-highlight-yellow">Y OS RESTITUIRÉ</span>
                          los años que se comió la oruga, el saltón, el revoltón y la langosta, mi gran ejército que envié contra vosotros.
                          <span className="chalk-green"> Comeréis hasta saciaros</span>
                          y
                          <span className="chalk-orange"> ALABARÉIS EL NOMBRE DE JEHOVÁ VUESTRO DIOS,</span>
                          el cual hizo maravillas con vosotros; y nunca jamás será mi pueblo avergonzado.
                          <span className="chalk-blue"> Y conoceréis que en medio de Israel estoy yo, y que Yo soy JEHOVÁ vuestro Dios, y no hay otro,</span>
                          y mi pueblo jamás será avergonzado.
                      </p>
                      <p className="chalk-reference">JOEL 2:23-27</p>
                  </div>
              </div>
          </div>
      </section>

      <section className="mission-quote" id="mision">
          <img src="/image/Manos.png" alt="" className="mission-quote-bg-img" aria-hidden="true" />
          <div className="container mission-quote-inner revelar">
              <p className="mission-quote-text">
                  <span className="mission-quote-highlight">NUESTRA VISION ES: </span> 
                  "Traer y dar a conocer la gloria y la presencia de Dios a toda persona."
              </p>
          </div>
      </section>

      <section className="sermon" id="media">
          <div className="container">
              <h2 className="section-title revelar">ÚLTIMA PRÉDICA</h2>
              <div className="sermon-card revelar">
                  <div className="sermon-card-video">
                      <img src="https://img.youtube.com/vi/ftaNRe6zGis/hqdefault.jpg" alt="Prédica" />
                      <div className="sermon-card-play"><PlayCircle size={48} /></div>
                  </div>
                  <div className="sermon-card-info">
                      <p className="sermon-card-date"><Calendar size={16} className="inline mr-1" /> 1 de febrero de 2026</p>
                      <h3 className="sermon-card-title"><MessageSquare size={16} className="inline mr-1" /> Ha llegado la hora</h3>
                      <p className="sermon-card-pastor"><User size={16} className="inline mr-1" /> Jesus Suarez</p>
                      <div className="sermon-card-actions">
                          <button type="button" className="sermon-card-btn">Ver ahora <ArrowRight size={16} className="ml-1" /></button>
                          <button type="button" className="sermon-card-btn sermon-card-btn--ia"><Sparkles size={16} className="mr-1" /> Resumen IA</button>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      <section className="oracion-banner" id="oracion">
          <div className="oracion-banner-bg"></div>
          <div className="container oracion-banner-inner revelar">
              <div className="oracion-banner-content">
                  <h2 className="oracion-banner-title">¿NECESITAS QUE OREMOS POR TI?</h2>
                  <p className="oracion-banner-verse">"Y esta es la confianza que tenemos en él, que si pedimos alguna cosa conforme a su voluntad, él nos oye." <br /> <span>— 1 Juan 5:14</span></p>
                  <a href="/muro-oracion" className="oracion-banner-btn">
                      <Sparkles size={20} className="mr-2" />
                      Ir al Muro de Oración 3D
                  </a>
              </div>
          </div>
      </section>

      <section className="welcome-dark" id="donaciones">
          <div className="container">
              <div className="welcome-dark-grid">
                  <div className="welcome-dark-text revelar">
                      <p className="welcome-dark-label">Dar con propósito</p>
                      <h2 className="welcome-dark-title">Tu generosidad <span className="planifica-family-highlight">transforma</span> vidas y construye el Reino</h2>
                      <p className="welcome-dark-desc">Cada donación tiene un impacto eterno. Únete a esta misión.</p>
                      <button type="button" className="welcome-dark-btn" id="donate-now-trigger">Donar ahora (PSE/Tarjetas)</button>
                  </div>
                  <div className="welcome-dark-img revelar">
                      <img src="/image/Donar.png" alt="Comunife y Sabiduría - Dar con propósito" />
                  </div>
              </div>
          </div>
      </section>

      <section className="planifica-form-section" id="contacto">
          <div className="planifica-form-bg"></div>
          <div className="container">
              <div className="planifica-form-card revelar">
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
      
      <section className="planifica-info">
          <div className="container">
              <div className="planifica-info-grid">
                  <div className="planifica-info-card revelar">
                      <h3><Clock size={20} className="inline mr-2" /> Horarios de servicio</h3>
                      <p>Cada domingo</p>
                      <p><strong>Presencial y Online</strong></p>
                      <p><strong>10:00 am - 12:00 m</strong></p>
                  </div>
                  <div className="planifica-info-card revelar">
                      <h3><MapPin size={20} className="inline mr-2" /> Ubicación</h3>
                      <p><strong>Comunidad Cristiana de fe y Sabiduría</strong></p>
                      <p>Calle 63 # 28-48</p>
                      <p>Bogotá, Colombia</p>
                  </div>
                  <div className="planifica-info-card revelar">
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
