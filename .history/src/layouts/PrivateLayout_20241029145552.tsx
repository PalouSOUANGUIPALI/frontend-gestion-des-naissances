import { Outlet } from "react-router-dom";

function PrivateLayout() {
  return (
    <section className="border border-red-400 min-h-screen">
      PrivateLayout
      <Outlet />
    </section>
  );
}

export default PrivateLayout;
