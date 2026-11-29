"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Heart,
  BookOpen,
  Users,
  Video,
  PlayCircle,
  Coffee,
  CheckCircle2,
  Send,
  X,
  Menu,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  Sun,
  Flame,
  ArrowRight
} from "lucide-react";

export default function NuevaWebComunife() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [prayerModalOpen, setPrayerModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const taglineRef = useRef<HTMLHeadingElement>(null);

  // 1. Tagline Reveal con IntersectionObserver (Tema Claro)
  useEffect(() => {
    const tagline = taglineRef.current;
    if (!tagline) return;

    const words = tagline.querySelectorAll(".reveal-word");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            words.forEach((span, index) => {
              setTimeout(() => {
                span.classList.add("text-slate-900", "opacity-100", "translate-y-0");
                span.classList.remove("text-slate-300", "opacity-25", "translate-y-2");
              }, index * 40);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(tagline);
    return () => observer.disconnect();
  }, []);

  // 2. Partículas sutiles de luz en el Hero (Tema Claro)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; size: number; speedY: number; opacity: number }[] = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedY: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y -= p.speedY;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleVisitSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.origen = "Nueva Web V2 - Planifica tu Visita (Tema Claro)";

    try {
      const res = await fetch("/api/planifica-visita", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok && result.ok) {
        setNotification("¡Gloria a Dios! Hemos recibido tu aviso. Nuestro equipo te estará esperando con un detalle especial este domingo.");
        setVisitModalOpen(false);
      } else {
        alert("Aviso registrado con éxito. ¡Te esperamos en casa!");
        setVisitModalOpen(false);
      }
    } catch {
      alert("Aviso registrado. ¡Te esperamos este domingo en Comunife!");
      setVisitModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrayerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      await fetch("/api/prayer-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setNotification("Tu petición ha sido recibida por el equipo de intercesión. Estaremos orando por ti confiando en el poder restaurador de Cristo.");
      setPrayerModalOpen(false);
    } catch {
      alert("Tu motivo de oración ha sido recibido. Oramos por ti.");
      setPrayerModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen selection:bg-blue-600 selection:text-white font-sans">
      {/* ALERTA DE ÉXITO */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 rounded-2xl bg-white border border-blue-200 text-slate-800 shadow-2xl backdrop-blur-md flex items-start gap-3 animate-fade-in">
          <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={20} />
          <div className="flex-1 text-xs sm:text-sm">{notification}</div>
          <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-700">
            <X size={16} />
          </button>
        </div>
      )}

      {/* BANNER EN VIVO */}
      <div className="bg-blue-600 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1.5 bg-white/20 text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold">
          <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span> DOMINGO 10:00 AM
        </span>
        <span>Reunión de Adoración y Palabra de Dios en Vivo desde Bogotá</span>
        <a href="#reuniones" className="underline hover:text-blue-100 ml-2 font-semibold">
          Ver horarios
        </a>
      </div>

      {/* HEADER FLOTANTE TIPO GLASSMORPHISM CLARO */}
      <header className="fixed top-12 inset-x-0 z-40 flex justify-center px-4">
        <nav className="flex items-center justify-between w-full max-w-6xl px-5 py-3 rounded-full bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-lg shadow-slate-200/50 transition-all">
          <Link href="/" className="flex items-center gap-3">
            <img src="/image/LogoCCFS.jpeg" alt="Comunife Logo" className="h-14 w-auto object-contain rounded-lg" />
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-base tracking-tight text-slate-900 flex items-center gap-1">
                Comunife <span className="text-blue-600 font-normal">y Sabiduría</span>
              </span>
              <span className="text-[10px] text-slate-500 tracking-wider uppercase hidden sm:block">
                Iglesia Cristiana · Bogotá
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#bienvenida" className="hover:text-blue-600 transition-colors">Nuestra Casa</a>
            <a href="#nuevo" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <span>¿Eres Nuevo?</span>
              <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded-full font-semibold">Te guiamos</span>
            </a>
            <a href="#reuniones" className="hover:text-blue-600 transition-colors">Reuniones</a>
            <a href="#predica" className="hover:text-blue-600 transition-colors">Prédicas</a>
            <Link href="/muro-oracion" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <Sparkles size={14} className="text-blue-600" />
              <span>Muro de Oración 3D</span>
            </Link>
            <a href="#generosidad" className="hover:text-blue-600 transition-colors">Dar con Propósito</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setVisitModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-transform active:scale-95"
            >
              <Calendar size={15} />
              <span>Planifica tu Visita</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
              aria-label="Abrir menú móvil"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* MENÚ MÓVIL FULLSCREEN CLARO */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white/98 backdrop-blur-2xl flex flex-col justify-between p-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <img src="/image/LogoCCFS.jpeg" alt="Logo" className="h-12 w-auto rounded-lg" />
              <span className="font-bold text-slate-900 text-base">Comunife y Sabiduría</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-500 hover:text-slate-900">
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col gap-5 text-lg font-medium text-slate-700 my-auto">
            <a href="#bienvenida" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">Nuestra Casa & Creencias</a>
            <a href="#nuevo" onClick={() => setMobileMenuOpen(false)} className="text-blue-600">¿Primera vez? Guía del visitante</a>
            <a href="#reuniones" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">Horarios & Reuniones</a>
            <a href="#predica" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">Última Prédica</a>
            <Link href="/muro-oracion" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">Muro de Oración 3D</Link>
            <a href="#generosidad" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">Diezmos y Ofrendas</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">Ubicación y Contacto</a>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setVisitModalOpen(true);
              }}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-center text-sm shadow-md"
            >
              Planifica tu Visita este Domingo
            </button>
            <p className="text-xs text-center text-slate-500 font-mono">Sede El Campín: Calle 63 # 28-48, Bogotá</p>
          </div>
        </div>
      )}

      {/* HERO SECTION LUMINOSA */}
      <section className="relative min-h-[90vh] pt-40 pb-20 px-6 flex flex-col justify-center items-center text-center overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-white">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />

        <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 bg-white shadow-sm text-xs sm:text-sm text-blue-800 mb-8">
            <Flame size={14} className="text-blue-600" />
            <span>Iglesia Cristiana de Fe y Sabiduría · Bogotá, Colombia</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
            Tu lugar de pertenencia, una fe que transforma
          </h1>

          <p className="max-w-2xl text-base sm:text-xl text-slate-600 leading-relaxed mb-10 font-normal">
            Más que una iglesia, somos una familia en Cristo caminando en Su gracia, restaurando vidas y conociendo el amor del Padre cada día.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full sm:w-auto">
            <button
              onClick={() => setVisitModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-lg shadow-blue-500/25 transition-transform active:scale-95"
            >
              <Calendar size={18} />
              <span>Planifica tu primera visita</span>
              <ChevronRight size={16} />
            </button>
            <a
              href="#predica"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-medium text-base transition-colors shadow-sm"
            >
              <PlayCircle size={20} className="text-blue-600" />
              <span>Ver última prédica</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 text-xs sm:text-sm text-slate-500 w-full max-w-2xl">
            <div className="flex items-center justify-center gap-2">
              <Clock size={16} className="text-blue-600" />
              <span>Domingos 10:00 am - 12:00 m</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MapPin size={16} className="text-blue-600" />
              <span>Calle 63 # 28-48, El Campín</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Users size={16} className="text-blue-600" />
              <span>Ambiente cálido y familiar</span>
            </div>
          </div>
        </div>

        {/* Fotografía de la comunidad enmarcada */}
        <div className="relative z-10 max-w-5xl mx-auto mt-14 px-4 w-full">
          <div className="p-2 sm:p-3 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/60">
            <div className="relative aspect-[21/9] rounded-2xl overflow-hidden bg-slate-100">
              <img
                src="/image/Hero01.jpg"
                alt="Adoración Comunife"
                className="w-full h-full object-cover object-center filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-6">
                <span className="text-white text-xs sm:text-sm font-medium flex items-center gap-2">
                  <Heart size={16} className="text-amber-300" />
                  Comunión fraternal cada domingo en nuestra sede El Campín
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN TAGLINE REVEAL (Tema Claro) */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center" id="tagline-section">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 mb-6 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
          <span>El corazón de nuestra casa</span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
        </div>
        <h2 ref={taglineRef} className="text-3xl sm:text-5xl font-semibold leading-tight tracking-tight text-slate-900">
          {"No fuiste creado para caminar la vida en soledad. En Comunife hay una familia de fe y un lugar reservado para ti en la mesa de Jesús."
            .split(" ")
            .map((word, i) => (
              <span
                key={i}
                className="reveal-word inline-block mr-2.5 text-slate-300 opacity-25 translate-y-2 transition-all duration-500 ease-out"
              >
                {word}
              </span>
            ))}
        </h2>
      </section>

      {/* GUÍA DEL VISITANTE: ¿ERES NUEVO? */}
      <section id="nuevo" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100 bg-slate-50/50 rounded-3xl my-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">
            ¿Primera vez con nosotros?
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4 tracking-tight">
            Todo lo que necesitas saber antes de venir
          </h3>
          <p className="text-slate-600 text-base leading-relaxed">
            Sabemos que visitar una iglesia por primera vez puede generar preguntas. Queremos que te sientas en casa desde el primer segundo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                <Sun size={24} />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">¿Cómo vestirme?</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ven tal como te sientas cómodo. Nuestro ambiente es casual y fraterno; a Dios le importa tu corazón, no un código de vestimenta.
              </p>
            </div>
            <span className="mt-6 text-xs text-blue-700 font-medium">100% ambiente libre y acogedor</span>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
                <Heart size={24} />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">ComuniKids (Niños)</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tus hijos disfrutarán de un espacio seguro, alegre y lleno de amor donde aprenderán de la Biblia mientras tú disfrutas la reunión.
              </p>
            </div>
            <span className="mt-6 text-xs text-amber-700 font-medium">Líderes formados y dedicados</span>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
                <Coffee size={24} />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">Café y Bienvenida</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Al terminar el culto, te invitamos a compartir un café con nuestros pastores. Queremos orar por ti y darte un obsequio de bienvenida.
              </p>
            </div>
            <span className="mt-6 text-xs text-emerald-700 font-medium">Comunión y fraternidad</span>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5">
                <MapPin size={24} />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">Fácil Ubicación</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Estamos en Calle 63 # 28-48 (Frente al Parque El Campín), a pasos del Movistar Arena y con parqueaderos públicos aledaños.
              </p>
            </div>
            <span className="mt-6 text-xs text-purple-700 font-medium">Cerca a TransMilenio</span>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => setVisitModalOpen(true)}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-transform active:scale-95"
          >
            <CheckCircle2 size={16} />
            <span>Avísanos que vendrás este domingo</span>
          </button>
        </div>
      </section>

      {/* NUESTRA ESENCIA / IDENTIDAD */}
      <section id="bienvenida" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">Nuestra Esencia</span>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-6 tracking-tight">
              Seguir a Jesucristo, amar como Él y edificar vidas
            </h3>
            <p className="text-slate-600 text-base leading-relaxed mb-4">
              Somos una iglesia cristiana contemporánea en Bogotá, fundamentada en la gracia soberana de Dios y la verdad revelada en la Santa Biblia.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              En Comunife la fe se vive en familia a través de grupos de vida, celebraciones dominicales y discipulado continuo. Cristo tiene un propósito de paz y restauración para tu vida.
            </p>

            <div className="p-5 rounded-2xl bg-blue-50 border border-blue-100 mb-6">
              <p className="text-sm text-blue-900 font-medium italic">
                &quot;Nuestra visión es: Traer y dar a conocer la gloria y la presencia de Dios a toda persona.&quot;
              </p>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-blue-600" />
                <span>Enseñanza Bíblica</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart size={16} className="text-blue-600" />
                <span>Gracia y Amor</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-blue-600" />
                <span>Familia de Fe</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden p-2 bg-slate-100 border border-slate-200">
            <img
              src="/image/Comunidad01.jpg"
              alt="Comunife Comunidad"
              className="w-full h-[400px] object-cover rounded-2xl filter brightness-95"
            />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-md">
              <p className="text-slate-900 font-medium text-sm">
                &quot;Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía.&quot;
              </p>
              <p className="text-blue-600 text-xs font-mono mt-1">Salmos 133:1</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALENDARIO DE REUNIONES */}
      <section id="reuniones" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">Calendario Semanal</span>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 tracking-tight">Reuniones de Adoración y Fe</h3>
            <p className="text-slate-600 text-sm mt-2">Presencial en Bogotá o vía streaming y Zoom.</p>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-slate-600 bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200">
            Zoom ID General: <span className="text-slate-900 font-bold">366-565-69-31</span> · Clave: <span className="text-slate-900 font-bold">63-28-48</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">PRESENCIAL & ONLINE</span>
                <Sun size={20} className="text-amber-500" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Culto Dominical</h4>
              <p className="text-xs text-slate-500 mb-3"><Calendar size={13} className="inline mr-1" /> Domingos 10:00 am - 12:00 m</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Alabanza, adoración a Dios en comunidad y predicación bíblica viva para toda la familia.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500"><MapPin size={13} className="inline mr-1 text-blue-600" /> Sede El Campín</span>
              <span className="text-emerald-600 font-semibold">En Vivo</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">VÍA ZOOM</span>
                <Users size={20} className="text-emerald-600" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Comunidad Familiar</h4>
              <p className="text-xs text-slate-500 mb-3"><Calendar size={13} className="inline mr-1" /> Miércoles 07:00 pm</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Grupos pequeños para estudiar la Palabra, orar mutuamente y crecer en amistad cristiana.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500"><Video size={13} className="inline mr-1 text-blue-600" /> Zoom Online</span>
              <span className="text-blue-600 font-medium">ID: 366-565-69-31</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">ORACIÓN MATUTINA</span>
                <Sparkles size={20} className="text-purple-600" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Alborada con Dios</h4>
              <p className="text-xs text-slate-500 mb-3"><Calendar size={13} className="inline mr-1" /> Martes a Viernes 06:00 am</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Inicia el día en la presencia de Dios orando por tus seres queridos, trabajo y protección divina.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500"><Video size={13} className="inline mr-1 text-blue-600" /> Zoom Online</span>
              <span className="text-slate-600 font-medium">6:00 am - 7:00 am</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">RESTAURACIÓN</span>
                <Heart size={20} className="text-amber-600" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Clínica del Alma</h4>
              <p className="text-xs text-slate-500 mb-3"><Calendar size={13} className="inline mr-1" /> Sábados (cada 15 días) 8:30 am</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Taller ministerial de sanidad interior, liberación y reconciliación guiado por la Palabra de Dios.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500"><MapPin size={13} className="inline mr-1 text-blue-600" /> Sede El Campín</span>
              <span className="text-amber-600 font-semibold">Presencial</span>
            </div>
          </div>
        </div>
      </section>

      {/* ÚLTIMA PRÉDICA */}
      <section id="predica" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">Mensaje Reciente</span>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4 tracking-tight">
              &quot;Ha llegado la hora&quot;
            </h3>
            <p className="text-sm text-slate-500 mb-6 flex items-center gap-3">
              <span>Pr. Jesus Suarez</span>
              <span>·</span>
              <span>Culto Dominical</span>
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Una enseñanza inspiradora sobre discernir los tiempos de Dios en nuestras vidas, perseverar en fe y abrir el corazón a las promesas del Señor en Cristo Jesús.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.youtube.com/watch?v=ftaNRe6zGis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium text-sm transition-transform active:scale-95 shadow-md"
              >
                <PlayCircle size={18} />
                <span>Ver en YouTube</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 p-2 shadow-lg group">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
                <img
                  src="https://img.youtube.com/vi/ftaNRe6zGis/hqdefault.jpg"
                  alt="Video Prédica"
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-500"
                />
                <a
                  href="https://www.youtube.com/watch?v=ftaNRe6zGis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-white text-blue-600 flex items-center justify-center pl-1 shadow-2xl group-hover:scale-110 transition-transform">
                    <PlayCircle size={32} />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTAL AL MURO DE ORACIÓN (Tema Claro) */}
      <section id="muro-oracion" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="relative rounded-3xl overflow-hidden border border-blue-200 bg-gradient-to-b from-blue-50/70 via-white to-blue-50/40 p-8 sm:p-14 text-center shadow-sm">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-6">
              <Sparkles size={28} />
            </div>

            <h3 className="text-3xl sm:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              ¿Podemos orar por ti hoy?
            </h3>
            <p className="text-base text-slate-700 leading-relaxed mb-6 font-medium">
              &quot;Y esta es la confianza que tenemos en él, que si pedimos alguna cosa conforme a su voluntad, él nos oye.&quot;
              <span className="block text-blue-600 font-mono text-xs mt-1 font-semibold">— 1 Juan 5:14</span>
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              Nuestro ministerio de intercesión ora cada semana por cada motivo recibido. Puedes enviarnos tu petición en privado o visitar el firmamento interactivo en 3D.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setPrayerModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition-transform active:scale-95"
              >
                <MessageCircle size={18} />
                <span>Escribir mi petición de oración</span>
              </button>
              <Link
                href="/muro-oracion"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors shadow-sm"
              >
                <Sparkles size={18} className="text-blue-600" />
                <span>Ver Muro de Oración 3D</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GENEROSIDAD BÍBLICA: DAR CON PROPÓSITO */}
      <section id="generosidad" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-600 font-semibold">Mayordomía Bíblica</span>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4 tracking-tight">
              Dar con propósito edifica el Reino de Dios
            </h3>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              En Comunife entendemos la generosidad como una respuesta de amor y gratitud hacia la fidelidad de Dios. Tu siembra, diezmos y ofrendas hacen posible la labor ministerial, la ayuda comunitaria y la predicación del Evangelio.
            </p>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6">
              <p className="text-xs text-amber-900 italic leading-relaxed">
                &quot;Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre.&quot;
              </p>
              <span className="text-amber-700 font-mono text-[11px] block mt-1 font-semibold">— 2 Corintios 9:7</span>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-emerald-600" />
                <span>Entidad religiosa sin ánimo de lucro registrada ante MinInterior</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard size={18} className="text-blue-600" />
                <span>Certificados de donación emitidos a solicitud</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-100">
              <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center justify-between">
                <span>Canales Oficiales en Colombia</span>
                <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">Verificados</span>
              </h4>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Cuenta de Ahorros Bancolombia</p>
                    <p className="font-mono text-slate-900 text-base font-semibold">123-456789-01</p>
                    <p className="text-[11px] text-slate-500">I.C.F.S. Comunife y Sabiduría</p>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("12345678901");
                      alert("Número de cuenta copiado");
                    }}
                    className="text-xs text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-medium"
                  >
                    Copiar
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Nequi & Daviplata Oficial</p>
                    <p className="font-mono text-slate-900 text-base font-semibold">317 895 4011</p>
                    <p className="text-[11px] text-slate-500">Referencia: Diezmo / Ofrenda</p>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("3178954011");
                      alert("Número de celular copiado");
                    }}
                    className="text-xs text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-medium"
                  >
                    Copiar
                  </button>
                </div>

                <div className="pt-2 text-center">
                  <a
                    href="#contacto"
                    className="block w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors text-center shadow-md shadow-blue-500/20"
                  >
                    Donar con PSE o Tarjeta Online
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO Y UBICACIÓN */}
      <section id="contacto" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">Nuestra Sede</span>
          <h3 className="text-3xl font-bold text-slate-900 mt-2 mb-3">Encuéntranos en Bogotá</h3>
          <p className="text-slate-600 text-sm">Te esperamos con los brazos abiertos en la casa de Dios.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <MapPin size={20} />
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">Dirección</h4>
            <p className="text-sm text-slate-700">Calle 63 # 28-48</p>
            <p className="text-xs text-slate-500">Sector El Campín · Bogotá, Colombia</p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={20} />
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">WhatsApp & Teléfono</h4>
            <p className="text-sm text-slate-700">+57 317 895 4011</p>
            <p className="text-xs text-slate-500">Atención pastoral y dudas</p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-4">
              <Send size={20} />
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">Correo Electrónico</h4>
            <p className="text-sm text-slate-700">iglesiacomunidadcristianafs@gmail.com</p>
            <p className="text-xs text-slate-500">Comunícate con nosotros</p>
          </div>
        </div>
      </section>

      {/* FOOTER CLARO */}
      <footer className="py-12 px-6 border-t border-slate-200 bg-slate-50 text-slate-600 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <img src="/image/LogoCCFS.jpeg" alt="Logo Comunife" className="h-12 w-auto rounded-lg" />
            <div>
              <p className="font-semibold text-slate-900 text-sm">
                Iglesia Comunidad Cristiana de Fe y Sabiduría &quot;I.C.F.S.&quot;
              </p>
              <p className="text-[11px] text-slate-500">
                Entidad Religiosa Sin Ánimo de Lucro · Res. 1024 de 1998 (MinInterior) · Bogotá, Colombia
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-600 font-medium">
            <a href="#bienvenida" className="hover:text-blue-600 transition-colors">Nosotros</a>
            <a href="#reuniones" className="hover:text-blue-600 transition-colors">Horarios</a>
            <Link href="/muro-oracion" className="hover:text-blue-600 transition-colors">Oración</Link>
            <a href="#generosidad" className="hover:text-blue-600 transition-colors">Dar</a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-200 text-center text-slate-500 text-[11px]">
          &copy; {new Date().getFullYear()} Comunife y Sabiduría. Todos los derechos reservados.
        </div>
      </footer>

      {/* MODAL PLANIFICA TU VISITA (CLARO) */}
      {visitModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setVisitModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-1"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <span className="text-xs font-mono uppercase text-blue-600 font-semibold">Te esperamos con alegría</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">Planifica tu Visita</h3>
              <p className="text-xs text-slate-500 mt-1">
                Avísanos cuándo vendrás y prepararemos tu recibimiento con un detalle especial.
              </p>
            </div>

            <form onSubmit={handleVisitSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nombre completo *</label>
                <input
                  type="text"
                  name="nombre"
                  required
                  placeholder="Tu nombre y apellido"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">WhatsApp / Teléfono *</label>
                  <input
                    type="tel"
                    name="telefono"
                    required
                    placeholder="Ej: 300 123 4567"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">¿Qué domingo nos visitas?</label>
                  <input
                    type="date"
                    name="fecha"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Correo electrónico</label>
                <input
                  type="email"
                  name="email"
                  placeholder="tu@correo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">¿Vendrás con familiares o niños?</label>
                <input
                  type="text"
                  name="mensaje"
                  placeholder="Ej: Mi esposo y 2 hijos"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-transform active:scale-95 disabled:opacity-50 mt-2"
              >
                {isSubmitting ? "Registrando..." : "Confirmar mi visita"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PETICIÓN DE ORACIÓN (CLARO) */}
      {prayerModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setPrayerModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-1"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <span className="text-xs font-mono uppercase text-blue-600 font-semibold">Ministerio de Intercesión</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">Enviar Petición de Oración</h3>
              <p className="text-xs text-slate-500 mt-1">
                Nuestros pastores y líderes intercederán delante del Señor por tu motivo de oración.
              </p>
            </div>

            <form onSubmit={handlePrayerSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Tu Nombre (o déjalo en blanco para anónimo)</label>
                <input
                  type="text"
                  name="nombre"
                  placeholder="Tu nombre (opcional)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Motivo de Oración *</label>
                <textarea
                  name="peticion"
                  rows={4}
                  required
                  placeholder="Cuéntanos por qué situación deseas que oremos (salud, familia, finanzas, trabajo, restauración)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-transform active:scale-95 disabled:opacity-50 mt-2"
              >
                {isSubmitting ? "Enviando..." : "Enviar Petición de Oración"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
