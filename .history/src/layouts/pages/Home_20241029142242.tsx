import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="container flex flex-col justify-center items-center min-h-screen">
      <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h1 className="text-3xl">Gestion des naissances</h1>
        <Link to={"/private/delcarations"}>Déclarations</Link>
      </article>
    </section>
  );
}
export default Home;
