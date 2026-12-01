function Menu({ paginaActiva, setPaginaActiva }) {
  const paginas = [
    { id: "inicio", nombre: "Inicio" },
    { id: "carrusel", nombre: "Carrusel" },
    { id: "galeria", nombre: "Galería" },
    { id: "interactiva", nombre: "Interactiva" },
    { id: "libre", nombre: "Libre" },
  ];

  return (
    <nav className="menu-nav">
      {paginas.map((pagina) => (
        <button
          key={pagina.id}
          type="button"
          className={paginaActiva === pagina.id ? "activo" : ""}
          onClick={() => setPaginaActiva(pagina.id)}
        >
          {pagina.nombre}
        </button>
      ))}
    </nav>
  );
}

export default Menu;