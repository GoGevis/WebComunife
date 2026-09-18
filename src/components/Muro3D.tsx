"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ArrowLeft, Sparkles, X, Heart } from "lucide-react";
import Link from "next/link";

export default function Muro3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prayers, setPrayers] = useState<any[]>([]);
  const [selectedPrayer, setSelectedPrayer] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch prayers from API
    fetch("/api/prayer-requests")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setPrayers(data);
        } else {
          console.error("Error desde la API:", data);
          setPrayers([]); // Fallback a array vacío
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setPrayers([]);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (loading || !containerRef.current) return;

    let scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, particles: THREE.Points;
    let prayerNodes: THREE.Sprite[] = [];
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617);
    scene.fog = new THREE.FogExp2(0x020617, 0.001);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.z = 400;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Clear container first
    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Stars
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({ color: 0x60a5fa, size: 0.7 });
    const starVertices = [];
    for (let i = 0; i < 15000; i++) {
      starVertices.push((Math.random() - 0.5) * 2000, (Math.random() - 0.5) * 2000, -Math.random() * 2000);
    }
    starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starVertices, 3));
    particles = new THREE.Points(starGeometry, starMaterial);
    scene.add(particles);

    // Create Prayer Nodes
    prayers.forEach((prayer, index) => {
      const canvas = document.createElement("canvas");
      canvas.width = 64; canvas.height = 64;
      const context = canvas.getContext("2d")!;
      const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.2, "rgba(96, 165, 250, 0.8)");
      gradient.addColorStop(0.5, "rgba(96, 165, 250, 0.2)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true, blending: THREE.AdditiveBlending });
      const sprite = new THREE.Sprite(material);

      sprite.position.set((Math.random() - 0.5) * 600, (Math.random() - 0.5) * 400, (Math.random() - 0.5) * 200);
      const scale = 15 + (prayer.count * 0.5);
      sprite.scale.set(scale, scale, 1);
      sprite.userData = prayer;

      scene.add(sprite);
      prayerNodes.push(sprite);

      gsap.from(sprite.scale, { x: 0, y: 0, duration: 1.5, delay: Math.random() * 2, ease: "back.out(1.7)" });
    });

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onMouseClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(prayerNodes);
      if (intersects.length > 0) {
        const obj = intersects[0].object;
        setSelectedPrayer(obj.userData);
        gsap.to(camera.position, { x: obj.position.x, y: obj.position.y, z: obj.position.z + 100, duration: 1.5, ease: "power2.inOut" });
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("click", onMouseClick);
    window.addEventListener("resize", onResize);

    const animate = () => {
      requestAnimationFrame(animate);
      camera.position.x += (mouse.x * 50 - camera.position.x) * 0.05;
      camera.position.y += (-mouse.y * 50 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);
      if (particles) particles.rotation.y += 0.0002;
      const time = Date.now() * 0.001;
      prayerNodes.forEach((node, i) => {
        const pulse = Math.sin(time + i) * 2;
        const base = 15 + (node.userData.count * 0.5);
        node.scale.set(base + pulse, base + pulse, 1);
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onMouseClick);
      window.removeEventListener("resize", onResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [loading, prayers]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nombre = formData.get("nombre");
    const peticion = formData.get("peticion");

    try {
      const res = await fetch("/api/prayer-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, peticion }),
      });
      if (res.ok) {
        alert("Tu petición ha sido elevada al firmamento.");
        setShowModal(false);
        window.location.reload();
      } else {
        const errorData = await res.json();
        alert("Error: No se pudo conectar a la base de datos de Hostinger. Verifica los permisos de red o credenciales.");
        console.error("Error API:", errorData);
      }
    } catch (err) {
      alert("Error de red al enviar la petición.");
      console.error(err);
    }
  };

  return (
    <>
      <nav className="muro-nav">
        <Link href="/" className="muro-back-btn"><ArrowLeft size={18} /> Volver al Inicio</Link>
        <div className="muro-logo">Muro de Oración <span>3D</span></div>
        <button className="muro-add-btn" onClick={() => setShowModal(true)}><Sparkles size={16} /> Pedir Oración</button>
      </nav>

      <div ref={containerRef} id="muro-canvas-container" className="absolute top-0 left-0 w-full h-full z-0" />

      {selectedPrayer && (
        <div className="prayer-card glassmorphism visible z-10 absolute bottom-10 right-10">
          <button className="card-close" onClick={() => setSelectedPrayer(null)}><X size={20}/></button>
          <div className="card-content">
            <span className="card-tag">Petición de Oración</span>
            <h2>{selectedPrayer.author}</h2>
            <p>{selectedPrayer.text}</p>
            <div className="card-footer">
              <button className="btn-intercede"><Heart size={16}/> <span>{selectedPrayer.count}</span> Personas orando</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay active z-50">
          <div className="modal-content glassmorphism">
            <h3>Eleva tu petición</h3>
            <p>Tu petición aparecerá como una luz en el firmamento.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><input type="text" name="nombre" placeholder="Tu nombre o Anónimo" required /></div>
              <div className="form-group"><textarea name="peticion" placeholder="¿Por qué podemos orar por ti?" rows={4} required></textarea></div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancelar</button>
                <button type="submit" className="btn-submit">Enviar al Muro</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading && (
        <div id="muro-loader" className="z-50 absolute inset-0 bg-slate-900 text-white flex items-center justify-center">
          <p>Iluminando el firmamento espiritual...</p>
        </div>
      )}
    </>
  );
}
