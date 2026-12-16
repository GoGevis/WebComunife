import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Comunife y Sabiduría",
  description:
    "Conoce la historia, visión, misión y horarios de la Iglesia Comunidad Cristiana de Fe y Sabiduría (I.C.F.S.) en Bogotá, Colombia.",
  alternates: { canonical: "/nosotros" },
};

export default function NosotrosPage() {
  return (
    <main className="container py-16 max-w-4xl mx-auto px-6">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: "var(--deep-navy)" }}>
        Sobre Nosotros
      </h1>
      <p className="text-lg mb-6" style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
        La <strong>Iglesia Comunidad Cristiana de Fe y Sabiduría (&quot;I.C.F.S.&quot;)</strong> es una
        entidad religiosa sin ánimo de lucro en Bogotá, Colombia, reconocida mediante la{" "}
        <strong>Resolución 1024 del 26 de mayo de 1998</strong> del Ministerio del Interior.
      </p>

      <section className="mb-8 p-6 rounded-2xl border border-slate-200 bg-slate-50">
        <h2 className="text-2xl font-semibold mb-3" style={{ color: "var(--deep-navy)" }}>
          Nuestra Visión y Propósito
        </h2>
        <p style={{ color: "var(--navy-mid)", lineHeight: 1.7 }}>
          Nuestra visión es traer y dar a conocer la gloria y la presencia de Dios a toda persona.
          Más que una iglesia, somos una familia caminando en gracia, fortaleciendo la fe a través
          de grupos pequeños, discipulado, celebraciones dominicales y servicio a la comunidad.
        </p>
      </section>

      <section className="mb-8 grid sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white">
          <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--deep-navy)" }}>
            Horarios de Reunión
          </h2>
          <p className="mb-2" style={{ color: "var(--navy-mid)" }}>
            <strong>Domingos:</strong> 10:00 a.m. – 12:00 m. (Presencial y online)
          </p>
          <p style={{ color: "var(--navy-mid)" }}>
            <strong>Miércoles:</strong> 7:00 p.m. (Reunión de oración y enseñanza)
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white">
          <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--deep-navy)" }}>
            Ubicación y Contacto
          </h2>
          <p className="mb-1" style={{ color: "var(--navy-mid)" }}>
            Calle 63 # 28-48 (Sede El Campín), Bogotá, Colombia
          </p>
          <p className="mb-1" style={{ color: "var(--navy-mid)" }}>
            Teléfono: +57 317 895 4011
          </p>
          <p>
            <a href="mailto:iglesiacomunidadcristianafs@gmail.com" style={{ color: "var(--electric-blue)" }}>
              iglesiacomunidadcristianafs@gmail.com
            </a>
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link href="/planifica-visita" className="btn-cta">
          Planifica tu Visita
        </Link>
        <Link href="/contacto" className="px-5 py-2.5 rounded-lg border border-slate-300 font-medium">
          Contáctanos
        </Link>
      </div>
    </main>
  );
}

