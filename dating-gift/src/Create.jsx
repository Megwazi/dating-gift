import { useEffect, useState } from "react";

function Create() {
  const [show, setShow] = useState(false); // controla texto
  const [bgWhite, setBgWhite] = useState(false); // controla bg

  useEffect(() => {
    // entra: texto aparece
    setShow(true);

    // 3s depois: texto some e bg troca
    const timer = setTimeout(() => {
      setShow(false);
      setBgWhite(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen flex items-center justify-center text-white transition-colors duration-1000 ${
        bgWhite ? "bg-white text-black" : "bg-black"
      }`}
    >
      <div
        className={`SFReg transition-opacity duration-1000 ${
          show ? "opacity-100" : "opacity-0"
        } w-[375px] max-w-full p-6 rounded-2xl text-center`}
      >
        <h1 className="text-4xl SFBold mb-6">Página de Criação</h1>
        <p>Bem-vindo(a) ao painel de personalização.</p>
      </div>
    </div>
  );
}

export default Create;
