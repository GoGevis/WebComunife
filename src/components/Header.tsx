"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Users, UsersRound, PlayCircle, FileText, Sparkles, MapPin, Home, Radio, Calendar, ChevronRight } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="header">
          <div className="container header-inner">
              <Link href="/" className="logo">
                  <img src="/image/LogoCCFS.jpeg" alt="Comunife y Sabiduría" className="logo-img" />
                  Comunife<span> y Sabiduría</span>
              </Link>

              <nav className="nav-desktop">
                  <ul className="nav-list">
                      <li className="nav-item mega-trigger">
                          <Link href="/#nuestra-casa">Todo lo que ofrecemos</Link>
                          <div className="mega-menu">
                              <div className="mega-grid">
                                  {/* Columna izquierda: Accesos rápido */}
                                  <div className="mega-col mega-col--left">
                                      <h3 className="mega-col-title">Accesos rápido</h3>
                                      <hr className="mega-col-sep" />
                                      <nav className="mega-quick">
                                          <Link href="/#pastores" className="mega-quick-item">
                                              <Users size={16} />
                                              <span>Nuestros Pastores</span>
                                          </Link>
                                          <Link href="/#grupos" className="mega-quick-item">
                                              <UsersRound size={16} />
                                              <span>Grupos</span>
                                          </Link>

                                          <Link href="/#media" className="mega-quick-item">
                                              <PlayCircle size={16} />
                                              <span>Últimas Prédicas</span>
                                          </Link>
                                          <Link href="/#blog" className="mega-quick-item">
                                              <FileText size={16} />
                                              <span>Blog</span>
                                          </Link>
                                          <Link href="/eres-nuevo" className="mega-quick-item">
                                              <Sparkles size={16} />
                                              <span>¿Eres nuevo?</span>
                                              <span className="mega-badge">New!</span>
                                          </Link>
                                          <Link href="/planifica-visita" className="mega-quick-item">
                                              <MapPin size={16} />
                                              <span>Planifica tu Visita</span>
                                          </Link>
                                          <Link href="/muro-oracion" className="mega-quick-item">
                                              <Sparkles size={16} />
                                              <span>Muro de Oración 3D</span>
                                              <span className="mega-badge mega-badge--3d">✨ 3D</span>
                                          </Link>
                                      </nav>
                                  </div>
                                  {/* Columna derecha: Conectate con nosotros */}
                                  <div className="mega-col mega-col--right">
                                      <h3 className="mega-col-title">Conectate con nosotros</h3>
                                      <hr className="mega-col-sep" />
                                      <div className="mega-content">
                                          <Link href="/#historia" className="mega-item">
                                              <span className="mega-icon mega-icon--blue"><Home size={20} /></span>
                                              <div className="mega-text">
                                                  <strong>Nuestra Casa</strong>
                                                  <span>Historia, pastores y creencias fundacionales</span>
                                              </div>
                                              <ChevronRight size={16} className="mega-arrow" />
                                          </Link>
                                          <Link href="/#grupos" className="mega-item">
                                              <span className="mega-icon mega-icon--green"><UsersRound size={20} /></span>
                                              <div className="mega-text">
                                                  <strong>Conéctate</strong>
                                                  <span>Grupos de vida, jóvenes, niños y voluntariado</span>
                                              </div>
                                              <ChevronRight size={16} className="mega-arrow" />
                                          </Link>
                                          <Link href="/#media" className="mega-item">
                                              <span className="mega-icon mega-icon--orange"><Radio size={20} /></span>
                                              <div className="mega-text">
                                                  <strong>Media</strong>
                                                  <span>Prédicas en video, podcast, blog y transmisiones en vivo</span>
                                              </div>
                                              <ChevronRight size={16} className="mega-arrow" />
                                          </Link>
                                          <Link href="/#eventos" className="mega-item">
                                              <span className="mega-icon mega-icon--purple"><Calendar size={20} /></span>
                                              <div className="mega-text">
                                                  <strong>Eventos</strong>
                                                  <span>Calendario mensual y conferencias especiales</span>
                                              </div>
                                              <ChevronRight size={16} className="mega-arrow" />
                                          </Link>
                                      </div>
                                      <Link href="/planifica-visita" className="mega-cta">
                                          <MapPin size={16} />
                                          Planifica tu Visita
                                      </Link>
                                  </div>
                              </div>
                          </div>
                      </li>
                      <li className="nav-item"><Link href="/contacto">Contacto</Link></li>
                      <li className="nav-item login-trigger">
                          <Link href="/#ingreso">Ingreso</Link>
                          <div className="login-dropdown">
                              <form className="login-form" id="login-form">
                                  <div className="login-field">
                                      <input type="text" id="login-username" name="username" placeholder="Usuario" required />
                                  </div>
                                  <div className="login-field">
                                      <input type="password" id="login-password" name="password" placeholder="Contraseña" required />
                                  </div>
                                  <div className="login-remember">
                                      <input type="checkbox" id="remember-me" name="remember" />
                                      <label htmlFor="remember-me">Acuerdate de mi</label>
                                  </div>
                                  <button type="submit" className="login-btn">Inicio Sesion Miembros</button>
                                  <div className="login-forgot">
                                      Olvido su <Link href="/#forgot-username">Usuario</Link> o <Link href="/#forgot-password">Contraseña</Link>?
                                  </div>
                              </form>
                          </div>
                      </li>
                      <li className="nav-item cta-nav"><Link href="/#donaciones" className="btn-cta">Donar</Link></li>
                  </ul>
              </nav>

              <button className="hamburger" id="hamburger" aria-label="Abrir menú" onClick={() => setMobileOpen(!mobileOpen)}>
                  <span></span>
                  <span></span>
                  <span></span>
              </button>
          </div>
      </header>

      {/* Menú móvil con glassmorphism */}
      <div className={`mobile-overlay ${mobileOpen ? 'active' : ''}`} id="mobile-overlay">
          <div className="mobile-menu glassmorphism">
              <button className="mobile-close" id="mobile-close" aria-label="Cerrar menú" onClick={() => setMobileOpen(false)}>
                  X
              </button>
              <div className="mobile-menu-header">
                  <img src="/image/LogoCCFS.jpeg" alt="Comunife Logo" className="mobile-logo-img" />
                  <h2>Comunife</h2>
              </div>
              <nav className="mobile-nav">
                  <Link href="/#nuestra-casa" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>Nuestra Casa</Link>
                  <Link href="/#eventos" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>Eventos</Link>
                  <Link href="/#media" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>Media</Link>
                  <Link href="/planifica-visita" className="mobile-nav-item mobile-highlight" onClick={() => setMobileOpen(false)}>Planifica tu Visita</Link>
                  <Link href="/eres-nuevo" className="mobile-nav-item mobile-highlight" onClick={() => setMobileOpen(false)}>¿Eres Nuevo?</Link>
                  <Link href="/muro-oracion" className="mobile-nav-item mobile-highlight" onClick={() => setMobileOpen(false)}>Muro de Oración 3D</Link>
                  <Link href="/contacto" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>Contacto</Link>
              </nav>
              <div className="mobile-menu-footer">
                  <Link href="/#donaciones" className="mobile-donate-btn" onClick={() => setMobileOpen(false)}>Donar con Propósito</Link>
              </div>
          </div>
      </div>
    </>
  );
}
