import { useState } from "react";

function ListaDeseosNavidad() {
  const [nuevoDeseo, setNuevoDeseo] = useState("");
  const [deseos, setDeseos] = useState([
    { id: 1, texto: "Visitar a toda la familia en Navidad", cumplido: false },
    { id: 2, texto: "Preparar galletas de jengibre", cumplido: true },
  ]);

  const agregarDeseo = (e) => {
    e.preventDefault();
    const limpio = nuevoDeseo.trim();
    if (!limpio) return;

    setDeseos((prev) => [
      ...prev,
      { id: Date.now(), texto: limpio, cumplido: false },
    ]);
    setNuevoDeseo("");
  };

  const alternarCumplido = (id) => {
    setDeseos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cumplido: !item.cumplido } : item
      )
    );
  };

  const eliminarDeseo = (id) => {
    setDeseos((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCumplidos = deseos.filter((item) => item.cumplido).length;

  return (
    <div className="deseos-box">
      <p className="deseos-contador">
        Cumplidos: <strong>{totalCumplidos}</strong> de{" "}
        <strong>{deseos.length}</strong>
      </p>

      <form onSubmit={agregarDeseo} className="deseos-form">
        <input
          type="text"
          value={nuevoDeseo}
          onChange={(e) => setNuevoDeseo(e.target.value)}
          placeholder="Escribe un deseo o meta navideña..."
          className="deseos-input"
        />
        <button type="submit" className="deseos-btn-agregar">
          Agregar
        </button>
      </form>

      {deseos.length === 0 ? (
        <p className="deseos-vacio">No hay deseos en la lista todavía.</p>
      ) : (
        <ul className="deseos-lista">
          {deseos.map((item) => (
            <li
              key={item.id}
              className={`deseo-item ${item.cumplido ? "cumplido" : ""}`}
            >
              <span
                onClick={() => alternarCumplido(item.id)}
                className="deseo-texto"
                title="Clic para marcar o desmarcar"
              >
                {item.cumplido ? "✅ " : "🎁 "}
                {item.texto}
              </span>
              <button
                type="button"
                onClick={() => eliminarDeseo(item.id)}
                className="deseo-btn-borrar"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaDeseosNavidad;