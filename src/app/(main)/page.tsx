import FloatingForm from '@/components/FloatingForm';
import HomeContent from '@/components/HomeContent';
import HeroParticles from '@/components/HeroParticles';

export default function Home() {
  return (
    <>
    <section className="hero">
        <div className="hero-bg">
            <div className="hero-overlay"></div>
        </div>
        <HeroParticles />

        <div className="hero-content text-center">
            <h1 className="hero-title text-4xl font-bold mb-4">Tu lugar de pertenencia,<br/>una fe que transforma</h1>
            <p className="hero-subtitle text-xl mb-2">Más que una iglesia, somos una familia caminando en gracia</p>
            <p className="hero-text mb-8">Únete a nuestras reuniones presenciales y online cada domingo</p>
            <div className="hero-buttons flex justify-center gap-4">
                <a href="/planifica-visita" className="hero-btn-pill bg-blue-600 text-white px-6 py-2 rounded-full">Planifica tu visita</a>
                <a href="#donaciones" className="hero-btn-pill bg-gray-800 text-white px-6 py-2 rounded-full">Dar con propósito</a>
            </div>
        </div>
    </section>
    <HomeContent />
    <FloatingForm />
    </>
  );
}
