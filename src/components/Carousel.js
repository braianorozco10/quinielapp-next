import { useState, useEffect, useRef } from "react";

const SLIDES = [
  {
    tag: "Destacado",
    title: "¡El Clásico está aquí! Envía tus pronósticos antes del sábado",
    desc: "Real Madrid y Barcelona se enfrentan en el partido más importante de la temporada. Pon a prueba tu instinto futbolístico y suma el doble de puntos en la Quiniela Oficial.",
    cta: "Pronosticar Ahora",
    targetTab: "quinielas"
  },
  {
    tag: "Novedades",
    title: "Nueva función: Comparación en tiempo real",
    desc: "Ahora puedes ver los pronósticos de tus amigos en tiempo real mientras ocurren los partidos. Agrega más emoción a cada minuto y chatea en directo.",
    cta: "Ver Amigos",
    targetTab: "amigos"
  },
  {
    tag: "Comunidad",
    title: "¿Quieres ser el Administrador? Crea tu propia liga hoy",
    desc: "Invita a tus compañeros de trabajo o amigos, establece tus propias reglas de puntuación (puntos por resultado exacto o diferencia de goles) y domina el grupo.",
    cta: "Crear Grupo",
    targetTab: "crear-grupo"
  }
];

export default function Carousel({ onTabChange }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    startTimer();
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
    startTimer();
  };

  const handleDotClick = (i) => {
    setIndex(i);
    startTimer();
  };

  return (
    <div className="noticias-carousel" id="noticias-carousel">
      <div className="carousel-glow"></div>
      
      <button className="carousel-arrow arrow-left" onClick={handlePrev} aria-label="Noticia anterior">
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: "20px", height: "20px" }} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <div className="carousel-inner" id="carousel-inner">
        {SLIDES.map((slide, i) => (
          <div key={i} className={`carousel-slide ${i === index ? "active" : ""}`}>
            <span className="slide-tag">{slide.tag}</span>
            <h2>{slide.title}</h2>
            <p>{slide.desc}</p>
            <button className="slide-cta" onClick={() => onTabChange(slide.targetTab)}>{slide.cta}</button>
          </div>
        ))}
      </div>

      <button className="carousel-arrow arrow-right" onClick={handleNext} aria-label="Siguiente noticia">
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: "20px", height: "20px" }} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="carousel-indicators" id="carousel-indicators">
        {SLIDES.map((_, i) => (
          <span
            key={i}
            className={`indicator-dot ${i === index ? "active" : ""}`}
            onClick={() => handleDotClick(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}
