import { useEffect, useState } from "react";

const MENSAJES_NAVIDENOS = [
  {
    titulo: "Brillo de Medianoche",
    frase: "Que cada estrella en el cielo recuerde un momento de paz, gratitud y esperanza en tu hogar.",
    firma: "— Noche polar navideña",
  },
  {
    titulo: "Abrigo y Alegría",
    frase: "Donde hay una sonrisa compartida y una taza caliente, siempre es Navidad.",
    firma: "— Espíritu de invierno",
  },
  {
    titulo: "Nuevos Comienzos",
    frase: "Que las fiestas traigan sueños renovados, risas sinceras y caminos llenos de luz.",
    firma: "— Aurora festiva",
  },
  {
    titulo: "Cercanía sin Distancia",
    frase: "Aunque la distancia a veces se sienta, el cariño verdadero siempre llega a tiempo.",
    firma: "— Postal de diciembre",
  },
];

function calcularTiempoNavidad() {
  const ahora = new Date();
  let anioObjetivo = ahora.getFullYear();
  let navidad = new Date(anioObjetivo, 11, 25, 0, 0, 0);

  if (ahora > navidad) {
    anioObjetivo += 1;
    navidad = new Date(anioObjetivo, 11, 25, 0, 0, 0);
  }

  const diff = Math.max(0, navidad.getTime() - ahora.getTime());
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  return { dias, horas, minutos, segundos, anioObjetivo };
}

function LibrePage() {
  const [tiempo, setTiempo] = useState(calcularTiempoNavidad);
  const [indiceMensaje, setIndiceMensaje] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempoNavidad());
    }, 1000);
    return () => clearInterval(intervalo);
  }, []);

  const cambiarMensaje = () => {
    setIndiceMensaje((actual) => {
      let siguiente = Math.floor(Math.random() * MENSAJES_NAVIDENOS.length);
      if (siguiente === actual) {
        siguiente = (actual + 1) % MENSAJES_NAVIDENOS.length;
      }
      return siguiente;
    });
  };

  const mensajeActual = MENSAJES_NAVIDENOS[indiceMensaje];

  return (
    <section className="libre-aurora-wrapper">
      <div className="libre-aurora-header">
        <span className="libre-badge">✨ Edición Nocturna</span>
        <h2>Cielo Polar &amp; Cuenta Regresiva</h2>
        <p>
          Un rincón diferente bajo la aurora navideña para sentir la cuenta
          atrás hacia el 25 de diciembre de {tiempo.anioObjetivo}.
        </p>
      </div>

      <div className="libre-contador-grid">
        <div className="libre-bloque-tiempo">
          <span className="libre-numero">{tiempo.dias}</span>
          <span className="libre-etiqueta">Días</span>
        </div>
        <div className="libre-bloque-tiempo">
          <span className="libre-numero">
            {String(tiempo.horas).padStart(2, "0")}
          </span>
          <span className="libre-etiqueta">Horas</span>
        </div>
        <div className="libre-bloque-tiempo">
          <span className="libre-numero">
            {String(tiempo.minutos).padStart(2, "0")}
          </span>
          <span className="libre-etiqueta">Min</span>
        </div>
        <div className="libre-bloque-tiempo">
          <span className="libre-numero">
            {String(tiempo.segundos).padStart(2, "0")}
          </span>
          <span className="libre-etiqueta">Seg</span>
        </div>
      </div>

      <div className="libre-postal-card">
        <h3>{mensajeActual.titulo}</h3>
        <p className="libre-frase">“{mensajeActual.frase}”</p>
        <div className="libre-postal-footer">
          <span className="libre-firma">{mensajeActual.firma}</span>
          <button
            type="button"
            onClick={cambiarMensaje}
            className="libre-btn-aurora"
          >
            Generar otra postal ✨
          </button>
        </div>
      </div>
    </section>
  );
}

export default LibrePage;