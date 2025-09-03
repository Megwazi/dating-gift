import { useState } from "react";

function ModTexto({ id, onChange }) {
  const [valor, setValor] = useState("");

  const handleChange = (e) => {
    setValor(e.target.value);
    if (onChange) onChange(id, e.target.value); // envia pro pai se quiser armazenar
  };

  return (
    <div className="border p-3 rounded-lg bg-gray-100 text-black">
      <textarea
        value={valor}
        onChange={handleChange}
        placeholder="Digite seu texto aqui..."
        className="w-full h-24 p-2 rounded-md resize-none outline-none border border-gray-300 focus:border-pink-600 transition-colors"
      />
    </div>
  );
}

export default ModTexto;
