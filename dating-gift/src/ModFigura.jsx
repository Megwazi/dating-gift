import { useState } from "react";

// Supondo que você tenha suas figuras em /src/assets/
import fig1 from "./assets/figures/kitty1.png";
import fig2 from "./assets/figures/kitty2.png";
import fig3 from "./assets/figures/kitty3.png";
import fig4 from "./assets/figures/my1.png";
import fig5 from "./assets/figures/my2.png";
import fig6 from "./assets/figures/my3.png";

const figuras = [fig1, fig2, fig3, fig4, fig5, fig6];

function ModFigura({ id, onChange }) {
  const [selecionada, setSelecionada] = useState(null);

  const handleSelect = (figura) => {
    setSelecionada(figura);
    if (onChange) onChange(id, figura); // envia para o pai
  };

  return (
    <div className="p-3 rounded-lg bg-gray-100 text-black flex flex-col items-center gap-2">
      {selecionada ? (
        <img
          src={selecionada}
          alt="selecionada"
          className="max-w-full max-h-64 rounded-md object-contain"
        />
      ) : (
        <>
          <p className="text-gray-500">Escolha uma figura</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {figuras.map((fig, index) => (
              <img
                key={index}
                src={fig}
                alt={`figura ${index + 1}`}
                onClick={() => handleSelect(fig)}
                className="w-20 h-20 object-contain rounded-md cursor-pointer transition duration 300 ease-in-out hover:border-2 hover:border-pink-600"
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ModFigura;
