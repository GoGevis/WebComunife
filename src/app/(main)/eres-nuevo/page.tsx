"use client";

import React from "react";

export default function EresNuevoPage() {
  const handleRegistro = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.origen = data.origen || "Formulario - ¿Eres Nuevo?";

    try {
      const res = await fetch("/api/web-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        alert("¡Registro exitoso! Nos comunicaremos contigo muy pronto.");
        (e.target as HTMLFormElement).reset();
      } else {
        alert("Error al enviar. Inténtalo de nuevo.");
      }
    } catch (err) {
      alert("Error de red.");
    }
  };

  return (
    <>
      <section className="hero-nuevo">
          <div className="hero-nuevo-bg"></div>
          <div className="hero-nuevo-overlay"></div>
          <div className="hero-nuevo-content">
              <h1>Te damos la bienvenida a esta tu casa</h1>
          </div>
      </section>

      <section className="registro-section">
          <div className="registro-form-wrap">
                  <p className="registro-intro">Nos comunicaremos contigo</p>
                  <h2 className="registro-title">Déjanos tus datos</h2>
                  <form className="registro-form" onSubmit={handleRegistro}>
                      <div className="registro-grid">
                          <div className="form-group">
                              <label htmlFor="primer-nombre">Primer Nombre <span className="req">*</span></label>
                              <input type="text" id="primer-nombre" name="primer_nombre" required />
                          </div>
                          <div className="form-group">
                              <label htmlFor="segundo-nombre">Segundo Nombre</label>
                              <input type="text" id="segundo-nombre" name="segundo_nombre" />
                          </div>
                          <div className="form-group">
                              <label htmlFor="primer-apellido">Primer Apellido <span className="req">*</span></label>
                              <input type="text" id="primer-apellido" name="primer_apellido" required />
                          </div>
                          <div className="form-group">
                              <label htmlFor="segundo-apellido">Segundo Apellido</label>
                              <input type="text" id="segundo-apellido" name="segundo_apellido" />
                          </div>
                          <div className="form-group">
                              <label htmlFor="telefono">Teléfono móvil <span className="req">*</span></label>
                              <input type="tel" id="telefono" name="telefono" required />
                          </div>
                          <div className="form-group">
                              <label htmlFor="email">Correo electrónico <span className="req">*</span></label>
                              <input type="email" id="email" name="email" required />
                          </div>
                          <div className="form-group">
                              <label htmlFor="tipo-documento">Tipo de documento</label>
                              <select id="tipo-documento" name="tipo_documento">
                                  <option value="">Tipo de documento</option>
                                  <option value="cc">Cédula de ciudadanía</option>
                                  <option value="ce">Cédula de extranjería</option>
                                  <option value="ti">Tarjeta de identidad</option>
                                  <option value="pasaporte">Pasaporte</option>
                              </select>
                          </div>
                          <div className="form-group">
                              <label htmlFor="numero-documento">Número de documento</label>
                              <input type="text" id="numero-documento" name="numero_documento" />
                          </div>
                          <div className="form-group">
                              <label htmlFor="fecha-nacimiento">Fecha de nacimiento</label>
                              <input type="date" id="fecha-nacimiento" name="fecha_nacimiento" />
                          </div>
                          <div className="form-group">
                              <label htmlFor="estado-civil">Estado civil</label>
                              <select id="estado-civil" name="estado_civil">
                                  <option value="">Estado civil</option>
                                  <option value="soltero">Soltero(a)</option>
                                  <option value="casado">Casado(a)</option>
                                  <option value="union">Unión libre</option>
                                  <option value="divorciado">Divorciado(a)</option>
                                  <option value="viudo">Viudo(a)</option>
                              </select>
                          </div>
                          <div className="form-group">
                              <label htmlFor="profesion">Profesión</label>
                              <select id="profesion" name="profesion">
                                  <option value="">Por favor selecciona una profesión</option>
                                  <option value="estudiante">Estudiante</option>
                                  <option value="empleado">Empleado(a)</option>
                                  <option value="independiente">Independiente</option>
                                  <option value="docente">Docente</option>
                                  <option value="otro">Otra</option>
                              </select>
                          </div>
                          <div className="form-group">
                              <label htmlFor="ocupacion">Ocupación</label>
                              <select id="ocupacion" name="ocupacion">
                                  <option value="">Por favor selecciona una ocupación</option>
                                  <option value="tiempo-completo">Tiempo completo</option>
                                  <option value="medio-tiempo">Medio tiempo</option>
                                  <option value="hogar">Hogar</option>
                                  <option value="jubilado">Jubilado(a)</option>
                                  <option value="otro">Otra</option>
                              </select>
                          </div>
                          <div className="form-group">
                              <label htmlFor="origen">Origen del registro <span className="req">*</span></label>
                              <select id="origen" name="origen" required>
                                  <option value="">Origen del registro</option>
                                  <option value="web">Sitio web</option>
                                  <option value="redes">Redes sociales</option>
                                  <option value="invitacion">Invitación</option>
                                  <option value="visita">Visita presencial</option>
                                  <option value="otro">Otro</option>
                              </select>
                          </div>
                          <div className="form-group">
                              <label htmlFor="iglesia">Iglesia más cercana <span className="req">*</span></label>
                              <select id="iglesia" name="iglesia" required>
                                  <option value="">Por favor selecciona una iglesia</option>
                                  <option value="principal">Comunife y Sabiduría - Sede principal</option>
                                  <option value="otra">Otra sede</option>
                              </select>
                          </div>
                      </div>
                      <div className="form-group form-group--full">
                          <label htmlFor="peticion">Petición de oración</label>
                          <textarea id="peticion" name="peticion" rows={4} placeholder="Si tienes alguna petición de oración, escríbela aquí"></textarea>
                      </div>
                      <div className="form-group form-group--full form-group--check">
                          <label className="check-label flex items-start gap-2">
                              <input type="checkbox" name="terminos" required className="mt-1" />
                              <span>Acepto los términos y condiciones de tratamiento de datos de acuerdo con la política de tratamiento de datos de Comunife y Sabiduría <span className="req">*</span></span>
                          </label>
                      </div>
                      <button type="submit" className="btn-registro">Registrar mis datos</button>
                  </form>
                  <p className="registro-note"><span className="req">*</span> Campos obligatorios</p>
          </div>
      </section>
    </>
  );
}
