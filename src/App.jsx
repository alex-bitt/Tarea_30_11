import { useState } from "react";
import Menu from "./components/Menu";
import Inicio from "./pages/Inicio";
import CarruselPage from "./pages/CarruselPage";
import GaleriaPage from "./pages/GaleriaPage";
import InteractivaPage from "./pages/InteractivaPage";
import LibrePage from "./pages/LibrePage";
import "./App.css";

function App() {
  const [paginaActiva, setPaginaActiva] = useState("inicio");

  const renderizarContenido = () => {
    switch (paginaActiva) {
      case "inicio":
        return <Inicio />;
      case "carrusel":
        return <CarruselPage />;
      case "galeria":
        return <GaleriaPage />;
      case "interactiva":
        return <InteractivaPage />;
      case "libre":
        return <LibrePage />;
      default:
        return <Inicio />;
    }
  };

  return (
    <div className="layout">
      <header className="seccion-titulos">
        <h1>Especial Navideño</h1>
      </header>

      <section className="seccion-menu">
        <Menu paginaActiva={paginaActiva} setPaginaActiva={setPaginaActiva} />
      </section>

      <div className="cuerpo-principal">
        <main className="seccion-contenido">
          {renderizarContenido()}
        </main>

        <aside className="seccion-redes">
          <div className="redes-card">
            <h3>Redes Sociales</h3>
            <p className="redes-subtitulo">
              Comparte el espíritu navideño y sigue nuestras novedades:
            </p>
            <ul className="redes-lista">
              <li>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="red-link ig"
                >
                  📸 Instagram
                </a>
              </li>
              <li>
                <a
                  href="#facebook"
                  onClick={(e) => e.preventDefault()}
                  className="red-link fb"
                >
                  📘 Facebook
                </a>
              </li>
              <li>
                <a
                  href="#tiktok"
                  onClick={(e) => e.preventDefault()}
                  className="red-link tt"
                >
                  🎵 TikTok
                </a>
              </li>
              <li>
                <a
                  href="#youtube"
                  onClick={(e) => e.preventDefault()}
                  className="red-link yt"
                >
                  ▶️ YouTube
                </a>
              </li>
            </ul>
            <p className="redes-nota">🎄 ¡Felices fiestas!</p>
          </div>
        </aside>
      </div>

      <footer className="seccion-footer">
        <p>Alejandro Argana Flores</p>
      </footer>
    </div>
  );
}

export default App;


