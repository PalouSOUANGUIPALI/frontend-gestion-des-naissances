import { Outlet } from "react-router-dom";
import Nav from "../components/navigation/Nav";

function PrivateLayout() {
  return (
    <section className="border-4 border-red-400 min-h-screen">
      <Nav />
      <main className="wrapper pl-64 pr-10">
        <header className="flex justify-between my-3">
          <h3>Déclarations</h3>
          <span>PAlou</span>
        </header>
        <Outlet />
      </main>
    </section>
  );
}

export default PrivateLayout;
