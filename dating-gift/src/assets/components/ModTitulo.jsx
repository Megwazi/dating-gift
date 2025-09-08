import { useRef } from "react";

function ModTitulo({ id, onChange }) {
  const tituloRef = useRef(null);

  const handleChange = (e) => {
    const ta = tituloRef.current;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";

    if (onChange) onChange(id, e.target.value); // envia pro pai
  };

  return (
    <div className="p-3 rounded-lg text-black flex flex-col gap-2">
      <textarea
        ref={tituloRef}
        onChange={handleChange}
        placeholder="Digite seu título..."
        className="w-full text-2xl SFBold resize-none overflow-hidden text-center rounded-md outline-none"
      />
    </div>
  );
}

export default ModTitulo;
