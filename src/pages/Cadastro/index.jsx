import { useState } from "react";
import estilos from "./styles.module.css";
import logo from "../../assets/limebook.png";
import Footer from "../../components/Footer";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  async function cadastrar(e) {
    e.preventDefault();

    const novoUsuario = { nome, email };

    await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoUsuario),
    });

    const guardados = localStorage.getItem("usuariosLimebook");
    const lista = guardados ? JSON.parse(guardados) : [];

    novoUsuario.id = Date.now();
    lista.push(novoUsuario);
    localStorage.setItem("usuariosLimebook", JSON.stringify(lista));

    alert("Usuário cadastrado com sucesso!");
    setNome("");
    setEmail("");
  }

  return (
    <div className={estilos.pagina}>
      <div className={estilos.tela}>
        <div className={estilos.logoArea}>
          <img src={logo} alt="Logo do Limebook" className={estilos.logo} />
        </div>

        <div className={estilos.container}>
          <h2>Cadastre-se no Limebook</h2>
          <form onSubmit={cadastrar} className={estilos.formulario}>
            <div className={estilos.campo}>
              <label>Nome</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>
            <div className={estilos.campo}>
              <label>E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className={estilos.botao}>
              Cadastrar
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}