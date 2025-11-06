import { useState, useEffect } from "react";
import estilos from "./styles.module.css";
import Footer from "../../components/Footer";

export default function Publicacoes() {
  const [publicacoes, setPublicacoes] = useState([]);

  useEffect(() => {
    const salvos = localStorage.getItem("postsLimebook");
    if (salvos) {
      setPublicacoes(JSON.parse(salvos));
    } else {
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
        .then((res) => res.json())
        .then((dados) => setPublicacoes(dados));
    }
  }, []);


  function adicionarPublicacao(e) {
    e.preventDefault();
    const titulo = e.target.titulo.value;
    const conteudo = e.target.conteudo.value;

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({ title: titulo, body: conteudo, userId: 1 }),
      headers: { "Content-type": "application/json; charset=UTF-8" },
    })
      .then((res) => res.json())
      .then((nova) => {
        const atualizados = [nova, ...publicacoes];
        setPublicacoes(atualizados);
        localStorage.setItem("postsLimebook", JSON.stringify(atualizados));
        e.target.reset();
      });
  }


  return (
    <>
      <div className={estilos.pagina}>
        <h1 className={estilos.titulo}>No que você está pensando?</h1>

        <form onSubmit={adicionarPublicacao} className={estilos.formulario}>
          <label htmlFor="titulo" className={estilos.rotulo}>
            Título
          </label>
          <input
            id="titulo"
            name="titulo"
            placeholder="Digite o título"
            className={estilos.campo}
            required
          />

          <label htmlFor="conteudo" className={estilos.rotulo}>
            Conteúdo
          </label>
          <textarea
            id="conteudo"
            name="conteudo"
            placeholder="Digite o conteúdo"
            className={estilos.areaTexto}
            required
          />

          <button type="submit" className={estilos.botao}>
            Publicar
          </button>
        </form>

        <ul className={estilos.lista}>
          {publicacoes.map((p) => (
            <li key={p.id} className={estilos.item}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <Footer />
    </>
  );
}