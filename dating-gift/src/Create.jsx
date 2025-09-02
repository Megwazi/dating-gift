import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Create() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <>
      <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl SFBold mb-6">Página de Criação</h1>
        <p
          className={`SFReg transition-opacity duration-2000 delay-1000 ${
            show ? "opacity-100" : "opacity-0"
          }`}
        >
          Bem-vindo(a) ao painel de personalização.
        </p>
      </div>
    </>
  );
}
export default Create;
