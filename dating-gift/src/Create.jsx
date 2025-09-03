import { useState } from "react";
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

  return (
    <>
      <Intro />
      <div className="min-h-screen flex flex-col items-center bg-white p-4">
        {/* Título */}
        <div className="w-[375px] max-w-full mb-6">
          <div className="border-2 p-3 rounded-2xl">
            <input
              className="w-full text-center SFReg outline-none"
              placeholder="Insira um título"
            />
          </div>
        </div>

        {/* Seleção de tipo do módulo */}
        <div className="w-[375px] max-w-full flex mb-4 items-center gap-2">
          <select
            value={tipoSelecionado}
            onChange={(e) => setTipoSelecionado(e.target.value)}
            className="flex-1 p-2 border rounded-lg outline-none"
          >
            <option value="texto">Texto</option>
            <option value="imagem">Imagem</option>
            <option value="figura">Figura</option>
            <option value="texto-figura">Texto com figura</option>
            <option value="musica">Música</option>
          </select>
          <button
            onClick={addModulo}
            className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
          >
            Adicionar módulo
          </button>
        </div>

        {/* Lista de módulos */}
        <div className="w-[375px] max-w-full flex flex-col gap-4">
          {modulos.map((mod) =>
            mod.tipo === "texto" ? (
              <ModTexto key={mod.id} id={mod.id} />
            ) : mod.tipo === "imagem" ? (
              <ModImagem key={mod.id} id={mod.id} />
            ) : mod.tipo === "figura" ? (
              <ModFigura key={mod.id} id={mod.id} />
            ) : null
          )}
        </div>
      </div>
    </>
  );
}

export default Create;
