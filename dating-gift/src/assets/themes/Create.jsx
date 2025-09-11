import { useState, useEffect } from "react";
import Intro from "../../Intro";
import ModTexto from "../components/ModTexto";
import ModTitulo from "../components/ModTitulo";
import ModImagem from "../components/ModImagem";
import ModFigura from "../components/ModFigura";
import ModFiguraTextoDir from "../components/ModFiguraTextoDir";
import ModFiguraTextoEsq from "../components/ModFiguraTextoEsq";
import { Link } from "react-router-dom";

function Create() {
  const [modulos, setModulos] = useState([]);
  const [tipoSelecionado, setTipoSelecionado] = useState("texto"); // select inicial
  const [introFinalizado, setIntroFinalizado] = useState(false);

  const addModulo = () => {
    setModulos([...modulos, { tipo: tipoSelecionado, id: Date.now() }]);
  };

  const removeModulo = (id) => {
    setModulos(modulos.filter((mod) => mod.id !== id));
  };

  useEffect(() => {
    window.scrollTo(0, 0); // força scroll pro topo ao entrar na página
  }, []);

  // Trava o scroll enquanto o Intro não terminou
  useEffect(() => {
    if (!introFinalizado) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [introFinalizado]);

  return (
    <>
      {/* Intro dispara callback quando termina */}
      <Intro onFinish={() => setIntroFinalizado(true)} />

      {/* Conteúdo principal permanece visível, mas scroll só libera depois do Intro */}
      <div className="bg-[#ffe6f4]">
        <div className="min-h-screen flex flex-col items-center bg-image">
          <div className="w-[480px] max-w-full p-4">
            <Link to="/">
              <div className="flex pb-3 SFBold">
                <i className="bi bi-arrow-left pr-1 text-pink-400"></i>
                <p className="text-base self-center">Voltar</p>
              </div>
            </Link>

            <div className="border border-pink-400 p-3 rounded-2xl">
              <input
                className="w-full text-center SFBold text-lg outline-none"
                placeholder="Insira um título"
                maxLength={30}
              />
            </div>

            <div className="flex flex-col gap-4 mt-4">
              {modulos.map((mod) => (
                <div key={mod.id} className="relative">
                  {mod.tipo === "texto" && <ModTexto id={mod.id} />}
                  {mod.tipo === "titulo" && <ModTitulo id={mod.id} />}
                  {mod.tipo === "imagem" && <ModImagem id={mod.id} />}
                  {mod.tipo === "figura" && <ModFigura id={mod.id} />}
                  {mod.tipo === "texto-figura-dir" && (
                    <ModFiguraTextoDir id={mod.id} />
                  )}
                  {mod.tipo === "texto-figura-esq" && (
                    <ModFiguraTextoEsq id={mod.id} />
                  )}
                  <button
                    onClick={() => removeModulo(mod.id)}
                    className="absolute top-2 right-2 text-pink-600 hover:text-red-600"
                  >
                    <i className="bi bi-x-circle text-xl"></i>
                  </button>
                </div>
              ))}
            </div>

            {/* Seleção de módulo */}
            <div className="flex mb-4 items-center gap-2 mt-4">
              <select
                value={tipoSelecionado}
                onChange={(e) => setTipoSelecionado(e.target.value)}
                className="flex-1 p-3 border border-pink-400 rounded-lg outline-none text-base h-12 SFMed"
              >
                <option value="texto">Texto</option>
                <option value="titulo">Título</option>
                <option value="imagem">Imagem</option>
                <option value="figura">Figura</option>
                <option value="texto-figura-esq">
                  Texto com figura à direita
                </option>
                <option value="texto-figura-dir">
                  Texto com figura à esquerda
                </option>
              </select>
              <button
                onClick={addModulo}
                className="SFMed border border-pink-400 px-4 py-2 rounded-lg transition hover:bg-pink-600 hover:text-white h-full"
              >
                Adicionar módulo
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Create;
