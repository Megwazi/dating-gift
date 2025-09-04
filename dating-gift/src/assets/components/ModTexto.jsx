import { useRef } from "react";

function ModTexto({ id, onChange }) {
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    const ta = textareaRef.current;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";

    if (onChange) onChange(id, e.target.value); // envia pro pai
  };

  return (
    <div className="p-3 rounded-lg text-black flex flex-col gap-2">
      <textarea
        ref={textareaRef}
        onChange={handleChange}
        placeholder="Digite seu texto..."
        className="w-full SFReg resize-none overflow-hidden text-center rounded-md outline-none"
      />
    </div>
  );
}

export default ModTexto;
