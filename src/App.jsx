import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Cadastro from "./pages/Cadastro";
import Usuarios from "./pages/Usuarios";
import Posts from "./pages/Posts";
import logo from "./assets/limebooktitulo.png";

export default function App() {
  return (
    <BrowserRouter>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          padding: "20px 40px",
          background: "transparent",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 1000,
          border: "none",
          boxShadow: "none",
        }}
      >
        <Link to="/">
          <img
            src={logo}
            alt="Logo Limebook"
            style={{ height: "40px", cursor: "pointer" }}
          />
        </Link>

        <nav
          style={{
            display: "flex",
            gap: "30px",
            border: "none",
            boxShadow: "none",
            background: "transparent",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "16px",
              transition: "opacity 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = 0.7)}
            onMouseLeave={(e) => (e.target.style.opacity = 1)}
          >
            Cadastrar Usuário
          </Link>

          <Link
            to="/usuarios"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "16px",
              transition: "opacity 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = 0.7)}
            onMouseLeave={(e) => (e.target.style.opacity = 1)}
          >
            Ver Usuários
          </Link>

          <Link
            to="/posts"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "16px",
              transition: "opacity 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = 0.7)}
            onMouseLeave={(e) => (e.target.style.opacity = 1)}
          >
            Posts
          </Link>
        </nav>
      </header>

            

      <Routes>
        <Route path="/" element={<Cadastro />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/posts" element={<Posts />} />
      </Routes>
    </BrowserRouter>
  );
}