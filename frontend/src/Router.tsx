import { createBrowserRouter, Outlet } from "react-router";
import Cadastro from "./pages/Cadastro.tsx";
import Login from "./pages/Login.tsx";
import Home from "./pages/Home.tsx";
import Header from "./componentes/Header/Header.tsx";

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Outlet />
    </div>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/cadastro",
    element: <Cadastro />,
  },
]);

export default router;
