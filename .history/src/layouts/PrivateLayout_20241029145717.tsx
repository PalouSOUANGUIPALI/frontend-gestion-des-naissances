import { Outlet } from "react-router-dom";

function PrivateLayout() {
  return (
    <section className="border-4 border-red-400 min-h-screen">
      <main className="wrapper">
        <Outlet />
      </main>
    </section>
  );
}

export default PrivateLayout;
