import { useEffect, useState } from "react";
import estilos from "./styles.module.css";
import Footer from "../../components/Footer";

export default function Usuarios() {
  const [usuariosAPI, setUsuariosAPI] = useState([]);
  const [usuariosLocal, setUsuariosLocal] = useState([]);

  useEffect(() => {
    async function carregarUsuarios() {
      const resposta = await fetch("https://jsonplaceholder.typicode.com/users");
      const dados = await resposta.json();
      setUsuariosAPI(dados);
    }

    const guardados = localStorage.getItem("usuariosLimebook");
    if (guardados) setUsuariosLocal(JSON.parse(guardados));

    carregarUsuarios();
  }, []);

  const todos = [...usuariosAPI, ...usuariosLocal];

  return (
  <div className={estilos.pagina}>
    <div className={estilos.container}>
      <h2>Usuários</h2>
      <ul className={estilos.lista}>
        {todos.map((usuario) => (
          <li key={usuario.id} className={estilos.item}>
            <strong>{usuario.nome || usuario.name}</strong>
            <p>{usuario.email}</p>
          </li>
        ))}
      </ul>
    </div>
    <Footer />
  </div>
);

}