import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-bottom">
            <nav
              aria-label="Enlaces institucionales"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '18px',
                marginBottom: '16px',
                fontSize: '0.92rem',
              }}
            >
              <Link href="/about">About</Link>
              <Link href="/nosotros">Sobre Nosotros</Link>
              <Link href="/planifica-visita">Planifica tu Visita</Link>
              <Link href="/eres-nuevo">¿Eres Nuevo?</Link>
              <Link href="/muro-oracion">Muro de Oración</Link>
              <Link href="/contacto">Contacto</Link>
              <Link href="/privacidad">Política de Privacidad</Link>
              <Link href="/aviso-legal">Aviso Legal y Términos</Link>
              <a href="/llms.txt">llms.txt</a>
            </nav>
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
