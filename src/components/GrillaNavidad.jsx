function GrillaNavidad() {
  const imagenes = [
    {
      id: 1,
      titulo: "Esferas Doradas",
      imagen:
        "https://images.unsplash.com/photo-1512389098783-66b81672291c?auto=format&fit=crop&w=800&q=80",
      alt: "Esferas doradas en árbol navideño",
    },
    {
      id: 2,
      titulo: "Luces de Invierno",
      imagen:
        "https://images.unsplash.com/photo-1544273677-c433136021d4?auto=format&fit=crop&w=800&q=80",
      alt: "Luces navideñas brillando en la noche",
    },
    {
      id: 3,
      titulo: "Galletas Festivas",
      imagen:
        "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=800&q=80",
      alt: "Dulces y postres de temporada navideña",
    },
    {
      id: 4,
      titulo: "Ramas y Pino",
      imagen:
        "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=800&q=80",
      alt: "Ramas de pino con adornos navideños",
    },
    {
      id: 5,
      titulo: "Regalos bajo el Árbol",
      imagen:
        "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
      alt: "Regalos envueltos con cintas",
    },
    {
      id: 6,
      titulo: "Velas y Calidez",
      imagen:
        "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=800&q=80",
      alt: "Decoración acogedora de Navidad",
    },
  ];

  return (
    <div className="grilla-navidad">
      {imagenes.map((item) => (
        <figure key={item.id} className="grilla-item">
          <img src={item.imagen} alt={item.alt} className="grilla-img" />
          <figcaption className="grilla-caption">{item.titulo}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default GrillaNavidad;