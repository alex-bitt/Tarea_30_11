function CarruselNavidad() {
  const slides = [
    {
      id: 1,
      titulo: "Noche de Luces y Villancicos",
      descripcion: "Calles iluminadas y canciones clásicas que anuncian la llegada de la Navidad.",
      imagen: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1000&q=80",
      alt: "Decoración navideña con luces cálidas",
    },
    {
      id: 2,
      titulo: "El Árbol Navideño",
      descripcion: "Esferas, estrellas y adornos preparados para celebrar en familia.",
      imagen: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1000&q=80",
      alt: "Árbol de Navidad decorado",
    },
    {
      id: 3,
      titulo: "Regalos y Espíritu Festivo",
      descripcion: "Pequeños detalles envueltos con cariño para compartir alegría.",
      imagen: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=80",
      alt: "Cajas de regalo navideñas",
    },
  ];

  return (
    <div id="carouselNavidad" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            data-bs-target="#carouselNavidad"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : "false"}
            aria-label={`Diapositiva ${index + 1}`}
          />
        ))}
      </div>

      <div className="carousel-inner rounded shadow">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <img
              src={slide.imagen}
              className="d-block w-100 carrusel-img"
              alt={slide.alt}
            />
            <div className="carousel-caption d-none d-md-block carrusel-caption-fondo">
              <h5>{slide.titulo}</h5>
              <p>{slide.descripcion}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselNavidad"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Anterior</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselNavidad"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  );
}

export default CarruselNavidad;