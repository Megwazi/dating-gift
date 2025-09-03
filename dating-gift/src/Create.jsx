import { useState, useEffect } from "react";
import Intro from "./Intro";
import ModTexto from "./ModTexto";
import ModImagem from "./ModImagem";
import ModFigura from "./ModFigura";

function Create() {
  const [modulos, setModulos] = useState([]);
  const [tipoSelecionado, setTipoSelecionado] = useState("texto"); // select inicial

  const addModulo = () => {
    setModulos([...modulos, { tipo: tipoSelecionado, id: Date.now() }]);
  };

  const removeModulo = (id) => {
    setModulos(modulos.filter((mod) => mod.id !== id));
  };

  useEffect(() => {
    window.scrollTo(0, 0); // força scroll pro topo ao entrar na página
  }, []);

  return (
    <>
      <Intro />
      <div className="min-h-screen flex flex-col items-center bg-white p-4">
        <div className="w-[375px] max-w-full mb-6">
          <div className="border p-3 rounded-2xl">
            <input
              className="w-full text-center SFBold outline-none"
              placeholder="Insira um título"
            />
          </div>
        </div>

        <div className="w-[375px] max-w-full flex mb-4 items-center gap-2">
          <select
            value={tipoSelecionado}
            onChange={(e) => setTipoSelecionado(e.target.value)}
            className="flex-1 p-3 border border-pink-600 rounded-lg outline-none text-base h-12 SFMed"
          >
            <option value="texto">Texto</option>
            <option value="imagem">Imagem</option>
            <option value="figura">Figura</option>
            <option value="texto-figura">Texto com figura</option>
            <option value="musica">Música</option>
          </select>
          <button
            onClick={addModulo}
            className="SFMed border border-pink-600 px-4 py-2 rounded-lg transition hover:bg-pink-600 hover:text-white h-full"
          >
            Adicionar módulo
          </button>
        </div>

        <div className="w-[375px] max-w-full flex flex-col gap-4">
          {modulos.map((mod) => (
            <div key={mod.id} className="relative">
              {mod.tipo === "texto" && <ModTexto id={mod.id} />}
              {mod.tipo === "imagem" && <ModImagem id={mod.id} />}
              {mod.tipo === "figura" && <ModFigura id={mod.id} />}

              {/* Botão de remover módulo */}
              <button
                onClick={() => removeModulo(mod.id)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full transition hover:bg-red-600"
              >
                <i class="bi bi-trash"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Create;
