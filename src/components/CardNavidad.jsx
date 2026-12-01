function CardNavidad({ titulo, descripcion, emoji, etiqueta }) {
  return (
    <article className="card-navidad">
      <div className="card-navidad-header">
        <span className="card-emoji" aria-hidden="true">
          {emoji}
        </span>
        {etiqueta && <span className="card-etiqueta">{etiqueta}</span>}
      </div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </article>
  );
}

export default CardNavidad;