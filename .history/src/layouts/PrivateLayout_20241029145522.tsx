import { Outlet } from "react-router-dom";

function PrivateLayout() {
  return (
    <section className="border-4 border-red-200 min-h-screen">
      PrivateLayout
      <Outlet />
    </section>
  );
}

export default PrivateLayout;
