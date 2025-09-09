import { useState } from "react";

function ModImagem({ id, onChange }) {
  const [imagem, setImagem] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file); // cria preview temporário
      setImagem(url); // define a imagem
      if (onChange) onChange(id, file); // envia pro pai se precisar salvar
    }
  };

  return (
    <div className="p-3 rounded-lg text-black flex flex-col items-center gap-2">
      {imagem ? (
        <img
          src={imagem}
          alt="preview"
          className="max-w-full max-h-64 rounded-md object-contain p-1 border border-pink-400 border-dashed"
        />
      ) : (
        <>
          <p className="text-gray-500 SFMed">Nenhuma imagem selecionada</p>
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="w-full p-2 border border-gray-300 rounded-md outline-none cursor-pointer"
          />
        </>
      )}
    </div>
  );
}

export default ModImagem;
