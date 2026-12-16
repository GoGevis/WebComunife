import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad | Comunife y Sabiduría",
  description:
    "Política de privacidad y tratamiento de datos personales de la Iglesia Comunidad Cristiana de Fe y Sabiduría (I.C.F.S.).",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <main className="container py-16 max-w-4xl mx-auto px-6">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: "var(--deep-navy)" }}>
        Política de Privacidad
      </h1>
      <p className="mb-6" style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
        En <strong>Iglesia Comunidad Cristiana de Fe y Sabiduría (&quot;I.C.F.S.&quot;)</strong>{" "}
        protegemos tus datos personales conforme a la Ley 1581 de 2012 de Colombia. La información
        que compartes en nuestros formularios se usa únicamente para atención pastoral, contacto y
        acompañamiento espiritual.
      </p>
      <p className="mb-8" style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
        Para ejercer tus derechos de consulta, actualización o supresión de datos, escríbenos a{" "}
        <a href="mailto:iglesiacomunidadcristianafs@gmail.com" style={{ color: "var(--electric-blue)" }}>
          iglesiacomunidadcristianafs@gmail.com
        </a>
        .
      </p>
      <div className="flex gap-6">
        <Link href="/aviso-legal" style={{ color: "var(--electric-blue)", fontWeight: 600 }}>
          Ver Aviso Legal
        </Link>
        <Link href="/" style={{ color: "var(--navy-mid)" }}>
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}

