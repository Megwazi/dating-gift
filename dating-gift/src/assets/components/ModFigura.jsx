import { useState } from "react";

import fig1 from "../figures/kitty1.png";
import fig2 from "../figures/kitty2.png";
import fig3 from "../figures/kitty3.png";
import fig4 from "../figures/my1.png";
import fig5 from "../figures/my2.png";
import fig6 from "../figures/my3.png";

const figuras = [fig1, fig2, fig3, fig4, fig5, fig6];

function ModFigura({ id, onChange }) {
  const [selecionada, setSelecionada] = useState(null);

  const handleSelect = (figura) => {
    setSelecionada(figura);
    if (onChange) onChange(id, figura); // envia para o pai
  };

  return (
    <div className="p-1 rounded-lg bg-pink-300 text-black flex items-center gap-2">
      <div className="border w-full flex justify-center rounded-2xl border-dashed border-white flex-col">
        {selecionada ? (
          <img
            src={selecionada}
            alt="selecionada"
            className="max-w-full max-h-24 rounded-md object-contain"
          />
        ) : (
          <>
            <p className="SFThin text-white text-center">Escolha uma figura</p>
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
    </div>
  );
}

export default ModFigura;
