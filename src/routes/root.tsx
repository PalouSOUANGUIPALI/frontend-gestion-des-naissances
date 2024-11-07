import { createBrowserRouter } from "react-router-dom";
import App from "@/App";
import ErrorPage from "@/error-page";
import PrivateLayout from "@/layouts/PrivateLayout";
import Home from "@/pages/Home";
import Declarations from "@/pages/Declarations";
import Requests from "@/pages/requests/Request";
import DeclarationEdit from "@/pages/DeclarationEdit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "private",
        element: <PrivateLayout />,
        children: [
          {
            path: "declarations",
            element: <Declarations />,
          },
          {
            path: "requests",
            element: <Requests />,
          },
          {
            path: "declarations/new",
            element: <DeclarationEdit />,
          },
        ],
      },
    ],
  },
]);
export { router };
