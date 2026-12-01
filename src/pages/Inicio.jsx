import CardNavidad from "../components/CardNavidad";

function Inicio() {
  return (
    <section className="inicio-page">
      <div className="bienvenida-box">
        <h2>¡Bienvenidos a la Magia de la Navidad!</h2>
        <p>
          Celebra estas fiestas con luces, tradiciones, música y momentos
          especiales en familia. Explora las secciones del menú para descubrir
          más contenido navideño.
        </p>
      </div>

      <div className="cards-contenedor">
        <CardNavidad
          emoji="🎄"
          etiqueta="Tradición"
          titulo="El Árbol y las Luces"
          descripcion="Armar el árbol y encender las luces cálidas marca el inicio de las celebraciones y reúne a toda la familia en casa."
        />

        <CardNavidad
          emoji="🍪"
          etiqueta="Sabores"
          titulo="Dulces y Cena Navideña"
          descripcion="Las galletas de jengibre, el chocolate caliente y los platos compartidos en Nochebuena llenan el hogar de alegría."
        />
      </div>
    </section>
  );
}

export default Inicio;