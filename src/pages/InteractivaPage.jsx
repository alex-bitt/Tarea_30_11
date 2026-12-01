import ListaDeseosNavidad from "../components/ListaDeseosNavidad";

function InteractivaPage() {
  return (
    <section>
      <h2>Lista Interactiva de Deseos Navideños</h2>
      <p>
        Agrega tus deseos, haz clic sobre uno para marcarlo como cumplido o
        elimínalo cuando quieras.
      </p>
      <ListaDeseosNavidad />
    </section>
  );
}

export default InteractivaPage;