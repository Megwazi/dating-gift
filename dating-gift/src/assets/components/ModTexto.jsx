import { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

// habilitar tamanhos de fonte
const FontSize = Quill.import("attributors/style/size");
FontSize.whitelist = ["small", "normal", "large", "huge"];
Quill.register(FontSize, true);

function ModTexto({ id, onChange }) {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && !quillRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Digite seu texto...",
        modules: {
          toolbar: [
            [{ size: ["small", "normal", "large", "huge"] }], // tamanho da fonte
            ["bold", "italic", "underline"], // estilos básicos
            [{ list: "ordered" }, { list: "bullet" }], // listas
            ["clean"], // limpar formatação
          ],
        },
      });

      quillRef.current.on("text-change", () => {
        if (onChange) {
          const html = editorRef.current.querySelector(".ql-editor").innerHTML;
          onChange(id, html);
        }
      });
    }
  }, [id, onChange]);

  return (
    <div className="p-3 rounded-lg text-black flex flex-col gap-2">
      <div
        ref={editorRef}
        className="w-full SFReg text-center rounded-md outline-none"
      />
    </div>
  );
}

export default ModTexto;
