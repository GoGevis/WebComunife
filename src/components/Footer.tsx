import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-bottom">
            <p style={{ fontSize: '0.9em', lineHeight: 1.5, color: 'var(--gray-400)' }}>
                <strong>Iglesia Comunidad Cristiana de Fe y Sabiduría &quot;I.C.F.S.&quot;</strong><br/>
                Entidad Religiosa Sin Ánimo de Lucro | Resolución 1024 del 26 de mayo de 1998 (MinInterior)<br/>
                Bogotá, D.C. | Representante Legal Histórico: Carlos Arturo Torres
            </p>
            <p style={{ marginTop: '10px' }}>
                &copy; {new Date().getFullYear()} Comunife y Sabiduría. Todos los derechos reservados. Diseñado por <a href="https://gogevis.com/" target="_blank" rel="noopener noreferrer">GoGevis</a>
            </p>
        </div>
      </div>
    </footer>
  );
}
