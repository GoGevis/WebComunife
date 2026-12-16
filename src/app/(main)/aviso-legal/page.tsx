import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso Legal y Privacidad | Comunife y Sabiduría",
  description:
    "Información legal, personería jurídica y política de tratamiento de datos personales de la Iglesia Comunidad Cristiana de Fe y Sabiduría.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegalPage() {
  return (
    <main className="container py-16 max-w-4xl mx-auto px-6">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: "var(--deep-navy)" }}>
        Aviso Legal y Política de Privacidad
      </h1>

      <section className="mb-8 space-y-3" style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
        <h2 className="text-xl font-semibold" style={{ color: "var(--deep-navy)" }}>
          1. Titular del Sitio Web
        </h2>
        <p>
          <strong>Iglesia Comunidad Cristiana de Fe y Sabiduría (&quot;I.C.F.S.&quot;)</strong>,
          Entidad Religiosa Sin Ánimo de Lucro reconocida mediante{" "}
          <strong>Resolución 1024 del 26 de mayo de 1998</strong> del Ministerio del Interior de
          Colombia.
        </p>
        <p>
          <strong>Domicilio:</strong> Calle 63 # 28-48, Bogotá, D.C., Colombia.
          <br />
          <strong>Correo de contacto:</strong>{" "}
          <a href="mailto:iglesiacomunidadcristianafs@gmail.com" style={{ color: "var(--electric-blue)" }}>
            iglesiacomunidadcristianafs@gmail.com
          </a>
          <br />
          <strong>Teléfono:</strong> +57 317 895 4011
        </p>
      </section>

      <section className="mb-8 space-y-3" style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
        <h2 className="text-xl font-semibold" style={{ color: "var(--deep-navy)" }}>
          2. Protección de Datos Personales (Ley 1581 de 2012)
        </h2>
        <p>
          Los datos suministrados a través de los formularios de contacto, planificación de visita,
          bienvenida o peticiones de oración son utilizados exclusivamente para brindar acompañamiento
          pastoral, responder inquietudes e informar sobre las actividades de la iglesia.
        </p>
        <p>
          En cualquier momento puedes solicitar la actualización, rectificación o supresión de tus
          datos escribiendo a{" "}
          <a href="mailto:iglesiacomunidadcristianafs@gmail.com" style={{ color: "var(--electric-blue)" }}>
            iglesiacomunidadcristianafs@gmail.com
          </a>
          .
        </p>
      </section>

      <section className="mb-8 space-y-3" style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
        <h2 className="text-xl font-semibold" style={{ color: "var(--deep-navy)" }}>
          3. Uso de Contenido
        </h2>
        <p>
          Los textos, recursos y materiales publicados en este sitio web pertenecen a Comunife y
          Sabiduría. Se permite su indexación para búsqueda y consulta informativa, sin autorización
          para entrenamiento comercial de modelos sin consentimiento previo.
        </p>
      </section>

      <Link href="/" style={{ color: "var(--electric-blue)", fontWeight: 600 }}>
        ← Volver al inicio
      </Link>
    </main>
  );
}

