import { Outlet } from "react-router-dom";
import Nav from "../components/navigation/Nav";

function PrivateLayout() {
  return (
    <section className="border-4 border-red-400 min-h-screen">
      <Nav />
      <main className="wrapper">
        <Outlet />
      </main>
    </section>
  );
}

export default PrivateLayout;
