import { useState, useRef } from "react";
import fig1 from "../figures/kitty1.png";
import fig2 from "../figures/kitty2.png";
import fig3 from "../figures/kitty3.png";
import fig4 from "../figures/my1.png";
import fig5 from "../figures/my2.png";
import fig6 from "../figures/my3.png";

const figuras = [fig1, fig2, fig3, fig4, fig5, fig6];

function ModFiguraTextoDir({
  id,
  onChange,
  bgColor = "bg-pink-400",
  borderColor = "border-white",
  bgTxt = "",
}) {
  const [figuraSelecionada, setFiguraSelecionada] = useState(null);
  const [texto, setTexto] = useState("");
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    const ta = textareaRef.current;
    ta.style.height = "auto"; // reseta altura
    ta.style.height = ta.scrollHeight + "px"; // ajusta conforme conteúdo
    setTexto(e.target.value);

    if (onChange) onChange(id, e.target.value);
  };

  return (
    <div className="rounded-lg flex gap-1 items-start">
      {/* Coluna da figura */}
      <div className={`w-1/3 flex flex-col gap-2 ${bgColor} rounded-2xl p-1`}>
        <div
          className={`border w-full flex justify-center rounded-2xl border-dashed ${borderColor}`}
        >
          {!figuraSelecionada ? (
            <div className="grid grid-cols-3 gap-2">
              {figuras.map((fig, index) => (
                <img
                  key={index}
                  src={fig}
                  alt={`Figura ${index + 1}`}
                  onClick={() => setFiguraSelecionada(fig)}
                  className="cursor-pointer w-full h-auto rounded-lg border hover:border-pink-500"
                />
              ))}
            </div>
          ) : (
            <img
              src={figuraSelecionada}
              alt="Figura selecionada"
              className="w-full h-auto rounded-lg"
            />
          )}
        </div>
      </div>

      {/* Coluna do texto */}
      <div className="w-2/3">
        <textarea
          spellCheck="false"
          ref={textareaRef}
          value={texto}
          onChange={handleChange}
          placeholder="Escreva aqui..."
          className={`w-full resize-none outline-none text-sm min-h-[120px] overflow-hidden ${bgTxt}`}
        />
      </div>
    </div>
  );
}

export default ModFiguraTextoDir;
